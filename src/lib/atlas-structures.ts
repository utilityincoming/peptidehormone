import type { AtlasId } from "./atlas";
import glp from "./structures/glp-1-receptors.json";
import sema from "./structures/semaglutide-receptors.json";
import exenatide from "./structures/exenatide-receptors.json";
import tirzepatide from "./structures/tirzepatide-receptors.json";
import retatrutide from "./structures/retatrutide-receptors.json";
import gip from "./structures/gip-receptors.json";
import glucagon from "./structures/glucagon-receptors.json";
import cagrilintide from "./structures/cagrilintide.json";
import somatostatin from "./structures/somatostatin.json";
import octreotide from "./structures/octreotide.json";
import { entries } from "./structures/axes.json";
import oxytocin from "./structures/oxytocin-signal.json";

type Source = { id: string; resolution: number; doi: string };
const sources: Source[] = [
  ...[glp, sema, exenatide, tirzepatide, retatrutide, gip, glucagon, cagrilintide,
    somatostatin, octreotide].flatMap(file => file.structures as Source[]),
  ...Object.values(entries).map(({ id, resolution, citation }) => ({
    id, resolution, doi: citation.replace("https://doi.org/", ""),
  })),
  { id: oxytocin.pdb, resolution: oxytocin.resolution, doi: "10.1038/s41594-022-00728-4" },
];

function model(id: string, slug: string, ligand: string, span: string, note: string, label = ligand) {
  const record = sources.find(row => row.id === id);
  if (!record) throw new Error(`Missing atlas coordinates for ${id}`);
  const method = entries[id as keyof typeof entries]?.method === "X-RAY DIFFRACTION" ? "X-ray" : "Cryo-EM";
  const ramp = id === "9BP3" ? "RAMP1" : id === "7TYH" || id === "9BQ3" ? "RAMP2" : undefined;
  return { id, slug, ligand, label, span, note, method, ramp, resolution: record.resolution, doi: record.doi };
}
export type AtlasModel = ReturnType<typeof model>;
const cagrilintideAtCTR = model("9BUB", "cagrilintide", "Cagrilintide", "1–37",
  "This separate experiment captured cagrilintide in the bypass conformation at the calcitonin receptor alone.", "CTR alone");

export const MODELS: Record<AtlasId, AtlasModel[]> = {
  GLP1R: [
    model("6X18", "glp-1", "GLP-1", "7–36", "The model includes all 30 residues of GLP-1(7–36) amide. His7 sits deep in the receptor."),
    model("7KI0", "semaglutide", "Semaglutide", "7–36", "The model ends at Arg36 in GLP-1 numbering. The ribbon shows the peptide backbone and omits the lipid attachment."),
    model("7LLL", "exenatide", "Exenatide", "1–28", "The deposit names the peptide exendin-4. The final 11 residues of the 39-residue chain lack coordinates."),
    model("7RGP", "tirzepatide", "Tirzepatide", "1–31", "Tirzepatide begins with tyrosine. This model resolves 31 of its 39 residues at GLP-1R."),
    model("8YW3", "retatrutide", "Retatrutide", "1–30", "The GLP-1R complex resolves the first 30 residues. The GIPR complex resolves 27."),
  ],
  GIPR: [
    model("7DTY", "gip", "GIP", "1–30", "The first 30 residues of the 42-residue hormone have coordinates here. The experiment used an engineered human GIP receptor."),
    model("7RBT", "tirzepatide", "Tirzepatide", "1–32", "The model resolves 32 of the 39 residues, one more than in the companion GLP-1R complex."),
    model("8YW4", "retatrutide", "Retatrutide", "1–27", "Much of the extracellular domain lacks coordinates. The gap reflects the limits of the reconstruction."),
  ],
  GCGR: [
    model("6LMK", "glucagon", "Glucagon", "1–29", "All 29 residues have coordinates. At 3.70 Å the overall pose is easier to interpret than individual side chains."),
    model("8YW5", "retatrutide", "Retatrutide", "1–30", "The model shows the first 30 residues of retatrutide in the glucagon receptor. The fatty acid chain is outside this view."),
  ],
  AMY1: [
    model("9BP3", "cagrilintide", "Cagrilintide", "1–37", "RAMP1 sits beside the calcitonin receptor. All 37 peptide residues have coordinates.", "AMY1 · CTR + RAMP1"),
    cagrilintideAtCTR,
  ],
  SSTR2: [
    model("7T10", "somatostatin", "Somatostatin-14", "1–14", "The turn around Trp8 and Lys9 points into SSTR2. A disulfide bond connects Cys3 and Cys14.", "SST-14"),
    model("7T11", "octreotide", "Octreotide", "1–8", "D-Trp4 and Lys5 form a corresponding turn in the shorter peptide. The structure includes the terminal threoninol."),
    model("7XAV", "lanreotide", "Lanreotide", "2–7", "The coordinates cover the six residues of the disulfide ring. Both terminal residues fall outside the model."),
  ],
  OXTR: [
    model("7RYC", "oxytocin", "Oxytocin", "1–9", "A disulfide bond joins Cys1 and Cys6. The ring sits in the pocket and the three-residue tail extends toward the extracellular surface."),
  ],
  GHRHR: [
    model("7CZ5", "ghrh", "GHRH", "1–28", "Tyr1 points into the human receptor. The model covers the first 28 of 44 hormone residues. The remaining 16 lack coordinates."),
  ],
  IGF1R: [
    model("5U8Q", "igf-1", "IGF-1", "4–26, 39–63", "Two copies of IGF-1 bind the human receptor ectodomain in this crystal assembly. Each has coordinates for 48 of 70 residues."),
    model("6VWG", "igf-2", "IGF-2", "5–32, 37–62", "This open reconstruction shows the head of an engineered IGF-1 receptor. One IGF-2 molecule spans the two receptor chains.", "IGF-2 · open"),
    model("6VWI", "igf-2", "IGF-2", "5–32, 37–62", "The same 54 IGF-2 residues appear in the closed reconstruction. The two views leave the order and timing of movement open.", "IGF-2 · closed"),
  ],
  CALCR: [
    model("7TYO", "calcitonin", "Calcitonin", "1–32", "Human calcitonin binds the calcitonin receptor (CTR) alone. A disulfide bond connects Cys1 and Cys7.", "Calcitonin · CTR"),
    model("7TYH", "calcitonin", "Calcitonin", "1–32", "RAMP2 associates with CTR to form the AMY2 receptor. All 32 residues of human calcitonin have coordinates here.", "Calcitonin · AMY2"),
    { ...cagrilintideAtCTR, label: "Cagrilintide · CTR" },
    model("9BQ3", "cagrilintide", "Cagrilintide", "1–37", "Cagrilintide binds the same CTR and RAMP2 combination. Compare the path of the peptide alongside the extracellular domain.", "Cagrilintide · AMY2"),
  ],
  GNRHR: [
    model("9U4W", "gnrh", "GnRH-I", "1–10", "The study paired mammalian GnRH-I with the porcine GnRH receptor. All ten hormone residues have coordinates, including the N-terminal pyroglutamate."),
  ],
  SSTR5: [
    model("8X8N", "octreotide", "Octreotide", "1–8", "The ring places D-Trp4 and Lys5 in the pocket. The deposited model uses threonine at position 8 in place of the drug’s terminal threoninol."),
    model("8ZCJ", "pasireotide", "Pasireotide", "1–6", "The model numbers the six-residue ring from phenylglycine. It uses TYR, PHA and HYP at positions 4–6. The drawing preserves those deposited side chains."),
  ],
  APLNR: [
    model("8XZG", "apelin", "[Pyr¹]apelin-13", "1–13", "The first residue is pyroglutamate. All 13 positions have coordinates in this human APJ complex.", "Apelin-13"),
    model("7W0O", "elabela", "ELA-32", "18–32", "The monomer has one bound Elabela molecule. The last 15 residues of the 32-residue peptide have coordinates.", "ELA · single"),
    model("7W0N", "elabela", "ELA-32", "18–32", "The dimer has one Elabela molecule per receptor. The close-up follows peptide D at receptor R. Both peptides resolve the same 15 positions.", "ELA · pair"),
  ],
};
