import assert from "node:assert/strict";
import { test } from "node:test";
import { HORMONES } from "./hormones";
import { regulatoryFor } from "./regulatory";
import { pipelinePosition, readoutReason } from "./pipeline";

test("search counts alone cannot establish a trial phase", () => {
  for (const { slug } of HORMONES) {
    const { stage, group, note, matches } = pipelinePosition(slug);
    assert.ok(stage === null || [0, 4, 5].includes(stage), slug);
    if (stage === null || stage === 0) {
      assert.equal(group, matches === "unavailable" ? 2 : 1, slug);
      assert.ok(note.length, slug);
    }
    assert.doesNotMatch(readoutReason(slug), /unknown/i);
    if (regulatoryFor(slug)?.status === "approved") {
      assert.equal(pipelinePosition(slug, 3).stage, 5, slug);
    }
  }
  assert.equal(pipelinePosition("epitalon").group, 1);
  assert.equal(pipelinePosition("humanin").stage, 0);
  assert.equal(pipelinePosition("amycretin", 3).stage, 3);
});
