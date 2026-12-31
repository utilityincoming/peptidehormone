// Related-molecule selection for monograph cards.
// Order: the parent hormone, engineered children, siblings that share that
// parent, reviewed physiological connections, then the rest of the family.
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
  for (const slug of Object.keys(physiologyLinks[h.slug] ?? {})) push(getHormone(slug));
  for (const member of hormonesByFamily(h.family)) push(member);
  return out.slice(0, limit);
}

// Cross-family cards need a specific reason to appear ahead of the family list.
export const physiologyLinks: Record<string, Record<string, string>> = {
  crh: { acth: "Follow the signal from the pituitary to the adrenal cortex, where ACTH stimulates cortisol synthesis." },
  acth: { crh: "Trace ACTH release back to the hypothalamic signal that stimulates pituitary corticotrophs." },
  ghrelin: {
    pyy: "Compare the rise in ghrelin before a meal with the rise in PYY after it.",
    leptin: "Ghrelin varies around meals. Leptin reports the size of fat stores over a longer interval.",
  },
  pyy: { ghrelin: "Compare the intestinal signal after a meal with the stomach signal that rises before it." },
  leptin: { pyy: "Compare the signal from fat stores with the shorter signal intestinal cells release after a meal." },
  insulin: { adiponectin: "See how circulating adiponectin relates to insulin sensitivity." },
  adiponectin: { insulin: "Follow insulin from pancreatic beta cells to glucose uptake in muscle and fat." },
  amylin: { calcitonin: "The calcitonin receptor pairs with an accessory protein to form an amylin receptor." },
  eloralintide: { calcitonin: "The AMY1 receptor in eloralintide assays pairs the calcitonin receptor with RAMP1." },
  calcitonin: { amylin: "See how an accessory protein changes the calcitonin receptor’s response to amylin." },
};
export const neighborReasons: Record<string, Record<string, string>> = {
  ...physiologyLinks,
  humanin: { "mots-c": "Both appear in human blood samples. One study compared ages, the other measured changes after cycling." },
  "mots-c": { humanin: "Compare the mouse insulin experiments with the rat studies of humanin and its analogs." },
  "aod-9604": {
    "growth-hormone": "Find residues 177–191 at the end of the parent hormone.",
    "igf-1": "The developers wanted to separate fat metabolism from growth hormone’s IGF-1 signal.",
    "igf-2": "Compare two growth factors with different dependence on growth hormone.",
    mgf: "A second fragment whose identity depends on which part of the precursor was retained.",
    "igf-1-lr3": "Compare the extension on this analog with the short tail retained in AOD-9604.",
  },
  "cjc-1295": {
    ghrh: "Compare the first 29 residues with the four positions Jetté’s group changed.",
    tesamorelin: "Tesamorelin keeps all 44 residues and carries its modification at the opposite end.",
    sermorelin: "Sermorelin ends at Arg29. The albumin-binding analog adds a modified lysine.",
    "growth-hormone": "The overnight samples tracked the hormone released by the pituitary.",
    "igf-1": "Mean IGF-1 stayed elevated for nine to eleven days after the long-acting analog.",
  },
  ipamorelin: {
    ghrelin: "The stomach peptide and the synthetic pentapeptide share a receptor.",
    "growth-hormone": "This is the hormone that peaked about 40 minutes into the human study.",
    "igf-1": "Trace the next signal downstream of the growth hormone pulse.",
    "igf-2": "Compare the regulation of IGF-2 with the GH-dependent production of IGF-1.",
    mgf: "A pituitary hormone pulse leaves the local muscle response to mechanical load unmeasured.",
  },
  "tb-500": {
    "thymosin-beta-4": "Find residues 17–23 within the full 43-residue chain.",
    "thymosin-alpha-1": "The thymosin name also belongs to a different 28-residue peptide.",
    "ghk-cu": "Here the identity check turns on copper binding. For TB-500 it turns on acetylation.",
    glutathione: "Compare the unusual first bond of a tripeptide with the modified first residue of TB-500.",
    "bpc-157": "The human knee series names thymosin β4 alongside BPC-157. It leaves the fragment’s identity unresolved.",
  },
  tirzepatide: {
    gip: "The developers started with the GIP sequence and changed how it interacts with the GLP-1 receptor.",
    "glp-1": "At the same receptor, native GLP-1 and tirzepatide recruit beta-arrestin to different degrees.",
    glucagon: "El and colleagues measured glucagon as well as insulin after exposing human islets to tirzepatide.",
    amylin: "Cagrilintide pairs an amylin signal with semaglutide. Tirzepatide pairs GIP and GLP-1 activity in one chain.",
    insulin: "Insulin secretion was the readout when researchers blocked GIP receptors in human islets.",
    retatrutide: "TRIUMPH-5 compared these drugs in adults with obesity. Its primary endpoint was weight change at 80 weeks.",
  },
  retatrutide: {
    "glp-1": "Follow the insulin response shared by GLP-1 and two of retatrutide’s receptor pathways.",
    semaglutide: "TRANSCEND-T2D-2 compared these drugs in adults with type 2 diabetes. Its primary endpoint was A1C.",
    tirzepatide: "TRIUMPH-5 compared these drugs in adults with obesity. Its primary endpoint was weight change at 80 weeks.",
    liraglutide: "Compare the daily GLP-1 analog’s fatty chain with the longer chain attached to retatrutide.",
    exenatide: "Exenatide and retatrutide both have 39 residues, yet their receptor profiles differ.",
    survodutide: "Both activate GLP-1 and glucagon receptors. Retatrutide also activates GIP receptors.",
  },
  cagrilintide: {
    amylin: "Compare the pancreatic signal released with insulin at meals with a drug that circulates for days.",
    pramlintide: "Pramlintide’s mealtime indication predates the weekly cagrilintide trials.",
    eloralintide: "Compare selectivity for amylin receptors with cagrilintide’s activity at the calcitonin receptor alone.",
    amycretin: "Amycretin puts two signals on one molecule. REDEFINE 1 paired two molecules.",
    "glp-1": "Semaglutide supplies the GLP-1 receptor activity in the combination arm of REDEFINE 1.",
  },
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
