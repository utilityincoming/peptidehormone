import { clientIp, readBoundedJson } from "@/lib/rate-limit";
import { requestUpdates, confirmUpdates } from "@/lib/updates";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      !request.headers.get("content-type")?.startsWith("application/json")) {
    return new Response(null, {status:403});
  }
  const input = await readBoundedJson(request, 512);
  if (!input.ok) return new Response(null, {status:input.status});
  const {email, token} = (input.value ?? {}) as Record<string, unknown>;
  try {
    const status = typeof token === "string" ? await confirmUpdates(token)
      : typeof email === "string" ? await requestUpdates(email, clientIp(request)) : 400;
    return new Response(null, {status});
  } catch { return new Response(null, {status:503}); }
}
