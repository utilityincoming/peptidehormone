import type { ReceptorId } from "./receptor-actions";

// Keep this small. The search palette and sitemap need titles and paths,
// whereas the route loads the full coordinate records and pathway text.
export const ATLAS = [
  { id: "GLP1R", symbol: "GLP-1R", name: "GLP-1 receptor", family: "incretins-metabolic",
    lead: "Five peptides reach the same pocket. In pancreatic beta cells, activating this receptor amplifies insulin release when glucose rises." },
  { id: "GIPR", symbol: "GIPR", name: "GIP receptor", family: "incretins-metabolic",
    lead: "The gut hormone GIP helps the pancreas respond to a meal. Tirzepatide and retatrutide activate its receptor. The antibody in MariTide blocks it." },
  { id: "GCGR", symbol: "GCGR", name: "Glucagon receptor", family: "incretins-metabolic",
    lead: "Between meals, glucagon signals the liver to release glucose. Retatrutide engages this receptor alongside the receptors for GLP-1 and GIP." },
  { id: "AMY1", symbol: "AMY1", name: "Amylin receptor 1", family: "incretins-metabolic",
    lead: "A partner protein called RAMP1 joins the calcitonin receptor to form AMY1. Compare how the same peptide, cagrilintide, binds with and without that partner." },
  { id: "SSTR2", symbol: "SSTR2", name: "Somatostatin receptor 2", family: "growth-repair",
    lead: "Somatostatin helps limit growth hormone release. Two shorter analogs, octreotide and lanreotide, fit a turn of their peptide ring into the same receptor." },
  { id: "OXTR", symbol: "OXTR", name: "Oxytocin receptor", family: "neuropeptides",
    lead: "Nine amino acids carry a signal from the brain to the uterus and breast. The action of oxytocin depends on which cells receive it." },
] as const satisfies readonly { id: ReceptorId; symbol: string; name: string; family: string; lead: string }[];

export type AtlasEntry = (typeof ATLAS)[number];
export type AtlasId = AtlasEntry["id"];
export function atlasPath(id: AtlasId) {
  return `/receptors/${id.toLowerCase()}`;
}
export function atlasEntry(slug: string) {
  return ATLAS.find(entry => entry.id.toLowerCase() === slug);
}

export const viewNames = { complex: "Complex", pocket: "Pocket", side: "Side" };
export type Angle = keyof typeof viewNames;
export function atlasImage(id: string, angle: Angle, width = 1440) {
  return `/artwork/atlas/${id.toLowerCase()}-${angle}-${width}.webp`;
}
