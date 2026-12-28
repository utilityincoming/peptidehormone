import assert from "node:assert/strict";
import test from "node:test";
import { getHormone, HORMONES } from "./hormones";
import { comparedReceptors, receptorAction } from "./receptor-actions";

test("all catalog entries have a receptor assessment", () => {
  for (const h of HORMONES) {
    const profile = h.receptorActions;
    assert.ok(profile === "unidentified" || profile === "indirect" || comparedReceptors([profile]).length, h.slug);
  }
});

test("receptor actions preserve complexes, clearance, ligand traps, and missing evidence", () => {
  const profile = (slug: string) => getHormone(slug)!.receptorActions;
  assert.deepEqual(comparedReceptors([profile("amylin")]), ["AMY", "AMY3", "CALCR"]);
  assert.equal(receptorAction(profile("igf-2"), "IGF2R"), "clearance");
  assert.equal(profile("follistatin"), "indirect");
  assert.equal(receptorAction(profile("mgf"), "IGF1R"), "inactive");
  assert.equal(receptorAction(profile("goserelin"), "GNRHR"), "agonist");
  assert.equal(receptorAction(profile("cetrorelix"), "GNRHR"), "antagonist");
  assert.equal(receptorAction(profile("semaglutide"), "GIPR"), "unknown");
});

test("each cited source matches the catalog molecule, target and direction", async () => {
  const { RECEPTOR_SOURCES, documentedAction, sourceForAction } = await import("./receptor-sources");
  for (const [slug, sources] of Object.entries(RECEPTOR_SOURCES)) {
    const hormone = getHormone(slug);
    assert.ok(hormone && sources);
    for (const source of sources) {
      for (const target of comparedReceptors([source.actions])) {
        assert.equal(sourceForAction(hormone, target), source);
      }
    }
  }
  assert.equal(documentedAction(getHormone("eloralintide")!, "GLP1R"), "unknown");
  assert.equal(documentedAction(getHormone("igf-2")!, "IGF2R"), "clearance");
  const eloralintide = getHormone("eloralintide")!;
  assert.equal(documentedAction({ ...eloralintide, receptorActions: { GLP1R: "inactive" } }, "GLP1R"), "unknown");
  assert.equal(documentedAction(getHormone("humanin")!, "HN_COMPLEX"), "cellActivation");
  const tirzepatide = getHormone("tirzepatide")!;
  assert.equal(sourceForAction(tirzepatide, "GCGR"), undefined);
  assert.equal(sourceForAction({ ...tirzepatide, receptorActions: { GIPR: "antagonist" } }, "GIPR"), undefined);
});

test("context-only citations preserve unknown receptor pairings", async () => {
  const { MECHANISM_SOURCES } = await import("./mechanism-sources");
  const { RECEPTOR_SOURCES, documentedAction } = await import("./receptor-sources");
  for (const hormone of HORMONES) {
    assert.ok(RECEPTOR_SOURCES[hormone.slug]?.length || MECHANISM_SOURCES[hormone.slug], hormone.slug);
  }
  for (const slug of Object.keys(MECHANISM_SOURCES)) {
    const hormone = getHormone(slug)!;
    assert.ok(hormone.receptorActions === "unidentified" || hormone.receptorActions === "indirect", slug);
    assert.equal(documentedAction(hormone, "GHR"), "unknown");
  }
  assert.equal(documentedAction(getHormone("aod-9604")!, "GHR"), "inactive");
});

test("binding records retain ligand identity, source, assay and reported scale", async () => {
  const { RECEPTOR_AFFINITIES, comparisonTargets } = await import("./receptor-affinities");
  for (const [slug, entries] of Object.entries(RECEPTOR_AFFINITIES)) {
    const hormone = getHormone(slug);
    assert.ok(hormone && entries, slug);
    for (const [id, measurement] of Object.entries(entries)) {
      assert.ok(comparisonTargets([hormone]).some(target => target === id));
      assert.match(measurement.value, /\d.*(?:nM|pM|µM|ng\/mL|−log M)/);
      assert.ok(measurement.assay.trim());
      assert.equal(new URL(measurement.url).protocol, "https:");
      assert.doesNotMatch(new URL(measurement.url).hostname, /(^|\.)dev\.guidetopharmacology\.org$/);
    }
  }
  assert.equal(RECEPTOR_AFFINITIES["bpc-157"], undefined);
});

test("every catalog direction has a matching source, including proposed actions", async () => {
  const { documentedAction } = await import("./receptor-sources");
  const { atlasEvidence } = await import("./atlas-evidence");
  for (const h of HORMONES) {
    for (const target of comparedReceptors([h.receptorActions])) {
      assert.equal(documentedAction(h, target), receptorAction(h.receptorActions, target), h.slug + "/" + target);
    }
  }
  const ara = getHormone("ara-290")!;
  assert.equal(documentedAction(ara, "IRR"), "proposedAgonist");
  assert.equal(atlasEvidence(ara, "IRR")?.label, "Proposed agonist");
});

test("functional EC50 stays separate from binding and untested receptor subtypes", async () => {
  const { documentedAction, sourceForAction } = await import("./receptor-sources");
  const { RECEPTOR_AFFINITIES } = await import("./receptor-affinities");
  for (const [slug, target, potency] of [
    ["amylin", "AMY3", "0.51 nM"], ["amylin", "CALCR", "3.5 nM"],
    ["pramlintide", "AMY3", "5 pM"], ["pramlintide", "CALCR", "70 pM"],
    ["calcitonin", "AMY3", "6.3 nM"],
  ] as const) {
    const h = getHormone(slug)!;
    assert.equal(documentedAction(h, target), "cellActivation");
    assert.ok(sourceForAction(h, target)?.finding.includes(potency));
    assert.equal(documentedAction(h, "AMY1"), slug === "pramlintide" ? "cellActivation" : "unknown");
  }
  assert.equal(RECEPTOR_AFFINITIES.amylin?.CALCR, undefined);
  assert.equal(RECEPTOR_AFFINITIES.pramlintide?.AMY3?.value, "IC50 0.114 nM");
});

test("reference binding values retain their receptor, endpoint and assay record", async () => {
  const { RECEPTOR_AFFINITIES } = await import("./receptor-affinities");
  for (const [slug, target, value, record] of [
    ["crh", "CRHR1", "Kd 3.3 ± 0.45 nM", "PMC47482/"],
    ["kisspeptin", "KISS1R", "Ki 1.45 ± 0.1 nM", "PMC12112028/#ijms-26-04890-t001"],
    ["motilin", "MLNR", "Ki 3.1 nM", "/1017940.json"],
    ["octreotide", "SSTR2", "IC50 0.24 nM", "PMC10340464/#cancers-15-03453-t001"],
    ["octreotide", "SSTR3", "IC50 3.25 nM", "PMC10340464/#cancers-15-03453-t001"],
    ["pt-141", "MC4R", "Ki 0.25 nM", "/10992074.json"],
    ["pyy", "NPY2R", "Ki 0.51 nM", "PMC12311552/#fig1"],
    ["vasopressin", "AVPR1A", "Ki 1.1 nM", "/6165324.json"],
    ["vasopressin", "AVPR1B", "Ki 0.68 nM", "/6165325.json"],
    ["vasopressin", "AVPR2", "Ki 1.2 nM", "/6165326.json"],
    ["vasopressin", "OXTR", "Ki 1.7 nM", "/6165327.json"],
  ] as const) {
    const binding = RECEPTOR_AFFINITIES[slug]?.[target];
    assert.equal(binding?.value, value, slug + "/" + target);
    assert.ok(binding?.url.endsWith(record), slug + "/" + target);
  }
});

test("amylin subtype binding stays separate from signaling potency and family labels", async () => {
  const { RECEPTOR_AFFINITIES: binding } = await import("./receptor-affinities");
  const { sourceForAction } = await import("./receptor-sources");
  for (const [slug, target, ki, ec50] of [
    ["pramlintide", "AMY1", "427.5", "38.0"],
    ["eloralintide", "AMY3", "3608.9", "253.8"],
  ] as const) {
    assert.equal(binding[slug]?.[target]?.value, "Ki " + ki + " pM");
    assert.match(binding[slug]![target]!.assay, /Table S3/);
    const source = sourceForAction(getHormone(slug)!, target);
    assert.ok(source && source.finding.includes("EC50 of " + ec50 + " pM"));
    assert.match(source.title, /Table S1/);
    assert.equal(binding[slug]?.AMY, undefined);
  }
  assert.equal(binding.cagrilintide?.AMY1?.value, "Ki 69.8 pM");
  assert.equal(binding.cagrilintide?.AMY2, undefined);
  assert.equal(binding.calcitonin?.AMY3?.value, "pKi 7.01 ± 0.08 (−log M)");
});

test("reference assays preserve the species, receptor construct and ligand form", async () => {
  const { RECEPTOR_AFFINITIES: binding } = await import("./receptor-affinities");
  assert.equal(binding.insulin?.INSR?.value, "IC50 1.932 nM (rat liver)");
  assert.match(binding.insulin!.INSR_A!.assay, /human IR-A/);
  assert.match(binding.acth!.MC2R!.assay, /high-affinity sites/);
  assert.match(binding.cck!.CCK1R!.assay, /Sulfated CCK-8/);
  assert.match(binding["activin-a"]!.ACVR2A!.assay, /ActRIIA-Fc/);
});

test("every sourced action without a binding value explains the evidence gap", async () => {
  const { comparisonMatrix, matrixText } = await import("./comparison-matrix");
  const gaps = HORMONES.flatMap(h => {
    const matrix = comparisonMatrix([h], false);
    return matrix.rows.flatMap(({ id, cells: [cell] }) => {
      if (cell.binding || !cell.source) return [];
      assert.ok(matrixText(matrix).includes("Affinity · " + cell.affinity));
      return [{ slug: h.slug, id, ...cell }];
    });
  });
  assert.equal(gaps.length, 22);
  const families = gaps.filter(g => g.id === "AMY");
  assert.equal(families.length, 5);
  for (const g of families) assert.match(g.affinity, /Receptor family.*subtype/);
  const unavailable = gaps.filter(g => g.id !== "AMY" && g.action !== "inactive");
  assert.equal(unavailable.length, 15);
  for (const g of unavailable) assert.equal(g.affinity, "No verified measurement");
  const competition = gaps.find(g => g.slug === "aod-9604" && g.id === "GHR");
  assert.equal(competition?.affinity, "No binding competition detected in this assay.");
  const activation = gaps.find(g => g.slug === "mgf" && g.id === "IGF1R");
  assert.match(activation!.affinity, /No verified measurement.*isolated E-peptide showed no activation/);
});
