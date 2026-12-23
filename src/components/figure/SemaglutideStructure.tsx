import Image from "next/image";
import plate from "@/lib/structures/semaglutide-receptors.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const [entry] = plate.structures;
const { id, short, peptideStart, peptideResiduesModelled: count } = entry;
const range = `${peptideStart}–${peptideStart + count - 1}`;
const path = `/artwork/semaglutide/${id.toLowerCase()}`;
const alt = "The amber semaglutide helix enters the blue-green helical bundle of GLP-1R.";

export function SemaglutideStructure({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="semaglutide-complex" pair="metabolic"
      className={`${styles.structure} ${styles.comparison}`}
      label={`Cryo-EM · ${entry.resolution.toFixed(2)} Å`}
      reference={<a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>}
      caption={`The model resolves ${count} of ${plate.peptideSequence.length} residues.`}
      credit={<a href={`https://doi.org/${entry.doi}`}>Zhang et al., {entry.journal} ({entry.year}) · DOI {entry.doi}</a>}
      requiredTerms={[id, short, "Lys26", "Gly37"]}
      textVersion={<>
        <p>In PDB {id}, semaglutide (amber) binds the human GLP-1 receptor ({short}, blue-green).
          Chain {entry.receptorChain} contains {entry.receptorResidues} modeled receptor residues. Shading indicates depth.
          These views omit the G protein, nanobody and water.</p>
        <p>Semaglutide has {plate.peptideSequence.length} residues. Chain {entry.peptideChain} covers residues {range} in GLP-1 numbering.
          The peptide view shows part of the linker attached to Lys26. The model lacks the terminal Gly37
          and the C18 fatty diacid.</p>
      </>}
    >
      <div className={styles.annotated}>
        <StructureViewer title={`Semaglutide and ${short} · ${id}`} label={`Enlarge ${short} semaglutide complex`} views={[
          { label: "Complex", image: `${path}-complex-960.webp`, alt,
            description: `The N-terminus of semaglutide enters the receptor core. The model covers residues ${range} in GLP-1 numbering.` },
          { label: "Pocket", image: `${path}-pocket-1200.webp`, alt: "Semaglutide in the GLP-1R binding pocket, seen from above.",
            description: "A closer view from the extracellular side shows the receptor helices surrounding the peptide." },
          { label: "Peptide", image: `${path}-peptide-1200.webp`, alt: "Bound semaglutide alone, with a linker extending from Lys26.",
            description: "The branch at Lys26 is part of the linker. The C18 fatty diacid and the final amino acid, Gly37, are absent from the model." },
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
          <span>Semaglutide</span>
        </StructureViewer>
      </div>
    </FigurePlate>
  );
}
