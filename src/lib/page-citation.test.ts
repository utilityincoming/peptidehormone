import test from "node:test";
import assert from "node:assert/strict";
import { citationFormats } from "./page-citation";

const url = "https://peptidehormone.com/insights/test";
const page = { title:"A & B?", url, canonical:url };
test("citation formats preserve scientific case, dates and missing dates", () => {
  const missing = citationFormats(page);
  assert.match(missing.apa, /\(n\.d\.\).+B\? https/);
  assert.doesNotMatch(missing.ris, /PY  -/);
  assert.ok(missing.bib.includes("{{A \\& B?}}"));
  const dated = citationFormats({...page,published:"2026-01-03"});
  assert.match(dated.apa,/2026, January 3/);
  assert.match(dated.ris,/DA  - 2026\/01\/03/);
  const data = citationFormats({...page,version:"2026-12-28"});
  assert.match(data.ris,/^TY  - DATA/);
  assert.match(data.vancouver,/Version 2026-12-28/);
});

test("every current reference route has a dated registry entry with consistent metadata", async () => {
  const { referenceDates, referenceSchemaDates } = await import("./reference-dates");
  const { default: sitemap } = await import("../app/sitemap");
  for (const row of sitemap()) {
    const path = new URL(row.url).pathname;
    if (!/^\/(compare|hormones)\//.test(path)) continue;
    const {published,updated} = referenceDates(path);
    assert.match(published, /^\d{4}-\d\d-\d\d$/,path);
    assert.equal(row.lastModified, updated ?? published);
    assert.equal(referenceSchemaDates(path).datePublished,published);
    assert.equal(referenceSchemaDates(path).dateModified,updated);
    assert.ok(!updated || updated > published);
  }
  assert.equal(referenceDates("/hormones/example").published,undefined);
});
