import { createHmac, timingSafeEqual } from "node:crypto";

export const answerTTL = 7 * 86400;

// A user may only publish an unmodified answer that the agent actually returned.
export function answerProof(content: string, secret: string, now = Date.now()) {
  const signature = createHmac("sha256", secret).update(`answer:${now}:${content}`).digest("base64url");
  return now + "." + signature;
}

export function authenticAnswer(content: string, proof: string, secret: string) {
  const issued = Number(proof.split(".")[0]);
  const age = Date.now() - issued;
  if (!Number.isFinite(age) || age < 0 || age > 86400000) return false;
  const expected = Buffer.from(answerProof(content, secret, issued));
  const actual = Buffer.from(proof);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
