import { ATLAS, atlasPath } from "./atlas";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildSearchIndex,
  searchRecords,
  searchWithCounts,
  SEARCH_INDEX,
  type SearchRecord,
} from "./search";

describe("buildSearchIndex", () => {
  it("indexes every content source", () => {
    const kinds = new Set(SEARCH_INDEX.map((r) => r.kind));
    for (const kind of ["Hormone", "Insight", "Family", "Term", "Tool"]) {
      assert.ok(kinds.has(kind as SearchRecord["kind"]), `missing kind ${kind}`);
    }
  });

  it("gives every record a unique id and an internal href", () => {
    const ids = new Set<string>();
    for (const r of SEARCH_INDEX) {
      assert.ok(!ids.has(r.id), `duplicate id ${r.id}`);
      ids.add(r.id);
      assert.ok(r.href.startsWith("/"), `href not internal: ${r.href}`);
      assert.ok(r.title.length > 0);
    }
  });

  it("is deterministic", () => {
    assert.equal(buildSearchIndex().length, SEARCH_INDEX.length);
  });
});

describe("searchRecords", () => {
  it("returns nothing for a blank query", () => {
    assert.deepEqual(searchRecords(""), []);
    assert.deepEqual(searchRecords("   "), []);
  });

  it("finds a molecule by name", () => {
    const results = searchRecords("semaglutide");
    assert.ok(results.length > 0);
    assert.equal(results[0].kind, "Hormone");
    assert.match(results[0].href, /^\/hormones\//);
    assert.match(results[0].title.toLowerCase(), /semaglutide/);
  });

  it("matches an abbreviation held only in keywords", () => {
    const results = searchRecords("GLP-1");
    assert.ok(results.some((r) => r.href === "/hormones/glp-1"));
  });

  it("requires every token to match (AND semantics)", () => {
    const results = searchRecords("semaglutide zzzznotaword");
    assert.equal(results.length, 0);
  });

  it("ranks an exact title hit above a subtitle-only hit", () => {
    const index: SearchRecord[] = [
      {
        id: "a",
        kind: "Term",
        title: "unrelated",
        subtitle: "mentions insulin in passing",
        href: "/a",
        keywords: "",
        weight: 2,
      },
      {
        id: "b",
        kind: "Hormone",
        title: "insulin",
        subtitle: "the anabolic master switch",
        href: "/b",
        keywords: "",
        weight: 5,
      },
    ];
    const results = searchRecords("insulin", index);
    assert.equal(results[0].id, "b");
  });

  it("honours the limit option", () => {
    const results = searchRecords("the", SEARCH_INDEX, { limit: 3 });
    assert.ok(results.length <= 3);
  });
});

describe("catalog name lookups", () => {
  it("ranks normalized molecule names and development codes first", () => {
    assert.equal(searchRecords("CJC1295")[0]?.href, "/hormones/cjc-1295");
    assert.equal(searchRecords("ly 3437943")[0]?.href, "/hormones/retatrutide");
    assert.equal(searchRecords("AP–RTA–3™")[0]?.matchedName?.note, "Vendor label");
  });

  it("keeps variant notes specific to complete matching labels", () => {
    assert.equal(searchRecords("CJC-1295 (no-DAC)")[0]?.matchedName?.note, "Non-DAC variant covered in this entry");
    assert.ok(searchRecords("CJC-1295").every(r => !r.matchedName));
    assert.ok(searchRecords("AP-RTA").every(r => !r.matchedName));
  });
});

describe("receptor lookup", () => {
  it("distinguishes the directory from the downloadable evidence", () => {
    for (const query of ["atlas", "receptor atlas", "receptor directory"]) {
      assert.equal(searchRecords(query)[0]?.href, "/families#receptors", query);
    }
    for (const query of ["atlas CSV", "receptor atlas download", "binding measurements", "receptor binding data", "binding affinity"]) {
      assert.equal(searchRecords(query)[0]?.href, "/methodology#receptor-binding", query);
    }
    assert.deepEqual(searchRecords("atlas CSV", SEARCH_INDEX, { kind: "Receptor" }), []);
  });

  it("resolves every atlas symbol, identifier and full name", () => {
    for (const { id, symbol, name } of ATLAS) {
      for (const query of new Set([symbol, id, name])) {
        const matches = searchRecords(query);
        const position = query === "Humanin" ? 1 : 0;
        assert.equal(matches[position]?.href, atlasPath(id), query);
        assert.equal(matches.filter(r => r.href === atlasPath(id)).length, 1, query);
      }
    }
  });

  it("accepts spacing and dash variants without discarding extra words", () => {
    for (const [query, target] of [
      ["SSTR-2", "sstr2"], ["sstr 5", "sstr5"], ["SSTR‑5", "sstr5"],
      ["MC-4R", "mc4r"], ["MC4-R", "mc4r"], ["igf-1r", "igf1r"],
      ["IGF1-R", "igf1r"], ["GLP 1 R", "glp1r"], ["IR A", "insr_a"],
    ]) {
      assert.equal(searchRecords(query)[0]?.href, "/receptors/" + target, query);
    }
    assert.deepEqual(searchRecords("SSTR-2 nonexistentword"), []);
  });

  it("keeps exact molecule names first and respects result filters", () => {
    for (const query of ["Humanin", "GLP-1", "Oxytocin", "Amylin"]) {
      assert.equal(searchRecords(query)[0]?.href, "/hormones/" + query.toLowerCase());
    }
    assert.equal(searchRecords("Humanin", SEARCH_INDEX, { kind: "Receptor" })[0]?.href, atlasPath("HN_COMPLEX"));
    assert.ok(searchRecords("GHR", SEARCH_INDEX, { kind: "Hormone" }).every(r => r.kind === "Hormone"));
  });
});

it("finds new reference capabilities and specific reading paths", () => {
  for (const query of ["molarity", "serial dilution", "molar mass"]) {
    assert.equal(searchRecords(query)[0]?.href, "/tools#concentration");
  }
  for (const query of ["half‑life explorer", "half-life csv", "PK explorer"]) {
    assert.equal(searchRecords(query)[0]?.href, "/tools/half-life#pk");
  }
  assert.equal(searchRecords("FASTA")[0]?.href, "/tools/compare");
  assert.equal(searchRecords("reading paths")[0]?.href, "/insights#reading-path-options");
  assert.equal(searchRecords("bone signalling reading path")[0]?.href, "/insights#path-the-hormone-built-to-stay-home");
});

it("keeps spelling suggestions separate from results and never guesses an analog number", () => {
  for (const q of ["semaglutdie", "semaglxtide", "semmaglutide", "semagltide"]) {
    const hits = searchWithCounts(q,"all",5);
    assert.equal(hits.counts.all,0);
    assert.equal(hits.suggestion?.title,"Semaglutide");
  }
  for (const q of ["GLP-4","GLP-9","GIP","semaglutide1","oxytocin"]) {
    assert.equal(searchWithCounts(q,"all",5).suggestion, undefined);
  }
  assert.equal(searchWithCounts("semaglutdie","article",5).suggestion, undefined);
  assert.equal(searchWithCounts("serial dilution","all",5).results[0].badge,"Calculator");
  assert.equal(searchWithCounts("dataset","all",5).results.filter(r=>r.badge === "Dataset").length,3);
});
