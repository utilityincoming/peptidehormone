// Use Neon's pooled connection. Never retry a transaction after an ambiguous
// commit: a second attempt could spend another slot or consume a held request.
import postgres from "postgres";
import { createHash } from "node:crypto";

let pool: { url: string; ready: Promise<postgres.Sql> } | undefined;

async function open(url: string) {
  const host = new URL(url).hostname;
  const local = host === "127.0.0.1" || host === "localhost";
  const db = postgres(url, {
    ssl: local ? false : { rejectUnauthorized: true },
    max: 3, idle_timeout: 5, connect_timeout: 8, query_timeout: 8,
    prepare: false, fetch_types: false, onnotice: () => {},
  });
  try {
    // Multiple functions can start on the first request after a deployment.
    await db.begin(async sql => {
      await sql`select pg_advisory_xact_lock(724800, 1)`;
      await sql`create table if not exists ph_asks_v1 (
        slot bigint primary key, sid text not null, ip_hash text not null,
        asked bigint not null, cool_until bigint not null, held text
      )`;
      await sql`create table if not exists ph_values_v1 (
        key text primary key, value text not null, expires timestamptz
      )`;
    });
    return db;
  } catch (error) {
    await db.end({ timeout: 0 });
    throw error;
  }
}

async function database(url: string) {
  if (pool?.url !== url) {
    const ready = open(url);
    pool = { url, ready };
    ready.catch(() => { if (pool?.ready === ready) pool = undefined; });
  }
  return pool.ready;
}

type Request = {
  id: string; ip: string; limit: number; mode: "status" | "ask" | "resume";
  body: string; now: number; day: number; cooldown: number; budget: number; ipLimit: number;
};

// Rows double as the rolling usage ledger and a unique seat in the daily
// budget. Keep a resumed row until its booked day ends to prevent reuse.
export async function pgAdmission(url: string, request: Request) {
  const { id, ip, limit, mode, body, now, day, cooldown, budget, ipLimit } = request;
  const base = Math.floor(now / day) * budget;
  const db = await database(url);
  return db.begin("isolation level read committed", async sql => {
    // Read the ledger in a fresh statement AFTER acquiring the transaction
    // lock. The next writer then sees this writer's committed reservation.
    if (mode !== "status") {
      await sql`select pg_advisory_xact_lock(724800, 2)`;
      await sql`delete from ph_asks_v1 where asked <= ${now-day} and slot < ${base} and cool_until <= ${now}`;
      await sql`delete from ph_values_v1 where expires <= now()`;
    }
    const [row] = await sql`select
      count(*) filter (where sid = ${id} and asked > ${now-day}) as used,
      count(*) filter (where ip_hash = ${ip} and asked > ${now-day}) as network,
      max(cool_until) filter (where sid = ${id}) as cool,
      max(slot) filter (where sid = ${id} and held is not null and slot >= ${base}) as pending,
      max(slot) as last
      from ph_asks_v1`;
    let used = Number(row.used);
    let slot = Math.max(base, Number(row.last ?? -1) + 1);
    let wait = Math.max(0, Number(row.cool) - now);
    let ready = row.pending == null ? 0 : Math.floor(Number(row.pending) / budget) * day;
    const result = (code: string, saved = "") => [code, used, Math.ceil(wait/1000), slot-base, ready, saved];
    if (mode === "status") return result("status");
    if (mode === "resume") {
      if (!ready) return result("missing");
      if (ready > now) return result("held");
      if (wait) return result("cooldown");
      const [saved] = await sql`select held from ph_asks_v1 where slot = ${row.pending} and sid = ${id}`;
      await sql`update ph_asks_v1 set held = null, cool_until = ${now+cooldown} where slot = ${row.pending}`;
      ready = 0;
      wait = cooldown;
      return result("run", saved.held);
    }
    if (ready) return result("pending");
    if (wait) return result("cooldown");
    if (limit > 0 && used >= limit) return result("session");
    if (Number(row.network) >= ipLimit) return result("ip");
    if (slot >= base + budget) ready = Math.floor(slot / budget) * day;
    await sql`insert into ph_asks_v1 (slot,sid,ip_hash,asked,cool_until,held)
      values (${slot},${id},${ip},${now},${now+cooldown},${ready ? body : null})`;
    slot++;
    used++;
    wait = cooldown;
    return result(ready ? "held" : "run");
  });
}

// Preserve the existing expiry, single-use, and fixed-window semantics for
// shared answers, email confirmation and pass redemption on the same store.
export async function pgValue(url: string, [op, key, value, ...flags]: (string | number)[]) {
  const sql = await database(url);
  if (op === "GET" || op === "GETDEL") {
    const rows = op === "GET"
      ? await sql`select value from ph_values_v1 where key = ${key} and (expires is null or expires > now())`
      : await sql`delete from ph_values_v1 where key = ${key} and (expires is null or expires > now()) returning value`;
    return rows[0]?.value ?? null;
  }
  if (op !== "SET") throw new Error("Unsupported storage operation");
  const ttl = flags.includes("EX") ? Number(flags[flags.indexOf("EX")+1]) : null;
  const rows = await sql`insert into ph_values_v1 (key,value,expires)
    values (${key},${String(value)},now() + ${ttl}::int * interval '1 second')
    on conflict (key) do update set value = excluded.value, expires = excluded.expires
    where ${!flags.includes("NX")} or ph_values_v1.expires <= now() returning key`;
  return rows.length ? "OK" : null;
}

export async function pgIncrement(url: string, key: string, seconds: number) {
  const sql = await database(url);
  const digest = createHash("sha256").update(key).digest("hex");
  const [row] = await sql`insert into ph_values_v1 as v (key,value,expires)
    values (${"window:"+digest},'1',now() + ${seconds}::int * interval '1 second')
    on conflict (key) do update set
      value = case when v.expires <= now() then '1' else (v.value::int+1)::text end,
      expires = case when v.expires <= now() then excluded.expires else v.expires end
    returning value`;
  return Number(row.value);
}
