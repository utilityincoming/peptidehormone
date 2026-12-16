import assert from "node:assert/strict";
import test from "node:test";
import { cardArt, cardArtAlt } from "./card-art";

test("the same slug always yields the same marks", () => {
  const a = cardArt("semaglutide", "incretins-metabolic");
  const b = cardArt("semaglutide", "incretins-metabolic");
  assert.equal(a, b);
  assert.deepEqual(cardArt("glp-1", "incretins-metabolic").marks, cardArt("glp-1", "incretins-metabolic").marks);
  assert.ok(a.kinds.length >= 3 && a.kinds.length <= 5);
});

test("alt text names the family, the shapes, and one clause", () => {
  const spec = cardArt("amylin", "incretins-metabolic");
  const alt = cardArtAlt("Incretins & metabolic", spec.kinds, "Blood sugar rises more slowly when this partner accompanies insulin.");
  assert.match(alt, /^Abstract Incretins & metabolic artwork: .+ — Blood sugar rises more slowly when this partner accompanies insulin$/);
});
