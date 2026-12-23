import Image from "next/image";
import nativePlate from "@/lib/structures/glp-1-receptors.json";
import semaglutide from "@/lib/structures/semaglutide-receptors.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

export function Glp1Structure({ n, slug }: { n: string; slug: "glp-1" | "semaglutide" }) {
  const native = slug === "glp-1";
  const plate = native ? nativePlate : semaglutide;
  const name = native ? "GLP-1" : "Semaglutide";
  const ligand = native ? name : "semaglutide";
  const [entry] = plate.structures;
  const { id, short, peptideStart, peptideResiduesModelled: count } = entry;
  const range = `${peptideStart}–${peptideStart + count - 1}`;
  const path = `/artwork/${slug}/${id.toLowerCase()}`;
  const alt = `The amber ${ligand} helix enters the blue-green helical bundle of GLP-1R.`;

  return (
    <FigurePlate n={n} id={`${slug}-complex`} pair="metabolic"
      className={`${styles.structure} ${styles.comparison}`}
      label={`Cryo-EM · ${entry.resolution.toFixed(2)} Å`}
      reference={<a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>}
      caption={native ? `All ${count} residues of GLP-1(7–36) amide.` : `The model resolves ${count} of ${plate.peptideSequence.length} residues.`}
      credit={<a href={`https://doi.org/${entry.doi}`}>Zhang et al., {entry.journal} ({entry.year}) · DOI {entry.doi}</a>}
      requiredTerms={[id, short, ...(native ? ["His7", "Arg36"] : ["Lys26", "Gly37"])]}
      textVersion={<>
        <p>In PDB {id}, {ligand} (amber) binds the human GLP-1 receptor ({short}, blue-green).
          Chain {entry.receptorChain} contains {entry.receptorResidues} modeled receptor residues. Shading indicates depth.
          These views omit the G protein, nanobody and water.</p>
        {native ? (
          <p>Chain {entry.peptideChain} contains all {count} residues of GLP-1(7–36) amide, from His7 to Arg36.
            The numbers refer to positions in GLP-1. The experiment used a synthetic peptide with the native sequence.</p>
        ) : <p>Semaglutide has {plate.peptideSequence.length} residues. Chain {entry.peptideChain} covers residues {range} in GLP-1 numbering.
          The peptide view shows part of the linker attached to Lys26. The model lacks the terminal Gly37
          and the C18 fatty diacid.</p>}
      </>}
    >
      <div className={styles.annotated}>
        <StructureViewer title={`${name} and ${short} · ${id}`} label={`Enlarge ${short} ${ligand} complex`} views={[
          { label: "Complex", image: `${path}-complex-960.webp`, alt,
            description: `The N-terminus of ${ligand} enters the receptor core. The model covers residues ${range} in GLP-1 numbering.` },
          { label: "Pocket", image: `${path}-pocket-1200.webp`, alt: `${name} in the GLP-1R binding pocket, seen from above.`,
            description: "A closer view from the extracellular side shows the receptor helices surrounding the peptide." },
          { label: "Peptide", image: `${path}-peptide-1200.webp`, alt: native ? "GLP-1 alone in its receptor-bound conformation." : "Bound semaglutide alone, with a linker extending from Lys26.",
            description: native
              ? "The peptide runs from His7 in the receptor pocket to Arg36 at the other end of the helix."
              : "The branch at Lys26 is part of the linker. The C18 fatty diacid and the final amino acid, Gly37, are absent from the model." },
        ]}>
          <picture>
            <source srcSet={`${path}-complex-192.webp 192w, ${path}-complex-384.webp 384w, ${path}-complex-960.webp 960w`}
              sizes="(max-width: 767px) 49vw, (max-width: 1300px) 23vw, 302px" />
            <Image src={`${path}-complex-384.webp`} width={384} height={576} alt={alt} unoptimized loading="eager" />
          </picture>
          <svg viewBox="0 0 600 480" aria-hidden="true" fill="none">
            <path d="M132 287h52l48-15M294 210l78-94h38" />
            <circle cx="232" cy="272" r="4" />
            <circle cx="294" cy="210" r="4" />
          </svg>
          <span>{short}</span>{" "}
          <span>{name}</span>
        </StructureViewer>
      </div>
    </FigurePlate>
  );
}
