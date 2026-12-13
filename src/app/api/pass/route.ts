import { randomBytes } from "node:crypto";
import { admission, ipHash, issueSession, SESSION_COOKIE, SESSION_LIMIT, SESSION_SECONDS } from "@/lib/agent-limits";
import { billingEnabled } from "@/lib/billing";
import { NextRequest } from "next/server";
import {
  PASS_COOKIE,
  PASS_MAX_AGE_S,
  cookieHeader,
  hasPass,
  issuePass,
  meteringEnabled,
  normaliseCode,
  passConfig,
  redeemCode,
  verifyMintedCode,
} from "@/lib/pass";
import { clientIp, rateLimited } from "@/lib/rate-limit";
import { kv, StoreError } from "@/lib/store";

// Research Pass status + redemption. See src/lib/pass.ts for the model.
//
//   GET  → { enabled, pass, remaining, limit, checkoutUrl }
//   POST { code } → sets the pass cookie on a valid code
//
// Minted (purchased) codes are single-use: redemption atomically claims the
// code in the KV store, so a second device gets "already used". Static
// PASS_CODES are admin codes and stay reusable.

export const dynamic = "force-dynamic";

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

const missingConfigSalt = randomBytes(32).toString("hex");

export async function GET(request: NextRequest) {
  const cfg = passConfig();
  const empty = { enabled: false, pass: false, remaining: null, limit: null, checkoutUrl: null };
  const headers = new Headers({ "Cache-Control": "private, no-store" });
  const hash = ipHash(clientIp(request), cfg.secret || missingConfigSalt);
  const unavailable = (reason: string) => {
    console.warn(JSON.stringify({ route: "/api/pass", reason, ipHash: hash }));
    return Response.json(empty, { headers, status: 503 });
  };
  if (!meteringEnabled(cfg)) return unavailable("signing_key_missing");
  const session = issueSession(cfg.secret, request.cookies.get(SESSION_COOKIE)?.value);
  const paid = hasPass(request.cookies.get(PASS_COOKIE)?.value, cfg.secret);
  const billing = billingEnabled();
  const limit = billing && paid ? 0 : billing ? Math.max(1, cfg.freeDaily) : SESSION_LIMIT;
  try {
    const { status } = await admission(session.id, hash, limit, "status");
    headers.set("Set-Cookie", cookieHeader(SESSION_COOKIE, session.cookie, SESSION_SECONDS));
    return Response.json({ enabled: true, pass: billing && paid, billing, ...status,
      token: session.token, checkoutUrl: billing ? cfg.checkoutUrl ?? null : null }, { headers });
  } catch (error) {
    return unavailable(error instanceof StoreError ? error.reason : "session_read_failed");
  }
}

export async function POST(request: NextRequest) {
  const cfg = passConfig();
  if (!billingEnabled()) return Response.json({error:"Keep your code until passes are active."}, {status:409});
  if (!meteringEnabled(cfg)) {
    return Response.json({ error: "Passes are not enabled on this deployment." }, { status: 404 });
  }
  if (!sameOrigin(request)) {
    return Response.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }
  const ip = clientIp(request);
  try {
    if (await rateLimited("pass", ip, 10, 600000)) {
      return Response.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
    }
  } catch {
    return Response.json({ error: "Verification unavailable. Please try again later." }, { status: 503 });
  }

  let code: unknown;
  try {
    code = (await request.json())?.code;
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }
  if (typeof code !== "string" || code.length > 64 || !redeemCode(code, cfg)) {
    return Response.json({ error: "That code isn't valid." }, { status: 400 });
  }

  if (verifyMintedCode(code, cfg.secret)) {
    try {
      // Minted signatures do not expire, so neither may the claim.
      const fresh = await kv("SET", "pass:redeemed:" + normaliseCode(code), "1", "NX");
      if (fresh !== "OK") {
        return Response.json({ error: "That code has already been used." }, { status: 409 });
      }
    } catch {
      return Response.json({ error: "Couldn't verify the code right now. Please try again." }, { status: 503 });
    }
  }

  const headers = new Headers();
  headers.append("Set-Cookie", cookieHeader(PASS_COOKIE, issuePass(cfg.secret), PASS_MAX_AGE_S));
  return Response.json({ ok: true, pass: true }, { headers });
}
