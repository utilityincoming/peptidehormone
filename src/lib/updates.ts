import { createHash, randomBytes } from "node:crypto";
import { emailConfig, emailEnabled } from "./email";
import { incrWindow, kv, storeConfig, storeEnabled } from "./store";

export function updatesEnabled() {
  return Boolean(process.env.RESEND_AUDIENCE_ID?.trim() && emailEnabled(emailConfig()) && storeEnabled(storeConfig()));
}

const digest = (text: string) => createHash("sha256").update(text).digest("hex");

async function resend(path: string, body: object) {
  const res = await fetch("https://api.resend.com/" + path, {
    method: "POST", signal: AbortSignal.timeout(8000),
    headers: { Authorization: "Bearer " + emailConfig().apiKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Email service unavailable");
}

export async function requestUpdates(email: string, ip: string) {
  if (!updatesEnabled()) return 503;
  const to = email.trim().toLowerCase();
  if (to.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(to)) return 400;
  if (await incrWindow("updates:ip:" + ip, 3600) > 10 ||
      await incrWindow("updates:email:" + digest(to), 3600) > 2) return 429;

  const token = randomBytes(32).toString("hex");
  const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://peptidehormone.com";
  // A fragment stays out of server logs. Link scanners cannot subscribe by GET.
  const link = new URL("/updates/confirm#" + token, origin);
  await kv("SET", "updates:pending:" + digest(token), to, "EX", 86400);
  await resend("emails", {
    from: emailConfig().from, to: [to], subject: "Confirm evidence updates from Peptide Hormone",
    text: `To receive occasional email about changes to evidence grades and regulatory status, open this link and select Confirm subscription within 24 hours.\n\n${link}\n\nIf you didn’t request this, ignore this email. You have not been subscribed.`,
  });
  return 202;
}

export async function confirmUpdates(token: string) {
  if (!updatesEnabled()) return 503;
  if (!/^[a-f0-9]{64}$/.test(token)) return 400;
  const key = "updates:pending:" + digest(token);
  const email = await kv("GETDEL", key);
  if (typeof email !== "string") return 410;
  const audience = encodeURIComponent(process.env.RESEND_AUDIENCE_ID!.trim());
  await resend(`audiences/${audience}/contacts`, { email, unsubscribed: false });
  return 200;
}
