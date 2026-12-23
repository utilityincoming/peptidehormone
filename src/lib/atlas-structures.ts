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
  { id: "7XAV", resolution: entries["7XAV"].resolution, doi: entries["7XAV"].citation.replace("https://doi.org/", "") },
  { id: oxytocin.pdb, resolution: oxytocin.resolution, doi: "10.1038/s41594-022-00728-4" },
];

function model(id: string, slug: string, ligand: string, span: string, note: string, label = ligand) {
  const record = sources.find(row => row.id === id);
  if (!record) throw new Error(`Missing atlas coordinates for ${id}`);
  return { id, slug, ligand, label, span, note, resolution: record.resolution, doi: record.doi };
}
export type AtlasModel = ReturnType<typeof model>;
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
    model("9BUB", "cagrilintide", "Cagrilintide", "1–37", "This separate experiment captured cagrilintide in the bypass conformation at the calcitonin receptor alone.", "CTR alone"),
  ],
  SSTR2: [
    model("7T10", "somatostatin", "Somatostatin-14", "1–14", "The turn around Trp8 and Lys9 points into SSTR2. A disulfide bond connects Cys3 and Cys14.", "SST-14"),
    model("7T11", "octreotide", "Octreotide", "1–8", "D-Trp4 and Lys5 form a corresponding turn in the shorter peptide. The structure includes the terminal threoninol."),
    model("7XAV", "lanreotide", "Lanreotide", "2–7", "The coordinates cover the six residues of the disulfide ring. Both terminal residues fall outside the model."),
  ],
  OXTR: [
    model("7RYC", "oxytocin", "Oxytocin", "1–9", "A disulfide bond joins Cys1 and Cys6. The ring sits in the pocket and the three-residue tail extends toward the extracellular surface."),
  ],
};
