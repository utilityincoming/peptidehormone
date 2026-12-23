import { Fragment } from "react";
import type { InkPair } from "@/lib/figure-palette";
import { entries } from "@/lib/structures/axes.json";
import { EndocrineViewer, type Complex } from "./EndocrineViewer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

type Entry = keyof typeof entries;
type Scene = {
  ligand: string;
  partner: string;
  label?: string;
  accessory?: string;
  complex: string;
  detail: string;
  isolated: string;
};

// Describe each coordinate set once, including complexes shared by two pages.
const scenes: Record<Entry, Scene> = {
  "3HHR": {
    ligand: "GH", partner: "GHR",
    complex: "One human growth hormone molecule binds the extracellular portions of two growth hormone receptors. The two receptor chains meet below the hormone.",
    detail: "A second angle shows two distinct receptor-binding surfaces on GH. The model stops outside the cell, before the membrane and signaling domains.",
    isolated: "Chain A includes residues 1–147 and 154–190. The deposited sequence ends at Gly190. Mature human GH also has a terminal Phe191.",
  },
  "5U8Q": {
    ligand: "IGF-1", partner: "IGF-1R",
    complex: "Two copies of IGF-1 occupy sites on the human receptor ectodomain in this crystal assembly. The number of occupied sites can differ in other receptor states.",
    detail: "The second angle shows the symmetry of the assembly. A crystallographic rotation generates the other copy of chains A and B. The rendering omits antibody fragments and sugars.",
    isolated: "Chain B resolves 48 of 70 IGF-1 residues in two stretches, 4–26 and 39–63. The gap between them has no modeled coordinates.",
  },
  "6VWG": {
    ligand: "IGF-2", partner: "IGF-1R", label: "Open",
    complex: "The open model shows IGF-2 on the head of the human IGF-1 receptor. The study used an engineered receptor ectodomain.",
    detail: "The second angle shows the position of IGF-2 relative to the two receptor chains. Compare the same angle in the closed model.",
    isolated: "Chain I includes residues 5–32 and 37–62 of the 67-residue human IGF-2 sequence. Both ends and residues 33–36 lack coordinates.",
  },
  "6VWI": {
    ligand: "IGF-2", partner: "IGF-1R", label: "Closed",
    complex: "The closed reconstruction places the receptor domains in a different arrangement around IGF-2. Both reconstructions show the receptor head.",
    detail: "Compare the spacing between receptor domains with the open view. These two snapshots cannot establish the order or speed of movement.",
    isolated: "The same 54 IGF-2 residues appear in both reconstructions, positions 5–32 and 37–62 of chain I.",
  },
  "7CZ5": {
    ligand: "GHRH", partner: "GHRHR",
    complex: "The amino end of growth hormone-releasing hormone enters the human GHRH receptor. The model includes 28 of the hormone’s 44 residues.",
    detail: "Looking into the receptor from outside the cell shows how the peptide fits between the membrane-spanning helices.",
    isolated: "The modeled part of chain P runs from Tyr1 to Ser28. Residues 29–44 have no coordinates in this entry.",
  },
  "3HH2": {
    ligand: "Myostatin", partner: "FST288",
    complex: "Two human follistatin-288 molecules wrap around a mouse myostatin dimer. The 109 residues of each mature mouse chain match the mature human myostatin sequence.",
    detail: "Follistatin covers surfaces that myostatin would otherwise use to bind receptors. Chains C and D represent the shorter follistatin isoform.",
    isolated: "Chains A and B each contain all 109 residues of mature mouse myostatin. The two chains form a disulfide-linked dimer.",
  },
  "1S4Y": {
    ligand: "Activin A", partner: "ActRIIB",
    complex: "Two mouse activin type IIB receptor ectodomains bind a human activin A dimer. This crystal structure shows only the extracellular part of receptor binding.",
    detail: "Receptor chains A and C sit on opposite sides of activin A. Switch to FST315 to see activin A bound to a soluble binding protein.",
    isolated: "The two activin chains have different gaps. Chain B covers residues 1–5, 8–69 and 73–116. Chain D covers 4–49, 58–70 and 80–116.",
  },
  "2P6A": {
    ligand: "Activin A", partner: "FST315",
    complex: "Two molecules of human follistatin-315 surround an activin A dimer, limiting receptor access. The structure captures the longer follistatin isoform.",
    detail: "The side view reveals where the two follistatin chains meet around activin. The model leaves parts of their flexible tails unresolved.",
    isolated: "Chains A and B each include all 116 residues of the mature human activin βA chain. These identical chains form activin A.",
  },
  "6P9X": {
    ligand: "CRH", partner: "CRHR1",
    complex: "Corticotropin-releasing hormone binds human CRH receptor 1. The peptide extends from the receptor core toward the extracellular space.",
    detail: "The amino end of the modeled peptide lies between the receptor helices. The receptor’s outer domain is absent from this view.",
    isolated: "Chain P includes 33 of 41 human CRH residues. The model begins at Glu2 and ends at Asn34, leaving Ser1 and residues 35–41 unresolved.",
  },
  "8GY7": {
    ligand: "ACTH", partner: "MC2R", accessory: "MRAP1",
    complex: "The human adrenal receptor MC2R binds an ACTH fragment beside the accessory protein MRAP1, shown in purple. MRAP1 helps MC2R respond to ACTH.",
    detail: "The extracellular portion of MRAP1 (chain P) reaches across the receptor opening toward ACTH. The receptor is chain R.",
    isolated: "Chain M contains the first 18 residues of ACTH. The full human hormone has 39 residues. Its first 13 form the sequence shared with α-MSH.",
  },
  "7F4D": {
    ligand: "α-MSH", partner: "MC1R",
    complex: "The pigment receptor MC1R surrounds the central part of α-MSH. This structure includes positions 2–13 of the 13-residue hormone.",
    detail: "The pocket surrounds the His-Phe-Arg-Trp sequence shared with ACTH. A binding pose alone cannot predict how much pigment a cell will produce.",
    isolated: "Chain M begins at Tyr2 and ends at Val13. The model lacks the first serine. The sticks show modeled amino acids only.",
  },
  "8W8W": {
    ligand: "α-MSH", partner: "MC3R",
    complex: "The human MC3 receptor binds α-MSH. The deposited coordinates cover all 13 amino acid positions in chain L.",
    detail: "The central portion of the peptide sits inside the MC3R helix bundle. Compare its position with the MC1R pocket.",
    isolated: "Chain L runs from Ser1 to Val13. This view shows the amino acid backbone and side chains. Native α-MSH also carries terminal modifications.",
  },
  "8FLQ": {
    ligand: "PTH", partner: "PTH1R",
    complex: "The first 34 residues of parathyroid hormone were used to study binding to human PTH1R. The full hormone has 84 residues.",
    detail: "The amino end of PTH sits deep in the receptor. The other end of the fragment reaches toward the extracellular domain.",
    isolated: "Chain P covers residues 1–32. The model lacks the last two residues of PTH(1–34). Residues 35–84 were outside the fragment studied.",
  },
  "8FLR": {
    ligand: "PTHrP", partner: "PTH1R",
    complex: "A fragment of parathyroid hormone-related protein binds the same human receptor as PTH. The experiment used PTHrP(1–36).",
    detail: "The amino end of PTHrP enters the bundle of receptor helices. The structure shows how the two partners fit together in this receptor state.",
    isolated: "Chain P covers residues 1–32. The sequence below describes PTHrP(1–34). The longer experimental fragment lacks coordinates for positions 33–36.",
  },
  "7TYO": {
    ligand: "Calcitonin", partner: "CTR",
    complex: "Human calcitonin binds the calcitonin receptor (CTR). Compare the AMY2 view to see the same receptor paired with an accessory protein.",
    detail: "The loop at the amino end of calcitonin fits inside the receptor. A disulfide bond between Cys1 and Cys7 closes this loop.",
    isolated: "All 32 residues of human calcitonin appear in chain P, including the ring at one end and an amide on Pro32 at the other. Salmon calcitonin has a different sequence.",
  },
  "7TYH": {
    ligand: "Calcitonin", partner: "CTR", label: "AMY2", accessory: "RAMP2",
    complex: "CTR and the accessory protein RAMP2 together form the AMY2 receptor. The bound peptide here is human calcitonin.",
    detail: "RAMP2 sits beside CTR. The calcitonin loop still enters the pocket within CTR. This view alone cannot tell us which complex responds more strongly.",
    isolated: "Chain P includes all 32 residues of human calcitonin, with the Cys1–Cys7 disulfide bond and the terminal amide.",
  },
  "7MBX": {
    ligand: "CCK-8", partner: "CCK1R", label: "Gs", accessory: "Gαs",
    complex: "Sulfated CCK-8 binds human CCK1R from outside the cell. The purple chain shows the alpha subunit of Gs on the intracellular side.",
    detail: "The sulfated tyrosine lies near the pocket entrance. The opposite end of CCK-8 extends deeper into the receptor.",
    isolated: "Chain P includes all eight residues of CCK-8. Tyr2 carries a sulfate group and Phe8 ends in an amide.",
  },
  "7MBY": {
    ligand: "CCK-8", partner: "CCK1R", label: "Gq chimera", accessory: "Gα chimera",
    complex: "The same peptide and receptor appear here with an engineered G protein. The purple subunit is a chimera designed to study Gq coupling.",
    detail: "Compare the peptide pocket with the Gs view. The engineered protein binds on the other side of the membrane from CCK-8.",
    isolated: "Both experiments used the same sulfated, amidated CCK-8. Chain P includes all eight positions. Longer forms of CCK circulate in the body.",
  },
  "6WI9": {
    ligand: "Secretin", partner: "SCTR",
    complex: "Human secretin extends from the outer domain of the secretin receptor into the bundle of helices that spans the cell membrane.",
    detail: "The amino end of secretin enters the receptor core. At 4.30 Å resolution the overall position of the peptide is clearer than individual side-chain contacts.",
    isolated: "Chain P includes all 27 residues of secretin, from His1 to Val27. The figure shows the peptide in its receptor-bound shape.",
  },
  "8IBV": {
    ligand: "Motilin", partner: "MLNR",
    complex: "The human motilin receptor surrounds the amino end of motilin. The peptide continues beyond the receptor opening.",
    detail: "Phe1 sits inside the bundle of receptor helices. The other end of the modeled peptide lies closer to the extracellular surface.",
    isolated: "Chain C includes 19 of 22 residues, from Phe1 to Asn19. Residues 20–22 have no coordinates in this model.",
  },
  "8XZG": {
    ligand: "Apelin-13", partner: "APJ",
    complex: "A short form of apelin binds the human apelin receptor, also called APJ or APLNR. The experiment used [Pyr1]apelin-13.",
    detail: "The end of the peptide containing Phe13 extends into the receptor pocket. A different peptide, Elabela, can also bind APJ.",
    isolated: "Chain L includes all 13 residues. The first glutamine in the sequence has cyclized to form pyroglutamate, the modification indicated by Pyr1.",
  },
  "7W0O": {
    ligand: "ELA-32", partner: "APJ", label: "Monomer", accessory: "Gαi",
    complex: "One apelin receptor binds Elabela (ELA-32). The purple chain is the alpha subunit of Gi on the intracellular side of the receptor.",
    detail: "The last part of ELA-32 occupies the receptor pocket. Chain D is the peptide and chain R is the receptor.",
    isolated: "Only 15 of 32 residues have coordinates. Chain D covers residues 18–32, from Leu18 to Pro32. The first 17 residues remain unresolved.",
  },
  "7W0N": {
    ligand: "ELA-32", partner: "APJ", label: "Dimer", accessory: "Gαi",
    complex: "Two APJ molecules each bind one ELA-32 peptide. A single Gi protein couples to the pair in this reconstruction. Only its alpha subunit appears here.",
    detail: "This close-up isolates peptide D and receptor R. The other peptide, chain E, binds receptor Q. The two reconstructions show possible arrangements under experimental conditions.",
    isolated: "The view follows chain D. Both peptides have coordinates for residues 18–32 only. Neither model shows the entire ELA-32 sequence.",
  },
  "7F55": {
    ligand: "PT-141", partner: "MC4R",
    complex: "Bremelanotide binds human MC4R. This view shows the receptor and the peptide. It omits the G protein and calcium ion present in the experiment.",
    detail: "The pocket surrounds His3, D-Phe4, Arg5 and Trp6. The corresponding sequence in α-MSH contains L-phenylalanine.",
    isolated: "Chain L includes all seven positions. A lactam joins Asp2 to Lys7. The drawing connects the deposited atoms at this bond and leaves the unresolved N-terminal acetyl group out.",
  },
  "7XAV": {
    ligand: "Lanreotide", partner: "SSTR2",
    complex: "Human somatostatin receptor 2 binds the ring of lanreotide. Only the six residues within the ring have coordinates here.",
    detail: "D-Trp4 and Lys5 sit within the receptor pocket. The model captures one bound shape. It cannot measure how long a depot injection releases the drug.",
    isolated: "Chain F covers residues 2–7. The Cys2–Cys7 disulfide closes the ring. The first and last residues of the eight-residue drug are unresolved.",
  },
  "8XIP": {
    ligand: "Pasireotide", partner: "SSTR1",
    complex: "A cyclic peptide binds human SSTR1. Switch receptors to compare the same region in SSTR3 and SSTR5.",
    detail: "The receptor surrounds the D-tryptophan and lysine side chains. These structures show binding poses. Measuring affinity requires a separate experiment.",
    isolated: "Chain E includes six residues joined head to tail. The structure starts numbering at phenylglycine. The sequence panel starts one position earlier at modified hydroxyproline.",
  },
  "8XIR": {
    ligand: "Pasireotide", partner: "SSTR3",
    complex: "The SSTR3 structure comes from the same study as SSTR1. The views use corresponding receptor helices to orient the two models.",
    detail: "Look along the receptor helices to see where the peptide ring sits. D-tryptophan is position 2 in the structure and position 3 in the sequence panel.",
    isolated: "Chain F models all six positions, including modified tyrosine and hydroxyproline. A backbone bond between positions 6 and 1 closes the ring.",
  },
  "8ZCJ": {
    ligand: "Pasireotide", partner: "SSTR5",
    complex: "An independent study captured pasireotide at SSTR5. The teal chain shows the receptor portion of an engineered construct.",
    detail: "The drug enters the same region of the receptor as in the other two views. Differences in the models include how the researchers represented the side chains.",
    isolated: "Chain A covers the six positions of the ring. This entry uses simpler residue models for tyrosine and hydroxyproline. The sequence panel describes the drug’s full modifications.",
  },
  "7WKD": {
    ligand: "TRH", partner: "TRHR",
    complex: "Three amino acids fit inside the human TRH receptor. The hypothalamus releases TRH to signal to cells in the anterior pituitary.",
    detail: "Looking down into the receptor reveals how deeply this small peptide sits between the helices. The central histidine lies between two modified ends.",
    isolated: "Chain C includes pyroglutamate, histidine and prolinamide. The model shows both the ring at the amino end and the amide at the other end.",
  },
  "8ZJD": {
    ligand: "KP-10", partner: "KISS1R",
    complex: "Kisspeptin-10 binds the human kisspeptin receptor. This short peptide shares its sequence with the last ten residues of kisspeptin-54.",
    detail: "The Arg-Phe end of kisspeptin-10 reaches into the receptor. The longer form of kisspeptin extends beyond the sequence shown here.",
    isolated: "Chain L positions 211–220 correspond to Tyr1 through Phe10 of KP-10. Only a nitrogen atom follows Phe10 in the coordinates.",
  },
  "9U4W": {
    ligand: "GnRH", partner: "Pig GnRHR",
    complex: "Mammalian GnRH binds the porcine GnRH receptor. The peptide matches human GnRH-I. The receptor in this experiment comes from a pig.",
    detail: "The peptide bends within the pocket. A single structure cannot show how the pituitary responds to repeated pulses or to continuous exposure.",
    isolated: "Chain F covers all ten residues. The first residue is pyroglutamate and the terminal glycine carries an amide.",
  },
  "4AY9": {
    ligand: "FSH α", partner: "FSHR", accessory: "FSH β",
    complex: "Two FSH subunits bind the extracellular part of the human FSH receptor. The image follows chains A and B with receptor X, one of three sets in the crystal.",
    detail: "The curved receptor surface supports both hormone chains. Receptor positions 296–330 lack coordinates. These views omit sugars.",
    isolated: "The α chain covers residues 5–92, with Leu17 where the human reference sequence has Phe17. The β chain covers 1–107 of 111 residues.",
  },
  "6P57": {
    ligand: "LH β", partner: "Disulfides",
    complex: "This crystal contains the bovine LH beta subunit. The human sequence below includes both alpha and beta chains. This experiment contains neither an alpha chain nor a receptor.",
    detail: "A second angle shows loops of the beta chain around a central core. Six disulfide bonds connect parts of the chain that are far apart in sequence.",
    isolated: "Chain B covers 118 bovine residues. Teal sticks mark the six disulfides, including the bond joining Cys26 to Cys110. The thin line traces the protein backbone.",
  },
  "7FII": {
    ligand: "hCG α", partner: "LHCGR", accessory: "hCG β",
    complex: "The two subunits of human chorionic gonadotropin sit on the outer domain of LHCGR. LH also activates this receptor.",
    detail: "The side view separates the hormone-binding domain from the membrane-spanning helices. The image omits the G protein and sugars.",
    isolated: "The α chain (X) covers residues 5–92. The β chain (Y) covers 2–111. Its long tail, positions 112–145 of the mature chain, has no coordinates here.",
  },
  "9BCQ": {
    ligand: "ANP", partner: "NPR-A",
    complex: "Atrial natriuretic peptide sits between two copies of the extracellular domain of NPR-A, also called GC-A. The intracellular enzyme domain lies outside this model.",
    detail: "The two receptor chains meet around the peptide ring. Comparing this view with NPR-C shows how a related receptor recognizes an ANP fragment.",
    isolated: "Chain C covers residues 4–27 of ANP-28. A disulfide between Cys7 and Cys23 closes the ring. The first three residues and Tyr28 are unresolved.",
  },
  "1YK0": {
    ligand: "ANP fragment", partner: "NPR-C",
    complex: "The clearance receptor NPR-C binds an ANP fragment between two extracellular receptor chains. The fragment is shorter than the peptide used in the NPR-A experiment.",
    detail: "The ring lies at the interface between receptor chains A and B. NPR-C helps remove natriuretic peptides from circulation.",
    isolated: "Chain E spans residues 6–26 of ANP. This 21-residue fragment retains the Cys7–Cys23 bond.",
  },
  "1YK1": {
    ligand: "BNP fragment", partner: "NPR-C",
    complex: "A BNP fragment binds the extracellular domains of the clearance receptor NPR-C. BNP stimulates cGMP production through a different receptor, NPR-A.",
    detail: "Two NPR-C chains surround the peptide ring. The ANP and CNP structures show the same receptor with different peptides.",
    isolated: "Chain E positions 6–26 align with residues 9–29 of human BNP-32. The 21 modeled residues include the Cys10–Cys26 bond. NT-proBNP comes from a different part of the precursor.",
  },
  "1JDP": {
    ligand: "CNP", partner: "NPR-C",
    complex: "CNP-22 binds the clearance receptor NPR-C. Its effects on growth plate cartilage involve a different receptor, NPR-B.",
    detail: "The two extracellular domains of NPR-C cradle the ring of CNP. Compare this site with the ANP and BNP fragments at NPR-C.",
    isolated: "Chain H covers residues 5–22 of CNP-22. Cys6 and Cys22 close the ring. The first four residues have no coordinates in this model.",
  },
};

const profiles = {
  "growth-hormone": { name: "Growth hormone", caption: "One GH molecule binds two receptor chains.", ids: ["3HHR"] },
  "igf-1": { name: "IGF-1", caption: "IGF-1 at two sites in a crystal assembly.", ids: ["5U8Q"] },
  "igf-2": { name: "IGF-2", caption: "Two shapes of the IGF-1 receptor head.", ids: ["6VWG", "6VWI"] },
  ghrh: { name: "GHRH", caption: "The first 28 residues of GHRH.", ids: ["7CZ5"] },
  myostatin: { name: "Myostatin", caption: "Mouse myostatin with human follistatin.", ids: ["3HH2"] },
  follistatin: { name: "Follistatin", caption: "Two isoforms with different partners.", ids: ["2P6A", "3HH2"] },
  "activin-a": { name: "Activin A", caption: "Receptor binding and follistatin binding.", ids: ["1S4Y", "2P6A"] },
  crh: { name: "CRH", caption: "CRH residues 2–34 in the receptor.", ids: ["6P9X"] },
  acth: { name: "ACTH", caption: "MRAP1 sits alongside the adrenal receptor.", ids: ["8GY7"] },
  "alpha-msh": { name: "α-MSH", caption: "One peptide at two melanocortin receptors.", ids: ["7F4D", "8W8W"] },
  pth: { name: "PTH", caption: "The first 32 residues of PTH in PTH1R.", ids: ["8FLQ"] },
  pthrp: { name: "PTHrP", caption: "PTHrP binds the same receptor as PTH.", ids: ["8FLR"] },
  calcitonin: { name: "Calcitonin", caption: "Human calcitonin with and without RAMP2.", ids: ["7TYO", "7TYH"] },
  cck: { name: "CCK-8", caption: "CCK1R with two different G proteins.", ids: ["7MBX", "7MBY"] },
  secretin: { name: "Secretin", caption: "Secretin spans two receptor domains.", ids: ["6WI9"] },
  motilin: { name: "Motilin", caption: "Motilin residues 1–19 in the receptor.", ids: ["8IBV"] },
  apelin: { name: "Apelin", caption: "A modified form of apelin-13 in APJ.", ids: ["8XZG"] },
  elabela: { name: "Elabela", caption: "Elabela in APJ monomers and dimers.", ids: ["7W0O", "7W0N"] },
  "pt-141": { name: "PT-141", caption: "The ring of bremelanotide in MC4R.", ids: ["7F55"] },
  lanreotide: { name: "Lanreotide", caption: "Six residues form the ring in SSTR2.", ids: ["7XAV"] },
  pasireotide: { name: "Pasireotide", caption: "One cyclic peptide at three receptors.", ids: ["8XIP", "8XIR", "8ZCJ"] },
  trh: { name: "TRH", caption: "Three residues in the TRH receptor.", ids: ["7WKD"] },
  kisspeptin: { name: "Kisspeptin", caption: "Kisspeptin-10 in the human receptor.", ids: ["8ZJD"] },
  gnrh: { name: "GnRH", caption: "Mammalian GnRH in the pig receptor.", ids: ["9U4W"] },
  fsh: { name: "FSH", caption: "Two subunits on the FSH receptor.", ids: ["4AY9"] },
  lh: { name: "Bovine LH β", caption: "Six disulfides stabilize the beta chain.", ids: ["6P57"] },
  hcg: { name: "hCG", caption: "hCG binds the same receptor as LH.", ids: ["7FII"] },
  anp: { name: "ANP", caption: "ANP at two different receptor sites.", ids: ["9BCQ", "1YK0"] },
  bnp: { name: "BNP", caption: "A BNP fragment at the clearance receptor.", ids: ["1YK1"] },
  cnp: { name: "CNP", caption: "The ring of CNP between two NPR-C chains.", ids: ["1JDP"] },
} as const satisfies Record<string, { name: string; caption: string; ids: readonly Entry[] }>;

export type AxisSlug = keyof typeof profiles;
export function hasAxisStructure(slug: string): slug is AxisSlug {
  return Object.hasOwn(profiles, slug);
}

const fstViews = {
  "2P6A": "Chain C shows 282 of 315 residues of human follistatin-315. The last modeled residue is Ile290. The monograph sequence shows the full 315-residue form.",
  "3HH2": "Chain C shows 278 of 288 residues of human follistatin-288. This shorter isoform lacks the long acidic tail of follistatin-315.",
};

export function complexFor(id: Entry, slug: AxisSlug): Complex {
  const entry = entries[id];
  const { resolution, receptorChains } = entry;
  const geometry = "geometry" in entry ? entry.geometry : undefined;
  const { ligand, partner, complex, detail, isolated, label = partner, accessory } = scenes[id];
  const pocket = geometry ? geometry === "bundle" : "R" in receptorChains;
  const ring = geometry === "ring";
  const site = pocket ? "Pocket" : ring ? "Site" : "Side";
  const fst = slug === "follistatin" && (id === "2P6A" || id === "3HH2");
  const path = `/artwork/axes/${id.toLowerCase()}`;
  if (geometry === "subunit") {
    return {
      id, resolution, receptor: partner, ligand, label: "Bovine LH β", preview: `${path}-complex`,
      title: "Bovine LH beta subunit", views: [
        { label: "Subunit", image: `${path}-complex-1440.webp`, description: complex,
          alt: "The isolated bovine LH beta chain in amber with disulfide bonds in teal." },
        { label: "Side", image: `${path}-side-1440.webp`, description: detail,
          alt: "A second angle on the loops of bovine LH beta." },
        { label: "Bridges", image: `${path}-bridges-1440.webp`, description: isolated,
          alt: "Six disulfide bridges connect distant parts of the bovine LH beta chain." },
      ],
    };
  }
  const dual = geometry === "glycoprotein";
  const finalView = fst ? "Follistatin" : pocket || ring ? "Peptide" : "Hormone";
  return {
    id, resolution, receptor: partner, ligand, label, preview: `${path}-complex`,
    accessory, title: dual ? `${profiles[slug].name} and ${partner}` : undefined,
    views: [
      { label: "Complex", image: `${path}-complex-1440.webp`, description: complex,
        alt: `${ligand} in amber bound to ${partner} in teal.${accessory ? ` ${accessory} appears in purple.` : ""}` },
      { label: site, image: `${path}-${site.toLowerCase()}-1440.webp`, description: detail,
        alt: ring ? `${ligand} at the interface between two ${partner} chains.`
          : pocket ? `${ligand} between the helices of ${partner}.` : `A second angle on the ${ligand} and ${partner} complex.` },
      { label: finalView,
        image: `${path}-${finalView.toLowerCase()}-1440.webp`,
        description: fst ? fstViews[id] : isolated, alt: dual ? `Alpha and beta chains of ${profiles[slug].name} without the receptor.` : `${fst ? partner : ligand} alone in its bound shape.` },
    ],
  };
}

export function AxisStructure({ slug, pair, n }: { slug: AxisSlug; pair: InkPair; n: string }) {
  const { name, caption, ids } = profiles[slug];
  const complexes = ids.map(id => complexFor(id, slug));
  const methodFor = (id: Entry) => entries[id].method === "X-RAY DIFFRACTION" ? "X-ray" : "Cryo-EM";
  const method = [...new Set(ids.map(methodFor))].join(" + ");
  const reference = slug === "lh" ? "Isolated chain" : slug === "igf-2" ? "2 states"
    : ids.length > 1 ? `${ids.length} complexes` : "Bound complex";
  const key = slug === "lh" ? "Amber marks the bovine beta chain and teal marks disulfide bridges."
    : slug === "fsh" || slug === "hcg" ? "Amber marks the alpha chain, purple the beta chain and teal the receptor."
    : "Amber marks the ligand and teal marks its binding partner.";
  const sources = Array.from(new Map(ids.map(id => [entries[id].citation, entries[id]])).values());
  return (
    <FigurePlate n={n} id={`${slug}-structure`} pair={pair} className={`${styles.structure} ${styles.comparison}`}
      label={`${method} · ${name}`} reference={reference}
      caption={caption} requiredTerms={[...ids]}
      credit={sources.map(({ citation, credit, year }, index) => (
        <Fragment key={citation}>{index > 0 && " · "}<a href={citation}>{credit} ({year})</a></Fragment>
      ))}
      textVersion={<>
        <p>{key} These views show selected chains only.</p>
        {complexes.map(({ id, label, resolution, views }, index) => (
          <div key={id}>
            <strong>{label}</strong>{" · "}{methodFor(ids[index])}{" · "}<a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>, {resolution.toFixed(2)} Å.
            <ul>{views.map(view => (
              <li key={view.image}><a href={view.image}>{label} · {view.label}</a>. {view.description}</li>
            ))}</ul>
          </div>
        ))}
      </>}
    >
      <EndocrineViewer key={slug} name={name} complexes={complexes} switchLabel={slug === "igf-2" ? "Receptor shape" : "Binding complex"} />
    </FigurePlate>
  );
}
