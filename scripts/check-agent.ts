// Exercise the same store operation as GET /api/pass with a fresh ID.
// No reservation, model call, payment or user session is created.
import { randomUUID } from "node:crypto";
import { loadEnvConfig } from "@next/env";
import { admission, SESSION_LIMIT } from "../src/lib/agent-limits";
import { StoreError, storeConfig, storeEnabled } from "../src/lib/store";

async function main() {
  loadEnvConfig(process.cwd());
  const env = process.env;
  const problems: string[] = [];
  if (!env.PASS_SECRET?.trim()) problems.push("Missing PASS_SECRET. Keep any existing signing key stable.");
  if (![env.VENICE_API_KEY, env.ANTHROPIC_API_KEY].some(key => key?.trim() && !key.endsWith("..."))) {
    problems.push("Configure an existing model provider.");
  }
  if (!storeEnabled(storeConfig())) {
    problems.push(env.AGENT_STORE === "postgres" ? "Missing DATABASE_URL." : "Missing a complete KV_REST_API_URL + KV_REST_API_TOKEN or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN pair.");
  } else {
    try {
      const {code, status} = await admission(randomUUID(), randomUUID(), SESSION_LIMIT, "status");
      if (code !== "status" || status.remaining !== SESSION_LIMIT) throw new Error();
      console.log(storeConfig().database ? "Postgres session check passed." : "Redis session check passed.");
    } catch (error) {
      problems.push(error instanceof StoreError ? error.reason : "session_read_failed");
    }
  }
  if (problems.length) {
    for (const message of problems) console.error(message);
    process.exitCode = 1;
  } else {
    console.log("Session prerequisites found. Provider keys were not live-tested.");
  }
}
void main();
