import { test } from "node:test";
import assert from "node:assert/strict";
import type Stripe from "stripe";
import { fulfil, mailbox, paidPass } from "./checkout";
import { mintCode, receiptId, receiptToken, verifyMintedCode } from "./pass";

test("receipt is browser-bound and code grouping cannot bypass the claim", () => {
  const token = receiptToken("cs_test", "secret");
  assert.equal(receiptId(token, "secret"), "cs_test");
  assert.equal(receiptId(token, "other"), null);
  const code = mintCode("secret", "cs");
  assert.equal(verifyMintedCode(code.replace(/-(....)-(.)(...)/, "-$1$2-$3"), "secret"), false);
  assert.equal(mailbox(" TEST@example.org", "s"), mailbox("test@example.org", "s"));
});

test("paid pass only, Stripe retry after delivery failure and event/session deduplication", async t => {
  Object.assign(process.env, { STRIPE_SECRET_KEY:"sk_test_fixture", KV_REST_API_URL:"https://kv.test",
    KV_REST_API_TOKEN:"fixture", RESEND_API_KEY:"test", PASS_EMAIL_FROM:"test@example.org" });
  const session = { id:"cs_test", mode:"payment", payment_status:"paid", livemode:false,
    metadata:{product:"research-pass"}, customer_email:"test@example.org" } as unknown as Stripe.Checkout.Session;
  assert.equal(paidPass(session), true);
  assert.equal(paidPass({...session, metadata:{}}), false);
  assert.equal(paidPass({...session, payment_status:"unpaid"}), false);
  assert.equal(paidPass({...session, livemode:true}), false);
  const db = new Map();
  let sent = 0;
  t.mock.method(global, "fetch", async (url:string, init:RequestInit) => {
    if (url.includes("resend.com")) {
      assert.equal(new Headers(init.headers).get("Idempotency-Key"), "pass/cs_test");
      return Response.json({}, {status: ++sent === 1 ? 500 : 200});
    }
    const [op,k,v] = JSON.parse(String(init.body));
    if (op === "SET") db.set(k,v);
    return Response.json({result:db.get(k) ?? null});
  });
  await assert.rejects(fulfil("a", session, "s"));
  assert.equal(db.has("pass:event:a"), false);
  for (const event of ["a","a","b"]) await fulfil(event, session, "s");
  assert.equal(sent, 2);
  assert.equal(db.get("pass:event:b"), "1");
});

test("a purchase fails closed without storage and unlocks exactly once with KV", async t => {
  const { POST } = await import("../app/api/pass/route");
  const { NextRequest } = await import("next/server");
  process.env.PASS_SECRET = "fixture";
  delete process.env.KV_REST_API_URL;
  delete process.env.UPSTASH_REDIS_REST_URL;
  const redeem = () => POST(new NextRequest("https://example.org/api/pass", {
    method:"POST", body:JSON.stringify({code:mintCode("fixture", "cs_test")}),
  }));
  process.env.BILLING_ENABLED = "false";
  assert.equal((await redeem()).status, 409);
  process.env.BILLING_ENABLED = "true";
  assert.equal((await redeem()).status, 503);
  process.env.KV_REST_API_URL = "https://kv.test";
  process.env.KV_REST_API_TOKEN = "test";
  let used = false;
  t.mock.method(global, "fetch", async (_:string, init:RequestInit) => {
    const args = JSON.parse(String(init.body));
    if (args[0] === "EVAL") return Response.json({ result:1 });
    assert.deepEqual(args.slice(2), ["1","NX"]);
    const result = used ? null : "OK";
    used = true;
    return Response.json({result});
  });
  const success = await redeem();
  assert.match(success.headers.get("set-cookie") ?? "", /ph_pass=.*HttpOnly/);
  assert.equal((await redeem()).status, 409);
});
