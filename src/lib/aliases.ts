// Verified brand / INN aliases for catalog molecules — the names people type
// into search. Used in <title>, meta description, JSON-LD alternateName, and
// a matching FAQ so schema and visible copy stay identical.
//
// Only regulator-documented brand names and official INNs that resolve to this molecule.
// Investigational compounds with no marketed brand are intentionally absent.
// A wrong alias is worse than none.
//
// One documented exception: retatrutide's media nickname "GLP-3". It is not a
// brand or an INN, but it is the search term most of the public actually types,
// and it resolves to exactly one molecule. The per-molecule override below is
// keyed by slug so the carve-out stays visible and reversible.

import type { Hormone } from "./hormones";
import { composeMetaDescription } from "./meta";

export const ALIASES: Record<string, string[]> = {
  retatrutide: ["GLP-3"],
  "thymosin-alpha-1": ["thymalfasin", "Zadaxin"],
  semaglutide: ["Ozempic", "Wegovy", "Rybelsus"],
  tirzepatide: ["Mounjaro", "Zepbound"],
  liraglutide: ["Victoza", "Saxenda"],
  exenatide: ["Byetta", "Bydureon"],
  pramlintide: ["Symlin"],
  "pt-141": ["Vyleesi"],
  tesamorelin: ["Egrifta"],
  leuprolide: ["Lupron", "Eligard"],
  goserelin: ["Zoladex"],
  cetrorelix: ["Cetrotide"],
  octreotide: ["Sandostatin"],
  lanreotide: ["Somatuline"],
  pasireotide: ["Signifor"],
};

export function aliasesFor(slug: string): string[] {
  return ALIASES[slug] ?? [];
}

const profileSnippets: Partial<Record<string, { title?: string; description: string }>> = {
  gip: {
    description: "GIP is the second incretin: K-cells release it after a meal to boost glucose-dependent insulin release. Its fat-tissue and brain actions differ from GLP-1.",
  },
  glucagon: {
    title: "Glucagon and Insulin: How Glucagon Raises Blood Sugar",
    description: "Glucagon raises blood glucose during fasting by driving liver glycogenolysis and gluconeogenesis. It opposes insulin and also increases energy expenditure.",
  },
  amylin: {
    description: "Amylin is co-secreted with insulin. It slows gastric emptying, suppresses glucagon after meals and promotes satiety, shaping the post-meal glucose curve.",
  },
  "growth-hormone": {
    title: "Growth Hormone (GH) and the Role of IGF-1",
    description: "Growth hormone (GH) is released from the pituitary in pulses set by GHRH and somatostatin. Much of its anabolic effect runs through liver-made IGF-1.",
  },
  "igf-1": {
    description: "IGF-1 is made mainly in the liver in response to growth hormone and carries out much of GH's growth effect. Binding proteins control how much is available.",
  },
  ghrh: {
    description: "GHRH is the hypothalamic signal that tells the pituitary to make and release growth hormone. Somatostatin opposes it; analogs amplify natural GH pulses.",
  },
  acth: {
    description: "ACTH is a POMC-derived melanocortin that acts at MC2R on the adrenal cortex to drive cortisol synthesis. It is the pituitary output of the HPA stress axis.",
  },
  vasopressin: {
    description: "Vasopressin (ADH) is released as plasma osmolality rises. It promotes water reabsorption via kidney V2 receptors and constricts blood vessels via V1.",
  },
  cck: {
    description: "Cholecystokinin (CCK) is released after fat and protein meals. It contracts the gallbladder, stimulates pancreatic enzyme secretion and signals satiety.",
  },
  secretin: {
    description: "Secretin is released by duodenal S-cells when acidic chyme arrives. It drives pancreatic bicarbonate secretion that neutralizes gastric acid for digestion.",
  },
  fsh: {
    description: "Follicle-stimulating hormone (FSH) matures ovarian follicles and supports spermatogenesis. With LH, it is the pituitary's response to GnRH pulses.",
  },
  kisspeptin: {
    description: "Kisspeptin neurons sit upstream of GnRH and drive its pulse generator, switching on the reproductive axis at puberty and tuning it across the cycle.",
  },
  eloralintide: {
    description: "Eloralintide is a long-acting peptide modeled on amylin. A 48-week phase 2 trial compared weight change with eloralintide alone and placebo.",
  },
  insulin: {
    title: "Is Insulin a Peptide Hormone? How It Controls Blood Glucose",
    description: "Insulin is a peptide hormone released by pancreatic beta cells as blood glucose rises. It promotes glucose uptake in muscle and fat.",
  },
  pyy: {
    title: "Peptide YY (PYY) and appetite after meals",
    description: "Peptide YY (PYY) is a hormone that intestinal L-cells release after a meal. Its PYY3–36 form acts on Y2 receptors involved in appetite control.",
  },
  somatostatin: {
    description: "Somatostatin (SST) inhibits growth hormone release from the pituitary. It also regulates secretion in the pancreas and digestive tract.",
  },
  brenipatide: {
    description: "Brenipatide is an investigational peptide that activates GIP and GLP-1 receptors. Phase 3 trials study alcohol use disorder and major depressive disorder.",
  },
  oxytocin: {
    title: "How Oxytocin Stimulates Contractions and Milk Release",
    description: "Oxytocin is a peptide hormone made of nine amino acids. It stimulates uterine contractions during labor and milk ejection during breastfeeding.",
  },
  calcitonin: {
    description: "Calcitonin is a 32-amino-acid peptide hormone made by thyroid C cells. It slows bone resorption by inhibiting cells called osteoclasts.",
  },
  tesamorelin: {
    title: "Tesamorelin (Egrifta) for HIV lipodystrophy",
    description: "Tesamorelin reduces excess abdominal fat in adults with HIV-associated lipodystrophy. See what the 26-week Egrifta trial measured and how GHRH works.",
  },
  sermorelin: {
    title: "Sermorelin (Geref) and its FDA approval history",
    description: "Sermorelin is a 29-amino-acid fragment of GHRH. Learn what the two Geref products were approved for and why their approvals ended in 2009.",
  },
  "ghk-cu": {
    title: "GHK-Cu copper peptide and the evidence for skin use",
    description: "GHK-Cu binds copper to three amino acids. Explore the evidence for topical use, the limits of skin studies and the FDA status of injectable GHK-Cu.",
  },
};

/** Search-facing document title. H1 on the page stays the catalog name. */
export function hormoneMetaTitle(h: Hormone): string {
  const snippet = profileSnippets[h.slug];
  if (snippet?.title) return snippet.title;
  if (h.slug === "glp-1") return "Glucagon-like peptide-1 (GLP-1) and Insulin Release";
  const aliases = aliasesFor(h.slug);
  if (aliases.length) return `${h.name} (${aliases.join(", ")})`;
  return h.abbr ? `${h.name} (${h.abbr})` : h.name;
}

export function hormoneMetaDescription(h: Hormone): string {
  const snippet = profileSnippets[h.slug];
  if (snippet) return snippet.description;
  const aliases = aliasesFor(h.slug);
  const suffix = aliases.length
    ? ` Also known as ${
        aliases.length === 1
          ? aliases[0]
          : `${aliases.slice(0, -1).join(", ")}, and ${aliases[aliases.length - 1]}`
      }.`
    : "";
  // The visible card/hero copy is `h.summary`; enrich only the meta description
  // toward a search-friendly length using the monograph's own mechanism prose.
  // A summary already near the limit keeps its verdict whole and drops the alias
  // suffix; the aliases stay on the page and in the FAQ.
  // A summary over the limit gives way to the one-sentence lede.
  const base = h.summary.length > 158 ? h.lead : h.summary;
  const fits = base.length + suffix.length <= 158;
  return composeMetaDescription(base, h.mechanism, fits ? { suffix } : undefined);
}

export function aliasFaq(h: Hormone): { q: string; a: string } | null {
  const aliases = aliasesFor(h.slug);
  if (!aliases.length) return null;
  // "GLP-3" is a media nickname, not a brand — the FAQ reads differently.
  if (h.slug === "retatrutide") {
    return {
      q: "Why is retatrutide called GLP-3?",
      a: "GLP-3 is a media nickname, not a hormone or an official drug class — Lilly itself calls the label scientifically inaccurate. It stuck because retatrutide is a triple agonist of the GLP-1, GIP, and glucagon receptors (\"three receptors,\" hence the 3). There is a genuine GLP-3 peptide fragment of proglucagon, but no drug bears that name. Searching \"GLP-3\" almost always means this molecule.",
    };
  }
  if (h.slug === "thymosin-alpha-1") {
    return {
      q: "How are thymosin α1, thymalfasin, and Zadaxin related?",
      a: "Thymosin α1 is the peptide. Thymalfasin is the name for the synthetic drug form, and Zadaxin is a brand name used in some jurisdictions.",
    };
  }
  const list =
    aliases.length === 1
      ? aliases[0]
      : aliases.length === 2
        ? `${aliases[0]} or ${aliases[1]}`
        : `${aliases.slice(0, -1).join(", ")}, or ${aliases[aliases.length - 1]}`;
  const also =
    aliases.length === 1
      ? aliases[0]
      : `${aliases.slice(0, -1).join(", ")}, and ${aliases[aliases.length - 1]}`;
  return {
    q: `Is ${h.name} the same as ${list}?`,
    a: `${also} ${aliases.length === 1 ? "is a brand name" : "are brand names"} of ${h.name} — the same molecule in different approved presentations. This page is the molecule reference, not a prescribing guide.`,
  };
}
