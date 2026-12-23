import Image from "next/image";
import exenatide from "@/lib/structures/exenatide-receptors.json";
import gip from "@/lib/structures/gip-receptors.json";
import glucagon from "@/lib/structures/glucagon-receptors.json";
import nativePlate from "@/lib/structures/glp-1-receptors.json";
import semaglutide from "@/lib/structures/semaglutide-receptors.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const plates = {
  "glp-1": {
    plate: nativePlate, name: "GLP-1", ligand: "GLP-1", author: "Zhang",
    terms: ["His7", "Arg36"],
    peptide: "The peptide runs from His7 in the receptor pocket to Arg36 at the other end of the helix.",
  },
  semaglutide: {
    plate: semaglutide, name: "Semaglutide", ligand: "semaglutide", author: "Zhang",
    terms: ["Lys26", "Gly37"],
    peptide: "The branch at Lys26 is part of the linker. The C18 fatty diacid and the final amino acid, Gly37, are absent from the model.",
  },
  exenatide: {
    plate: exenatide, name: "Exenatide", ligand: "exendin-4", author: "Deganutti",
    terms: ["His1", "Asn28"],
    peptide: "The structure follows exendin-4 from His1 to Asn28. The final 11 residues are unresolved.",
  },
  gip: {
    plate: gip, name: "GIP", ligand: "GIP", author: "Zhao",
    terms: ["Tyr1", "Lys30"],
    peptide: "The model follows GIP from Tyr1 to Lys30. The final 12 residues are unresolved.",
  },
  glucagon: {
    plate: glucagon, name: "Glucagon", ligand: "glucagon", author: "Qiao",
    terms: ["His1", "Thr29"],
    peptide: "The model shows all 29 residues of glucagon, from His1 in the binding pocket to Thr29.",
  },
};

export function SingleReceptorStructure({ n, slug }: { n: string; slug: keyof typeof plates }) {
  const { plate, name, ligand, author, terms, peptide } = plates[slug];
  const [entry] = plate.structures;
  const { id, short, peptideStart, peptideResiduesModelled: count } = entry;
  const range = `${peptideStart}–${peptideStart + count - 1}`;
  const numbering = peptideStart === 7 ? " in GLP-1 numbering" : "";
  const path = `/artwork/${slug}/${id.toLowerCase()}`;
  const alt = `The amber ${ligand} helix enters the blue-green helical bundle of ${short}.`;

  return (
    <FigurePlate n={n} id={`${slug}-complex`} pair="metabolic"
      className={`${styles.structure} ${styles.comparison}`}
      label={`Cryo-EM · ${entry.resolution.toFixed(2)} Å`}
      reference={<a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>}
      caption={slug === "glp-1" ? `All ${count} residues of GLP-1(7–36) amide.` : `The model resolves ${count} of ${plate.peptideSequence.length} residues.`}
      credit={<a href={`https://doi.org/${entry.doi}`}>{author} et al., {entry.journal} ({entry.year}) · DOI {entry.doi}</a>}
      requiredTerms={[id, short, ...terms]}
      textVersion={<>
        <p>In PDB {id}, {ligand} (amber) binds the human {entry.receptor} ({short}, blue-green).
          Chain {entry.receptorChain} contains {entry.receptorResidues} modeled receptor residues. Shading indicates depth.
          These views omit the G protein, nanobody and water.</p>
        {slug === "glp-1" && (
          <p>Chain {entry.peptideChain} contains all {count} residues of GLP-1(7–36) amide, from His7 to Arg36.
            The numbers refer to positions in GLP-1. The experiment used a synthetic peptide with the native sequence.</p>
        )}
        {slug === "exenatide" && <p>Exenatide is synthetic exendin-4 and has 39 residues. Chain {entry.peptideChain} covers residues {range},
          from His1 to Asn28. The model omits the unresolved C-terminal residues 29–39.</p>}
        {slug === "gip" && <p>GIP has 42 residues. Chain {entry.peptideChain} covers residues {range}, from Tyr1 to Lys30.
          The model omits the unresolved C-terminal segment (31–42). The experiment used an engineered human receptor.</p>}
        {slug === "glucagon" && <p>Chain {entry.peptideChain} contains all 29 residues of glucagon, from His1 to Thr29.
          The original complex included the stimulatory G protein Gs.</p>}
        {slug === "semaglutide" && <p>Semaglutide has {plate.peptideSequence.length} residues. Chain {entry.peptideChain} covers residues {range} in GLP-1 numbering.
          The peptide view shows part of the linker attached to Lys26. The model lacks the terminal Gly37
          and the C18 fatty diacid.</p>}
      </>}
    >
      <div className={styles.annotated}>
        <StructureViewer title={`${name} and ${short} · ${id}`} label={`Enlarge ${short} ${name.toLowerCase()} complex`} views={[
          { label: "Complex", image: `${path}-complex-960.webp`, alt,
            description: `The N-terminus of ${ligand} enters the receptor core. The model covers residues ${range}${numbering}.` },
          { label: "Pocket", image: `${path}-pocket-1200.webp`, alt: `${name} in the ${short} binding pocket, seen from above.`,
            description: "A closer view from the extracellular side shows the receptor helices surrounding the peptide." },
          { label: "Peptide", image: `${path}-peptide-1200.webp`, alt: slug === "semaglutide"
              ? "Bound semaglutide alone, with a linker extending from Lys26."
              : `${name} alone in its receptor-bound conformation.`,
            description: peptide },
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
