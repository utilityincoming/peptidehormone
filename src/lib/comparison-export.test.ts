import assert from "node:assert/strict";
import { test } from "node:test";
import { comparisonText } from "./comparison-export";
import { COMPARISON_LIMIT } from "./comparison-matrix";
import { HORMONES, getHormone } from "./hormones";
import { pkRows } from "./pk-explorer";

test("copied profiles keep the catalog value, study limits and references in selection order", () => {
  for (let i = 0; i < HORMONES.length; i += COMPARISON_LIMIT) {
    const selection = HORMONES.slice(i, i + COMPARISON_LIMIT).reverse();
    const [heading, ...lines] = comparisonText(selection).split("\n\n")[0].split("\n");
    assert.equal(lines.length, selection.length);
    for (const [index, h] of selection.entries()) {
      const fields = lines[index].split("\t");
      const pk = pkRows.find(row => row.slug === h.slug)!;
      assert.equal(fields.length, heading.split("\t").length);
      assert.deepEqual(fields.slice(0, 4), [h.name, h.receptor, h.evidence ?? "Established", h.halfLife ?? "Unavailable"]);
      assert.equal(fields[4], h.halfLifeMin == null ? "No curve" : "Curve available");
      assert.deepEqual(fields.slice(5, 8), [pk.basis, pk.species, pk.route]);
      if (h.halfLifeMin == null) assert.ok(fields[8], h.slug);
      if (pk.limit) assert.ok(fields[8].includes(pk.limit), h.slug);
      if (h.pkNote) assert.ok(fields[8].includes(h.pkNote), h.slug);
      if (!h.pkSources?.length) assert.equal(fields[9], "No linked PK source");
      for (const source of h.pkSources ?? []) {
        assert.ok(fields[9].includes(source.label) && fields[9].includes(source.url), h.slug);
      }
    }
  }
});

test("ranges, product-specific estimates and animal measurements stay distinct", () => {
  const text = comparisonText(["brenipatide", "tesamorelin", "aod-9604", "ss-31"].map(slug => getHormone(slug)!));
  assert.match(text, /9.08–12.5 days .*\tNo curve\tSponsor poster.*No single value was selected/);
  assert.match(text, /8 min \(Egrifta SV\) · 11 min \(Egrifta WR\)\tNo curve\tProduct label/);
  assert.match(text, /Unavailable\tNo curve\tUnavailable\tPig\tIntravenous\t.*no human half-life/);
  assert.match(text, /~4 h \(subcutaneous\)\tCurve available\tCatalog estimate.*No dedicated half-life citation/);
});

test("embedded line breaks and tabs cannot split a copied profile", () => {
  const h = { ...getHormone("bpc-157")!, pkNote: "One\tfield\r\nonly." };
  const lines = comparisonText([h]).split("\n\n")[0].split("\n");
  assert.equal(lines.length, 2);
  assert.equal(lines[1].split("\t")[8], "One field only.");
});
