import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");
test("oxytocin plate declares chemical identity, coordinate provenance and conceptual limits", () => {
  assert.ok(existsSync("src/lib/structures/oxytocin-signal.json"), "deposited oxytocin projection is required");
  const data = JSON.parse(read("src/lib/structures/oxytocin-signal.json"));
  assert.equal(data.pdb, "7RYC");
  assert.equal(data.sequence, "CYIQNCPLG");
  assert.equal(data.peptide.length, 9);
  assert.deepEqual(data.disulfide, [1, 6]);
  assert.equal(data.receptorResidues, 285);
  assert.match(data.sourceSha256, /^[a-f0-9]{64}$/);
  const component = read("src/components/figure/OxytocinPropagation.tsx");
  for (const term of ["Cys1–Cys6", "Gly9", "schematic", "not a folding trajectory", "miniG", "aria-describedby", "FigurePlate", "textVersion"]) assert.ok(component.includes(term), term);
  const [structure, relay] = component.split("export function OxytocinRelay");
  assert.doesNotMatch(structure, /precursor|P01178|Waltenspühl/);
  assert.match(relay, /Waltenspühl/);
  assert.match(read("src/components/SignalPlate.tsx"), /Precursor processing is not pictured/);
  // The coupling caveat travels verbatim from the earlier plate.
  assert.ok(component.includes("Gq is a major OXTR signaling route, not its only coupling partner."));
  assert.ok(component.includes("Binding transitions, membrane and downstream signal relay are schematic, not deposited coordinates or"));
  assert.doesNotMatch(component, /use client|useEffect|setInterval/);
});
test("the opening complex matches the oxytocin story and retains both coordinate and relay pairs", () => {
  const home = read("src/app/page.tsx");
  const order = ["OxytocinStructure", "HeroTimeline", "RetatrutidePropagation", "RetatrutideRelay", "OxytocinPropagation", "OxytocinRelay"];
  let last = -1;
  for (const component of order) {
    const at = home.indexOf("<" + component + " ");
    assert.ok(at > last, component + " should appear in reading order");
    last = at;
  }
  const opening = home.slice(home.indexOf('<section'), home.indexOf('</section>'));
  assert.match(opening, /href="\/hormones\/oxytocin"/);
  assert.match(opening, /<OxytocinStructure n=\{nextFigure\(\)\} \/>/);
  assert.doesNotMatch(opening, /RetatrutidePropagation|oxytocin-pocket/);
  assert.ok(existsSync("src/components/figure/RetatrutidePropagation.tsx"));
  assert.match(home, /frontierReg\.basis/);
  for (const view of ["complex-480", "complex-960", "complex-1440", "pocket-1440", "ligand-1440"]) {
    assert.ok(existsSync(`public/artwork/7ryc/${view}.webp`));
  }
});
