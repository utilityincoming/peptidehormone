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
