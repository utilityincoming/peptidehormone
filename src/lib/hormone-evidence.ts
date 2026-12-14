// Monograph glue between the catalog (lib/hormones) and the Validation Tier
// Schema (lib/evidence/types). Kept OUT of lib/evidence so the schema stays
// app-agnostic and portable to AmericanPeptide.
//
// What it does: turn a monograph's two quantitative properties - molecular
// weight and circulating half-life - into per-claim provenance tiers, and roll
// them up into a computed EvidenceFloor. This is the Standard's core rule made
// literal on the page: TIER THE CLAIM, NOT THE COMPOUND. A molecule's MW is
// always `reference` (molecular identity, not an empirical measurement); its
// half-life is tiered by where THAT number comes from - which is not the same
// axis as the compound's overall `evidence` grade.

import type { Hormone } from "@/lib/hormones";
import type { Tier, EvidenceFloor } from "@/lib/evidence/types";
import { TIERS } from "@/lib/evidence/types";

// Explicitly opt existing human estimates into the clinical tier. New
// entries must declare their provenance before a badge can be rendered.
const CLINICAL_HALF_LIFE = new Set([
  "glp-1", "gip", "glucagon", "amylin", "insulin", "semaglutide", "tirzepatide",
  "liraglutide", "exenatide", "retatrutide", "brenipatide", "pramlintide",
  "cagrilintide", "eloralintide", "maridebart-cafraglutide", "growth-hormone",
  "igf-1", "igf-2", "ghrh", "ghrelin", "somatostatin", "alpha-msh", "acth",
  "oxytocin", "vasopressin", "crh", "trh", "pyy", "cck", "secretin", "motilin",
  "gnrh", "lh", "fsh", "kisspeptin", "hcg", "leptin", "pth", "calcitonin",
  "anp", "bnp", "cnp", "apelin", "elabela", "leuprolide", "goserelin", "cetrorelix",
  "octreotide", "lanreotide", "pasireotide", "tesamorelin", "cjc-1295", "sermorelin",
  "ipamorelin", "pt-141", "ss-31",
]);
const HALF_LIFE_TIER: Record<string, Tier> = {
  // Poorly characterized in humans - no rigorous PK behind the figure.
  glutathione: "community",
  // Animal / mechanistic literature, or only thin human data.
  adiponectin: "preclinical",
  pthrp: "preclinical",
  myostatin: "preclinical",
  "activin-a": "preclinical",
  follistatin: "preclinical",
};

/** Provenance tier of a monograph's half-life claim. */
export function halfLifeTier(h: Hormone): Tier | undefined {
  if (!h.halfLife) return undefined;
  return CLINICAL_HALF_LIFE.has(h.slug) ? "clinical" : HALF_LIFE_TIER[h.slug];
}

export interface MonographClaim {
  /** Stable field key, matching the Standard's `Claim.field` convention. */
  field: string;
  tier: Tier;
  /** Scope note - what the figure is and what it does not license (§5). */
  scopeNote: string;
}

const MW_NOTE =
  "Molecular identity from the sequence or a chemistry registry - a reference figure, not an empirical measurement. Approximate for glycoproteins and conjugates.";

const HALF_LIFE_NOTE: Record<Tier, string> = {
  reference: "",
  clinical:
    "Circulating half-life measured in humans - native physiology or clinical pharmacokinetics.",
  preclinical:
    "Non-human, in-vitro, or only thin human data. Interspecies scaling of a half-life is unreliable.",
  third_party: "",
  vendor_reported: "",
  community:
    "Half-life is poorly characterized in humans. The figure is indicative of order-of-magnitude, not an established value.",
};

// The weakest documented experiment is distinct from an unmeasured half-life.
const EXPERIMENTS: Record<string, string> = {
  "aod-9604": "The fat oxidation finding comes from obese mice.",
  "mots-c": "The intervention that prevented insulin resistance used mice on a high-fat diet.",
  humanin: "The glucose reduction was measured in diabetic rats given HNGF6A.",
  "cjc-1295": "Jetté’s group detected albumin binding in rat plasma.",
  ipamorelin: "The comparison of cortisol and ACTH responses comes from swine.",
  "tb-500": "Researchers measured scratch closure in cultured fibroblasts.",
  tirzepatide: "The receptor blockade experiment measured insulin secretion from isolated human islets.",
  retatrutide: "The developers separated glucagon’s effect on energy expenditure in mice.",
  cagrilintide: "The receptor binding evidence comes from structural experiments.",
  "bpc-157": "The repair evidence includes rodent studies of injury after blood flow returns.",
  "epitalon": "The developers counted passages in cultured human lung fibroblasts.",
  "ghk-cu": "The MMP-2 finding comes from fibroblasts in culture.",
};

/** The per-claim records surfaced on a monograph, strongest data first. */
export function monographClaims(h: Hormone): MonographClaim[] {
  const claims: MonographClaim[] = [];
  if (h.mw != null) {
    claims.push({ field: "molecular_weight", tier: "reference", scopeNote: MW_NOTE });
  }
  const tier = halfLifeTier(h);
  if (tier) {
    claims.push({ field: "half_life", tier, scopeNote: HALF_LIFE_NOTE[tier] });
  }
  const experiment = EXPERIMENTS[h.slug];
  if (experiment) claims.push({ field: "experimental_model", tier: "preclinical", scopeNote: experiment });
  return claims;
}

/**
 * Page-level rollup (§3): the floor is the LOWEST tier among the monograph's
 * load-bearing claims - computed, never asserted. Computed here rather than via
 * computeEvidenceFloor() so we never have to mint full Claim/Provenance records
 * (which would mean inventing retrieval dates and source names we do not have);
 * we assert only the tier, which we can defend.
 */
export function monographFloor(h: Hormone): EvidenceFloor | null {
  const claims = monographClaims(h);
  if (claims.length === 0) return null;
  const distribution: Partial<Record<Tier, number>> = {};
  let floor = claims[0].tier;
  for (const c of claims) {
    distribution[c.tier] = (distribution[c.tier] ?? 0) + 1;
    if (TIERS[c.tier].weight < TIERS[floor].weight) floor = c.tier;
  }
  return { floor, distribution, load_bearing_fields: claims.map((c) => c.field) };
}
