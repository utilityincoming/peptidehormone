import assert from "node:assert/strict";
import test from "node:test";
import { answerSources, recordLookup } from "./research-sources";
import type { Tier } from "./evidence/types";

test("classifies only retrieved sources and uses the weakest cited tier", () => {
  const records = new Map<string, Tier | null>();
  const citation = "https://pubmed.ncbi.nlm.nih.gov/123";
  const ref = "https://www.uniprot.org/uniprotkb/P12345";
  const out = JSON.stringify({ articles: [{ url: citation, clinicalTrial: true }] });
  assert.equal(recordLookup("search_pubmed", {query:"test"}, out, false, records).outcome, "records");
  recordLookup("search_uniprot", {}, JSON.stringify({url: ref}), false, records);
  const md = `[trial][study] and <${ref}>\n\n[study]: ${citation}/`;
  assert.equal(answerSources(md, records).weakest, "clinical");
  const unresolved = answerSources(md + "\n\nhttps://example.org/missing", records);
  assert.equal(unresolved.citations.length, 3);
  assert.equal(unresolved.weakest, null);
  assert.equal(unresolved.citations[2].resolved, false);
  assert.deepEqual(answerSources("No citations", records).citations, []);
  assert.equal(recordLookup("search_pubmed", {}, "No records", false, records).outcome, "empty");
  assert.equal(recordLookup("search_pubmed", {}, "Timeout", true, records).outcome, "failed");
});
