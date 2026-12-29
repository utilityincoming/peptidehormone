import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import mark from "../assets/brand.json";
import { chainSvg } from "./chain.mjs";

test("the adaptive favicon and static sharing mark stay in sync with the wordmark", () => {
  const adaptive = chainSvg(mark, { adaptive: true });
  const light = chainSvg(mark);
  for (const file of ["src/app/icon.svg", "public/favicon.svg"]) {
    assert.equal(readFileSync(file, "utf8").trim(), adaptive, file);
  }
  for (const file of ["public/brand-mark.svg", "public/mark.svg", "public/mark-solid.svg"]) {
    assert.equal(readFileSync(file, "utf8").trim(), light, file);
  }
});
