import assert from "node:assert/strict";
import { test } from "node:test";
import { fetchOne, fetchPapers, pubmedQuery } from "./fetch-evidence.mjs";

const molecule = { slug: "example", name: "Example" };

test("study types partition registry hits and every phase and recruiting query is interventional", async (t) => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async url => {
    const { hostname, searchParams } = new URL(url);
    if (hostname !== "clinicaltrials.gov") return Response.json({ esearchresult: { count: "1" } });
    requests.push(searchParams);
    const filter = searchParams.get("aggFilters");
    const totalCount = { "studyType:int": 7, "studyType:obs": 2, "studyType:exp": 1 };
    if (!filter) return Response.json({ totalCount: 10 });
    if (searchParams.has("filter.overallStatus") || filter.includes("phase:")) return Response.json({ totalCount: 3 });
    return Response.json({ totalCount: totalCount[filter] });
  });
  const row = await fetchOne(molecule, {});
  assert.deepEqual(row.registry, { all: 10, observational: 2, expandedAccess: 1 });
  assert.equal(row.trials.total, 7);
  assert.equal(row.trials.recruiting, 3);
  assert.deepEqual(requests.filter(q => q.get("aggFilters")?.includes("phase:")).map(q => q.get("aggFilters")),
    [1, 2, 3, 4].map(n => `studyType:int,phase:${n}`));
  assert.equal(requests.find(q => q.get("filter.overallStatus") === "RECRUITING")?.get("aggFilters"), "studyType:int");
  for (const field of ["trials", "observational", "expandedAccess"]) {
    const link = new URL(row.urls[field]).searchParams;
    assert.ok(requests.some(q => q.get("query.intr") === link.get("intr") && q.get("aggFilters") === link.get("aggFilters")));
  }
});

test("an unmatched study type stops the refresh", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ totalCount: 1 }));
  await assert.rejects(fetchOne(molecule, {}), /do not reconcile/);
});

test("the recent count and PubMed link use the same scoped search as the total", async t => {
  const queries = [];
  t.mock.method(globalThis, "fetch", async url => {
    queries.push(new URL(url).searchParams.get("term"));
    return Response.json({ esearchresult: { count: "12" } });
  });
  const { url, papers } = await fetchPapers("cck", ["Cholecystokinin", "CCK"]);
  const query = new URL(url).searchParams.get("term");
  assert.match(query, /"Cholecystokinin"\[tiab\] OR \("CCK"\[tiab\] AND /);
  assert.deepEqual(queries, [query, `(${query}) AND ${papers.recentSince}:3000[dp]`]);
});

test("PubMed-specific rules preserve registry terms and published links", async () => {
  const { LIVE_EVIDENCE } = await import("../src/lib/evidence-live.ts");
  for (const [slug, row] of Object.entries(LIVE_EVIDENCE)) {
    const terms = [...row.terms];
    const query = pubmedQuery(slug, terms);
    assert.deepEqual(terms, row.terms);
    assert.equal(new URL(row.urls.papers).searchParams.get("term"), query, slug);
  }
  assert.match(pubmedQuery("vasopressin", []), /"vasopressin"\[tiab\] OR "antidiuretic hormone"\[tiab\]/);
  assert.doesNotMatch(pubmedQuery("retatrutide", ["GLP-3"]), /GLP-3/);
});
