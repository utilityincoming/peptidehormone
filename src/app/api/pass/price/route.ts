import { billingEnabled } from "@/lib/billing";
import { stripe } from "@/lib/stripe";

export async function GET() {
  if (!billingEnabled()) return Response.json({price:null}, {headers:{"Cache-Control":"no-store"}});
  try {
    const price = await stripe().prices.retrieve(process.env.STRIPE_PRICE_ID?.trim() || "price_1ULVcYCzcXl8qKy3Sn3oKwy9");
    if (price.active && price.type === "one_time" && price.unit_amount !== null) {
      const formatter = new Intl.NumberFormat("en-US", {style:"currency", currency:price.currency});
      const digits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
      return Response.json({ price: formatter.format(price.unit_amount / (10 ** digits)) },
        {headers: {"Cache-Control":"public, s-maxage=300"}});
    }
  } catch { /* Keep redemption available without a configured Stripe account. */ }
  return Response.json({price:null});
}
