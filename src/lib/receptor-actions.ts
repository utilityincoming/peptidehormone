// Keys identify the receptor at the specificity supported by the catalog record.
// A receptor complex is one target. Its subunits are not separate agonist claims.
export const RECEPTORS = {
  GLP1R: "GLP-1 receptor", GIPR: "GIP receptor", GCGR: "Glucagon receptor",
  AMY: "Amylin receptors (calcitonin receptor–RAMP complexes)", AMY1: "AMY1 receptor", AMY2: "AMY2 receptor (CTR–RAMP2)", AMY3: "AMY3 receptor (CTR–RAMP3)",
  CALCR: "Calcitonin receptor",
  INSR: "Insulin receptor", INSR_A: "Insulin receptor isoform A", GHR: "Growth hormone receptor",
  IGF1R: "IGF-1 receptor", IGF2R: "IGF-2 / M6P receptor", GHRHR: "GHRH receptor",
  GHSR: "Ghrelin receptor (GHS-R1a)", OXTR: "Oxytocin receptor", GNRHR: "GnRH receptor",
  SSTR1: "SSTR1", SSTR2: "SSTR2", SSTR3: "SSTR3", SSTR4: "SSTR4", SSTR5: "SSTR5",
  MC1R: "MC1R", MC2R: "MC2R", MC3R: "MC3R", MC4R: "MC4R", MC5R: "MC5R",
  AVPR1A: "Vasopressin V1a receptor", AVPR1B: "Vasopressin V1b receptor", AVPR2: "Vasopressin V2 receptor",
  CRHR1: "CRH receptor 1", CRHR2: "CRH receptor 2", TRHR: "TRH receptor",
  NPY2R: "Y2 receptor", CCK1R: "CCK1 receptor", CCK2R: "CCK2 receptor",
  SCTR: "Secretin receptor", MLNR: "Motilin receptor", LHCGR: "LH / hCG receptor",
  FSHR: "FSH receptor", KISS1R: "Kisspeptin receptor", LEPR: "Leptin receptor",
  ADIPOR1: "AdipoR1", ADIPOR2: "AdipoR2", CDH13: "T-cadherin (CDH13)", PTH1R: "PTH1 receptor",
  NPR1: "Natriuretic peptide receptor A", NPR2: "Natriuretic peptide receptor B", NPR3: "Natriuretic peptide receptor C",
  APLNR: "Apelin receptor (APJ)", ACVR2A: "Activin type IIA receptor", ACVR2B: "Activin type IIB receptor",
  HN_COMPLEX: "CNTFRα–WSX-1–gp130 complex",
  VSIG4: "VSIG4 complement receptor", IL22RA2: "IL-22 binding protein (soluble IL-22Rα2)",
  IRR: "EPOR–CD131 heteroreceptor",
} as const;

export type ReceptorId = keyof typeof RECEPTORS;
export const ACTION_LABELS = {
  agonist: "Activates",
  proposedAgonist: "Proposed agonist",
  antagonist: "Blocks",
  cellActivation: "Activates in cell models",
  clearance: "Clearance",
  inactive: "Reported inactive",
  unknown: "Unknown",
} as const;

export type ReceptorProfile = Partial<Record<ReceptorId, keyof typeof ACTION_LABELS>>
  | "unidentified" | "indirect";

export function receptorAction(profile: ReceptorProfile | undefined, receptor: ReceptorId) {
  return typeof profile === "object" ? profile[receptor] ?? "unknown" : "unknown";
}

export function comparedReceptors(profiles: (ReceptorProfile | undefined)[]): ReceptorId[] {
  return (Object.keys(RECEPTORS) as ReceptorId[]).filter(id =>
    profiles.some(profile => typeof profile === "object" && profile[id] !== undefined));
}
