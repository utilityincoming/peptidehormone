import { billingEnabled } from "@/lib/billing";
import { livePrice, priceId, site } from "@/lib/checkout";
import { cookieHeader, passConfig, receiptToken } from "@/lib/pass";
import { storeEnabled, storeConfig } from "@/lib/store";
import Stripe from "stripe";
import { stripe, keyModeMismatch } from "@/lib/stripe";
import { clientIp, rateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!billingEnabled()) return Response.json({ error: "Research Pass is not yet on sale." }, { status: 404 });
  const { secret } = passConfig();
  const key = process.env.STRIPE_SECRET_KEY;
  const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!key || !pk || !secret || !storeEnabled(storeConfig()) || !process.env.STRIPE_WEBHOOK_SECRET) {
    return Response.json({ error: "Checkout is temporarily unavailable." }, { status: 503 });
  }
  const mismatch = keyModeMismatch(pk, key);
  const priceError = "Check STRIPE_PRICE_ID. Use an active one-time Price from the same account and mode (" +
    (key.startsWith("sk_test_") ? "test" : "live") + ") as your Stripe keys.";
  if (mismatch || (key.startsWith("sk_test_") && priceId === livePrice)) {
    return Response.json({ error: mismatch || priceError }, { status: 503 });
  }
  try {
    if (await rateLimited("checkout", clientIp(request), 10, 60000)) {
      return Response.json({ error: "Please wait a minute and try again." }, { status: 429 });
    }
    const session = await stripe().checkout.sessions.create({
      ui_mode: "form",
      mode: "payment",
      return_url: site + "/research/pass/success",
      metadata: { product: "research-pass" },
      billing_address_collection: "auto",
      phone_number_collection: { enabled: false },
      automatic_tax: { enabled: false },
      submit_type: "auto",
      integration_identifier: "custom_embedded_web_0001",
      line_items: [{ price: priceId, quantity: 1 }],
    });
    return Response.json({ client_secret: session.client_secret, publishableKey: pk }, {
      headers: { "Set-Cookie": cookieHeader("ph_receipt", receiptToken(session.id, secret), 3600), "Cache-Control": "no-store" },
    });
  } catch (err) {
    const e = err as Partial<Stripe.errors.StripeError>;
    const price = e.code === "resource_missing" || e.param?.includes("price");
    return Response.json({ error: price ? priceError : "Could not start checkout. Please try later." }, { status: 502 });
  }
}
