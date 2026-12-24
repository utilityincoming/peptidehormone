import Image from "next/image";
import amylin from "@/lib/structures/amylin.json";
import amy1 from "@/lib/structures/eloralintide.json";
import insulin from "@/lib/structures/insulin.json";
import liraglutide from "@/lib/structures/liraglutide.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const plates = {
  amylin: {
    entry: amylin, title: "Human amylin in micelles", source: "Nanga et al., Biochim Biophys Acta (2011)",
    caption: "Human amylin in detergent micelles.",
    terms: ["Cys2", "Cys7", "20 models"],
    key: ["Amylin", "Disulfide"],
    transcript: <p>The researchers used solution NMR to study human amylin in sodium dodecyl sulfate (SDS)
      micelles at pH 7.3. Chain A contains all 37 residues. A disulfide joins Cys2 to Cys7.
      The first two views show model 1. The ensemble overlays all 20 models using the alpha carbons.
      The sample contained no receptor, and the structure describes the peptide in this specific environment.</p>,
    views: [
      ["Monomer", "An amber amylin ribbon bends between two helices, with a teal bridge near one end.",
        "One model of human amylin in detergent micelles. The experiment used a membrane mimic at pH 7.3."],
      ["Ring", "A teal bridge closes a loop in the first eight residues of amylin.",
        "The disulfide between Cys2 and Cys7 closes the ring near the start of the chain. This view shows residues 1–8."],
      ["Ensemble", "Twenty aligned backbone traces with the largest spread near the ends.",
        "These 20 models fit the NMR observations. Each trace represents the same 37-residue peptide."],
    ],
  },
  eloralintide: {
    entry: amy1, title: "AMY1 receptor only", source: "Cao et al., Science (2022)",
    caption: "AMY1 receptor only. No eloralintide.",
    terms: ["AMY1", "rat amylin", "RAMP1"],
    key: ["Calcitonin receptor", "RAMP1"],
    transcript: <p>The human AMY1 receptor combines the calcitonin receptor (chain R, teal) with
      receptor activity-modifying protein 1 (RAMP1, chain E, purple). The experiment used rat amylin.
      These views omit that peptide, the G protein and other components. They show the target
      in its bound state. The structure gives no binding pose for eloralintide.</p>,
    views: [
      ["Receptor", "Purple RAMP1 runs alongside the teal calcitonin receptor.",
        "The two proteins form the human AMY1 receptor. The study used rat amylin, omitted here. Eloralintide is absent."],
      ["Side", "The AMY1 receptor rotated a quarter turn.",
        "From this angle, the extracellular part of RAMP1 sits beside the top of the calcitonin receptor."],
      ["RAMP1", "RAMP1 alone, with a bundle of helices above a single long helix.",
        "A single helix anchors RAMP1 in the membrane. The larger domain sits outside the cell."],
    ],
  },
  liraglutide: {
    entry: liraglutide, title: "Liraglutide in solution", source: "Schroder et al., Protein Data Bank",
    caption: "One of 20 models in solution.",
    terms: ["Lys26", "C16", "20 models"],
    key: ["Liraglutide", "Linker and C16 lipid"],
    transcript: <p>Solution NMR yielded 20 models of a single liraglutide molecule in buffer. The first
      two views show model 1. The amber chain spans 31 residues. A γ-glutamate linker connects the
      C16 palmitoyl group to Lys26 in GLP-1 numbering (residue 20 of chain A). Both appear in teal.
      The ensemble overlays the peptide backbones using their alpha carbons. No receptor is present.</p>,
    views: [
      ["Monomer", "A teal lipid branch extends from the amber liraglutide chain.",
        "A single molecule of liraglutide in buffer. No GLP-1 receptor is present."],
      ["Lipid", "The palmitoyl group and linker attached to the lysine side chain.",
        "A γ-glutamate linker joins the C16 fatty acid to Lys26 in GLP-1 numbering."],
      ["Ensemble", "Twenty superimposed liraglutide backbones diverge near the ends.",
        "All 20 models fit the NMR data. The lines trace alternative backbone positions for one molecule."],
    ],
  },
  insulin: {
    entry: insulin, title: "Insulin and its receptor", source: "Gutmann et al., J Cell Biol (2020)",
    caption: "Four insulin molecules bind one receptor.",
    terms: ["ectodomain", "A chain", "B chain"],
    key: ["Insulin", "Receptor ectodomain"],
    transcript: <p>The saturated human insulin receptor ectodomain (teal and blue) binds four insulin molecules
      (amber). Only the extracellular portion of the receptor appears here. The four insulin chain pairs
      are E/F, G/H, I/J and K/L. The last view isolates E/F. The A chain has 21 residues and the B chain
      has 30. Two disulfides link the chains and one connects two sites within the A chain.</p>,
    views: [
      ["Complex", "Four amber insulin molecules sit on a T-shaped receptor ectodomain.",
        "The study captured the extracellular portion of the human receptor with all four insulin sites occupied."],
      ["Top", "The two halves of the receptor seen from above with bound insulin on both sides.",
        "Looking down toward the cell, the blue and teal halves of the receptor form a symmetric pair."],
      ["Chains", "A teal insulin A chain and amber B chain with sulfur atoms in yellow.",
        "One insulin molecule. Two disulfides join the A and B chains. A third forms a loop in the A chain."],
    ],
  },
} as const;

export function MetabolicStructure({ n, slug }: { n: string; slug: keyof typeof plates }) {
  const { entry, title, source, caption, key, terms, transcript, views } = plates[slug];
  const path = `/artwork/${slug}/${entry.id.toLowerCase()}`;
  function view([label, alt, description]: readonly [string, string, string]) {
    return { label, alt, description, image: `${path}-${label.toLowerCase()}-1440.webp` };
  }
  const primary = view(views[0]);
  const preview = `${path}-${primary.label.toLowerCase()}`;
  return (
    <FigurePlate n={n} id={`${slug}-structure`} pair="metabolic"
      className={`${styles.structure} ${styles.comparison}`}
      label={"resolution" in entry ? `${slug === "eloralintide" ? "AMY1 · " : ""}Cryo-EM · ${entry.resolution.toFixed(2)} Å` : "Solution NMR"}
      reference={<a className={styles.accession} href={`https://www.rcsb.org/structure/${entry.id}`}>PDB {entry.id}</a>}
      caption={caption}
      credit={<a href={`https://doi.org/${entry.doi}`}>{source} · DOI {entry.doi}</a>}
      requiredTerms={[entry.id, ...terms]}
      textVersion={<><p>{title} · PDB {entry.id}.</p>{transcript}</>}
    >
      <div className={styles.molecule}>
        <StructureViewer title={`${title} · ${entry.id}`} label={`Enlarge ${title}`}
          views={[primary, view(views[1]), view(views[2])]}>
          <picture>
            <source srcSet={`${preview}-480.webp 480w, ${preview}-720.webp 720w, ${preview}-960.webp 960w, ${primary.image} 1440w`}
              sizes="(max-width: 767px) 95vw, (max-width: 1300px) 46vw, 620px" />
            <Image src={`${preview}-960.webp`} width={960} height={800} alt={primary.alt} unoptimized loading="eager" />
          </picture>
        </StructureViewer>
        <div className={styles.legend} data-target={slug === "eloralintide"}>
          {key.map(label => <span className={styles.key} key={label}>{label}</span>)}
        </div>
      </div>
    </FigurePlate>
  );
}
