import Image from "next/image";
import tirzepatide from "@/lib/structures/tirzepatide-receptors.json";
import retatrutide from "@/lib/structures/retatrutide-receptors.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const plates = {
  retatrutide: { name: "Retatrutide", structures: retatrutide.structures, width: 720 },
  tirzepatide: { name: "Tirzepatide", structures: tirzepatide.structures, width: 960 },
} as const;

type Slug = keyof typeof plates;
type Entry = (typeof plates)[Slug]["structures"][number];

function ReceptorPanel({ slug, entry }: { slug: Slug; entry: Entry }) {
  const { name, width } = plates[slug];
  const pair = plates[slug].structures.length === 2;
  const { short, id, resolution, peptideResiduesModelled: count } = entry;
  const path = `/artwork/${slug}/${id.toLowerCase()}`;
  const alt = `Amber ${slug} helix bound to the blue-green ${short} ribbon.`;
  return (
    <div className={styles.panel}>
      <StructureViewer title={`${name} and ${short} · ${id}`} label={`Enlarge ${short} structure`} views={[
        { label: "Complex", image: `${path}-complex-${width}.webp`, alt,
          description: `The ${short} model resolves residues 1–${count} of ${slug}. The peptide’s N-terminus enters the receptor core.` },
        { label: "Pocket", image: `${path}-pocket-1200.webp`, alt: `Oblique view of the ${slug} helix entering ${short}.`,
          description: `A closer view of the ${short} pocket from the extracellular side. The ribbons show the backbones of the peptide and receptor.` },
        { label: "Peptide", image: `${path}-peptide-1200.webp`, alt: `The bound fragment of ${slug} from ${id}, drawn as ribbon and sticks.`,
          description: `Chain ${entry.peptideChain} alone, residues 1–${count} in the ${short}-bound conformation. The C-terminal tail and lipid attachment are absent from this model.` },
      ]}>
        <span>{short}</span>
        <picture>
          <source srcSet={`${path}-complex-192.webp 192w, ${path}-complex-384.webp 384w, ${path}-complex-${width}.webp ${width}w`}
            sizes={pair
              ? "(max-width: 767px) 44vw, (max-width: 1300px) 21vw, 272px"
              : "(max-width: 767px) 30vw, (max-width: 1300px) 14vw, 184px"} />
          <Image src={`${path}-complex-384.webp`} unoptimized loading="eager" width={384} height={pair ? 576 : 768} alt={alt} />
        </picture>
      </StructureViewer>
      <a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
      <span>{resolution.toFixed(2)} Å</span>
      {pair && <span className={styles.residues}>Residues 1–{count}</span>}
    </div>
  );
}

export function IncretinStructure({ n, slug }: { n: string; slug: Slug }) {
  const { name, structures } = plates[slug];
  const paper = structures[0];
  const counts = structures.map(s => s.peptideResiduesModelled);
  return (
    <FigurePlate n={n} id={`${slug}-complexes`} pair="metabolic" className={`${styles.structure} ${styles.comparison}`}
      label="Cryo-EM · Same scale" reference={<span className={styles.key}>{name}</span>}
      caption={`The models resolve ${Math.min(...counts)}–${Math.max(...counts)} of 39 residues.`}
      credit={<a href={`https://doi.org/${paper.doi}`}>{paper.journal} ({paper.year}) · DOI {paper.doi}</a>}
      requiredTerms={structures.flatMap(s => [s.id, s.short, s.receptor])}
      textVersion={<>
        <p>Separate cryo-EM models show {slug} (amber) entering a receptor (blue-green) from above.
          The panels share a peptide axis and scale. Shading indicates depth.</p>
        <ul>{structures.map(s => (
          <li key={s.id}>{s.receptor} ({s.short}) · PDB {s.id}, {s.resolution.toFixed(2)} Å.
            Chain {s.receptorChain} contains {s.receptorResidues} modeled receptor residues.
            Chain {s.peptideChain} covers residues 1–{s.peptideResiduesModelled} of {slug}.</li>
        ))}</ul>
        <p>The full peptide has 39 residues. These PyMOL views omit unresolved segments, the lipid attachment,
          G protein and nanobody. The models do not measure the contribution of each receptor to clinical outcomes.</p>
      </>}
    >
      <div className={styles.panels}>
        {structures.map(entry => <ReceptorPanel key={entry.id} slug={slug} entry={entry} />)}
      </div>
    </FigurePlate>
  );
}
