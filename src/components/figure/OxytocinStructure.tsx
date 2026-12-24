import Image from "next/image";
import data from "@/lib/structures/oxytocin-signal.json";
import { FigurePlate } from "./FigurePlate";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

const alt = "Amber oxytocin in the binding pocket of the blue-green helical oxytocin receptor.";
const source = `https://www.rcsb.org/structure/${data.pdb}`;

export function OxytocinStructure({ n }: { n: string }) {
  return (
    <FigurePlate
      n={n} id="oxytocin-complex" pair="neuroendocrine" className={styles.structure}
      label="Cryo-EM"
      reference={<><a href={source}>PDB {data.pdb}<svg className={styles.external} aria-hidden="true" viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M2 10 10 2M3 2h7v7" /></svg></a> · {data.resolution.toFixed(2)} Å</>}
      caption="Oxytocin sits in the pocket of its receptor."
      credit={<><a href={source}>PDB {data.pdb}</a> · <a href="https://www.nature.com/articles/s41594-022-00728-4">Meyerowitz et al., Nature Structural &amp; Molecular Biology (2022)</a></>}
      requiredTerms={[data.pdb, "chain O", "chain L"]}
      textVersion={
        <p>In the cryo-EM model {data.pdb}, the nine residues of oxytocin (chain {data.peptideChain}, amber spheres and sticks)
          bind within the helical bundle of OXTR (chain {data.receptorChain}, blue-green ribbon). Shading indicates depth.
          The view omits receptor side chains, unresolved residues, ions, the engineered G protein and antibody.
          PyMOL rendering of a single bound conformation.</p>
      }
    >
      <div className={styles.scene}>
        <picture>
          <source srcSet="/artwork/7ryc/complex-480.webp 480w, /artwork/7ryc/complex-720.webp 720w, /artwork/7ryc/complex-960.webp 960w, /artwork/7ryc/complex-1440.webp 1440w"
            sizes="(max-width: 767px) 85vw, (max-width: 1300px) 42vw, 560px" />
          <Image src="/artwork/7ryc/complex-960.webp" alt={alt} width={960} height={960}
            unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <svg viewBox="0 0 600 440" aria-hidden="true" fill="none">
          <path d="M111 92h56l78 46M411 73l47-40h32" />
          <circle cx="245" cy="138" r="3.7" />
          <circle cx="411" cy="73" r="3.7" />
        </svg>
        <span className={styles.receptor}>OXTR</span>
        <span className={styles.ligand}>Oxytocin</span>
        <StructureViewer title={`Oxytocin and OXTR · ${data.pdb}`} views={[
          { label: "Complex", image: "/artwork/7ryc/complex-1440.webp", alt,
            description: "Oxytocin (amber) binds inside OXTR (blue-green). The ribbon shows the receptor backbone." },
          { label: "Pocket", image: "/artwork/7ryc/pocket-1440.webp", alt: "View down into the OXTR binding pocket with oxytocin in the center.",
            description: "Looking into the binding pocket from the extracellular side. The viewpoint changes while the bound structure stays fixed." },
          { label: "Peptide", image: "/artwork/7ryc/ligand-1440.webp", alt: "Oxytocin alone in the same orientation as the pocket view.",
            description: "Chain L alone, enlarged in its bound conformation. A disulfide bond connects the first and sixth residues." },
        ]} />
      </div>
    </FigurePlate>
  );
}
