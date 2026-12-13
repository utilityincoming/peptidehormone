// Minimal key-value store for the one thing that needs shared state across
// serverless instances: marking a minted Research Pass code as used.
//
// Speaks the Upstash Redis REST protocol over fetch — the API Vercel KV and
// Upstash both expose — so there is no client dependency. Configured by
// KV_REST_API_URL / KV_REST_API_TOKEN (Vercel KV's names) or
// UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN. Unset → storeEnabled()
// is false and callers decide how to degrade.

export interface StoreConfig {
  url?: string;
  token?: string;
}

export function storeConfig(env: Record<string, string | undefined> = process.env): StoreConfig {
  // Never send a token from one integration to another integration's URL.
  for (const [endpoint, credential] of [
    [env.KV_REST_API_URL, env.KV_REST_API_TOKEN],
    [env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN],
  ]) {
    const url = endpoint?.trim().replace(/\/+$/, "");
    const token = credential?.trim();
    if (url && token) return { url, token };
  }
  return {};
}

export function storeEnabled(cfg: StoreConfig): cfg is StoreConfig & { url: string; token: string } {
  return Boolean(cfg.url && cfg.token);
}

type Fetch = typeof fetch;

// Safe diagnostic codes only. Provider error bodies can contain credentials or data.
export class StoreError extends Error {
  constructor(readonly reason: "store_missing" | "store_auth" | "store_http" | "store_command" | "store_unreachable") {
    super(reason);
  }
}

async function command(cfg: StoreConfig, args: (string | number)[], f: Fetch): Promise<unknown> {
  if (!storeEnabled(cfg)) throw new StoreError("store_missing");
  const res = await f(cfg.url, {
    cache: "no-store", signal: AbortSignal.timeout(5000),
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  }).catch(() => { throw new StoreError("store_unreachable"); });
  if (res.status === 401 || res.status === 403) throw new StoreError("store_auth");
  if (!res.ok) throw new StoreError("store_http");
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error || data.result === undefined) throw new StoreError("store_command");
  return data.result;
}

/**
 * Atomically claim `key` for `ttlS` seconds. True if this call set it, false
 * if it already existed (SET NX). Throws if the store is unreachable.
 */
export async function claimOnce(
  key: string,
  ttlS: number,
  cfg: StoreConfig = storeConfig(),
  f: Fetch = fetch,
): Promise<boolean> {
  if (!storeEnabled(cfg)) throw new Error("store is not configured");
  const result = await command(cfg, ["SET", key, String(Date.now()), "NX", "EX", ttlS], f);
  return result === "OK";
}

/**
 * Increment a counter and start its TTL on the first hit. Returns the count
 * inside the window. Throws if the store is unreachable.
 */
export async function incrWindow(
  key: string,
  windowS: number,
  cfg: StoreConfig = storeConfig(),
  f: Fetch = fetch,
): Promise<number> {
  if (!storeEnabled(cfg)) throw new Error("store is not configured");
  const script =
    "local c = redis.call('INCR', KEYS[1]) if c == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end return c";
  const result = await command(cfg, ["EVAL", script, 1, key, windowS], f);
  const n = typeof result === "number" ? result : Number(result);
  if (!Number.isFinite(n)) throw new Error("store: bad counter");
  return n;
}

/** Redis REST commands with the same configuration and error handling as quotas. */
export function kv(...args: (string | number)[]) {
  return command(storeConfig(), args, fetch);
}
