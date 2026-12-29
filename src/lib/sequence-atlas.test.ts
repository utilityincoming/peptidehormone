import assert from "node:assert/strict";
import test from "node:test";
import { atlasSelection, sequenceLinks } from "./sequence-atlas";
import { SEQUENCES } from "./sequences";

test("only distinct forms with a documented shared register can be paired", () => {
  assert.equal(atlasSelection("maridebart-cafraglutide"), null);
  assert.equal(atlasSelection("glp-1", "glp-1")?.secondary, undefined);
  assert.equal(atlasSelection("glp-1", "tirzepatide")?.secondary, undefined);
  assert.deepEqual(atlasSelection("glp-1", "semaglutide")?.alignment?.changes,
    ["8 · A → X", "34 · K → R", "37 · absent → G"]);
  for (const s of SEQUENCES) {
    const selected = atlasSelection(s.slug);
    assert.equal(selected?.primary, s);
    for (const peer of selected!.choices) assert.ok(atlasSelection(peer.slug, s.slug)?.alignment);
  }
});

test("preserve direct citations and link only explicit source identifiers", () => {
  for (const s of SEQUENCES) {
    const links = sequenceLinks(s);
    if (s.sourceUrl) assert.equal(links[0].href, s.sourceUrl);
    else for (const link of links) assert.ok(s.source.includes(link.label));
    for (const link of links) assert.equal(new URL(link.href).protocol, "https:");
  }
  assert.deepEqual(sequenceLinks({ ...SEQUENCES[0], sourceUrl: undefined, source: "Text only" }), []);
});
