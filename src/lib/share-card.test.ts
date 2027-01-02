import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { allShareCardFacts, shareCardFacts } from "./share-card-facts";
import { LINKEDIN_LIMIT, X_LIMIT, shareCard } from "./share-card";

test("share cards keep catalog facts and stay within platform limits", () => {
  const sema = shareCard(shareCardFacts("semaglutide"), "x");
  assert.match(sema.card, /~7 days \(~165 h\)/);
  assert.match(sema.card, /Ozempic §12.3/);
  assert.ok(sema.character_count <= X_LIMIT);

  const bpc = shareCard(shareCardFacts("bpc-157"), "linkedin");
  assert.match(bpc.card, /Not established in the catalog/);
  assert.match(bpc.alt_text, /Catalog half-life is not established/);
  assert.doesNotMatch(bpc.card, /Half-life: ~?\d/);
  assert.ok(bpc.character_count <= LINKEDIN_LIMIT);
});

test("every catalog record produces X and LinkedIn cards", () => {
  for (const facts of allShareCardFacts()) {
    for (const platform of ["x", "linkedin"] as const) {
      const card = shareCard(facts, platform);
      assert.ok(card.character_count <= card.character_limit, facts.slug);
      assert.equal(card.character_count, [...card.card].length);
    }
  }
});

test("TypeScript share cards match the Python renderer", () => {
  const facts = allShareCardFacts();
  for (const platform of ["x", "linkedin"] as const) {
    const python = JSON.parse(execFileSync(
      "python3",
      ["distribution/share_card.py", "distribution/catalog-facts.json", "--platform", platform],
      { encoding: "utf8" },
    )) as { card: string; alt_text: string; character_count: number }[];
    assert.equal(python.length, facts.length);
    facts.forEach((row, index) => {
      const card = shareCard(row, platform);
      assert.equal(card.card, python[index].card, row.slug);
      assert.equal(card.alt_text, python[index].alt_text, row.slug);
      assert.equal(card.character_count, python[index].character_count, row.slug);
    });
  }
});
