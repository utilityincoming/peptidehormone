import { test } from "node:test";
import assert from "node:assert/strict";
import { HORMONES, halfLifeForLink } from "./hormones";

test("calculator links preserve catalog minutes across default and requested units", () => {
  const minutes = { min: 1, h: 60, d: 1440 };
  for (const h of HORMONES) {
    if (h.halfLifeMin == null) continue;
    for (const requested of [undefined, "min", "h", "d"] as const) {
      const { value, unit } = halfLifeForLink(h.halfLifeMin, requested);
      if (requested) assert.equal(unit, requested);
      assert.ok(Math.abs(value * minutes[unit] - h.halfLifeMin) < 1e-9, h.slug);
    }
  }
});
