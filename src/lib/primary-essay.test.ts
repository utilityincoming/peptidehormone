import assert from "node:assert/strict";
import { test } from "node:test";
import { INSIGHTS, INDEX_ESSAYS, canonicalEssay, PRIMARY_ESSAY, alsoOnFor, insightsForHormone, primaryEssayFor } from "./insights";
import { getHormone } from "./hormones";
import { getFamily } from "./families";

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

test("every secondary essay has one indexed destination and a link back", () => {
  for (const post of INSIGHTS) {
    assert.ok(getFamily(post.family), post.slug);
    assert.ok(post.summary.trim().split(/\s+/).length <= 22, post.slug);
    assert.doesNotMatch(post.summary, /\bcan\b/i, post.slug);
    assert.doesNotMatch(post.dek, /\bcan\b/i, post.slug);
    assert.match(post.published, /^\d{4}-\d{2}-\d{2}$/);
    const canonical = canonicalEssay(post);
    assert.ok(INDEX_ESSAYS.some((p) => p.slug === canonical), post.slug);
    if (post.slug !== canonical) {
      assert.ok(alsoOnFor(canonical).some((g) => g.essays.includes(post)), post.slug);
    }
  }
});
