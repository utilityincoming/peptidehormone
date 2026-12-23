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
} as const satisfies Record<string, { name: string; caption: string; ids: readonly Entry[] }>;

export type AxisSlug = keyof typeof profiles;
export function hasAxisStructure(slug: string): slug is AxisSlug {
  return Object.hasOwn(profiles, slug);
}

const fstViews = {
  "2P6A": "Chain C shows 282 of 315 residues of human follistatin-315. The last modeled residue is Ile290. The monograph sequence shows the full 315-residue form.",
  "3HH2": "Chain C shows 278 of 288 residues of human follistatin-288. This shorter isoform lacks the long acidic tail of follistatin-315.",
};

function complexFor(id: Entry, slug: AxisSlug): Complex {
  const { resolution, receptorChains } = entries[id];
  const { ligand, partner, complex, detail, isolated, label = partner, accessory } = scenes[id];
  const pocket = "R" in receptorChains;
  const fst = slug === "follistatin" && (id === "2P6A" || id === "3HH2");
  const path = `/artwork/axes/${id.toLowerCase()}`;
  return {
    id, resolution, receptor: partner, ligand, label, preview: `${path}-complex`,
    accessory,
    views: [
      { label: "Complex", image: `${path}-complex-1440.webp`, description: complex,
        alt: `${ligand} in amber bound to ${partner} in teal.${accessory ? ` ${accessory} appears in purple.` : ""}` },
      { label: pocket ? "Pocket" : "Side", image: `${path}-${pocket ? "pocket" : "side"}-1440.webp`, description: detail,
        alt: pocket ? `${ligand} between the helices of ${partner}.` : `A second angle on the ${ligand} and ${partner} complex.` },
      { label: fst ? "Follistatin" : pocket ? "Peptide" : "Hormone",
        image: `${path}-${fst ? "follistatin" : pocket ? "peptide" : "hormone"}-1440.webp`,
        description: fst ? fstViews[id] : isolated, alt: `${fst ? partner : ligand} alone in its bound shape.` },
    ],
  };
}

export function AxisStructure({ slug, pair, n }: { slug: AxisSlug; pair: InkPair; n: string }) {
  const { name, caption, ids } = profiles[slug];
  const complexes = ids.map(id => complexFor(id, slug));
  const first = entries[ids[0]];
  const method = first.method === "X-RAY DIFFRACTION" ? "X-ray" : "Cryo-EM";
  const sources = Array.from(new Map(ids.map(id => [entries[id].citation, entries[id]])).values());
  return (
    <FigurePlate n={n} id={`${slug}-structure`} pair={pair} className={`${styles.structure} ${styles.comparison}`}
      label={`${method} · ${name}`} reference={ids.length === 1 ? "Bound complex" : slug === "igf-2" ? "2 states" : "2 complexes"}
      caption={caption} requiredTerms={[...ids]}
      credit={sources.map(({ citation, credit, year }, index) => (
        <Fragment key={citation}>{index > 0 && " · "}<a href={citation}>{credit} ({year})</a></Fragment>
      ))}
      textVersion={<>
        <p>Amber marks the hormone and teal marks its binding partner. These views show selected protein chains only.</p>
        {complexes.map(({ id, label, resolution, views }) => (
          <div key={id}>
            <strong>{label}</strong>{" · "}<a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>, {resolution.toFixed(2)} Å.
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
