"use client";

import Image from "next/image";
import { useState } from "react";
import plate from "@/lib/structures/cagrilintide.json";
import { StructureViewer } from "./StructureViewer";
import styles from "./structure.module.css";

export function CagrilintideViewer() {
  const [current, select] = useState(0);
  const { id, short, resolution } = plate.structures[current];
  const ramp = short === "CTR" ? null : `RAMP${short.at(-1)}`;
  const path = `/artwork/cagrilintide/${id.toLowerCase()}`;
  const alt = `Amber cagrilintide binds the teal calcitonin receptor${ramp ? ` beside purple ${ramp}` : ""}.`;
  return (
    <div className={styles.molecule}>
      <div role="group" aria-label="Receptor complex" className={styles.switcher}>
        {plate.structures.map((s, index) => (
          <button key={s.id} type="button" aria-pressed={index === current} onClick={() => select(index)}>{s.short}</button>
        ))}
      </div>
      <div className={styles.record} aria-live="polite">
        <span>{ramp ? `CTR + ${ramp}` : "CTR alone"}</span>
        <a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
        <span>{resolution.toFixed(2)} Å</span>
      </div>
      <StructureViewer key={id} title={`Cagrilintide and ${short} · ${id}`} label={`Enlarge ${short} complex`} views={[
        { label: "Complex", image: `${path}-complex-1440.webp`, alt,
          description: ramp ? `The calcitonin receptor pairs with ${ramp} to form ${short}. Cagrilintide appears in amber.`
            : "Cagrilintide binds the calcitonin receptor alone. This model shows the bypass conformation." },
        { label: "Side", image: `${path}-side-1440.webp`, alt: `Side view of the ${short} complex.`,
          description: "A second angle shows the peptide stretching from the receptor core to the extracellular domain." },
        { label: "Peptide", image: `${path}-peptide-1440.webp`, alt: `Cagrilintide alone from ${id}.`,
          description: `All 37 residues of chain P in the ${short}-bound conformation. This view omits the lipid attachment.` },
        ...(short === "AMY1" ? [{ label: "9UWQ", title: "Cagrilintide and AMY1 · 9UWQ", image: "/artwork/cagrilintide/9uwq-alternate-1440.webp",
          alt: "A second AMY1 structure with a shorter cagrilintide trace.",
          description: "Gu et al. resolved residues 1–31 in a separate AMY1 experiment (9UWQ, 3.10 Å). Six terminal residues lack coordinates." }] : []),
      ]}>
        <picture>
          <source srcSet={`${path}-complex-480.webp 480w, ${path}-complex-960.webp 960w, ${path}-complex-1440.webp 1440w`}
            sizes="(max-width: 767px) 90vw, (max-width: 1300px) 40vw, 500px" />
          <Image src={`${path}-complex-960.webp`} width={960} height={800} alt={alt} unoptimized loading="eager" />
        </picture>
      </StructureViewer>
      <div className={styles.legend}>
        <span className={styles.key}>Cagrilintide</span>
        <span className={styles.key}>CTR</span>
        {ramp && <span className={styles.key}>{ramp}</span>}
      </div>
    </div>
  );
}
