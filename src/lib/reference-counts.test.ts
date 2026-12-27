import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { staticComparePairs } from "./compare";
import { FAMILIES } from "./families";
import { HORMONES } from "./hormones";
import { INSIGHTS, canonicalEssay } from "./insights";
import { referenceCounts, relatedEssayCount } from "./reference-counts";
import { TOOLS } from "./tools";

test("every essay page has one titled registry entry and a positive reading time", () => {
  const routes = readdirSync("src/app/insights", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
  assert.deepEqual(INSIGHTS.map((essay) => essay.slug).sort(), routes.sort());
  for (const essay of INSIGHTS) {
    assert.ok(essay.title.trim(), essay.slug);
    assert.ok(Number.isInteger(essay.readingMinutes) && essay.readingMinutes > 0, essay.slug);
  }
});

test("coverage counts each distinct reference destination once", () => {
  assert.equal(referenceCounts.essays + relatedEssayCount, INSIGHTS.length);
  const pairs = staticComparePairs().map(([a, b]) => [a, b].sort().join("/"));
  assert.deepEqual(referenceCounts, {
    molecules: new Set(HORMONES.map((h) => h.slug)).size,
    families: new Set(FAMILIES.map((f) => f.slug)).size,
    essays: new Set(INSIGHTS.map(canonicalEssay)).size,
    comparisons: new Set(pairs).size,
    tools: new Set(TOOLS.map((tool) => tool.href)).size,
  });
});
