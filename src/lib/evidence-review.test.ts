import assert from "node:assert/strict";
import { test } from "node:test";
import { LIVE_EVIDENCE } from "./evidence-live";
import { reviewEvidence } from "./evidence-review";

const sample = { ...LIVE_EVIDENCE.insulin, papers: { total: 20, recent: 0, recentSince: 2022 } };
const snapshot = { insulin: sample };
const changed = (total: number) => ({ insulin: { ...sample, papers: { ...sample.papers, total } } });

test("review distinguishes new coverage, term changes and unusual movements", () => {
  const check = (total: number) => reviewEvidence(snapshot, changed(total), ["insulin"]);
  assert.deepEqual(check(24), []);
  for (const n of [0, 15, 25]) assert.match(check(n)[0], /papers 20 →/);
  assert.match(reviewEvidence(changed(0), changed(1), ["insulin"])[0], /papers 0 → 1/);
  assert.match(reviewEvidence({}, snapshot, ["insulin"])[0], /new coverage/);
  const renamed = { insulin: { ...sample, terms: ["new"] } };
  assert.match(reviewEvidence(snapshot, renamed, ["insulin"])[0], /terms changed/);
});

test("incomplete and inconsistent snapshots fail validation", () => {
  assert.throws(() => reviewEvidence(snapshot, {}, ["insulin"]), /Missing/);
  assert.throws(() => reviewEvidence(snapshot, changed(-1), ["insulin"]), /Invalid/);
  assert.throws(() => reviewEvidence(snapshot, changed(NaN), ["insulin"]), /Invalid/);
  const invalid = { insulin: { ...sample, trials: { ...sample.trials, total: 0, recruiting: 1 } } };
  assert.throws(() => reviewEvidence(snapshot, invalid, ["insulin"]), /Inconsistent/);
});

test("published counts are consistent and exclude the ambiguous ELA abbreviation", () => {
  assert.deepEqual(reviewEvidence(LIVE_EVIDENCE, LIVE_EVIDENCE, Object.keys(LIVE_EVIDENCE)), []);
  assert.ok(!LIVE_EVIDENCE.elabela.terms.includes("ELA"));
});

test("registry counts must reconcile and links must use the correct study type and molecule", () => {
  const registry = { ...sample.registry, all: sample.registry.all + 1 };
  assert.throws(() => reviewEvidence(snapshot, { insulin: { ...sample, registry } }, ["insulin"]), /Inconsistent/);
  for (const trials of [sample.urls.observational, LIVE_EVIDENCE.apelin.urls.trials]) {
    const urls = { ...sample.urls, trials };
    assert.throws(() => reviewEvidence(snapshot, { insulin: { ...sample, urls } }, ["insulin"]), /filter/);
  }
});

test("a PubMed query change triggers review even at identical totals", () => {
  const urls = { ...sample.urls, papers: "https://pubmed.ncbi.nlm.nih.gov/?term=insulin" };
  const flags = reviewEvidence(snapshot, { insulin: { ...sample, urls } }, ["insulin"]);
  assert.match(flags[0], /PubMed query changed/);
});
