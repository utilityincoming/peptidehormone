"use client";

import Image from "next/image";
import { type ComponentProps, useState } from "react";
import { StructureViewer } from "./StructureViewer";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./structure.module.css";

export type Complex = {
  id: string;
  preview: string;
  receptor: string;
  resolution: number;
  views: ComponentProps<typeof StructureViewer>["views"];
};

export function EndocrineViewer({ name, complexes, lipid }: { name: string; complexes: Complex[]; lipid: boolean }) {
  const [current, select] = useState(0);
  if (!complexes.length) return <p data-figure-empty>No receptor structures available.</p>;
  const { id, receptor, resolution, views, preview } = complexes[current];
  return (
    <div className={styles.molecule}>
      {complexes.length > 1 && (
        <FigureSwitcher label="Receptor complex" options={complexes.map(item => item.receptor)}
          selected={current} select={select} />
      )}
      <div className={styles.record} aria-live="polite">
        <span>{receptor}</span>
        <a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
        <span>{resolution.toFixed(2)} Å</span>
      </div>
      <StructureViewer key={id} title={`${name} and ${receptor} · ${id}`} label={`Enlarge ${receptor} complex`} views={views}>
        <picture>
          <source srcSet={`${preview}-480.webp 480w, ${preview}-960.webp 960w, ${preview}-1440.webp 1440w`}
            sizes="(max-width: 767px) 90vw, (max-width: 1300px) 40vw, 500px" />
          <Image src={`${preview}-960.webp`} width={960} height={800} alt={views[0].alt} unoptimized loading="eager" />
        </picture>
      </StructureViewer>
      <div className={styles.legend}>
        <span className={styles.key}>{name}</span>
        <span className={styles.key}>{receptor}</span>
        {lipid && <span className={styles.key}>Octanoyl</span>}
      </div>
    </div>
  );
}
