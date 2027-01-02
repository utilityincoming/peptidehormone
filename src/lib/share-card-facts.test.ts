import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { exampleShareCardFacts, shareCardFacts, SHARE_CARD_SLUGS } from "./share-card-facts";
import { halfLifeWidgetMolecules } from "./half-life-widget";
import { RESEARCH_PROMPTS } from "./research-prompts";
import { HORMONES } from "./hormones";

test("share-card facts come from the catalog record", () => {
  const sema = shareCardFacts("semaglutide");
  assert.equal(sema.half_life, "~7 days (~165 h)");
  assert.equal(sema.evidence_tier, "Established");
  assert.equal(sema.citation.label, "Ozempic §12.3");
  assert.equal(sema.route, "Subcutaneous");

  const bpc = shareCardFacts("bpc-157");
  assert.equal(bpc.half_life, null);
  assert.equal(bpc.evidence_tier, "Preclinical");
  assert.match(bpc.citation.url, /pubmed\.ncbi\.nlm\.nih\.gov/);
  assert.equal(bpc.route, undefined);
});

test("example share-card JSON matches the live catalog", () => {
  const recorded = JSON.parse(readFileSync("distribution/examples.json", "utf8"));
  assert.deepEqual(recorded, exampleShareCardFacts());
  assert.deepEqual(recorded.map((row: { slug: string }) => row.slug), [...SHARE_CARD_SLUGS]);
  const catalog = JSON.parse(readFileSync("distribution/catalog-facts.json", "utf8"));
  assert.equal(catalog.length, HORMONES.length);
  assert.deepEqual(catalog.find((row: { slug: string }) => row.slug === "semaglutide"), shareCardFacts("semaglutide"));
});

test("widget rows cover the catalog and leave missing half-lives empty", () => {
  const rows = halfLifeWidgetMolecules();
  assert.equal(rows.length, HORMONES.length);
  const bpc = rows.find((row) => row.slug === "bpc-157")!;
  assert.equal(bpc.halfLife, null);
  assert.equal(bpc.minutes, null);
  const oxytocin = rows.find((row) => row.slug === "oxytocin")!;
  assert.equal(oxytocin.halfLife, "~1–6 min");
  assert.equal(oxytocin.minutes, 3);
});

test("research prompts stay checkable and name a catalog destination", () => {
  assert.equal(RESEARCH_PROMPTS.length, 10);
  for (const prompt of RESEARCH_PROMPTS) {
    assert.ok(prompt.question.endsWith("?") || prompt.question.endsWith("."));
    assert.ok(prompt.monograph?.href.startsWith("/"));
    assert.doesNotMatch(prompt.question, /!|free|try the agent/i);
  }
});
