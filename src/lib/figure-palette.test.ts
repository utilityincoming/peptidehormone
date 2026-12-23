import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  EVIDENCE_INK, EVIDENCE_RAMP, EVIDENCE_TIERS, EVIDENCE_TOKEN, FAMILY_INK_PAIR, INK_PAIRS,
  LIGAND_AMBER, PLATE_INSET, contrast, lightness, type Theme,
} from "./figure-palette";
import { FAMILIES } from "./families";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const token = (name: string) => {
  const m = css.match(new RegExp(`${name}:\\s*(#[0-9A-Fa-f]{6})`));
  assert.ok(m, name);
  return m[1].toUpperCase();
};
const SURFACE: Record<Theme, string[]> = { light: ["#F2ECE1", "#F7F3EB"], dark: ["#1A1714", "#1E1B18"] };
const CONCRETE: Record<Theme, string> = { light: "#D9D3C7", dark: "#2A2622" };

test("the evidence ramp runs cool to warm with monotonic lightness in both themes", () => {
  const light = EVIDENCE_TIERS.map((t) => lightness(EVIDENCE_RAMP[t].light));
  const dark = EVIDENCE_TIERS.map((t) => lightness(EVIDENCE_RAMP[t].dark));
  for (let i = 1; i < 5; i++) {
    // At least 10 L* between neighbours, so adjacent grades separate in grayscale.
    assert.ok(light[i] - light[i - 1] >= 10, `light ${EVIDENCE_TIERS[i]}`);
    assert.ok(dark[i - 1] - dark[i] >= 10, `dark ${EVIDENCE_TIERS[i]}`);
  }
});

test("globals.css mirrors the ramp and the printed tier ink", () => {
  for (const t of EVIDENCE_TIERS) {
    assert.equal(token(`--evidence-${EVIDENCE_TOKEN[t]}`), EVIDENCE_RAMP[t].light, t);
  }
  const ink = ["established", "clinical", "investigational", "preclinical", "limited"].map((n) => token(`--tier-${n}`));
  assert.deepEqual(ink, EVIDENCE_TIERS.map((t) => EVIDENCE_INK[t].light));
});

test("printed tier ink clears 4.5:1 on surfaces and its own pill tint, ordered like the ramp", () => {
  for (const theme of ["light", "dark"] as Theme[]) {
    const levels = EVIDENCE_TIERS.map((t) => lightness(EVIDENCE_INK[t][theme]));
    for (let i = 1; i < 5; i++) {
      assert.ok(theme === "light" ? levels[i] > levels[i - 1] : levels[i] < levels[i - 1], `${theme} order`);
    }
    for (const t of EVIDENCE_TIERS) {
      for (const ground of [...SURFACE[theme], CONCRETE[theme]]) {
        assert.ok(contrast(EVIDENCE_INK[t][theme], ground) >= 4.5, `${theme} ${t} on ${ground}`);
      }
    }
  }
});

test("printed grades and swatches retain contrast on the current reading surfaces", () => {
  for (const [index, theme] of (["light", "dark"] as const).entries()) {
    for (const name of ["porcelain", "surface-raised", "surface-deep", "mist", "plate-inset-surface"]) {
      const values = [...css.matchAll(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`, "g"))];
      const ground = values[index][1];
      for (const tier of EVIDENCE_TIERS) {
        assert.ok(contrast(EVIDENCE_INK[tier][theme], ground) >= 4.5, `${theme} ${tier} text on ${name}`);
        assert.ok(contrast(EVIDENCE_RAMP[tier][theme], ground) >= 3, `${theme} ${tier} swatch on ${name}`);
      }
    }
  }
});

test("all swatches clear 3:1 on their ground in both themes", () => {
  assert.match(css, /\.evidence-ramp \{[^}]*border: 1px solid color-mix\(in srgb, var\(--ink\) 72%/);
  assert.ok(contrast("#4F4A44", "#F2ECE1") >= 3); // the 72% ink hairline on bone, rounded down
  for (const t of EVIDENCE_TIERS) {
    assert.ok(contrast(EVIDENCE_RAMP[t].dark, "#1A1714") >= 3, t);
    assert.ok(css.includes(`--evidence-${EVIDENCE_TOKEN[t]}: ${EVIDENCE_RAMP[t].dark};`), t);
    assert.ok(contrast(EVIDENCE_RAMP[t].light, "#F2ECE1") >= 3, t);
  }
});

test("each ink pair separates ligand, receptor and inset by 3:1 in both themes", () => {
  for (const theme of ["light", "dark"] as Theme[]) {
    const inset = PLATE_INSET[theme];
    const ligand = LIGAND_AMBER[theme];
    assert.ok(contrast(ligand, inset) >= 3, `${theme} ligand/inset`);
    for (const [key, pair] of Object.entries(INK_PAIRS)) {
      const receptor = pair.receptor[theme];
      assert.ok(contrast(receptor, inset) >= 3, `${theme} ${key} receptor/inset`);
      assert.ok(contrast(receptor, ligand) >= 3, `${theme} ${key} receptor/ligand`);
    }
  }
});

test("globals.css mirrors the six pairs, the ligand and the inset", () => {
  assert.equal(Object.keys(INK_PAIRS).length, 6);
  assert.equal(token("--ink-ligand"), LIGAND_AMBER.light);
  assert.equal(token("--plate-inset-surface"), PLATE_INSET.light);
  for (const [key, pair] of Object.entries(INK_PAIRS)) {
    assert.equal(token(`--ink-pair-${key}`), pair.receptor.light, key);
    assert.match(css, new RegExp(`\\.figure-plate\\[data-ink-pair="${key}"\\] \\{ --plate-receptor: var\\(--ink-pair-${key}\\); \\}`));
  }
});

test("every family maps to one sanctioned pair", () => {
  for (const f of FAMILIES) assert.ok(FAMILY_INK_PAIR[f.slug] in INK_PAIRS, f.slug);
  assert.equal(Object.keys(FAMILY_INK_PAIR).length, FAMILIES.length);
});

test("the contrast audit covers the live ramp in both themes and both simulations", () => {
  const rows = JSON.parse(readFileSync("docs/ux-audit/tier-contrast.json", "utf8"));
  assert.equal(rows.length, EVIDENCE_TIERS.length * 2);
  for (const theme of ["light", "dark"] as const) {
    for (const tier of EVIDENCE_TIERS) {
      const entry = rows.find((row: { theme: string; label: string }) =>
        row.theme === theme && row.label === tier.toUpperCase());
      assert.equal(entry.swatch, EVIDENCE_RAMP[tier][theme]);
      assert.equal(entry.Lstar, Number(lightness(entry.swatch).toFixed(2)));
      assert.ok(css.includes(`--tier-${EVIDENCE_TOKEN[tier]}: ${EVIDENCE_INK[tier][theme]};`));
      for (const mode of ["normal", "protanopia", "deuteranopia"]) {
        assert.ok(entry[mode] >= 3, `${tier} in ${theme} under ${mode}`);
      }
    }
  }
});
