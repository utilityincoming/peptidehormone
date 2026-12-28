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
    assert.equal(documentedAction(h, "AMY1"), "unknown");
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
