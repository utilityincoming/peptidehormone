import assert from "node:assert/strict";
import test from "node:test";
import mark from "../assets/brand.json";

test("the ligand bar keeps native, bond, and analog on three inks", () => {
  assert.equal(mark.teal, "#0F5E63");
  assert.equal(mark.ligand, "#6B5424");
  assert.equal(mark.oxblood, "#7A2B2B");
  assert.equal(mark.coral, mark.oxblood);
  const nativeRight = mark.native.cx + mark.native.r;
  const analogLeft = mark.analog.cx - mark.analog.r;
  assert.ok(mark.bond.x < nativeRight);
  assert.ok(mark.bond.x + mark.bond.width > analogLeft);
  assert.ok(analogLeft - nativeRight > 4);
});
