import { createHmac } from "node:crypto";
import type Stripe from "stripe";
import { mintCode, PASS_MAX_AGE_S } from "./pass";
import { kv } from "./store";
import { sendPassEmail } from "./email";

export const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://peptidehormone.com";
export const livePrice = "price_1ULVcYCzcXl8qKy3Sn3oKwy9";
export const priceId = process.env.STRIPE_PRICE_ID?.trim() || livePrice;

export function paidPass(session: Stripe.Checkout.Session) {
  return session.mode === "payment" && session.payment_status === "paid" &&
    session.metadata?.product === "research-pass" &&
    session.livemode === process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_");
}

export function mailbox(email: string, secret: string) {
  return createHmac("sha256", secret).update("email:" + email.trim().toLowerCase()).digest("hex");
}

export function deliver(to: string, id: string, secret: string, deliveryId?: string) {
  return sendPassEmail({ to, code: mintCode(secret, id), researchUrl: site + "/research", deliveryId });
}

// Commit the event only after durable recovery and delivery. Concurrent retries
// share a Resend idempotency key, including the second async event for a session.
export async function fulfil(eventId: string, session: Stripe.Checkout.Session, secret: string) {
  const eventKey = "pass:event:" + eventId;
  const orderKey = "pass:order:" + session.id;
  if (await kv("GET", eventKey)) return;
  if (!await kv("GET", orderKey)) {
    const email = session.customer_details?.email || session.customer_email;
    const buyer = email && mailbox(email, secret);
    if (buyer) {
      await kv("SET", "pass:buyer:" + buyer, session.id, "EX", PASS_MAX_AGE_S);
      const result = await deliver(email, session.id, secret, "pass/" + session.id);
      if (!result.sent) console.warn("[pass] Email disabled. Use checkout receipt or recovery.");
    } else console.warn("[pass] No checkout email. Use checkout receipt.");
    await kv("SET", orderKey, JSON.stringify({ buyer, payment: session.payment_intent }), "EX", PASS_MAX_AGE_S);
  }
  await kv("SET", eventKey, "1", "EX", PASS_MAX_AGE_S);
}
