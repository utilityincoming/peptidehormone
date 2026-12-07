import assert from "node:assert/strict";
import { test } from "node:test";
import { sourcedSlugs } from "./affiliate";
import { HORMONES } from "./hormones";

test("each editorial surface has its own copy within its word budget", () => {
  const listed = new Set(sourcedSlugs());
  const sentences = new Intl.Segmenter("en", { granularity: "sentence" });
  for (const h of HORMONES) {
    assert.ok(h.card?.trim() && h.lead?.trim(), h.slug);
    assert.ok(h.card.split(/\s+/).length <= 14, h.slug);
    assert.equal([...sentences.segment(h.lead)].length, 1, h.slug);
    assert.notEqual(h.card, h.lead, h.slug);
    if (listed.has(h.slug)) {
      assert.ok(h.availability?.trim(), h.slug);
      assert.ok(h.availability!.split(/\s+/).length <= 18, h.slug);
      assert.equal(new Set([h.card, h.availability, h.lead]).size, 3, h.slug);
    }
  }
});
