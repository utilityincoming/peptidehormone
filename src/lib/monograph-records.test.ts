import assert from "node:assert/strict";
import { test } from "node:test";
import { getHormone, HORMONES, hormoneFaq } from "./hormones";
import { halfLifeTier, monographClaims } from "./hormone-evidence";
import { hormoneLd } from "./jsonld";
import { regulatoryFor, regulatoryFaq } from "./regulatory";
import { staticComparePairs } from "./compare";

test("only explicit estimates get half-life claims and model inputs", () => {
  for (const h of HORMONES) {
    const claim = monographClaims(h).find(c => c.field === "half_life");
    assert.equal(!!claim, !!h.halfLife, h.slug);
    if (h.halfLifeMin) assert.ok(h.halfLife && h.halfLifeMin > 0, h.slug);
    assert.doesNotMatch(JSON.stringify(hormoneLd(h)), /The reported circulating half-life/);
  }
  assert.equal(halfLifeTier({ ...getHormone("insulin")!, slug: "new-entry" }), undefined);
  for (const slug of ["mgf", "igf-1-lr3", "survodutide", "amycretin", "lanreotide", "bpc-157"]) {
    const h = getHormone(slug)!;
    assert.ok(h.pkNote);
    assert.equal(halfLifeTier(h), undefined);
    assert.equal(h.halfLifeMin, undefined);
    assert.ok(hormoneFaq(h).some(f => f.a === h.pkNote));
    assert.doesNotMatch(JSON.stringify(hormoneLd(h)), /"name":"half-life"/);
  }
});

test("formulation and cohort limits survive in FAQ and structured data", () => {
  const t = getHormone("tesamorelin")!;
  const c = getHormone("cetrorelix")!;
  assert.equal(t.halfLifeMin, undefined);
  assert.match(t.pkNote!, /8 minutes for Egrifta SV and 11 minutes for Egrifta WR/);
  assert.equal(c.halfLifeMin, 300);
  assert.match(c.halfLife!, /0\.25 mg subcutaneous/);
  assert.match(c.pkNote!, /20\.6 hours.*62\.8 hours/);
  for (const h of [t, c]) {
    const graph = JSON.stringify(hormoneLd(h));
    assert.ok(graph.includes(h.pkNote!));
    for (const link of h.pkSources!) assert.ok(graph.includes(link.url));
  }
  const pairs = staticComparePairs();
  for (const [a, b] of [["tesamorelin", "ghrelin"], ["kisspeptin", "lh"]]) {
    assert.ok(pairs.some(([x, y]) => x === a && y === b));
  }
});

test("outcomes and sponsor figures carry the matching record", () => {
  for (const [slug, phrase, record] of [
    ["survodutide", "47%, 62% and 43%", "38847460"],
    ["survodutide", "14.9%", "38330987"],
    ["semaglutide", "SELECT", "37952131"],
    ["tirzepatide", "SURMOUNT-5", "NEJMoa2416394"],
    ["bpc-157", "16 of 17", "34324435"],
    ["eloralintide", "23.3%", "investor.lilly.com"],
    ["pt-141", "unknown", "dailymed.nlm.nih.gov"],
  ]) {
    const h = getHormone(slug)!;
    const index = h.facts.findIndex(f => f.includes(phrase));
    assert.ok(h.factSources[index]?.some(r => r.url.includes(record)), slug);
    assert.ok(JSON.stringify(hormoneLd(h)).includes(record), slug);
  }
});

test("FDA safety history stays separate from recommendations and approval", () => {
  for (const h of HORMONES) {
    const text = [regulatoryFaq(h)?.a, ...h.facts].join(" ");
    assert.doesNotMatch(text, /may not (lawfully )?be compounded|voted \d/i, h.slug);
  }
  assert.match(regulatoryFor("kisspeptin")!.source!.url, /fda.gov\/drugs\/human-drug-compounding/);
  assert.match(regulatoryFor("kisspeptin")!.basis, /specifically for compounded kisspeptin-10/);
});
