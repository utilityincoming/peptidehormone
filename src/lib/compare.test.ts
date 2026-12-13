import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  comparePairPath,
  compareHref,
  parseComparePair,
  staticComparePairs,
  uniqueComparePairs,
  canonicalComparePair,
  compareFaq,
  comparisonReady,
} from "./compare";
import { HORMONES, getHormone } from "./hormones";

describe("compareHref", () => {
  it("always links in canonical order", () => {
    assert.equal(compareHref("tirzepatide", "retatrutide"), "/compare/retatrutide-vs-tirzepatide");
    assert.equal(compareHref("retatrutide", "tirzepatide"), "/compare/retatrutide-vs-tirzepatide");
  });
});

describe("comparePairPath", () => {
  it("builds a-vs-b from two slugs", () => {
    assert.equal(comparePairPath("semaglutide", "tirzepatide"), "semaglutide-vs-tirzepatide");
  });
});

describe("parseComparePair", () => {
  it("parses a pair slug into two catalog slugs", () => {
    assert.deepEqual(parseComparePair("semaglutide-vs-tirzepatide"), [
      "semaglutide",
      "tirzepatide",
    ]);
  });

  it("parses slugs that themselves contain hyphens", () => {
    assert.deepEqual(parseComparePair("maridebart-cafraglutide-vs-tirzepatide"), [
      "maridebart-cafraglutide",
      "tirzepatide",
    ]);
  });

  it("rejects unknown molecules", () => {
    assert.equal(parseComparePair("semaglutide-vs-unicorn"), null);
  });

  it("rejects comparing a molecule to itself", () => {
    assert.equal(parseComparePair("semaglutide-vs-semaglutide"), null);
  });

  it("rejects more than one vs separator", () => {
    assert.equal(parseComparePair("glp-1-vs-semaglutide-vs-tirzepatide"), null);
  });
});

describe("staticComparePairs", () => {
  const pairs = staticComparePairs();
  const catalog = new Set(HORMONES.map((h) => h.slug));
  const has = (a: string, b: string) =>
    pairs.some(([x, y]) => x === a && y === b);

  it("includes the high-intent semaglutide vs tirzepatide pair", () => {
    assert.ok(has("semaglutide", "tirzepatide"));
  });

  it("includes native vs analog lineage pairs", () => {
    assert.ok(has("glp-1", "semaglutide"));
  });

  it("includes sibling analog pairs in a lineage", () => {
    assert.ok(has("semaglutide", "liraglutide"));
  });

  it("includes cjc-1295 vs ipamorelin even though they have different parents", () => {
    assert.ok(has("cjc-1295", "ipamorelin"));
  });

  it("includes bpc-157 vs tb-500", () => {
    assert.ok(has("bpc-157", "tb-500"));
  });

  it("emits both directions of each pair", () => {
    assert.ok(has("tirzepatide", "semaglutide"));
    assert.ok(has("semaglutide", "glp-1"));
  });

  it("does not emit a pair of a molecule with itself", () => {
    for (const [a, b] of pairs) assert.notEqual(a, b);
  });

  it("only emits slugs that exist in the catalog", () => {
    for (const [a, b] of pairs) {
      assert.ok(catalog.has(a), a);
      assert.ok(catalog.has(b), b);
    }
  });
});

describe("canonicalComparePair", () => {
  it("sorts native and analog slugs alphabetically", () => {
    assert.deepEqual(canonicalComparePair("glp-1", "semaglutide"), ["glp-1", "semaglutide"]);
    assert.deepEqual(canonicalComparePair("semaglutide", "glp-1"), ["glp-1", "semaglutide"]);
  });

  it("falls back to alphabetical order for unrelated molecules", () => {
    assert.deepEqual(canonicalComparePair("tirzepatide", "semaglutide"), ["semaglutide", "tirzepatide"]);
    assert.deepEqual(canonicalComparePair("semaglutide", "tirzepatide"), ["semaglutide", "tirzepatide"]);
  });

  it("is idempotent", () => {
    for (const [a, b] of staticComparePairs()) {
      const c = canonicalComparePair(a, b);
      assert.deepEqual(canonicalComparePair(c[0], c[1]), c);
    }
  });
});

describe("uniqueComparePairs", () => {
  const unique = uniqueComparePairs();

  it("emits exactly one direction per static pair, in canonical order", () => {
    assert.equal(unique.length, staticComparePairs().length / 2);
    for (const [a, b] of unique) assert.deepEqual(canonicalComparePair(a, b), [a, b]);
  });

  it("never lists both directions of a pair", () => {
    const seen = new Set(unique.map(([a, b]) => comparePairPath(a, b)));
    for (const [a, b] of unique) assert.ok(!seen.has(comparePairPath(b, a)));
  });
});

describe("compareFaq", () => {
  it("names both molecules and their documented receptor", () => {
    // Use a pair without a hand-written editorial so this exercises the generic
    // composer (semaglutide/tirzepatide now has a pair-specific editorial).
    const a = getHormone("semaglutide");
    const b = getHormone("liraglutide");
    assert.ok(a && b);
    const faqs = compareFaq(a, b);
    assert.ok(faqs.length >= 1);
    const blob = faqs.map((f) => f.a).join(" ");
    assert.match(blob, /semaglutide/i);
    assert.match(blob, /liraglutide/i);
    assert.match(blob, new RegExp(a.receptor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });
});

it("requires two positive measurements, two references and substantive mechanism data", () => {
  const h = getHormone("oxytocin")!;
  assert.ok(comparisonReady(h));
  for (const change of [{mw:0}, {halfLifeMin:undefined}, {facts:["one"]}, {mechanism:"short"}, {slug:"unreferenced"}]) {
    assert.ok(!comparisonReady({...h, ...change}));
  }
  for (const [a,b] of uniqueComparePairs()) assert.ok(a < b);
  assert.ok(uniqueComparePairs().some(([a,b]) => a === "oxytocin" && b === "vasopressin"));
});

describe("comparison evidence", () => {
  function action(a: string, b: string) {
    return compareFaq(getHormone(a)!, getHormone(b)!)[0].a;
  }

  it("does not infer a sequence origin or receptor action from grouping fields", () => {
    for (const [a, b] of uniqueComparePairs()) {
      assert.doesNotMatch(action(a, b), /signals at|based on/i, comparePairPath(a, b));
    }
    assert.match(action("exenatide", "glp-1"), /synthetic exendin-4/);
    assert.match(action("ghrelin", "ipamorelin"), /synthetic pentapeptide/);
    assert.match(action("cetrorelix", "leuprolide"), /blocks the GnRH receptor.*activates the GnRH receptor/);
    assert.match(action("maridebart-cafraglutide", "tirzepatide"), /blocks the GIP receptor/);
    assert.match(action("dsip", "oxytocin"), /No direct receptor/);
    assert.match(action("tb-500", "thymosin-beta-4"), /no established receptor.*binds individual actin/);
    assert.match(action("ara-290", "ss-31"), /proposed.*binds cardiolipin/);
    assert.match(action("igf-1", "mgf"), /isolated E-peptide showed no activation/);
  });
});
