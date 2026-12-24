"use client";

import Image from "next/image";
import { type ComponentProps, useState } from "react";
import { StructureViewer } from "./StructureViewer";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./structure.module.css";

export type Complex = {
  id: string;
  title?: string;
  recordLabel?: string;
  preview: string;
  receptor: string;
  ligand?: string;
  label?: string;
  accessory?: string;
  resolution: number;
  views: ComponentProps<typeof StructureViewer>["views"];
};

export type Solution = Omit<Complex, "resolution"> & { models: number };

export function EndocrineViewer({ name, complexes, lipid, switchLabel = "Receptor complex" }: {
  name: string; complexes: (Complex | Solution)[]; lipid?: boolean; switchLabel?: string;
}) {
  const [current, select] = useState(0);
  if (!complexes.length) return <p data-figure-empty>No receptor structures available.</p>;
  const record = complexes[current];
  const { id, title, receptor, views, preview, ligand = name, label = receptor, accessory } = record;
  const solution = "models" in record;
  return (
    <div className={styles.molecule}>
      {complexes.length > 1 && (
        <FigureSwitcher label={switchLabel} options={complexes.map(item => item.label ?? item.receptor)}
          selected={current} select={select} />
      )}
      <div className={styles.record} aria-live="polite">
        <span>{record.recordLabel ?? (solution ? name : label === receptor ? receptor : `${receptor} · ${label}`)}</span>
        <a className={styles.accession} href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
        <span>{solution ? `${record.models} models` : `${record.resolution.toFixed(2)} Å`}</span>
      </div>
      <StructureViewer key={id} title={`${title ?? `${ligand} and ${receptor}`} · ${id}`}
        label={`Enlarge ${record.label ?? (solution ? name : label)} ${views[0].label.toLowerCase()}`} views={views}>
        <picture>
          <source srcSet={`${preview}-480.webp 480w, ${preview}-720.webp 720w, ${preview}-960.webp 960w, ${preview}-1440.webp 1440w`}
            sizes="(max-width: 767px) 90vw, (max-width: 1300px) 40vw, 500px" />
          <Image src={`${preview}-960.webp`} width={960} height={800} alt={views[0].alt} unoptimized loading="eager" />
        </picture>
      </StructureViewer>
      <div className={styles.legend}>
        <span className={styles.key}>{ligand}</span>
        <span className={styles.key}>{receptor}</span>
        {accessory && <span className={styles.key}>{accessory}</span>}
        {lipid && <span className={styles.key}>Octanoyl</span>}
      </div>
    </div>
  );
}
