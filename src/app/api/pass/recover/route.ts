import { after } from "next/server";
import { emailEnabled, emailConfig } from "@/lib/email";
import { deliver, mailbox } from "@/lib/checkout";
import { passConfig, mintCode } from "@/lib/pass";
import { clientIp, readBoundedJson } from "@/lib/rate-limit";
import { kv, incrWindow } from "@/lib/store";

export async function POST(request: Request) {
  const { secret } = passConfig();
  if (!secret || !emailEnabled(emailConfig())) return new Response(null, { status: 503 });
  const body = await readBoundedJson(request, 512);
  const email = body.ok && (body.value as { email?: unknown } | null)?.email;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) {
    return new Response(null, { status: 400 });
  }
  const buyer = mailbox(email, secret);
  try {
    if (await incrWindow("recover:ip:" + clientIp(request), 3600) > 10 ||
        await incrWindow("recover:email:" + buyer, 3600) > 3) {
      return new Response(null, { status: 429 });
    }
  } catch {
    return new Response(null, { status: 503 });
  }
  // Keep the response and its timing independent of purchase history.
  after(async () => {
    try {
      const id = await kv("GET", "pass:buyer:" + buyer);
      if (typeof id === "string" && !await kv("GET", "pass:redeemed:" + mintCode(secret, id))) {
        await deliver(email, id, secret);
      }
    } catch { console.error("[pass] Recovery failed"); }
  });
  return new Response(null, { status: 202 });
}
