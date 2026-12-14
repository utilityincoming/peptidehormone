// Related-molecule selection for monograph cards.
// Order: the parent hormone, engineered children, siblings that share that
// parent, then the rest of the family. The first five are what the page shows.
// Insights stay a separate list (insightsForHormone) so a card is always a molecule.

import { getHormone, hormonesByFamily, HORMONES, type Hormone } from "@/lib/hormones";

export function relatedMolecules(h: Hormone, limit = 5): Hormone[] {
  const out: Hormone[] = [];
  const push = (candidate?: Hormone) => {
    if (!candidate || candidate.slug === h.slug) return;
    if (out.some((item) => item.slug === candidate.slug)) return;
    out.push(candidate);
  };
  if (h.parent) push(getHormone(h.parent));
  for (const child of HORMONES) if (child.parent === h.slug) push(child);
  if (h.parent) for (const sib of HORMONES) if (sib.parent === h.parent) push(sib);
  for (const member of hormonesByFamily(h.family)) push(member);
  return out.slice(0, limit);
}

// Only the paired monographs with reviewed comparisons override the card summary.
export const neighborReasons: Record<string, Record<string, string>> = {
  "bpc-157": {
    "thymosin-alpha-1": "The knee paper names thymosin β4 as the second peptide. The immune studies of thymosin α1 concern a different molecule.",
    "thymosin-beta-4": "Four patients in the BPC-157 knee series also received what the authors called thymosin β4.",
    "ghk-cu": "Compare the rat wound chambers used for GHK-Cu with the rodent reperfusion models used for BPC-157.",
    glutathione: "The BPC-157 reperfusion review asks how cells handle oxidative stress. Glutathione helps explain that chemistry.",
    "tb-500": "Check the sequence before treating the knee paper’s reference to thymosin β4 as evidence for its fragment.",
  },
  "ghk-cu": {
    "thymosin-alpha-1": "Compare the immune responses studied with thymosin α1 with the matrix enzymes measured after GHK-Cu.",
    "thymosin-beta-4": "Two parts of wound repair meet here. Thymosin β4 binds actin inside cells while the GHK-Cu assay tracked an enzyme outside them.",
    glutathione: "Both chains contain three residues. Glutathione’s cysteine gives it a reactive sulfur group that GHK lacks.",
    "bpc-157": "Compare a wound chamber in a rat with a phone survey of knee pain in people. The two studies mean different things by recovery.",
    "tb-500": "GHK changes when it binds copper. With TB-500 the identity question starts with how much of thymosin β4 the fragment contains.",
  },
  epitalon: {
    "thymosin-alpha-1": "The Epitalon mortality paper included thymic extracts. Check the preparation before attributing those results to a single thymic peptide.",
    "thymosin-beta-4": "Compare division in the Epitalon fibroblast cultures with cell migration in repair studies of thymosin β4.",
    "ghk-cu": "Both experiments used fibroblasts. One counted passages and the other measured MMP-2 in the culture medium.",
    glutathione: "Read the sequences side by side. Glutathione has three residues and an unusual glutamate linkage, while AEDG has four residues.",
    "bpc-157": "Check the second ingredient in both records. The longevity study used extracts and four knee patients received a second peptide.",
  },
};
