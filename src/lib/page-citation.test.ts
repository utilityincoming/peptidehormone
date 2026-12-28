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
