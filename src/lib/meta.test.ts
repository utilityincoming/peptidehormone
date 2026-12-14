import { test } from "node:test";
import assert from "node:assert/strict";
import { hormoneMetaDescription } from "./aliases";
import { HORMONES } from "./hormones";
import { FAMILIES } from "./families";
import { composeMetaDescription } from "./meta";

const MECH =
  "CRH from the hypothalamus drives pituitary release of ACTH, which stimulates adrenal cortisol. Cortisol feeds back to restrain CRH and ACTH.";

test("short base is enriched toward the target length", () => {
  const d = composeMetaDescription("The apex of the HPA stress axis.", MECH);
  assert.ok(d.length > 120, `too short: ${d.length}`);
  assert.ok(d.length <= 158, `too long: ${d.length}`);
  assert.ok(d.startsWith("The apex of the HPA stress axis."));
});

test("stops at the first sentence that does not fit, including before an alias", () => {
  const suffix = " Also known as X.";
  const base = "A peptide.";
  const extra = "This sentence exceeds the remaining space. It fits.";
  assert.equal(composeMetaDescription(base, extra, { max: 42, suffix }), base + suffix);
  assert.equal(composeMetaDescription(base, "Measured at 2.5 hours. Unfinished"), "A peptide. Measured at 2.5 hours.");
});

test("catalog and family descriptions are complete, unique and within budget", () => {
  const descriptions = [
    ...HORMONES.map(hormoneMetaDescription),
    ...FAMILIES.map(f => composeMetaDescription(f.tagline, f.overview?.[0])),
  ];
  for (const description of descriptions) {
    assert.doesNotMatch(description, /…|\.\.\./);
    assert.match(description, /[.!?]$/);
    assert.ok(description.length <= 158, description);
  }
  assert.equal(new Set(descriptions).size, descriptions.length);
});

test("suffix (aliases) is reserved and never dropped or cut", () => {
  const suffix = " Also known as Ozempic, Wegovy, and Rybelsus.";
  const d = composeMetaDescription(
    "A long-acting GLP-1 receptor agonist engineered for once-weekly dosing.",
    "It resists DPP-4 degradation and is dosed once weekly by subcutaneous injection for glycemic control and weight management.",
    { suffix },
  );
  assert.ok(d.endsWith(suffix), "alias suffix must survive intact");
  assert.ok(d.length <= 158, `too long: ${d.length}`);
});

test("already-long base is returned untouched (plus suffix)", () => {
  const base =
    "A dual GIP and GLP-1 receptor agonist and the first of the co-agonists to reach the clinic, now studied well beyond glycemic control for metabolic disease.";
  const d = composeMetaDescription(base, MECH);
  assert.equal(d, base);
});

test("no extra prose leaves base unchanged", () => {
  assert.equal(composeMetaDescription("Just a stub.", undefined), "Just a stub.");
});
