import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import sitemap from "../app/sitemap";
import { ATLAS, atlasEntry, atlasImage, atlasPath, type Angle, viewNames } from "./atlas";
import { MODELS } from "./atlas-structures";
import { FAMILY_MAPS, hasFamilyMap } from "./family-maps";
import { getFamily } from "./families";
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
  for (const [slug, { views, sources }] of Object.entries(FAMILY_MAPS)) {
    assert.ok(getFamily(slug));
    assert.ok(views.length > 1);
    assert.equal(new Set(views.map(v => v[0])).size, views.length);
    for (const [, target] of views) assert.equal(getHormone(target)?.family, slug);
    for (const [, url] of sources) assert.equal(new URL(url).protocol, "https:");
  }
});

test("16 distinct depositions have three views, preview sizes and corresponding catalog records", () => {
  const ids = new Set<string>();
  for (const { id } of ATLAS) {
    for (const model of MODELS[id]) {
      assert.ok(!ids.has(model.id));
      ids.add(model.id);
      assert.match(model.doi, /^10\.\d+\//);
      const hormone = getHormone(model.slug)!;
      assert.equal(documentedAction(hormone, model.id === "9BUB" ? "CALCR" : id), "agonist");
      for (const a of Object.keys(viewNames) as Angle[]) {
        for (const w of a === "complex" ? [480, 960, 1440] : [1440]) {
          const file = "public" + atlasImage(model.id, a, w);
          assert.ok(existsSync(file), file);
        }
      }
    }
  }
  assert.equal(ids.size, 16);
  assert.deepEqual(MODELS.AMY1.map(m => m.slug), ["cagrilintide", "cagrilintide"]);
  assert.deepEqual(MODELS.GIPR.map(m => m.span), ["1–30", "1–32", "1–27"]);
  assert.equal(MODELS.SSTR2.find(m => m.id === "7XAV")?.span, "2–7");
});
