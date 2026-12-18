import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`));
  assert.ok(match, name);
  return match[1];
}

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const linear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const r = linear((n >> 16) & 255);
  const g = linear((n >> 8) & 255);
  const b = linear(n & 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("the evidence ramp runs brass to oxblood to concrete and stays ordered in grayscale", () => {
  const ramp = [
    token("--evidence-established"),
    token("--evidence-clinical"),
    token("--evidence-investigational"),
    token("--evidence-preclinical"),
    token("--evidence-limited"),
  ];
  assert.equal(ramp[1], "#7A2B2B");
  assert.equal(ramp[4], "#D9D3C7");
  const levels = ramp.map(luminance);
  for (let i = 1; i < levels.length; i++) assert.ok(levels[i] > levels[i - 1] + 0.02);
});

test("figure roles keep teal, oxblood, and ligand brass apart", () => {
  const native = token("--figure-agonist");
  const analog = token("--figure-antagonist");
  const ligand = token("--figure-ligand");
  assert.equal(native, "#0F5E63");
  assert.equal(analog, "#7A2B2B");
  assert.equal(ligand, "#6B5424");
  assert.equal(token("--accent-amber"), ligand);
  const levels = [native, analog, ligand].map(luminance);
  assert.equal(new Set(levels.map((level) => level.toFixed(3))).size, 3);
  for (const ground of ["#F2ECE1", "#D9D3C7"]) {
    const lighter = luminance(ground);
    const darker = luminance(ligand);
    const contrast = (lighter + 0.05) / (darker + 0.05);
    assert.ok(contrast >= 4.5, ground);
  }
});

test("printed tier ink stays darker than concrete and ordered the same way", () => {
  const tiers = [
    token("--tier-established"),
    token("--tier-clinical"),
    token("--tier-investigational"),
    token("--tier-preclinical"),
    token("--tier-limited"),
  ];
  const concrete = luminance("#D9D3C7");
  const levels = tiers.map(luminance);
  for (const level of levels) {
    const ratio = (concrete + 0.05) / (level + 0.05);
    assert.ok(ratio >= 4.5);
  }
  for (let i = 1; i < levels.length; i++) assert.ok(levels[i] > levels[i - 1]);
});
