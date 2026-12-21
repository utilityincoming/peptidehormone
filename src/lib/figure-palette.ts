// Figure palette: the evidence ramp and the six sanctioned figure ink pairs.
//
// This module is the source of truth. globals.css mirrors the light values as
// custom properties, and figure-palette.test.ts fails if the two drift or if
// any pair drops below the contrast floor. SVG reads colors through `ink()`,
// which writes `var(--token, #hex)`, so a figure still prints its two inks
// when stylesheets are off.
//
// globals.css applies the dark values under prefers-color-scheme: dark. In a
// dark plate, text set in the receptor hue uses a tint (the receptor ink mixed
// 35% toward the page ink), because no single dark receptor ink can clear both
// 4.5:1 for text and 3:1 from the amber ligand. Strokes keep the ink itself.

export type Theme = "light" | "dark";
type Pair = Record<Theme, string>;

/** WCAG relative luminance of a #RRGGBB color. */
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

export function contrast(a: string, b: string): number {
  const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (hi + 0.05) / (lo + 0.05);
}

/** CIE L* (0–100), the lightness a grayscale print reproduces. */
export function lightness(hex: string): number {
  const y = luminance(hex);
  return y > 216 / 24389 ? 116 * Math.cbrt(y) - 16 : (24389 / 27) * y;
}

// ── Evidence ramp ────────────────────────────────────────────────────────────
// CIELCh (D65) hue targets 282°, 213°, 140°, 88°, 55°. Lightness starts
// at 5 on paper and 96 on dark, with 10.5 L* per step before sRGB rounding.
export const EVIDENCE_TIERS = ["Established", "Clinical", "Investigational", "Preclinical", "Limited"] as const;
export type EvidenceTier = (typeof EVIDENCE_TIERS)[number];

/** Swatch fills: badges' rules, glance-table rules, ramp keys. */
export const EVIDENCE_RAMP: Record<EvidenceTier, Pair> = {
  Established: { light: "#00102B", dark: "#F1F3FF" },
  Clinical: { light: "#002C31", dark: "#7EE5F5" },
  Investigational: { light: "#19471A", dark: "#95C58F" },
  Preclinical: { light: "#695302", dark: "#B7994C" },
  Limited: { light: "#AA5A29", dark: "#BF6B39" },
};

/** Printed tier ink: the same hue sequence, dark enough for 4.5:1 on concrete. */
export const EVIDENCE_INK: Record<EvidenceTier, Pair> = {
  Established: { light: "#132C52", dark: "#E2E7FF" },
  Clinical: { light: "#023B42", dark: "#82E9F9" },
  Investigational: { light: "#19471A", dark: "#A8D8A2" },
  Preclinical: { light: "#574500", dark: "#DBBB6C" },
  Limited: { light: "#843A08", dark: "#F69A65" },
};

export const EVIDENCE_TOKEN: Record<EvidenceTier, string> = {
  Established: "established",
  Clinical: "clinical",
  Investigational: "investigational",
  Preclinical: "preclinical",
  Limited: "limited",
};

// ── Figure inks ──────────────────────────────────────────────────────────────
// Every structural or pathway figure prints in exactly two inks: amber for the
// ligand, and one receptor ink chosen by the figure's context. Both sit on the
// plate inset, and each of the three (inset, ligand, receptor) clears 3:1
// against the other two, so the ligand separates from the receptor by
// lightness alone and survives grayscale.

export const PLATE_INSET: Pair = { light: "#F7F3EB", dark: "#1E1B18" };
export const LIGAND_AMBER: Pair = { light: "#B77805", dark: "#FEC06F" };

export const INK_PAIRS = {
  metabolic: { label: "Metabolic", receptor: { light: "#033D3D", dark: "#357B7B" } },
  neuroendocrine: { label: "Neuroendocrine", receptor: { light: "#292F69", dark: "#616DAD" } },
  reproductive: { label: "Reproductive", receptor: { light: "#54234B", dark: "#956089" } },
  growth: { label: "Growth and repair", receptor: { light: "#193D1B", dark: "#557A55" } },
  "vascular-mineral": { label: "Vascular and mineral", receptor: { light: "#621D1C", dark: "#A75C56" } },
  mitochondrial: { label: "Mitochondrial", receptor: { light: "#3B3530", dark: "#776F6A" } },
} as const satisfies Record<string, { label: string; receptor: Pair }>;

export type InkPair = keyof typeof INK_PAIRS;

/** Each of the twelve families prints its figures in one sanctioned pair. */
export const FAMILY_INK_PAIR: Record<string, InkPair> = {
  "incretins-metabolic": "metabolic",
  "gut-appetite": "metabolic",
  adipokines: "metabolic",
  neuropeptides: "neuroendocrine",
  melanocortins: "neuroendocrine",
  "reproductive-gonadal": "reproductive",
  "growth-repair": "growth",
  "muscle-tgfb": "growth",
  repair: "growth",
  cardiovascular: "vascular-mineral",
  "calcium-bone": "vascular-mineral",
  mitochondrial: "mitochondrial",
};

/** The graphite pair: for figures that belong to no family (tools, methodology, site-wide explainers). */
export const NEUTRAL_PAIR: InkPair = "mitochondrial";

export function inkPairForFamily(slug: string): InkPair {
  return FAMILY_INK_PAIR[slug] ?? "mitochondrial";
}

/** Figure roles, resolved inside a `.figure-plate[data-ink-pair]`. */
export type FigureRole = "ligand" | "receptor" | "inset" | "ink";

/**
 * A paint value for SVG presentation attributes. The fallback is the light
 * value, so a figure keeps its inks with CSS disabled.
 */
export function ink(role: FigureRole, pair: InkPair): string {
  switch (role) {
    case "ligand":
      return `var(--plate-ligand, ${LIGAND_AMBER.light})`;
    case "receptor":
      return `var(--plate-receptor, ${INK_PAIRS[pair].receptor.light})`;
    case "inset":
      return `var(--plate-inset, ${PLATE_INSET.light})`;
    case "ink":
      return "var(--ink, #14110F)";
  }
}
