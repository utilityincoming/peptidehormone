import assert from "node:assert/strict";
import { test } from "node:test";
import { vendorsFor } from "./affiliate";
import { HORMONES } from "./hormones";
import { supplierNote } from "./supplier-notes";

test("each sourced monograph in scope has one attributed molecule-specific link", () => {
  for (const hormone of HORMONES) {
    const [vendor] = vendorsFor(hormone.slug);
    const note = supplierNote(hormone);
    if (!vendor || hormone.evidence === "Clinical") {
      assert.equal(note, undefined, hormone.slug);
      continue;
    }
    assert.ok(note, hormone.slug);
    const url = new URL(note.href);
    assert.equal(url.origin, vendor.base);
    if (url.pathname === "/us/coa") {
      assert.equal(vendor.key, "aminoclub");
      if (url.hash) {
        assert.match(url.hash, /^#:~:text=[^-]+$/);
        assert.ok(note.destination.endsWith(decodeURIComponent(url.hash.slice("#:~:text=".length))));
      } else {
        assert.match(note.destination, /public lot reports · search for .+$/);
      }
    } else if (url.pathname === "/coa-library") {
      assert.equal(vendor.key, "peptira");
      assert.match(url.hash, /^#coa-\d+$/);
      assert.match(note.destination, /public lot reports · listed as .+$/);
    } else {
      assert.equal(url.pathname, vendor.products[hormone.slug]);
    }
    assert.deepEqual(url.searchParams.getAll("utm_content"), [`supplier-${hormone.slug}`]);
    for (const [key, value] of new URLSearchParams(vendor.ref)) {
      assert.equal(url.searchParams.get(key), value);
    }
    for (const copy of [note.bridge, note.gap, note.check, note.anchor]) {
      assert.doesNotMatch(copy, /!|\b(?:you|your|yours|yourself|best|most|buy now)\b/i);
    }
  }
});


test("the TB-500 listing follows the identity reported for the lot", () => {
  assert.deepEqual(vendorsFor("tb-500"), []);
  const [vendor] = vendorsFor("thymosin-beta-4");
  assert.equal(vendor.products["thymosin-beta-4"], "/product/tb-500-2");
});
