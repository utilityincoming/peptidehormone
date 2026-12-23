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
  { id: "GHRHR", symbol: "GHRHR", name: "GHRH receptor", family: "growth-repair",
    lead: "A pulse of growth hormone-releasing hormone reaches the pituitary. Its first few residues enter the receptor and help trigger growth hormone release." },
  { id: "IGF1R", symbol: "IGF1R", name: "IGF-1 receptor", family: "growth-repair",
    lead: "Both IGF-1 and IGF-2 bind the extracellular head of this receptor. Two views of IGF-2 show how the surrounding domains can change position." },
  { id: "CALCR", symbol: "CALCR", name: "Calcitonin receptor", family: "calcium-bone",
    lead: "The calcitonin receptor can work alone or pair with a partner protein. Compare how calcitonin and cagrilintide bind with and without RAMP2." },
  { id: "GNRHR", symbol: "GnRHR", name: "GnRH receptor", family: "reproductive-gonadal",
    lead: "Brief pulses of GnRH prompt the pituitary to release LH and FSH. Sustained stimulation can reverse that response. The structure shows the porcine receptor." },
  { id: "SSTR5", symbol: "SSTR5", name: "Somatostatin receptor 5", family: "growth-repair",
    lead: "Somatostatin helps regulate hormone secretion. Two cyclic analogs, octreotide and pasireotide, fit into the same pocket of SSTR5." },
  { id: "APLNR", symbol: "APLNR", name: "Apelin receptor", family: "cardiovascular",
    lead: "Apelin and Elabela activate the same receptor, also called APJ. Researchers captured Elabela bound to a single receptor and to a receptor pair." },
] as const satisfies readonly { id: ReceptorId; symbol: string; name: string; family: string; lead: string }[];

export type AtlasEntry = (typeof ATLAS)[number];
export type AtlasId = AtlasEntry["id"];
export function receptorClass(id: AtlasId) {
  switch (id) {
    case "IGF1R": return "Receptor tyrosine kinase";
    case "AMY1": return "Class B1 GPCR with RAMP1";
    case "SSTR2": case "SSTR5": case "OXTR": case "GNRHR": case "APLNR":
      return "Class A G protein-coupled receptor";
    case "GLP1R": case "GCGR": case "GIPR": case "CALCR": case "GHRHR":
      return "Class B1 G protein-coupled receptor";
  }
}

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
