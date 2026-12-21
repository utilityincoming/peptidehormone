import { aliasesFor } from "./aliases";
import type { Hormone } from "./hormones";

export type NameMatch = { label: string; note?: string };

const catalogLabels: Record<string, NameMatch[]> = {
  "thymosin-alpha-1": [{ label: "Thymosin alpha-1" }, { label: "TA1" }],
  // LY3437943 is documented in PMID 35985340. American Peptides lists it as AP-RTA-3.
  retatrutide: [{ label: "LY3437943" }, { label: "AP-RTA-3", note: "Vendor label" }],
  // The monograph covers both forms and keeps their evidence distinct.
  "cjc-1295": [
    { label: "CJC-1295 (no DAC)", note: "Non-DAC variant covered in this entry" },
    { label: "Modified GRF 1-29", note: "Non-DAC variant covered in this entry" },
    { label: "Mod GRF 1-29", note: "Non-DAC variant covered in this entry" },
    { label: "CJC-1295 (with DAC)", note: "DAC variant covered in this entry" },
  ],
};

export function normalizeName(value: string) {
  return value.toLowerCase().replace(/[\s\p{Pd}()™]/gu, "");
}

export function catalogNames(hormone: Hormone): NameMatch[] {
  return [
    ...(catalogLabels[hormone.slug] ?? []),
    ...aliasesFor(hormone.slug).map((label) => ({ label })),
    ...[hormone.abbr, hormone.name].flatMap((label) => label ? [{ label }] : []),
  ];
}

export function catalogNameMatch(hormone: Hormone, query: string): NameMatch | undefined {
  const key = normalizeName(query);
  if (!key || query.trim().toLowerCase() === hormone.name.toLowerCase()) return;
  // Match exact normalized labels so a fragment of a name cannot imply equivalence.
  return catalogNames(hormone).find(({ label }) => normalizeName(label) === key);
}

// Search rank is separate from equivalence. Partial names can help discovery
// without being treated as exact aliases by catalogNameMatch.
export function catalogRank(h: Hormone, query: string): number | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  if (h.name.toLowerCase() === q) return 0;
  if (catalogNameMatch(h, q)) return 1;
  if (catalogNames(h).some(({ label }) => label.toLowerCase().includes(q))) return 2;
  if ([h.card, h.summary, h.class, h.source, h.receptor].some(text => text?.toLowerCase().includes(q))) return 3;
}
