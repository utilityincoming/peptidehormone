import assert from "node:assert/strict";
import { test } from "node:test";
import { INSIGHTS, PRIMARY_ESSAY, alsoOnFor, insightsForHormone, primaryEssayFor } from "./insights";
import { getHormone } from "./hormones";

test("each designated primary essay exists and treats its molecule", () => {
  for (const [molecule, essay] of Object.entries(PRIMARY_ESSAY)) {
    assert.ok(getHormone(molecule), molecule);
    const piece = INSIGHTS.find((i) => i.slug === essay);
    assert.ok(piece?.hormones?.includes(molecule), `${molecule} → ${essay}`);
  }
});

test("a molecule's primary essay leads its deep-dive list", () => {
  for (const molecule of new Set(INSIGHTS.flatMap((i) => i.hormones ?? []))) {
    assert.equal(insightsForHormone(molecule)[0]?.slug, primaryEssayFor(molecule), molecule);
  }
});

test("an essay's Also-on line never links to itself", () => {
  for (const i of INSIGHTS) {
    for (const g of alsoOnFor(i.slug)) assert.ok(g.essays.every((e) => e.slug !== i.slug), i.slug);
  }
});
