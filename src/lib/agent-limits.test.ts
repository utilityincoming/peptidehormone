import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { NextRequest } from "next/server";
import { POST } from "../app/api/chat/route";
import { ADMIT, GLOBAL_LIMIT, SESSION_COOKIE, ipHash, issueSession, pack, unpack, verifySession } from "./agent-limits";
import { billingEnabled } from "./billing";

test("only an explicit true enables new sales", () => {
  for (const value of [undefined,"","false","TRUE","1","true"]) {
    assert.equal(billingEnabled({...process.env, BILLING_ENABLED: value}), value === "true");
  }
});

test("a signed submit token is bound to one unexpired HttpOnly session", () => {
  const a = issueSession("key");
  assert.equal(verifySession("key",a.cookie,a.token), a.id);
  assert.equal(verifySession("key",a.cookie,a.token+"x"), null);
  assert.equal(verifySession("key",a.cookie,issueSession("key").token), null);
  assert.equal(verifySession("key",issueSession("key",undefined,0).cookie,a.token), null);
  const held = pack("private question",a.id,"key");
  assert.ok(!held.includes("private question"));
  assert.equal(unpack(held,a.id,"key"), "private question");
  assert.throws(() => unpack(held,"wrong","key"));
});

test("reject malformed submissions before KV or model calls and only log the reason, route and hash", async t => {
  const env = { ...process.env };
  Object.assign(process.env, { KV_REST_API_TOKEN:"fixture", KV_REST_API_URL:"https://kv.invalid", PASS_SECRET:"key", VENICE_API_KEY:"fixture" });
  t.after(() => { process.env = env; });
  const log = t.mock.method(console,"warn", () => {});
  const session = issueSession("key");
  const messages = [{role:"user",content:"a".repeat(501)}];
  for (const [reason, override] of [["honeypot",{website:"spam"}], ["session_token",{token:"invalid"}], ["input",{}], ["messages",{messages:[]}]] as const) {
    const request = new NextRequest("https://peptidehormone.com/api/chat", { method:"POST",
      headers:{ cookie: SESSION_COOKIE+"="+session.cookie, "x-forwarded-for":"192.0.2.4" },
      body:JSON.stringify(Object.assign({token:session.token, website:"", messages}, override)) });
    assert.ok((await POST(request)).status >= 400);
    assert.deepEqual(JSON.parse(log.mock.calls.at(-1)!.arguments[0]), {reason,route:"/api/chat",ipHash:ipHash("192.0.2.4","key")});
  }
});

// Use a disposable Redis database in CI. Unique keys expire without flushing shared data.
test("Redis enforces rolling windows, cooldown, ordered overflow and one-time resumption", {skip: !process.env.AGENT_TEST_REDIS_PORT}, () => {
  const day = 86400000;
  const start = 20000*day + 1000;
  function ledger() {
    const prefix = crypto.randomUUID();
    return (session:string, ip:string, now=start, mode="ask") => {
      const call = (...args: string[]) => execFileSync("redis-cli", ["-p",process.env.AGENT_TEST_REDIS_PORT!,"--json",...args], { encoding:"utf8" });
      const keys = [prefix+"s"+session, prefix+"i"+ip,prefix+"c"+session,prefix+"q"+session,prefix+"cursor"];
      if (mode==="resume" && now>=start+day) call("DEL",keys[2]);
      return JSON.parse(call("EVAL",ADMIT,"5",...keys,String(now),"5","15",String(GLOBAL_LIMIT),String(day),"20000",mode,"ciphertext",crypto.randomUUID()));
    };
  }
  const personal = ledger();
  assert.equal(personal("a","b")[0],"run");
  assert.equal(personal("a","b")[0],"cooldown");
  // Prepare a sliding window with the cooldown key expired.
  const prefix=crypto.randomUUID();
  const redis = (...a:string[]) => JSON.parse(execFileSync("redis-cli",["-p",process.env.AGENT_TEST_REDIS_PORT!,"--json",...a],{encoding:"utf8"}));
  const recent = (now:number) => redis("EVAL",ADMIT,"5",prefix+"s",prefix+"i",crypto.randomUUID(),prefix+"q",prefix+"global",String(now),"5","15","69",String(day),"20000","ask","body",crypto.randomUUID());
  for (let i=0;i<5;i++) assert.equal(recent(start+i*20000)[0],"run");
  assert.equal(recent(start+100000)[0],"session");
  assert.equal(recent(start+day)[0],"run");
  const group=ledger();
  for(let i=0;i<15;i++) assert.equal(group(String(i),"one")[0],"run");
  assert.equal(group("16","one")[0],"ip");
  const global=ledger();
  for(let i=1;i<=69;i++) {
    const row=global(String(i),String(i));
    assert.equal(row[0],"run");
    assert.equal(row[3]>=69*0.8,i>=56);
  }
  const held=global("70","70");
  assert.equal(held[0],"held");
  assert.equal(held[4],20001*day);
  assert.equal(global("70","70",start,"resume")[0],"held");
  assert.equal(global("70","70",start,"ask")[0],"pending");
  assert.equal(global("other","70",start+day,"resume")[0],"missing");
  assert.deepEqual(global("70","70",start+day,"resume").slice(4),[0,"ciphertext"]);
  assert.equal(global("70","70",start+day,"resume")[0],"missing");
});
