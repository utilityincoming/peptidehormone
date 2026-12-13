import { randomBytes } from "node:crypto";
import { answerTTL, authenticAnswer } from "@/lib/shared-answer";
import { kv } from "@/lib/store";
import { clientIp, rateLimited, readBoundedJson } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const secret = process.env.PASS_SECRET?.trim();
  if (!secret) return new Response(null, {status: 503});
  const body = await readBoundedJson(request, 48000);
  if (!body.ok) return new Response(null, {status: body.status});
  const { content, proof } = (body.value ?? {}) as Record<string, unknown>;
  if (typeof content !== "string" || typeof proof !== "string" || !authenticAnswer(content, proof, secret)) {
    return new Response(null, {status: 403});
  }
  try {
    if (await rateLimited("answers", clientIp(request), 10, 60000)) return new Response(null, {status: 429});
    const id = randomBytes(18).toString("hex");
    await kv("SET", "answer:" + id, content, "EX", answerTTL);
    return Response.json({ path: "/research/answers/" + id });
  } catch { return new Response(null, {status: 503}); }
}
