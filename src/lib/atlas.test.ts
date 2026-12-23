import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import sitemap from "../app/sitemap";
import { ATLAS, atlasEntry, atlasImage, atlasPath, receptorClass } from "./atlas";
import { MODELS } from "./atlas-structures";
import { FAMILY_MAPS, hasFamilyMap } from "./family-maps";
import { FAMILIES, getFamily } from "./families";
import { getHormone, HORMONES } from "./hormones";
import { documentedAction, sourceForAction } from "./receptor-sources";
import { searchRecords } from "./search";

test("each receptor has a searchable route, a family and sourced catalog links", () => {
  const paths = sitemap().map(row => new URL(row.url).pathname);
  for (const { id, family, symbol } of ATLAS) {
    assert.equal(paths.filter(p => p === atlasPath(id)).length, 1);
    assert.equal(atlasEntry(id.toLowerCase())?.id, id);
    assert.ok(searchRecords(symbol).some(r => r.href === atlasPath(id)));
    assert.ok(hasFamilyMap(family) && FAMILY_MAPS[family].receptors.some(r => r === id));
    assert.ok(HORMONES.some(h => sourceForAction(h, id)));
  }
  assert.equal(atlasEntry("toString"), undefined);
  assert.equal(atlasEntry("GLP1R"), undefined);
  assert.equal(documentedAction(getHormone("maridebart-cafraglutide")!, "GIPR"), "antagonist");
  assert.equal(documentedAction(getHormone("eloralintide")!, "GLP1R"), "unknown");
});

test("family map stops link to their own family and cite external sources", () => {
  assert.deepEqual(Object.keys(FAMILY_MAPS).sort(), FAMILIES.map(f => f.slug).sort());
  assert.ok(HORMONES.every(h => hasFamilyMap(h.family)));
  for (const [slug, { views, sources }] of Object.entries(FAMILY_MAPS)) {
    assert.ok(getFamily(slug));
    assert.ok(views.length > 1);
    assert.equal(new Set(views.map(v => v[0])).size, views.length);
    for (const [, target] of views) assert.equal(getHormone(target)?.family, slug);
    for (const [, url] of sources) assert.equal(new URL(url).protocol, "https:");
  }
});

test("66 distinct depositions have multiple views, preview sizes and corresponding catalog records", () => {
  const ids = new Set<string>();
  const shared = new Set<string>();
  for (const { id } of ATLAS) {
    const models = MODELS[id];
    assert.equal(new Set(models.map(m => m.id)).size, models.length);
    assert.equal(new Set(models.map(m => m.label)).size, models.length);
    for (const model of models) {
      if (ids.has(model.id)) shared.add(model.id);
      ids.add(model.id);
      assert.match(model.study, /^https:\/\/(?:doi\.org\/10\.\d+\/|pubmed\.ncbi\.nlm\.nih\.gov\/\d+)/);
      if (model.slug) {
        const target = model.id === "9BUB" ? "CALCR" : id;
        const expected = id === "NPR3" || id === "IGF2R" ? "clearance" : "agonist";
        assert.equal(documentedAction(getHormone(model.slug)!, target), expected);
      } else assert.ok(["9UWI", "6PB1", "5LXG", "5LWY"].includes(model.id));
      for (const w of [480, 960, 1440]) {
        const file = "public" + atlasImage(model.id, "complex", w, model.folder);
        assert.ok(existsSync(file), file);
      }
      assert.ok(model.details.length >= 2);
      assert.equal(new Set(model.details.map(d => d.image)).size, model.details.length);
      for (const { image, description } of model.details) {
        assert.ok(description);
        assert.ok(existsSync("public" + image), image);
      }
    }
  }
  assert.equal(ids.size, 66);
  assert.deepEqual([...shared], ["9BUB", "9BQ3"]); // Shared CTR and CTR–RAMP2 assemblies
  assert.deepEqual(MODELS.AMY1.map(m => m.slug), ["cagrilintide", "cagrilintide"]);
  assert.deepEqual(MODELS.GIPR.map(m => m.span), ["1–30", "1–32", "1–27"]);
  assert.equal(MODELS.SSTR2.find(m => m.id === "7XAV")?.span, "2–7");
});

test("the second atlas series identifies the receptor, method and scope of the experiment", () => {
  assert.equal(ATLAS.length, 48);
  assert.equal(receptorClass("IGF1R"), "Receptor tyrosine kinase");
  assert.deepEqual(MODELS.IGF1R.map(m => m.method), ["X-ray", "Cryo-EM", "Cryo-EM"]);
  assert.deepEqual(MODELS.IGF1R.slice(1).map(m => m.span), ["5–32, 37–62", "5–32, 37–62"]);
  assert.equal(documentedAction(getHormone("mgf")!, "IGF1R"), "inactive");
  assert.match(MODELS.GNRHR[0].note, /porcine/);
  assert.deepEqual(MODELS.GHRHR.map(m => m.slug), ["ghrh"]);
  assert.deepEqual(MODELS.CALCR.map(m => m.accessory), [undefined, "RAMP2", undefined, "RAMP2"]);
  assert.deepEqual(MODELS.APLNR.map(m => m.id), ["8XZG", "7W0O", "7W0N"]);
  assert.deepEqual(MODELS.SSTR5.map(m => m.id), ["8X8N", "8ZCJ"]);
});

test("the third series distinguishes details of one model from aligned experiments", () => {
  const entries = ["GHSR", "GHR", "INSR", "LEPR", "MC4R", "PTH1R", "ACVR2B", "AVPR2", "CCK1R", "LHCGR", "FSHR", "NPR1"] as const;
  assert.equal(entries.flatMap(id => HORMONES.filter(h => sourceForAction(h, id))).length, 19);
  for (const id of entries) {
    assert.equal(MODELS[id].length === 1, !!MODELS[id][0].folder);
  }
  assert.deepEqual(MODELS.GHSR[0].details.map(d => d.label), ["Pocket", "Ser3", "Peptide"]);
  assert.deepEqual(MODELS.GHR[0].details.map(d => d.label), ["Chain B", "Chain C", "Side"]);
  assert.deepEqual(MODELS.INSR[0].details.map(d => d.label), ["All four", "EF + GH", "IJ + KL"]);
  assert.deepEqual(MODELS.LEPR[0].details.map(d => d.label), ["Top", "One copy", "Leptin"]);
  assert.equal(documentedAction(getHormone("aod-9604")!, "GHR"), "inactive");
  assert.equal(MODELS.ACVR2B[0].receptor, "Mouse ActRIIB");
  assert.deepEqual(MODELS.PTH1R.map(m => m.span), ["1–32", "1–32"]);
  assert.deepEqual(MODELS.CCK1R.map(m => m.accessory), ["Gαs", "Gα chimera"]);
  assert.equal(receptorClass("NPR1"), "Receptor guanylyl cyclase");
});

test("the fourth series preserves experimental boundaries and 17 sourced actions", () => {
  const entries = ["NPY2R", "MC3R", "MC1R", "MC2R", "CRHR1", "KISS1R", "TRHR", "SSTR1", "SSTR3", "SSTR4", "SCTR", "MLNR"] as const;
  assert.equal(entries.flatMap(id => HORMONES.filter(h => sourceForAction(h, id))).length, 17);
  assert.deepEqual(entries.map(id => MODELS[id][0].id), [
    "7YON", "8W8W", "7F4D", "8GY7", "6P9X", "8ZJD", "7WKD", "8XIP", "8XIR", "7XMS", "6WI9", "8IBV",
  ]);
  assert.equal(MODELS.MC2R[0].accessory, "MRAP1");
  assert.match(MODELS.MC3R[0].study, /10\.2210\/pdb8W8W\/pdb/);
  assert.equal(MODELS.NPY2R[0].span, "3–7, 17–36");
  assert.equal(MODELS.SSTR4[0].slug, "somatostatin");
  assert.equal(documentedAction(getHormone("pasireotide")!, "SSTR4"), "unknown");
  assert.equal(receptorClass("CRHR1"), receptorClass("SCTR"));
  assert.equal(receptorClass("TRHR"), receptorClass("MLNR"));
});

test("the fifth series separates schematics, alternate ligands and clearance", () => {
  assert.deepEqual(ATLAS.filter(a => !MODELS[a.id].length).map(a => a.id), ["AVPR1B", "NPR2"]);
  assert.deepEqual(MODELS.NPR3.map(m => m.slug), ["anp", "bnp", "cnp"]);
  assert.equal(MODELS.AVPR1A[0].ligand, "Atosiban");
  assert.equal(MODELS.CRHR2[0].ligand, "Urocortin 1");
  assert.equal(MODELS.AMY2[0].folder, "cagrilintide");
  assert.equal(MODELS.CALCR[3].folder, undefined);
  assert.equal(documentedAction(getHormone("eloralintide")!, "AMY3"), "unknown");
  assert.equal(ATLAS.flatMap(a => HORMONES.filter(h => sourceForAction(h, a.id))).length, 98);
});
