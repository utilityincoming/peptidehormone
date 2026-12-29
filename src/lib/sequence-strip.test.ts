import assert from "node:assert/strict";
import test from "node:test";
import { SEQUENCES, sequenceFor } from "./sequences";
import { sequenceStrip } from "./sequence-strip";
import { familyIndex } from "./family-index";
import { FAMILIES } from "./families";

test("family ordinals follow the directory and omit unknown slugs", () => {
  assert.equal(familyIndex("unknown"), undefined);
  FAMILIES.forEach(({ slug }, index) => {
    assert.deepEqual(familyIndex(slug), {
      index, number: String(index + 1).padStart(2, "0"), total: FAMILIES.length,
    });
  });
});

test("the card counts recorded positions in each chain and never fills missing data", () => {
  assert.equal(sequenceStrip(undefined), undefined);
  assert.deepEqual(sequenceStrip(sequenceFor("insulin"))?.rows.map(r => [r.id, r.count]), [["A", 21], ["B", 30]]);
  for (const sequence of SEQUENCES) {
    const strip = sequenceStrip(sequence);
    assert.ok(strip, sequence.slug);
    assert.equal(strip.form, sequence.form);
    const lengths = sequence.chains?.map(c => c.residues.length) ?? [sequence.residues?.length];
    assert.deepEqual(strip.rows.map(r => r.ticks.split("M").length - 1), lengths, sequence.slug);
    assert.ok(strip.rows.every(r => r.width > 0 && r.width <= 600));
  }
});
