import assert from "node:assert/strict";
import test from "node:test";
import mark from "../assets/brand.json";
import { chainPath } from "./chain.mjs";

test("the four-node Chain matches the approved light and dark favicon", () => {
  assert.deepEqual(mark.light, { chain: "#0F5E63", end: "#7A2B2B" });
  assert.deepEqual(mark.dark, { chain: "#63E3DA", end: "#FF8077" });
  assert.equal(chainPath(mark), "M4 24 12 14 20 18 28 8");
  assert.equal(mark.viewBox, "0 0 32 32");
  assert.equal(mark.radius, 4);
  assert.equal(mark.stroke, 3);
  for (const [i, [x, y]] of mark.nodes.entries()) {
    assert.ok(Math.min(x, y, 32 - x, 32 - y) >= mark.radius);
    if (i > 0) {
      const [prevX, prevY] = mark.nodes[i - 1];
      assert.ok(Math.hypot(x - prevX, y - prevY) > 2 * mark.radius);
    }
  }
});
