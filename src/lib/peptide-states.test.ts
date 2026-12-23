import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import records from "./structures/peptide-states.json";
import { comparisonFor } from "./peptide-comparisons";
import { sequenceFor } from "./sequences";

test("deposited spans and variants agree with catalog sequences", () => {
  const humanin = sequenceFor("humanin")!.residues!;
  const thymosin = sequenceFor("thymosin-alpha-1")!.residues!;
  assert.equal(records["6U66"].sequence, sequenceFor("adiponectin")!.residues!.slice(90));
  assert.equal(records["1Y32"].sequence, humanin);
  assert.equal(humanin[13], "S");
  assert.equal(records["2GD3"].sequence, humanin.slice(0, 13) + "G" + humanin.slice(14));
  assert.equal(records["7WVX"].sequence, humanin.slice(0, 15));
  assert.equal(records["2L9I"].sequence, thymosin);
  assert.equal(records["2MNQ"].sequence, thymosin);
  assert.equal(records["1GRA"].sequence, sequenceFor("glutathione")!.residues);
  assert.equal(records["1GRE"].sequence, records["1GRA"].sequence);
  assert.deepEqual([records["1Y32"], records["2GD3"], records["2L9I"], records["2MNQ"]].map(r => r.models), [14, 14, 21, 20]);
});

test("every state has a source, three preview sizes and two additional views", () => {
  for (const [id, record] of Object.entries(records)) {
    assert.equal(record.id, id);
    assert.match(record.sourceSha256, /^[a-f0-9]{64}$/);
    assert.match(record.citation, /^https:\/\/doi\.org\/10\./);
    const base = "public/artwork/peptide-states/" + id.toLowerCase() + "-";
    const [first, ...views] = "models" in record ? ["monomer", "side", "ensemble"]
      : id === "6U66" ? ["complex", "side", "domain"]
      : id === "7WVX" ? ["complex", "pocket", "peptide"] : ["complex", "bond", "enzyme"];
    for (const width of [480, 960, 1440]) assert.ok(existsSync(base + first + "-" + width + ".webp"), id);
    for (const view of views) assert.ok(existsSync(base + view + "-1440.webp"), id);
  }
});

test("sequence windows account for flanking residues, synthetic tails and shifted numbering", () => {
  for (const [slug, begin, end, shared] of [
    ["kpv", 11, 13, "KPV"], ["semax", 4, 7, "MEHF"], ["selank", 5, 7, "PGP"],
  ] as const) {
    const { comparison, residues, features } = comparisonFor(slug);
    assert.ok(comparison);
    const { offset, first, last, reference } = comparison;
    assert.equal(reference.slice(begin - 1, end), shared);
    assert.equal(residues.slice(begin - offset - 1, end - offset), shared);
    assert.ok(first + offset >= 1 && last + offset <= reference.length);
    for (const { sites, start = 1 } of features) {
      for (const i of sites) assert.ok(i >= start && i < start + 10 && i >= 1 && i <= residues.length, slug);
    }
  }
  for (const slug of ["mots-c", "dsip", "epitalon", "ara-290", "mgf"] as const) {
    const { residues, features, comparison } = comparisonFor(slug);
    assert.equal(comparison, undefined);
    for (const { sites } of features) assert.ok(sites.every(i => i >= 1 && i <= residues.length));
  }
});
