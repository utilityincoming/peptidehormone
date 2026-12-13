import assert from "node:assert/strict";
import { test } from "node:test";
import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import postgres from "postgres";
import { admission, GLOBAL_LIMIT, verifySession } from "./agent-limits";
import { claimOnce, incrWindow, kv, storeConfig } from "./store";
import { GET } from "../app/api/pass/route";

test("Postgres requires explicit opt-in and never switches to Redis during an outage", () => {
  const url = "postgres://localhost/isolated";
  assert.deepEqual(storeConfig({ DATABASE_URL: url }), {});
  assert.deepEqual(storeConfig({ AGENT_STORE: "postgres", DATABASE_URL: url }), { database: url });
  assert.deepEqual(storeConfig({ AGENT_STORE: "postgres", KV_REST_API_URL: "https://example.org", KV_REST_API_TOKEN: "token" }), {});
});

const port = process.env.AGENT_TEST_POSTGRES_PORT;
test("Postgres enforces shared limits and one-time pickup under contention", { skip: !port }, async t => {
  // Only use a dedicated, freshly created database on the local test server.
  assert.match(port!, /^\d+$/);
  const origin = `postgres://postgres:fixture@127.0.0.1:${port}/`;
  const root = postgres(origin+"postgres");
  const name = "test_" + randomUUID().replaceAll("-", "");
  await root`create database ${root(name)}`;
  const env = { ...process.env };
  t.after(async () => {
    process.env = env;
    await root`drop database ${root(name)} with (force)`;
    await root.end();
  });
  Object.assign(process.env, { AGENT_STORE: "postgres", DATABASE_URL: origin + name,
    PASS_SECRET: "fixture", BILLING_ENABLED: "false" });
  const response = await GET(new NextRequest("https://example.org/api/pass"));
  assert.equal(response.status, 200);
  const { token, remaining, billing } = await response.json();
  assert.equal(remaining, 5);
  assert.equal(billing, false);
  assert.ok(verifySession("fixture", response.headers.get("set-cookie")?.split(";")[0].split("=")[1], token));

  const day = 86400000;
  const start = 20000 * day + 1000;
  const ask = (sid: string, ip: string, now = start) => admission(sid,ip,5,"ask","ciphertext",now);
  const race = await Promise.all([ask("a","i"), ask("a","i")]);
  assert.deepEqual(race.map(x => x.code).sort(), ["cooldown","run"]);
  for (let i=1; i<5; i++) assert.equal((await ask("a","i",start+i*20000)).code,"run");
  assert.equal((await ask("a","i",start+100000)).code,"session");
  for (let i=0; i<10; i++) assert.equal((await ask("ip"+i,"i",start+100000)).code,"run");
  assert.equal((await ask("another","i",start+100000)).code,"ip");
  assert.equal((await admission("a","i",5,"status","",start+day)).status.remaining,1);
  assert.equal((await ask("a","i",start+day)).status.remaining,0);

  const now = start + 3*day;
  const burst = await Promise.all(Array.from({length: GLOBAL_LIMIT+2}, (_,i) => ask("s"+i,"ip"+i,now)));
  assert.equal(burst.filter(x => x.code === "run").length, GLOBAL_LIMIT);
  assert.equal(burst.filter(x => x.status.busy).length, GLOBAL_LIMIT+2-55);
  const held = burst.flatMap((x,i) => x.code === "held" ? ["s"+i] : []);
  assert.equal(held.length,2);
  assert.equal((await ask(held[0],"ip",now+30000)).code,"pending");
  const resume = (sid: string, at: number) => admission(sid,"ip",5,"resume","",at);
  assert.equal((await resume(held[0],now)).code,"held");
  assert.equal((await resume("other",now+day)).code,"missing");
  const retry = await Promise.all([resume(held[0],now+day),resume(held[0],now+day)]);
  assert.deepEqual(retry.map(x=>x.code).sort(),["missing","run"]);
  assert.equal(retry.find(x=>x.code==="run")?.saved,"ciphertext");
  assert.equal((await ask(held[0],"ip",now+day)).code,"cooldown");
  assert.equal((await resume(held[1],now+2*day)).code,"missing");

  assert.deepEqual((await Promise.all([claimOnce("key",60),claimOnce("key",60)])).sort(),[false,true]);
  assert.equal(await kv("SET","code","1","NX"),"OK");
  assert.equal(await kv("SET","code","2","NX"),null);
  assert.equal(await kv("GET","code"),"1");
  await kv("SET","answer","share","EX",60);
  assert.equal(await kv("GETDEL","answer"),"share");
  assert.equal(await kv("GETDEL","answer"),null);
  assert.deepEqual((await Promise.all([incrWindow("ip",10),incrWindow("ip",10)])).sort(),[1,2]);
});
