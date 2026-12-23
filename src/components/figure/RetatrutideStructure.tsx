import Image from "next/image";
import data from "@/lib/structures/retatrutide-receptors.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const { structures } = data;
const paper = structures[0];

function ReceptorPanel({ entry }: { entry: typeof paper }) {
  const { short, id, resolution, peptideResiduesModelled: count } = entry;
  const path = `/artwork/retatrutide/${id.toLowerCase()}`;
  const alt = `Amber retatrutide helix bound to the blue-green ${short} ribbon.`;
  return (
    <div className={styles.panel}>
      <StructureViewer title={`Retatrutide and ${short} · ${id}`} label={`Enlarge ${short} structure`} views={[
        { label: "Complex", image: `${path}-complex-720.webp`, alt,
          description: `The ${short} model resolves residues 1–${count} of retatrutide. The peptide’s N-terminus enters the receptor core.` },
        { label: "Pocket", image: `${path}-pocket-1200.webp`, alt: `Oblique view of the retatrutide helix entering ${short}.`,
          description: `A closer view of the ${short} pocket from the extracellular side. The ribbons show the backbones of the peptide and receptor.` },
        { label: "Peptide", image: `${path}-peptide-1200.webp`, alt: `The bound fragment of retatrutide from ${id}, drawn as ribbon and sticks.`,
          description: `Chain ${entry.peptideChain} alone, residues 1–${count} in the ${short}-bound conformation. The C-terminal tail and lipid attachment are absent from this model.` },
      ]}>
        <span>{short}</span>
        <picture>
          <source srcSet={`${path}-complex-192.webp 192w, ${path}-complex-384.webp 384w, ${path}-complex-720.webp 720w`}
            sizes="(max-width: 767px) 30vw, (max-width: 1300px) 14vw, 184px" />
          <Image src={`${path}-complex-384.webp`} unoptimized loading="eager" width={384} height={768} alt={alt} />
        </picture>
      </StructureViewer>
      <a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
      <span>{resolution.toFixed(2)} Å</span>
    </div>
  );
}

export function RetatrutideStructure({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="retatrutide-complexes" pair="metabolic" className={`${styles.structure} ${styles.comparison}`}
      label="Cryo-EM · Same scale" reference={<span className={styles.key}>Retatrutide</span>}
      caption="The models resolve 27–30 of 39 residues."
      credit={<a href={`https://doi.org/${paper.doi}`}>{paper.journal} ({paper.year}) · DOI {paper.doi}</a>}
      requiredTerms={structures.flatMap(s => [s.id, s.short, s.receptor])}
      textVersion={<>
        <p>Three separate cryo-EM models show retatrutide (amber) entering a receptor (blue-green) from above.
          The panels share a peptide axis and scale. Shading indicates depth.</p>
        <ul>{structures.map(s => (
          <li key={s.id}>{s.receptor} ({s.short}) · PDB {s.id}, {s.resolution.toFixed(2)} Å.
            Chain {s.receptorChain} contains {s.receptorResidues} modeled receptor residues.
            Chain {s.peptideChain} covers residues 1–{s.peptideResiduesModelled} of retatrutide.</li>
        ))}</ul>
        <p>The full peptide has 39 residues. These PyMOL views omit unresolved segments, the lipid attachment,
          G protein and nanobody. The models do not measure the contribution of each receptor to clinical outcomes.</p>
      </>}
    >
      <div className={styles.panels}>
        {structures.map(entry => <ReceptorPanel key={entry.id} entry={entry} />)}
      </div>
    </FigurePlate>
  );
}
