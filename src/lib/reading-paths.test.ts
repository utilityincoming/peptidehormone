import assert from "node:assert/strict";
import test from "node:test";
import { INDEX_ESSAYS } from "./insights";
import { readingPaths, readingStepFor } from "./reading-paths";

test("each reading path has a unique name and three exclusive indexed essays", () => {
  const assigned = new Set<string>();
  assert.deepEqual(readingPaths.slice(0, 3).map(p => p.name), [
    "Evidence interpretation", "Clinical trials", "Peptide engineering",
  ]);
  assert.equal(new Set(readingPaths.map(p => p.name)).size, readingPaths.length);
  for (const path of readingPaths) {
    assert.equal(path.essays.length, 3);
    for (const [i, post] of path.essays.entries()) {
      assert.ok(INDEX_ESSAYS.includes(post));
      assert.ok(!assigned.has(post.slug), post.slug);
      assigned.add(post.slug);
      const step = readingStepFor(post.slug);
      assert.ok(step && step.name === path.name);
      assert.equal(step.end, i === path.essays.length - 1);
      if (step.end) {
        assert.match(step.followUp.href, /^\/[a-z]/);
        assert.ok(step.followUp.title.trim());
      }
      if (!step.end) {
        assert.equal(step.post, path.essays[i + 1]);
        assert.ok(step.bridge.trim());
      }
    }
  }
  for (const post of INDEX_ESSAYS.filter(p => !assigned.has(p.slug))) {
    assert.equal(readingStepFor(post.slug), undefined);
  }
});
