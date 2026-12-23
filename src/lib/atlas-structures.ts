import { atlasImage, type AtlasId } from "./atlas";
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
import domains from "./structures/atlas-domains.json";
import targets from "./structures/atlas-targets.json";
import { entries } from "./structures/axes.json";
import oxytocin from "./structures/oxytocin-signal.json";
import pyy from "./structures/pyy.json";
import ghrelin from "./structures/ghrelin.json";
import insulin from "./structures/insulin.json";
import leptin from "./structures/leptin.json";
import vasopressin from "./structures/vasopressin.json";

const experiments = { ...entries, ...targets, ...domains };

type Source = { id: string; resolution: number | null; doi: string };
const sources: Source[] = [
  ...[glp, sema, exenatide, tirzepatide, retatrutide, gip, glucagon, cagrilintide,
    somatostatin, octreotide, ghrelin, leptin, vasopressin, pyy].flatMap(file => file.structures as Source[]),
  insulin,
  ...Object.values(experiments).map(({ id, resolution, citation }) => ({
    id, resolution, doi: citation.replace("https://doi.org/", ""),
  })),
  { id: oxytocin.pdb, resolution: oxytocin.resolution, doi: "10.1038/s41594-022-00728-4" },
];

type Detail = { label: string; file: string; description: string; folder?: string };
type Display = {
  folder: string;
  details: [Detail, ...Detail[]];
  accessory?: string;
  receptor?: string;
  colors?: string;
};

const displays: Partial<Record<string, Display>> = {
  "2V37": {
    folder: "atlas", colors: "Teal marks the isolated receptor domain.",
    details: [
      { label: "Side", file: "side", description: "The side view follows the folded first cadherin repeat." },
      { label: "Top", file: "top", description: "The end view shows the width of EC1. The remaining repeats and lipid anchor lie outside this fragment." },
    ],
  },
  "2ICC": {
    folder: "atlas", colors: "Teal marks the isolated receptor domain.",
    details: [
      { label: "Side", file: "side", description: "The side view shows the two faces of the immunoglobulin fold." },
      { label: "Top", file: "top", description: "Looking along the domain reveals the packing of its beta sheets." },
    ],
  },
  "3G9V": {
    folder: "atlas",
    details: [
      { label: "Side", file: "side", description: "The side view separates the two domains of the soluble binding protein." },
      { label: "Top", file: "top", description: "The end view shows how IL-22 sits against both domains. The crystal contains no thymosin β4." },
    ],
  },
  "7U5P": {
    folder: "atlas",
    details: [
      { label: "Side", file: "side", description: "The side view shows the contact between receptor chain A and activin chain B." },
      { label: "Top", file: "top", description: "Looking down on this isolated pair reveals just one receptor contact from the crystal." },
    ],
  },
  "8VJB": {
    folder: "atlas",
    details: [
      { label: "Side", file: "side", description: "The two halves of the receptor adopt a similar arrangement." },
      { label: "Top", file: "top", description: "The top view separates the four copies of IGF-2 around the receptor." },
    ],
  },
  "8VJC": {
    folder: "atlas",
    details: [
      { label: "Side", file: "side", description: "The two halves of the receptor adopt different positions." },
      { label: "Top", file: "top", description: "Three IGF-2 chains occupy the asymmetric assembly." },
    ],
  },
  "9BP3": {
    folder: "cagrilintide", receptor: "CTR",
    details: [
      { label: "Side", file: "side", description: "The side view separates RAMP1 from the main receptor and shows the path of the peptide." },
      { label: "Peptide", file: "peptide", description: "All 37 positions have coordinates. These positions describe the peptide backbone, independent of the attached lipid." },
    ],
  },
  "9BTW": {
    folder: "cagrilintide", receptor: "CTR", accessory: "RAMP3",
    details: [
      { label: "Side", file: "side", description: "From the side, RAMP3 runs beside the membrane-spanning part of CTR." },
      { label: "Peptide", file: "peptide", description: "The isolated chain follows the 37 modeled peptide positions. The drug also carries a fatty acid modification." },
    ],
  },
  "9BQ3": {
    folder: "cagrilintide", receptor: "CTR",
    details: [
      { label: "Side", file: "side", description: "The side view separates RAMP2 from the main receptor and shows the path of the peptide." },
      { label: "Peptide", file: "peptide", description: "All 37 positions have coordinates. These positions describe the peptide backbone, independent of the attached lipid." },
    ],
  },
  "8INR": {
    folder: "atlas",
    details: [
      { label: "Binding site", file: "site", description: "The central His–Phe–Arg–Trp sequence occupies the pocket." },
      { label: "Peptide", file: "peptide", description: "Chain L extends from Ser1 to Val13. The drawing follows the deposited atoms." },
    ],
  },
  "9UWI": {
    folder: "atlas",
    details: [
      { label: "Binding site", file: "site", description: "The ring of atosiban sits in the extracellular pocket of V1a." },
      { label: "Peptide", file: "peptide", description: "Chain C uses deposit positions 10–18 for the modified peptide. The terminal amide is also shown." },
    ],
  },
  "6PB1": {
    folder: "atlas",
    details: [
      { label: "Binding site", file: "site", description: "The amino end descends into the receptor bundle. The other end contacts the extracellular domain." },
      { label: "Peptide", file: "peptide", description: "Urocortin 1 forms an extended helix. Its sequence differs from that of the 41-residue hormone CRH." },
    ],
  },
  "8IA7": {
    folder: "atlas",
    details: [
      { label: "Binding site", file: "site", description: "The amidated end of CCK-8 sits deep in the receptor pocket." },
      { label: "Peptide", file: "peptide", description: "The model includes sulfate on Tyr2 and an amide after Phe8." },
    ],
  },
  "5LXG": {
    folder: "atlas", colors: "Amber marks zinc and teal the receptor.",
    details: [
      { label: "Metal site", file: "site", description: "Sticks mark receptor residues within 3 Å of the zinc ion. The view shows the metal site inside the protein." },
      { label: "Side", file: "side", description: "A quarter turn reveals the opening between helices in this crystal form." },
    ],
  },
  "5LWY": {
    folder: "atlas", colors: "Amber marks zinc, purple the fatty acid and teal the receptor.", accessory: "Fatty acid",
    details: [
      { label: "Metal site", file: "site", description: "Sticks highlight the residues within 3 Å of zinc. The fatty acid extends away from the metal site." },
      { label: "Side", file: "side", description: "From the side, the purple carbon chain lies between the transmembrane helices." },
    ],
  },
  "1YK0": {
    folder: "axes",
    details: [
      { label: "Binding site", file: "site", description: "Two receptor chains form the binding site around the peptide." },
      { label: "Peptide", file: "peptide", description: "The fragment retains the disulfide ring. Its ends differ from the complete hormone." },
    ],
  },
  "1YK1": {
    folder: "axes",
    details: [
      { label: "Binding site", file: "site", description: "Two receptor chains form the binding site around the peptide." },
      { label: "Peptide", file: "peptide", description: "The fragment retains the disulfide ring. Its ends differ from the complete hormone." },
    ],
  },
  "1JDP": {
    folder: "axes",
    details: [
      { label: "Binding site", file: "site", description: "Two receptor chains form the binding site around the peptide." },
      { label: "Peptide", file: "peptide", description: "The fragment retains the disulfide ring. Its ends differ from the complete hormone." },
    ],
  },
  "2V5P": {
    folder: "atlas",
    details: [
      { label: "Binding site", file: "site", description: "Domain 11 provides the main contact surface. At 4.10 Å the overall arrangement is clearer than individual side-chain positions." },
      { label: "Peptide", file: "peptide", description: "The model includes two separated stretches of IGF-2. Residues 30–39 lack coordinates between them." },
    ],
  },
  "7YON": {
    folder: "pyy",
    details: [
      { label: "Pocket", file: "pocket", description: "Amidated Tyr36 reaches into the receptor pocket." },
      { label: "Peptide", file: "peptide", description: "The gap separates residues 3–7 from the longer segment at 17–36. The numbers follow full-length PYY." },
    ],
  },
  "8W8W": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The conserved His6, Phe7, Arg8 and Trp9 region enters the pocket." },
      { label: "Peptide", file: "peptide", description: "The model includes both ends of α-MSH. The related MC1R structure starts at residue 2." },
    ],
  },
  "7F4D": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The middle of α-MSH bends into the pocket between receptor helices." },
      { label: "Peptide", file: "peptide", description: "The visible chain starts at Tyr2 and extends to Val13. The missing serine lies at the amino end." },
    ],
  },
  "8GY7": {
    folder: "axes", accessory: "MRAP1",
    details: [
      { label: "Pocket", file: "pocket", description: "The amino end of ACTH reaches into MC2R. MRAP1 contacts the peptide near the entrance." },
      { label: "Peptide", file: "peptide", description: "ACTH shares its first 13 amino acid positions with α-MSH. This model extends five positions beyond that region." },
    ],
  },
  "6P9X": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The amino end of the peptide enters the bundle of membrane-spanning helices." },
      { label: "Peptide", file: "peptide", description: "The visible stretch forms a long helix. The full human hormone contains 41 residues." },
    ],
  },
  "8ZJD": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The amidated end of KP-10 points into the receptor bundle." },
      { label: "Peptide", file: "peptide", description: "Chain L positions 211–220 correspond to KP-10 residues 1–10. The final phenylalanine carries an amide." },
    ],
  },
  "7WKD": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The compact ligand sits between the membrane-spanning helices." },
      { label: "Peptide", file: "peptide", description: "Pyroglutamate, histidine and proline amide form the mature hormone. Both ends have chemical modifications." },
    ],
  },
  "8XIP": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The receptor wraps around one face of the cyclic peptide." },
      { label: "Peptide", file: "peptide", description: "The deposit numbers the ring from phenylglycine. Closing the ring constrains the peptide backbone." },
    ],
  },
  "8XIR": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The cyclic peptide sits between the outer ends of the receptor helices." },
      { label: "Peptide", file: "peptide", description: "The ring begins at phenylglycine in the deposited numbering. The SSTR1 model uses the same convention." },
    ],
  },
  "7XMS": {
    folder: "somatostatin",
    details: [
      { label: "Pocket", file: "pocket", description: "The loop between the two cysteines dips into the helical bundle." },
      { label: "Peptide", file: "peptide", description: "A disulfide joins Cys3 to Cys14. These are the first and last positions visible in the model." },
    ],
  },
  "6WI9": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The amino end of secretin enters the receptor bundle." },
      { label: "Peptide", file: "peptide", description: "The peptide forms a long helix that extends toward the extracellular domain." },
    ],
  },
  "8IBV": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The amino end sits deep in the pocket while the rest of the peptide extends toward the surface." },
      { label: "Peptide", file: "peptide", description: "Chain C covers positions 1–19. The tail at positions 20–22 remains unresolved." },
    ],
  },
  "7F9Y": {
    folder: "ghrelin", accessory: "Octanoyl",
    details: [
      { label: "Pocket", file: "pocket", description: ghrelin.structures[0].detail },
      { label: "Ser3", file: "octanoyl", folder: "atlas", description: "This isolated view shows ghrelin residues 1–5. The sphere marks the oxygen on Ser3 where the purple octanoyl group attaches. The deposit numbers this serine 2." },
      { label: "Peptide", file: "peptide", description: ghrelin.structures[0].isolated },
    ],
  },
  "3HHR": {
    folder: "axes",
    details: [
      { label: "Chain B", file: "partner-b", folder: "atlas", description: "Teal highlights receptor chain B. The other receptor chain stays in gray. Both touch the same growth hormone molecule." },
      { label: "Chain C", file: "partner-c", folder: "atlas", description: "Chain C now appears in teal. The camera stays fixed so you can compare the two binding surfaces on growth hormone." },
      { label: "Side", file: "side", description: "The two extracellular receptor domains come together below the hormone. This crystal stops before the membrane." },
    ],
  },
  "6SOF": {
    folder: "insulin",
    details: [
      { label: "All four", file: "top", description: "From above, four insulin molecules surround the receptor. Each insulin consists of an A chain and a B chain." },
      { label: "EF + GH", file: "ef-gh", folder: "atlas", description: "Amber picks out the E/F and G/H insulin chain pairs. The other two insulin molecules remain in gray. The letters identify chains in this deposit." },
      { label: "IJ + KL", file: "ij-kl", folder: "atlas", description: "The I/J and K/L pairs occupy a second set of positions on the same saturated receptor. These views show one experiment and cannot establish the order of binding." },
    ],
  },
  "8AVF": {
    folder: "leptin",
    details: [
      { label: "Top", file: "top", description: leptin.structures[0].detail },
      { label: "One copy", file: "leptin-a", folder: "atlas", description: "Chain A sits between receptor chains B and F. Gray marks the two other leptin molecules in this engineered assembly." },
      { label: "Leptin", file: "hormone", description: leptin.structures[0].isolated },
    ],
  },
  "7F55": {
    folder: "axes",
    details: [
      { label: "Pocket", file: "pocket", description: "The receptor surrounds the turn containing D-phenylalanine. The study used bremelanotide, also called PT-141." },
      { label: "Peptide", file: "peptide", description: "A lactam joins Asp2 to Lys7. The drawing connects the two atoms across the 1.25 Å gap in the deposit." },
    ],
  },
  "1S4Y": {
    folder: "axes", receptor: "Mouse ActRIIB",
    details: [
      { label: "Side", file: "side", description: "Receptor chains A and C contact opposite sides of a human activin A dimer. The structure includes only the extracellular domains of the mouse receptors." },
      { label: "Activin A", file: "hormone", description: "The two activin chains have gaps. Chain B covers residues 1–5, 8–69 and 73–116. Chain D covers 4–49, 58–70 and 80–116." },
    ],
  },
  "7DW9": {
    folder: "vasopressin",
    details: [
      { label: "Pocket", file: "pocket", description: vasopressin.structures[0].detail },
      { label: "Peptide", file: "peptide", description: vasopressin.structures[0].isolated },
    ],
  },
  "7FII": {
    folder: "axes", accessory: "hCG β", colors: "Amber marks hCG α, purple hCG β and teal the receptor.",
    details: [
      { label: "Side", file: "side", description: "The side view separates the hormone-binding domain from the membrane-spanning helices. The drawing omits the G protein and sugars." },
      { label: "hCG", file: "hormone", description: "Chain X covers α residues 5–92. Chain Y covers β residues 2–111. The long β tail at positions 112–145 has no coordinates here." },
    ],
  },
  "4AY9": {
    folder: "axes", accessory: "FSH β", colors: "Amber marks FSH α, purple FSH β and teal the receptor.",
    details: [
      { label: "Side", file: "side", description: "FSH sits across the curved outer domain of receptor X. Receptor positions 296–330 have no coordinates in this model. The drawing omits sugars." },
      { label: "FSH", file: "hormone", description: "The α chain covers residues 5–92 and contains Leu17 in place of reference Phe17. The β chain covers positions 1–107 of 111." },
    ],
  },
  "9BCQ": {
    folder: "axes",
    details: [
      { label: "Binding site", file: "site", description: "The two receptor chains surround the ANP ring. The intracellular enzyme lies outside this extracellular reconstruction." },
      { label: "Peptide", file: "peptide", description: "A disulfide links Cys7 and Cys23. The deposit lacks coordinates for the first three residues and Tyr28 of ANP-28." },
    ],
  },
};

function model(id: string, slug: string | null, ligand: string, span: string, note: string, label = ligand, aligned = false) {
  const record = sources.find(row => row.id === id);
  if (!record) throw new Error(`Missing atlas coordinates for ${id}`);
  const experiment = experiments[id as keyof typeof experiments];
  const method = experiment?.method === "SOLUTION NMR" ? "Solution NMR" :
    experiment?.method === "X-RAY DIFFRACTION" ? "X-ray" : "Cryo-EM";
  const ramp = id === "9BP3" ? "RAMP1" : id === "7TYH" || id === "9BQ3" ? "RAMP2" : undefined;
  const display = aligned ? undefined : displays[id];
  const accessory = ramp ?? display?.accessory ?? (id === "7MBX" ? "Gαs" : id === "7MBY" ? "Gα chimera" : undefined);
  const isHead = slug === "igf-1" || slug === "igf-2";
  const angles: Detail[] = display?.details ?? [
    { label: isHead ? "Binding site" : "Pocket", file: "pocket", description: isHead
      ? "The view centers on one ligand where the extracellular receptor domains meet."
      : "The close-up looks into the pocket from outside the cell and crops the surrounding helices." },
    { label: "Side", file: "side", description: "A quarter turn around the receptor reveals the peptide from the side." },
  ];
  const details = angles.map(({ file, label, description, folder }) => ({
    label, description, image: atlasImage(id, file, 1440, folder ?? display?.folder),
  }));
  const colors = display?.colors ?? ("Amber marks the peptide and teal the receptor." +
    (accessory ? ` Purple marks ${accessory}.` : ""));
  const study = record.doi.startsWith("https://") ? record.doi : "https://doi.org/" + record.doi;
  return { id, slug, ligand, label, span, note, method, accessory, colors, study, details,
    scale: record.resolution === null ? `${"models" in experiment ? experiment.models : 1} conformers` : record.resolution.toFixed(id === "3G9V" ? 3 : 2) + " Å",
    resolution: record.resolution, folder: display?.folder, receptor: display?.receptor };
}
export type AtlasModel = ReturnType<typeof model>;
const cagrilintideAtCTR = model("9BUB", "cagrilintide", "Cagrilintide", "1–37",
  "This separate experiment captured cagrilintide in the bypass conformation at the calcitonin receptor alone.", "CTR alone");

export const MODELS: Record<AtlasId, AtlasModel[]> = {
  AMY: [
    model("9BP3", "cagrilintide", "Cagrilintide", "1–37", "RAMP1 pairs with the calcitonin receptor (CTR) to form AMY1. Purple marks the partner in all three views.", "RAMP1"),
    model("9BQ3", "cagrilintide", "Cagrilintide", "1–37", "RAMP2 pairs with CTR to form AMY2. The same peptide occupies the central pocket.", "RAMP2"),
    model("9BTW", "cagrilintide", "Cagrilintide", "1–37", "RAMP3 pairs with CTR to form AMY3. All three structures trace the same 37 peptide positions.", "RAMP3"),
  ],
  INSR_A: [
    model("8VJB", "igf-2", "IGF-2", "4 copies", "Four IGF-2 molecules occupy a symmetric receptor assembly. Only parts of each growth factor have visible coordinates.", "Four IGF-2"),
    model("8VJC", "igf-2", "IGF-2", "3 copies", "Three IGF-2 molecules occupy an asymmetric assembly. The two reconstructions show different populations in the sample.", "Three IGF-2"),
  ],
  ACVR2A: [model("7U5P", "activin-a", "Activin A", "Chain B", "One extracellular ActRIIA domain contacts one activin A subunit. This pair from the crystal omits the rest of the signaling assembly.")],
  CDH13: [model("2V37", null, "EC1", "1–105", "The first of 20 solution NMR models shows the first extracellular repeat of human T-cadherin alone. Adiponectin is absent.")],
  VSIG4: [model("2ICC", null, "CRIg domain", "0–118", "Chain A shows the extracellular domain of human VSIG4 alone. This crystal contains no thymosin β4.")],
  IL22RA2: [model("3G9V", null, "IL-22", "Chain B", "The soluble binding protein wraps around the cytokine IL-22. This experiment did not include thymosin β4.")],
  HN_COMPLEX: [],
  IRR: [],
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
    model("9BP3", "cagrilintide", "Cagrilintide", "1–37", "RAMP1 sits beside the calcitonin receptor. All 37 peptide residues have coordinates.", "AMY1 · CTR + RAMP1", true),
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
    model("9BQ3", "cagrilintide", "Cagrilintide", "1–37", "Cagrilintide binds the same CTR and RAMP2 combination. Compare the path of the peptide alongside the extracellular domain.", "Cagrilintide · AMY2", true),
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
  AMY3: [
    model("9BTW", "cagrilintide", "Cagrilintide", "1–37", "Purple marks RAMP3 next to the calcitonin receptor. All 37 peptide positions have coordinates in this active complex."),
  ],
  AMY2: [
    model("9BQ3", "cagrilintide", "Cagrilintide", "1–37", "The purple chain is RAMP2. This structure shows cagrilintide at AMY2. The calcitonin receptor page also shows human calcitonin at this assembly."),
  ],
  MC5R: [
    model("8INR", "alpha-msh", "α-MSH", "1–13", "The model resolves all 13 residues of α-MSH. The central turn enters the cavity between receptor helices."),
  ],
  AVPR1A: [
    model("9UWI", null, "Atosiban", "10–18", "The structure shows atosiban, a peptide antagonist. Vasopressin is the natural agonist discussed below. This view isolates receptor A and peptide C."),
  ],
  AVPR1B: [],
  CRHR2: [
    model("6PB1", null, "Urocortin 1", "1–40", "Chain U contains all 40 residues of urocortin 1. The CRH profile below covers a different ligand for the same receptor."),
  ],
  CCK2R: [
    model("8IA7", "cck", "CCK-8", "1–8", "The model contains the eight-residue form of CCK. Gastrin also activates this receptor and shares its final five amino acids."),
  ],
  ADIPOR1: [
    model("5LXG", null, "Zinc", "Zn²⁺", "Amber marks a zinc ion in the open receptor. The crystal contains no bound adiponectin. Antibody fragments used for crystallization are hidden."),
  ],
  ADIPOR2: [
    model("5LWY", null, "Zinc", "Zn²⁺", "Amber marks zinc and purple marks the modeled fatty acid. The structure contains no bound adiponectin. The crystal alone cannot establish where the lipid came from."),
  ],
  NPR2: [],
  NPR3: [
    model("1YK0", "anp", "ANP", "6–26", "The crystal resolves an ANP fragment spanning positions 6–26. The receptor ectodomain surrounds the peptide ring."),
    model("1YK1", "bnp", "BNP", "9–29", "Chain E positions 6–26 correspond to positions 9–29 of human BNP-32. The numbering here follows the mature hormone."),
    model("1JDP", "cnp", "CNP", "5–22", "This CNP-22 fragment binds the clearance receptor NPR-C. The NPR-B page shows the separate cyclic GMP pathway."),
  ],
  IGF2R: [
    model("2V5P", "igf-2", "IGF-2", "6–29, 40–63", "Receptor chain B contacts IGF-2 chain C. The crystal includes only three of the receptor’s fifteen extracellular repeat domains."),
  ],
  NPY2R: [
    model("7YON", "pyy", "PYY(3–36) variant", "3–7, 17–36", "An engineered human Y2 receptor binds a PYY variant. Positions 8–16 lack coordinates, including the substitution of glycine for arginine at position 9."),
  ],
  MC3R: [
    model("8W8W", "alpha-msh", "α-MSH", "1–13", "The model includes the entire α-MSH chain. The receptor surrounds the middle of the peptide while its ends sit nearer the surface."),
  ],
  MC1R: [
    model("7F4D", "alpha-msh", "α-MSH", "2–13", "The model resolves 12 of the 13 amino acids in α-MSH. The first serine lacks coordinates."),
  ],
  MC2R: [
    model("8GY7", "acth", "ACTH", "1–18", "Purple marks MRAP1 beside the receptor. The structure resolves the first 18 residues of the 39-residue hormone."),
  ],
  CRHR1: [
    model("6P9X", "crh", "CRH", "2–34", "The structure resolves residues 2–34 of human CRH. The first residue and the final seven lack coordinates."),
  ],
  KISS1R: [
    model("8ZJD", "kisspeptin", "KP-10", "1–10", "The model shows KP-10, a short active form of kisspeptin. All ten residues fit within the receptor opening."),
  ],
  TRHR: [
    model("7WKD", "trh", "TRH", "1–3", "All three residues of TRH sit inside the receptor pocket. The hormone has a ring at each end and a histidine in the middle."),
  ],
  SSTR1: [
    model("8XIP", "pasireotide", "Pasireotide", "1–6", "The model shows all six residues of pasireotide. Compare its measured binding across the five subtypes below."),
  ],
  SSTR3: [
    model("8XIR", "pasireotide", "Pasireotide", "1–6", "All six residues of the drug have coordinates. The purified complex shows how the peptide fits in SSTR3. It cannot show where a neuron places its receptors."),
  ],
  SSTR4: [
    model("7XMS", "somatostatin", "SST-14", "3–14", "The model resolves 12 of the 14 hormone residues. The first two amino acids lie outside the ring and lack coordinates."),
  ],
  SCTR: [
    model("6WI9", "secretin", "Secretin", "1–27", "The reconstruction covers all 27 residues. At 4.30 Å resolution, the overall peptide position is clearer than the orientations of individual side chains."),
  ],
  MLNR: [
    model("8IBV", "motilin", "Motilin", "1–19", "The model resolves the first 19 of motilin’s 22 residues. Its final three residues lack coordinates."),
  ],
  GHSR: [
    model("7F9Y", "ghrelin", "Ghrelin", "1–15", "The model resolves the first 15 of ghrelin’s 28 residues. The octanoyl chain reaches into a second pocket alongside the peptide."),
  ],
  GHR: [
    model("3HHR", "growth-hormone", "GH", "1–147, 154–190", "One human growth hormone binds two receptor ectodomains. The crystal lacks hormone residues 148–153 and the final Phe191."),
  ],
  INSR: [
    model("6SOF", "insulin", "Insulin", "A1–21, B1–30", "Four insulin molecules occupy this human receptor ectodomain. The two shades of teal distinguish the receptor halves. The kinase domains lie outside the model."),
  ],
  LEPR: [
    model("8AVF", "leptin", "Leptin", "1–146", "An engineered zipper holds three receptor chains together. This reconstruction shows the overall arrangement. Other assemblies may occur in cells."),
  ],
  MC4R: [
    model("7F55", "pt-141", "Bremelanotide", "1–7", "The peptide ring places a D-phenylalanine at position 4 within MC4R. The model covers all seven positions of bremelanotide."),
  ],
  PTH1R: [
    model("8FLQ", "pth", "PTH", "1–32", "The experiment used PTH(1–34). The first 32 residues have coordinates. The full circulating hormone contains 84 residues.", "PTH(1–34)"),
    model("8FLR", "pthrp", "PTHrP", "1–32", "The study used PTHrP(1–36). Its first 32 residues have coordinates, allowing comparison with PTH over the same span.", "PTHrP(1–36)"),
  ],
  ACVR2B: [
    model("1S4Y", "activin-a", "Activin A", "B + D", "Two mouse ActRIIB ectodomains flank a human activin A dimer. The structure shows a ligand-binding surface. It contains no myostatin or intracellular kinase."),
  ],
  AVPR2: [
    model("7DW9", "vasopressin", "Vasopressin", "1–9", "A disulfide locks six residues into a ring. The remaining three form a tail that reaches toward the outer surface of human V2."),
  ],
  CCK1R: [
    model("7MBX", "cck", "CCK-8", "1–8", "Sulfated CCK-8 sits in the extracellular pocket. Purple marks the alpha subunit of Gs on the other side of the receptor.", "Gs"),
    model("7MBY", "cck", "CCK-8", "1–8", "The same sulfated peptide binds CCK1R with an engineered G protein designed to study Gq coupling. Purple marks its chimeric alpha subunit.", "Gq chimera"),
  ],
  LHCGR: [
    model("7FII", "hcg", "hCG", "α 5–92, β 2–111", "The two subunits of hCG sit on the outer domain of the receptor. The model resolves part of the β chain and leaves its long tail outside the view."),
  ],
  FSHR: [
    model("4AY9", "fsh", "FSH", "α 5–92, β 1–107", "Chains A and B form one FSH molecule bound to receptor X. This view isolates one of three sets in the crystal. The α chain has a substitution at position 17."),
  ],
  NPR1: [
    model("9BCQ", "anp", "ANP", "4–27", "The model resolves 24 of the 28 residues of ANP. Its ring sits between two copies of the extracellular domain of NPR-A."),
  ],
};
