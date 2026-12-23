import plate from "@/lib/structures/cagrilintide.json";
import { CagrilintideViewer } from "./CagrilintideViewer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

export function CagrilintideStructure({ n }: { n: string }) {
  const { structures, alternate } = plate;
  const [first] = structures;
  return (
    <FigurePlate n={n} id="cagrilintide-structure" pair="metabolic"
      className={`${styles.structure} ${styles.comparison}`}
      label="Cryo-EM · Cagrilintide" reference="4 receptors"
      caption="All 37 residues in four complexes."
      credit={<><a href={`https://doi.org/${first.doi}`}>Cao et al., Nature Communications ({first.year})</a>
        {" · "}<a href={`https://doi.org/${alternate.doi}`}>Gu et al., Acta Pharmacologica Sinica ({alternate.year})</a></>}
      requiredTerms={[...structures.flatMap(s => [s.id, s.short]), alternate.id, "RAMP1", "RAMP2", "RAMP3"]}
      textVersion={<>
        <p>In each of the four primary models, cagrilintide (amber, chain P) binds the human calcitonin receptor
          (CTR, teal, chain R). Adding a receptor activity-modifying protein (purple, chain E) gives the three
          amylin receptor subtypes. These views omit the lipid attachment, G protein and stabilizing antibody.</p>
        <ul>{structures.map(s => (
          <li key={s.id}>{s.short} · {s.short === "CTR" ? "CTR alone, bypass conformation" : `CTR with RAMP${s.short.at(-1)}`}.
            {" "}<a href={`https://www.rcsb.org/structure/${s.id}`}>PDB {s.id}</a>, {s.resolution.toFixed(2)} Å.
            {" "}<a href={`/artwork/cagrilintide/${s.id.toLowerCase()}-complex-1440.webp`}>Full {s.short} image</a>.</li>
        ))}</ul>
        <p>A separate AMY1 study, <a href={`https://www.rcsb.org/structure/${alternate.id}`}>PDB {alternate.id}</a>
          {" "}({alternate.resolution.toFixed(2)} Å), resolves residues 1–{alternate.peptideResiduesModelled} in chain D.
          {" "}<a href="/artwork/cagrilintide/9uwq-alternate-1440.webp">View the second AMY1 structure</a>.
          These snapshots cannot establish relative potency or clinical effects.</p>
      </>}
    >
      <CagrilintideViewer />
    </FigurePlate>
  );
}
