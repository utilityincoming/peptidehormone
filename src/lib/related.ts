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
  tesamorelin: {
    ghrh: "Line up the 44 residues. Tesamorelin adds a six-carbon group to the first tyrosine.",
    sermorelin: "Sermorelin ends at residue 29. Tesamorelin keeps the remaining 15.",
    "cjc-1295": "Both stimulate GH release. The albumin-binding form of CJC-1295 extends that signal across days.",
    "growth-hormone": "The pituitary releases GH in response to tesamorelin. Giving GH directly bypasses that step.",
    "igf-1": "The Falutz trial measured IGF-1 alongside the CT scans. The blood marker and visceral fat were separate endpoints.",
  },
  sermorelin: {
    ghrh: "Follow the native sequence to arginine 29, where sermorelin ends.",
    tesamorelin: "Tesamorelin keeps the full chain. Its visceral fat trial answers a different question from the Geref growth studies.",
    "cjc-1295": "Both use the first 29 residues as a starting point. The albumin-binding analog changes how long the signal lasts.",
    "growth-hormone": "The diagnostic Geref test measured how much GH the pituitary released after stimulation.",
    "igf-1": "A GH peak follows the pituitary challenge. IGF-1 reflects a later step in the same growth pathway.",
  },
  semaglutide: {
    "glp-1": "Compare alanine at position 8 with semaglutide’s substitution at the DPP-4 cleavage site.",
    liraglutide: "Lau’s group compared albumin binding against this earlier analog with its shorter fatty chain.",
    exenatide: "The venom peptide behind exenatide uses glycine at the site where semaglutide uses Aib.",
    retatrutide: "Semaglutide targets GLP-1 receptors. Retatrutide also activates GIP and glucagon receptors.",
    survodutide: "The additional glucagon receptor activity distinguishes this dual agonist from semaglutide.",
  },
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
