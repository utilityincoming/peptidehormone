import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { sequenceFor } from "./sequences";
import { getHormone } from "./hormones";
import ghrelin from "./structures/ghrelin.json";
import leptin from "./structures/leptin.json";
import octreotide from "./structures/octreotide.json";
import pyy from "./structures/pyy.json";
import somatostatin from "./structures/somatostatin.json";
import vasopressin from "./structures/vasopressin.json";
import axes from "./structures/axes.json";
import analogs from "./structures/analogs.json";
import { comparisonFor } from "./peptide-comparisons";
import amylin from "./structures/amylin.json";
import cagrilintide from "./structures/cagrilintide.json";
import exenatide from "./structures/exenatide-receptors.json";
import insulin from "./structures/insulin.json";
import liraglutide from "./structures/liraglutide.json";
import gip from "./structures/gip-receptors.json";
import glucagon from "./structures/glucagon-receptors.json";
import glp1 from "./structures/glp-1-receptors.json";
import semaglutide from "./structures/semaglutide-receptors.json";
import tirzepatide from "./structures/tirzepatide-receptors.json";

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

function oneLetterSequence(sequence: string[]) {
  const codes: Record<string, string> = {
    MET: "M", ASN: "N", HIS: "H", ARG: "R", TYR: "Y", AIB: "X", GLU: "E", GLY: "G", THR: "T", PHE: "F", SER: "S", ASP: "D",
    ILE: "I", LEU: "L", LYS: "K", ALA: "A", GLN: "Q", VAL: "V", TRP: "W", PRO: "P",
  };
  return sequence.map(code => codes[code]).join("");
}

test("7KI0 uses GLP-1 numbering and omits the terminal Gly37 of semaglutide", () => {
  const { structures, peptideSequence } = semaglutide;
  assert.equal(structures.length, 1);
  const [entry] = structures;
  assert.deepEqual([entry.short, entry.id, entry.resolution], ["GLP-1R", "7KI0", 2.5]);
  assert.deepEqual([entry.peptideStart, entry.peptideResiduesModelled], [7, 30]);
  assert.equal(oneLetterSequence(peptideSequence), sequenceFor("semaglutide")?.residues);
  assert.equal(peptideSequence[26 - entry.peptideStart], "LYS");
  assert.equal(peptideSequence[entry.peptideResiduesModelled], "GLY");
});

test("the tirzepatide models cover the deposited portions of the catalog sequence", () => {
  const residues = sequenceFor("tirzepatide")?.residues;
  assert.equal(residues?.length, 39);
  const { structures, peptideSequence } = tirzepatide;
  assert.deepEqual(structures.map(s => [s.short, s.id, s.resolution, s.peptideResiduesModelled]), [
    ["GLP-1R", "7RGP", 2.90, 31],
    ["GIPR", "7RBT", 3.08, 32],
  ]);
  assert.equal(peptideSequence.length, 32);
  assert.equal(oneLetterSequence(peptideSequence), residues?.slice(0, 32));
});

test("6X18 covers the native GLP-1(7–36) amide sequence", () => {
  const sequence = sequenceFor("glp-1");
  const [entry] = glp1.structures;
  assert.equal(sequence?.form, "GLP-1(7–36) amide");
  assert.equal(oneLetterSequence(glp1.peptideSequence), sequence?.residues);
  assert.deepEqual([entry.short, entry.id, entry.resolution], ["GLP-1R", "6X18", 2.1]);
  assert.deepEqual([entry.peptideStart, entry.peptideResiduesModelled], [7, 30]);
  assert.equal(glp1.peptideSequence[1], "ALA");
});

test("Exenatide, GIP and glucagon match the catalog and the observed chain boundaries", () => {
  for (const [slug, plate, id, chain, length] of [
    ["exenatide", exenatide, "7LLL", "P", 28],
    ["gip", gip, "7DTY", "P", 30],
    ["glucagon", glucagon, "6LMK", "E", 29],
  ] as const) {
    const [entry] = plate.structures;
    assert.equal(oneLetterSequence(plate.peptideSequence), sequenceFor(slug)?.residues);
    assert.deepEqual([entry.id, entry.peptideChain, entry.peptideStart, entry.peptideResiduesModelled],
      [id, chain, 1, length]);
  }
});

test("the NMR monomer and both insulin chains match the catalog", () => {
  assert.equal(liraglutide.sequence, sequenceFor("liraglutide")?.residues);
  assert.equal(liraglutide.sequence[26 - 7], "K");
  assert.equal(liraglutide.models, 20);
  assert.deepEqual(sequenceFor("insulin")?.chains?.map(chain => chain.residues), [insulin.aChain, insulin.bChain]);
  assert.deepEqual(insulin.pairs, ["EF", "GH", "IJ", "KL"]);
});

test("the eloralintide schematic marks the correct residues", () => {
  const residues = sequenceFor("eloralintide")!.residues!;
  assert.equal(residues.length, 37);
  assert.equal([2, 7, 26, 37].map(position => residues[position - 1]).join(""), "CCKY");
  assert.deepEqual([...residues.matchAll(/X/g)].map(match => match.index + 1), [1, 11, 15, 22]);
});

test("human amylin and cagrilintide plates use the catalog forms and deposited chain boundaries", () => {
  assert.equal(amylin.sequence, sequenceFor("amylin")?.residues);
  assert.equal(amylin.models, 20);
  assert.equal(cagrilintide.sequence, sequenceFor("cagrilintide")?.residues);
  assert.deepEqual(cagrilintide.structures.map(s => [s.short, s.id, s.peptideChain, s.peptideResiduesModelled]), [
    ["AMY1", "9BP3", "P", 37], ["AMY2", "9BQ3", "P", 37], ["AMY3", "9BTW", "P", 37], ["CTR", "9BUB", "P", 37],
  ]);
  const other = cagrilintide.alternate;
  assert.deepEqual([other.id, other.peptideChain, other.peptideResiduesModelled], ["9UWQ", "D", 31]);
});

test("analog maps identify the catalog substitutions, linker and lipid sites", () => {
  const analog = sequenceFor("pramlintide")!.residues!;
  const changed = [...amylin.sequence].flatMap((letter, i) => letter === analog[i] ? [] : [letter + (i + 1) + analog[i]]);
  assert.deepEqual(changed, ["A25P", "S28P", "S29P"]);
  assert.equal(sequenceFor("amycretin")!.residues!.slice(30, 35), "KGGGG");
  for (const [slug, length, lysine, modified] of [
    ["amycretin", 68, 31, [2]], ["survodutide", 29, 24, [2]], ["brenipatide", 39, 17, [2, 13, 20, 25]],
  ] as const) {
    const seq = sequenceFor(slug)!;
    assert.equal(seq.residues?.length, length);
    assert.equal(seq.residues?.[lysine - 1], "K");
    assert.equal(seq.marks.find(m => m.kind === "acylation")?.at, lysine);
    assert.deepEqual([...seq.residues!.matchAll(/X/g)].map(match => match.index + 1), modified);
  }
});

test("endocrine plates use the catalog form and ship all views of each deposited complex", () => {
  for (const [slug, plate] of Object.entries({ ghrelin, leptin, octreotide, pyy, somatostatin, vasopressin })) {
    assert.equal(plate.sequence, sequenceFor(slug)?.residues);
    for (const s of plate.structures) {
      assert.match(s.sourceSha256, /^[a-f0-9]{64}$/);
      assert.match(s.doi, /^10\./);
      const views = slug === "leptin" ? ["top", "hormone"] : ["pocket", "peptide"];
      for (const asset of ["complex-480", "complex-960", "complex-1440", ...views.map(v => v + "-1440")]) {
        const path = `public/artwork/${slug}/${s.id.toLowerCase()}-${asset}.webp`;
        assert.ok(existsSync(path), path);
      }
    }
  }
  assert.deepEqual(ghrelin.structures[0].modeledRanges, [[0, 14]]);
  assert.equal(ghrelin.sequence[2], "S");
  assert.deepEqual(leptin.structures[0].peptideChains, ["A", "C", "E"]);
  assert.deepEqual(leptin.structures[0].modeledRanges, [[22, 167]]);
  assert.deepEqual(somatostatin.structures.map(s => s.modeledRanges), [[[1, 14]], [[3, 14]]]);
  assert.equal(octreotide.sequence, "XCFXKTCX");
  assert.equal(vasopressin.sequence, "CYFQNCPRG");
});

test("7YON differs from native PYY only at position 9, outside both modeled segments", () => {
  const [{ firstPosition, depositedSequence, modeledRanges }] = pyy.structures;
  assert.equal(firstPosition, 3);
  // Average mass of the native C-terminal amide, C184H288N56O54.
  const mass = 184 * 12.0107 + 288 * 1.00794 + 56 * 14.0067 + 54 * 15.9994;
  assert.equal(getHormone("pyy")?.mw, Number(mass.toFixed(1)));
  assert.deepEqual(modeledRanges, [[3, 7], [17, 36]]);
  assert.equal(depositedSequence, pyy.sequence.replace("PRED", "PGED"));
  assert.equal(depositedSequence[9 - firstPosition], "G");
  for (const [a, b] of modeledRanges) {
    assert.equal(depositedSequence.slice(a - firstPosition, b + 1 - firstPosition),
      pyy.sequence.slice(a - firstPosition, b + 1 - firstPosition));
  }
});

test("endocrine pathway structures track their catalog forms and coordinate limits", () => {
  for (const [slug, residues] of Object.entries(axes.sequences)) {
    assert.equal(sequenceFor(slug)?.residues, residues, slug);
  }
  for (const slug of ["fsh", "lh", "hcg"]) {
    assert.equal(sequenceFor(slug)?.chains?.[0].residues, axes.subunits.alpha);
  }
  assert.equal(sequenceFor("fsh")?.chains?.[1].residues, axes.subunits.fshBeta);
  assert.equal(sequenceFor("hcg")?.chains?.[1].residues, axes.subunits.hcgBeta);
  assert.notEqual(sequenceFor("lh")?.chains?.[1].residues, axes.subunits.bovineLHbeta);
  assert.equal(axes.subunits.bovineLHbeta.length, 118);
  assert.deepEqual(axes.entries["6P57"].receptorChains, {});
  assert.deepEqual(axes.entries["8ZJD"].modeled, { L: "211-220" });
  assert.deepEqual(axes.entries["7XAV"].modeled, { F: "2-7" });
  assert.equal(axes.sequences.bnp.slice(8, 29), "GCFGRKMDRISSSSGLGCKVL");
  assert.deepEqual(axes.entries["8FLQ"].modeled, { P: "1-32" });
  assert.deepEqual(axes.entries["8FLR"].modeled, axes.entries["8FLQ"].modeled);
  assert.deepEqual(axes.entries["7TYH"].receptorChains, { R: 369, E: 97 });
  assert.deepEqual(axes.entries["7MBX"].modeled, axes.entries["7MBY"].modeled);
  assert.deepEqual(axes.entries["8IBV"].modeled, { C: "1-19" });
  assert.deepEqual(axes.entries["7W0O"].modeled, { D: "18-32" });
  assert.deepEqual(axes.entries["7W0N"].modeled, { D: "18-32", E: "18-32" });
  assert.equal(axes.sequences.acth.slice(0, 13), axes.sequences["alpha-msh"]);
  assert.deepEqual(axes.entries["6VWG"].modeled, axes.entries["6VWI"].modeled);
  assert.equal(axes.entries["3HHR"].modeled.A, "1-147,154-190");
  assert.deepEqual(axes.entries["8GY7"].receptorChains, { R: 274, P: 51 });
  for (const [id, entry] of Object.entries(axes.entries)) {
    assert.equal(entry.id, id);
    assert.match(entry.sourceSha256, /^[a-f0-9]{64}$/);
    assert.match(entry.citation, /^https:\/\/(doi.org|pubmed.ncbi.nlm.nih.gov)\//);
    const geometry = "geometry" in entry ? entry.geometry : "R" in entry.receptorChains ? "bundle" : "protein";
    const extra = geometry === "bundle" ? ["pocket", "peptide"]
      : geometry === "ring" ? ["site", "peptide"]
      : geometry === "subunit" ? ["side", "bridges"] : ["side", "hormone"];
    if (id === "3HH2" || id === "2P6A") extra.push("follistatin");
    for (const asset of ["complex-480", "complex-960", "complex-1440", ...extra.map(v => v + "-1440")]) {
      const file = `public/artwork/axes/${id.toLowerCase()}-${asset}.webp`;
      assert.ok(existsSync(file), file);
    }
  }
});

test("analog maps retain parent numbering, truncations and substitutions", () => {
  const pairs = [
    ["tesamorelin", 44, 1, 44, []],
    ["sermorelin", 29, 1, 44, []],
    ["cjc-1295", 30, 1, 29, [8, 15, 27]], // D-Ala2 has the same letter as L-Ala2
    ["igf-1-lr3", 83, 1, 70, [16]],
    ["aod-9604", 16, 177, 191, []],
    ["goserelin", 10, 1, 10, [6, 10]],
    ["cetrorelix", 10, 1, 10, [1, 2, 3, 6, 10]],
    ["tb-500", 7, 16, 25, []], // one flanking residue before the fragment, two after
  ] as const;
  for (const [slug, length, start, end, changes] of pairs) {
    const { comparison, residues, features } = comparisonFor(slug);
    assert.ok(comparison);
    const { reference, first, last, offset } = comparison;
    assert.equal(residues.length, length);
    assert.deepEqual([first + offset, last + offset], [start, end]);
    assert.ok(start >= 1 && end <= reference.length);
    const differences = Array.from(residues, (_, i) => i + 1).filter(i =>
      i >= first && i <= last && residues[i - 1] !== reference[i + offset - 1]);
    assert.deepEqual(differences, changes, slug);
    for (const feature of features) {
      const left = feature.start ?? 1;
      for (const i of feature.sites) {
        assert.ok(i >= left && i < left + 10 && i <= Math.max(length, last), slug);
      }
    }
  }
  assert.equal(comparisonFor("ipamorelin").residues, "XHXXK");
  assert.equal(comparisonFor("bpc-157").residues, "GEPPPGKPADDAGLV");
  assert.equal(comparisonFor("cjc-1295").residues.at(-1), "K");
  assert.equal(comparisonFor("igf-1-lr3").residues[15], "R");
  assert.equal(comparisonFor("aod-9604").residues[0], "Y");
});

test("the solution ensemble and actin constructs preserve their deposited identities and views", () => {
  const nmr = analogs["1YY2"];
  assert.deepEqual([nmr.models, nmr.representative], [21, 1]);
  for (const record of Object.values(analogs)) {
    const base = "public/artwork/analogs/" + record.id.toLowerCase() + "-";
    assert.equal(record.sequence, sequenceFor(record.slug)?.residues);
    assert.match(record.sourceSha256, /^[a-f0-9]{64}$/);
    const solution = "models" in record;
    if (!solution) {
      assert.ok(record.first <= 17 && record.last >= 23);
      assert.equal(record.sequence.slice(16, 23), comparisonFor("tb-500").residues);
    }
    const [main, ...details] = solution ? ["monomer", "side", "ensemble"] : ["complex", "site", "peptide"];
    for (const size of [480, 960, 1440]) assert.ok(existsSync(base + main + "-" + size + ".webp"));
    for (const view of details) assert.ok(existsSync(base + view + "-1440.webp"));
  }
});
