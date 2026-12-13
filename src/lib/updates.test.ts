import assert from "node:assert/strict";
import { test } from "node:test";
import { requestUpdates, confirmUpdates, updatesEnabled } from "./updates";
import { draftChanges, snapshot } from "./evidence-digest";

test("changes in editorial classifications alone produce a review draft", () => {
  const current = snapshot();
  assert.equal(draftChanges(current, current), null);
  const old = {...current, oxytocin:{tier:"Limited", status:"unapproved"}};
  const draft = draftChanges(old, current)!;
  assert.match(draft, /from Limited to Established/);
  assert.match(draft, /from unapproved to approved/);
  assert.doesNotMatch(draft, /tirzepatide/);
});

test("only a single confirmed email can enter the audience", async t => {
  delete process.env.RESEND_AUDIENCE_ID;
  assert.equal(updatesEnabled(), false);
  assert.equal(await requestUpdates("x@y.com", "ip"), 503);
  Object.assign(process.env, { RESEND_API_KEY:"fixture", RESEND_AUDIENCE_ID:"demo",
    PASS_EMAIL_FROM:"hello@example.com", KV_REST_API_URL:"https://kv.test", KV_REST_API_TOKEN:"fixture" });
  const db = new Map();
  let link = "";
  let contacts = 0;
  t.mock.method(global, "fetch", async (url:string, init:RequestInit) => {
    const data = JSON.parse(String(init.body));
    if (url.endsWith("/emails")) link = data.text.match(/#([0-9a-f]{64})/)[1];
    else if (url.endsWith("/audiences/demo/contacts")) {
      contacts++;
      assert.equal(data.email, "reader@example.org");
    } else {
      const [op, key, email] = data;
      if (op === "EVAL") return Response.json({result:1});
      if (op === "SET") {
        assert.deepEqual(data.slice(3), ["EX",86400]);
        db.set(key, email);
      }
      if (op === "GETDEL") {
        const result = db.get(key);
        db.delete(key);
        return Response.json({result:result ?? null});
      }
    }
    return Response.json({result:"OK"});
  });
  assert.equal(await requestUpdates("bad", "ip"),400);
  assert.equal(await requestUpdates("Reader@example.org", "ip"),202);
  assert.equal(contacts,0);
  assert.equal(await confirmUpdates("fake"),400);
  assert.equal(await confirmUpdates(link),200);
  assert.equal(await confirmUpdates(link),410);
  assert.equal(contacts,1);
});
