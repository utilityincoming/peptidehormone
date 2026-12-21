// Regenerate with node_modules/.bin/tsx scripts/ux/tier-contrast.ts
import { writeFileSync } from "node:fs";
import { EVIDENCE_RAMP, EVIDENCE_TIERS, lightness } from "../../src/lib/figure-palette";

// Machado et al. (2009), severity 1.0. Apply to both colors in linear sRGB,
// with the same channel clipping as tests/browser/design-system.spec.ts.
const matrices = {
  normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protanopia: [[.152286, 1.052583, -.204868], [.114503, .786281, .099216], [-.003882, -.048116, 1.051998]],
  deuteranopia: [[.367322, .860646, -.227968], [.280085, .672501, .047413], [-.011820, .042940, .968881]],
};

function luminance(hex: string, matrix: number[][]) {
  const rgb = hex.slice(1).match(/../g)!.map(byte => {
    const c = parseInt(byte, 16) / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  return matrix.reduce((sum, row, i) => {
    const channel = row.reduce((value, coeff, j) => value + coeff * rgb[j], 0);
    return sum + Math.max(0, Math.min(1, channel)) * [.2126, .7152, .0722][i];
  }, 0);
}

const round = (value: number) => Number(value.toFixed(2));
const rows = (["light", "dark"] as const).flatMap(theme => EVIDENCE_TIERS.map(tier => {
  const swatch = EVIDENCE_RAMP[tier][theme];
  const background = theme === "light" ? "#F2ECE1" : "#1A1714";
  const ratios = Object.entries(matrices).map(([vision, matrix]) => {
    const a = luminance(swatch, matrix);
    const b = luminance(background, matrix);
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (ratio < 3) {
      console.error(theme, tier, vision, ratio);
      process.exitCode = 1;
    }
    return [vision, round(ratio)];
  });
  return { theme, label: tier.toUpperCase(), swatch, background, Lstar: round(lightness(swatch)), ...Object.fromEntries(ratios) };
}));
writeFileSync("docs/ux-audit/tier-contrast.json", JSON.stringify(rows, null, 2) + "\n");
