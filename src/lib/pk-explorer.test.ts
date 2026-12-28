import { test } from "node:test";
import assert from "node:assert/strict";
import { pkCsv, pkRows } from "./pk-explorer";
import { HORMONES } from "./hormones";

test("PK ranges preserve reported forms, source limits and units", () => {
  const row = (slug:string) => pkRows.find(r=>r.slug===slug)!;
  assert.equal(pkRows.length,HORMONES.length);
  assert.deepEqual(row("cagrilintide").times,[9540,11700]);
  assert.deepEqual(row("tesamorelin").times,[]);
  assert.deepEqual(row("alpha-msh").times,[]);
  assert.equal(row("aod-9604").species,"Pig");
  assert.equal(row("aod-9604").basis,"Unavailable");
  for(const r of pkRows) {
    if(r.times.length) assert.ok(r.times[0]>=1 && r.times[0]<=r.times[1] && r.times[1]<=100000);
    if(["Human study","Sponsor poster","Product label"].includes(r.basis)) assert.ok(r.sources.length);
  }
  assert.equal(pkCsv().trim().split("\r\n").length,pkRows.length+1);
});

test("human study context never promotes an unmatched catalog range", () => {
  const row = (slug: string) => pkRows.find(r => r.slug === slug)!;
  for (const slug of ["amylin", "growth-hormone", "pth", "hcg"]) {
    assert.equal(row(slug).basis, "Estimate with study context");
    assert.ok(row(slug).sources.length && row(slug).note);
  }
  assert.equal(row("secretin").basis, "Human study");
  assert.equal(row("leuprolide").route, "Intravenous");
  assert.equal(row("pt-141").times[0], 162);
  assert.equal(HORMONES.find(h => h.slug === "pt-141")?.halfLifeMin, 162);
  assert.equal(row("ss-31").basis, "Catalog estimate");
});

test("context stays distinct from direct PK measurements", () => {
  for (const slug of ["glp-1","gip","insulin","glucagon","somatostatin","sermorelin","igf-1","cnp"]) {
    const record = pkRows.find(r => r.slug === slug)!;
    assert.equal(record.basis, "Estimate with study context");
    assert.ok(record.sources.length && record.note);
  }
  assert.equal(pkRows.find(r => r.slug === "cnp")?.species, "Sheep");
  assert.equal(pkRows.find(r => r.slug === "bnp")?.basis, "Human study");
  assert.equal(pkRows.find(r => r.slug === "maridebart-cafraglutide")?.basis, "Human study");
  assert.deepEqual(pkRows.filter(r => r.times.length && !r.sources.length).map(r => r.slug), ["ss-31"]);
});

test("every plotted estimate discloses the source limit before expansion", () => {
  for (const r of pkRows) {
    if (r.times.length && /estimate/i.test(r.basis)) assert.ok(r.limit && r.note, r.slug);
    if (r.limit) assert.match(r.basis, /estimate/i);
  }
});
