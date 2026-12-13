import { createHmac, randomUUID, createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { seal, unseal } from "./pass";
import { kv, storeConfig } from "./store";
import { pgAdmission } from "./postgres-store";

export const SESSION_COOKIE = "ph_agent";
export const SESSION_SECONDS = 28 * 86400;
const DAY = 86400000;
export const SESSION_LIMIT = 5;
export const IP_LIMIT = 15;
export const COOLDOWN = 20;
export const GLOBAL_LIMIT = 69;

function digest(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest();
}

export function ipHash(ip: string, secret: string) {
  return digest("agent-ip:" + ip, secret).toString("hex");
}

export function sessionId(cookie: string | undefined, secret: string, now = Date.now()) {
  const [domain, id, expires] = unseal(cookie, secret)?.split(":") ?? [];
  return domain === "session" && id && Number(expires) > now ? id : null;
}

export function issueSession(secret: string, cookie?: string, now = Date.now()) {
  const id = sessionId(cookie, secret, now) || randomUUID();
  return { id, cookie: seal(`session:${id}:${now + SESSION_SECONDS * 1000}`, secret),
    token: seal("submit:" + id, secret) };
}

export function verifySession(secret: string, cookie: string | undefined, token: unknown) {
  const id = sessionId(cookie, secret);
  return id && typeof token === "string" && unseal(token, secret) === "submit:" + id ? id : null;
}

// Encrypt a held conversation with a per-session key. Only the signed session
// that booked the slot can resume it, including after a serverless cold start.
export function pack(text: string, id: string, secret: string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", digest("hold:" + id, secret), iv);
  return Buffer.concat([iv, cipher.update(text), cipher.final(), cipher.getAuthTag()]).toString("base64");
}

export function unpack(value: string, id: string, secret: string) {
  const data = Buffer.from(value, "base64");
  const reader = createDecipheriv("aes-256-gcm", digest("hold:" + id, secret), data.subarray(0, 12));
  reader.setAuthTag(data.subarray(-16));
  return Buffer.concat([reader.update(data.subarray(12, -16)), reader.final()]).toString();
}

// One transaction for all instances. Sliding windows count submissions.
// The cursor is the next available slot, indexed from the Unix epoch. A
// future slot reserves capacity ahead of tomorrow's new arrivals, in order.
// One outstanding hold per session. An unclaimed slot lapses at UTC midnight.
export const ADMIT = `
local sess,ip,clock,queue,cursor = KEYS[1],KEYS[2],KEYS[3],KEYS[4],KEYS[5]
local now,limit,ipLimit,budget,day,cool = tonumber(ARGV[1]),tonumber(ARGV[2]),tonumber(ARGV[3]),tonumber(ARGV[4]),tonumber(ARGV[5]),tonumber(ARGV[6])
local mode,body,nonce = ARGV[7],ARGV[8],ARGV[9]
local today = math.floor(now/day)
local slot = math.max(today*budget,tonumber(redis.call('GET',cursor) or '0'))
local function count(key)
  redis.call('ZREMRANGEBYSCORE',key,'-inf',now-day)
  return redis.call('ZCARD',key)
end
local used = count(sess)
local wait = math.max(0,redis.call('PTTL',clock))
local ready = tonumber(redis.call('HGET',queue,'ready') or '0')
local function result(code,data)
  return {code,used,math.ceil(wait/1000),slot-today*budget,ready,data or ''}
end
if mode=='status' then return result('status') end
if mode=='resume' then
  if ready==0 then return result('missing') end
  if now<ready then return result('held') end
  if wait>0 then return result('cooldown') end
  local saved=redis.call('HGET',queue,'body')
  redis.call('DEL',queue)
  ready=0
  redis.call('SET',clock,1,'PX',cool)
  wait=cool
  return result('run',saved)
end
if ready>0 then return result('pending') end
if wait>0 then return result('cooldown') end
if limit>0 and used>=limit then return result('session') end
if count(ip)>=ipLimit then return result('ip') end
for _,key in ipairs({sess,ip}) do
  redis.call('ZADD',key,now,nonce)
  redis.call('PEXPIRE',key,day)
end
used=used+1
redis.call('SET',clock,1,'PX',cool)
wait=cool
local start = math.floor(slot/budget)*day
slot=slot+1
redis.call('SET',cursor,slot,'PX',start+day-now)
if start>now then
  ready=start
  redis.call('HSET',queue,'body',body,'ready',ready)
  redis.call('PEXPIRE',queue,start+day-now)
  return result('held')
end
return result('run')
`;

export async function admission(id: string, ip: string, limit: number, mode: "status" | "ask" | "resume", body = "", now = Date.now()) {
  const { database } = storeConfig();
  const raw = database
    ? await pgAdmission(database, { id, ip, limit, mode, body, now, day: DAY,
        cooldown: COOLDOWN * 1000, budget: GLOBAL_LIMIT, ipLimit: IP_LIMIT })
    : await kv("EVAL", ADMIT, 5, "agent:s:" + id, "agent:i:" + ip,
    "agent:cool:" + id, "agent:queue:" + id, "agent:slots:v1",
    now, limit, IP_LIMIT, GLOBAL_LIMIT, DAY, COOLDOWN * 1000, mode, body, randomUUID());
  if (!Array.isArray(raw) || raw.length !== 6) throw new Error("Invalid admission response");
  const [code, used, cooldown, total, readyAt, saved] = raw;
  return { code, saved, status: { remaining: limit ? Math.max(0, limit - used) : null,
    limit: limit || null, cooldown, busy: total >= GLOBAL_LIMIT * 0.8, readyAt } };
}
