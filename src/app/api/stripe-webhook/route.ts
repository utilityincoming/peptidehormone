import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { passConfig } from "@/lib/pass";
import { paidPass, fulfil } from "@/lib/checkout";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  const raw = await request.text();

  if (!secret) {
    console.error("STRIPE_WEBHOOK_SECRET is unset; refusing the webhook.");
    return new Response("Webhook secret is not configured", { status: 500 });
  }
  if (!signature) return new Response("Missing signature", { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe().webhooks.constructEvent(raw, signature, secret);
  } catch {
    return new Response("Bad signature", { status: 400 });
  }

  if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded")
      && paidPass(event.data.object)) {
    const { secret } = passConfig();
    if (!secret) return new Response(null, { status: 503 });
    try {
      await fulfil(event.id, event.data.object, secret);
    } catch {
      console.error("[pass] Fulfilment unavailable. Retry webhook", event.id);
      return new Response(null, { status: 503 });
    }
  }
  return new Response(null);
}
