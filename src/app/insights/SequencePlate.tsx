import Image from "next/image";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { sequenceFor } from "@/lib/sequences";
import glp from "@/lib/structures/glp-1-receptors.json";
import styles from "./insights.module.css";

export function SequencePlate({ n }: { n: string }) {
  const peptide = sequenceFor("glp-1");
  if (!peptide?.residues) throw new Error("Missing GLP-1 sequence");
  const record = glp.structures[0];
  const pdb = `https://www.rcsb.org/structure/${record.id}`;
  const path = `/artwork/glp-1/${record.id.toLowerCase()}`;

  return (
    <FigurePlate n={n} id="glp-sequence" className={styles.plate} pair="metabolic"
      label="GLP-1 · Cryo-EM"
      reference={<a href={pdb}>PDB {record.id} · {record.resolution} Å</a>}
      caption="GLP-1 from sequence to receptor."
      credit={<><a href="https://www.uniprot.org/uniprotkb/P01275/entry">UniProt P01275</a> · <a href={pdb}>PDB {record.id}</a> · <a href={`https://doi.org/${record.doi}`}>Zhang et al., {record.journal} ({record.year})</a></>}
      requiredTerms={[record.id, peptide.residues]}
      textVersion={<p>
        {peptide.form} has {peptide.residues.length} amino acids. Read {peptide.residues} from left to right, then down. The middle view enlarges the amber peptide (chain {record.peptideChain})
        from the cryo-EM model {record.id}. Its helical shape is the same in both views.
        The right view shows the peptide inside its teal receptor GLP-1R (chain {record.receptorChain}).
        Other chains are omitted. The arrows connect different representations of one structure.
      </p>}
    >
      <div className={styles.scene} aria-hidden="true">
        <svg viewBox="0 0 720 288" fill="none">
          <g stroke="currentColor" strokeWidth=".8" opacity=".5">
            <circle cx="351" cy="144" r="94" strokeDasharray="3 5" />
            <circle cx="590" cy="144" r="127" />
            <circle cx="590" cy="144" r="108" strokeDasharray="2 6" />
            <path d="M590 8v18m0 236v18M452 144h21m234 0h13M351 40v18m0 172v18" />
          </g>
          <path d="M211 144h70m-9-6 9 6-9 6m138-6h75m-9-6 9 6-9 6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <div className={styles.sequence}>
          {peptide.residues.match(/.{1,10}/g)?.map(line => <span key={line}>{line}</span>)}
        </div>
        <picture>
          <source srcSet={`${path}-peptide-480.webp 480w, ${path}-peptide-1200.webp 1200w`}
            sizes="(max-width: 560px) 38vw, (max-width: 896px) 209px, (max-width: 1280px) 20vw, 271px" />
          <Image className={styles.helix} src={`${path}-peptide-1200.webp`} width={1200} height={1200}
            alt="" unoptimized loading="eager" />
        </picture>
        <picture>
          <source srcSet={`${path}-complex-192.webp 192w, ${path}-complex-384.webp 384w, ${path}-complex-960.webp 960w`}
            sizes="(max-width: 560px) 28vw, (max-width: 896px) 154px, (max-width: 1280px) 15vw, 196px" />
          <Image className={styles.complex} src={`${path}-complex-960.webp`} width={960} height={1440}
            alt="" unoptimized loading="eager" />
        </picture>
      </div>
      <div className={styles.labels}>
        <span>Sequence</span><span>Peptide</span><span>GLP-1 + GLP-1R</span>
      </div>
    </FigurePlate>
  );
}
