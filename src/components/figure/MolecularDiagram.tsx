import type { InkPair } from "@/lib/figure-palette";
import { DiagramExplorer } from "./DiagramExplorer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

const diagrams = {
  "maridebart-cafraglutide": {
    label: "Antibody conjugate", caption: "One antibody carries two peptide chains.",
    pmid: "38316982", credit: "AMG 133 · molecular design and assays",
    steps: [
      ["Conjugate", "Two GLP-1 analogs attach to one antibody through amino acid linkers. The drawing separates the parts by function. Their spacing and attachment positions are schematic."],
      ["GLP-1R", "The two peptide chains activate the GLP-1 receptor. The study tested receptor signaling with the parts joined together."],
      ["GIPR", "The Y-shaped antibody blocks the GIP receptor. Tirzepatide acts in the opposite direction at that receptor."],
    ],
  },
  "ss-31": {
    label: "Inner membrane", caption: "A four-residue peptide meets a lipid.",
    pmid: "23813215", credit: "Birk et al. · cardiolipin experiments",
    steps: [
      ["SS-31", "D-arginine, dimethyltyrosine (Dmt), lysine and phenylalanine form elamipretide. The chain ends in an amide. Its position above the membrane is schematic."],
      ["Lipid", "Cardiolipin has two phosphate groups and four fatty acid tails. The highlighted lipid lies among other phospholipids in the inner mitochondrial membrane."],
      ["Binding", "Researchers used a fluorescent analog to study the interaction with cardiolipin. The dotted lines indicate association. They do not identify particular atomic contacts."],
    ],
  },
  "ghk-cu": {
    label: "Copper coordination", caption: "Three nitrogen atoms coordinate copper.",
    pmid: "21780203", credit: "Copper–GHK · X-ray and solution study",
    steps: [
      ["GHK", "Glycine, histidine and lysine form GHK. The amino group at the start, the peptide bond before histidine and the histidine ring supply three nitrogen atoms."],
      ["Copper", "In solution these three nitrogens can coordinate one copper(II) ion. The diagram shows the donor groups and leaves the fourth equatorial site unspecified."],
      ["Crystal", "The crystal contains a dimer. An oxygen from a carboxylate on a neighboring molecule occupies the fourth equatorial site. The rest of that molecule is omitted."],
    ],
  },
  glutathione: {
    label: "Redox cycle", caption: "Two thiols form one disulfide bond.",
    pmid: "18796312", credit: "Glutathione redox chemistry",
    steps: [
      ["GSH", "Each reduced glutathione molecule contains glutamate, cysteine and glycine. The unusual first bond uses the side chain of glutamate. The cysteine supplies a thiol (SH)."],
      ["Oxidation", "Two cysteine thiols lose two electrons and two protons in total. The new sulfur–sulfur bond joins the two molecules as glutathione disulfide (GSSG)."],
      ["Reduction", "Glutathione reductase uses reducing power from NADPH to break the disulfide and regenerate two GSH molecules. The mixed disulfide in the crystal viewer shows an enzyme-bound intermediate."],
    ],
  },
} as const;

export type DiagramSlug = keyof typeof diagrams;
export function hasMolecularDiagram(slug: string): slug is DiagramSlug {
  return Object.hasOwn(diagrams, slug);
}

export function MolecularDiagram({ slug, n, pair }: { slug: DiagramSlug; n: string; pair: InkPair }) {
  const { label, caption, pmid, credit, steps } = diagrams[slug];
  return (
    <FigurePlate n={n} id={slug + "-diagram"} label={label} reference="Schematic" pair={pair}
      className={styles.structure + " " + styles.comparison} caption={caption}
      requiredTerms={steps.map(([name]) => name)}
      textVersion={<ol>{steps.map(([name, detail]) => <li key={name}><strong>{name}</strong> · {detail}</li>)}</ol>}
      credit={<a href={"https://pubmed.ncbi.nlm.nih.gov/" + pmid + "/"}>{credit}</a>}>
      <DiagramExplorer slug={slug} steps={steps} pair={pair} />
    </FigurePlate>
  );
}
