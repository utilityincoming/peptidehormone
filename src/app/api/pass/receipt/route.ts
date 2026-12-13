import { NextRequest } from "next/server";
import { passConfig, receiptId, mintCode } from "@/lib/pass";
import { paidPass } from "@/lib/checkout";
import { stripe } from "@/lib/stripe";

export async function GET(request: NextRequest) {
  const { secret } = passConfig();
  const id = secret && receiptId(request.cookies.get("ph_receipt")?.value, secret);
  if (!secret || !id) return new Response(null, { status: 404 });
  try {
    const session = await stripe().checkout.sessions.retrieve(id);
    return Response.json({ code: paidPass(session) ? mintCode(secret, id) : null },
      { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return new Response(null, { status: 503 });
  }
}
