import { test } from "node:test";
import assert from "node:assert/strict";
import { answerProof, authenticAnswer } from "./shared-answer";

test("only the signed answer can be published within a day", () => {
  const proof = answerProof("trial", "secret");
  assert.ok(authenticAnswer("trial", proof, "secret"));
  assert.ok(!authenticAnswer("edited", proof, "secret"));
  assert.ok(!authenticAnswer("trial", proof, "wrong"));
  assert.ok(!authenticAnswer("trial", answerProof("trial", "secret", Date.now()-86400001), "secret"));
});
