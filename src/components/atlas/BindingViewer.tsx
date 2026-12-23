"use client";

import { useState } from "react";
import Image from "next/image";
import { type AtlasEntry, atlasImage, type Angle, viewNames } from "@/lib/atlas";
import type { AtlasModel } from "@/lib/atlas-structures";
import { FigureSwitcher } from "../figure/FigureSwitcher";
import { StructureViewer } from "../figure/StructureViewer";
import styles from "./atlas.module.css";

function Projection({ model, receptor, angle }: { model: AtlasModel; receptor: string; angle: Angle }) {
  const { id, ligand, note } = model;
  const name = `${ligand} at ${receptor}`;
  function view(a: Angle) {
    const label = viewNames[a];
    const descriptions = { complex: note, side: "A quarter turn around the receptor reveals the peptide from the side.",
      pocket: "The view looks into the pocket from outside the cell. The close-up crops the surrounding helices." };
    return { label, image: atlasImage(id, a), description: descriptions[a],
      alt: `${label} view of ${name}. Amber marks the peptide, teal the receptor.${id === "9BP3" ? " RAMP1 appears in purple." : ""}` };
  }
  const first = view(angle);
  return <div className={styles.projection} data-angle={angle}>
    <StructureViewer title={`${name} · ${id}`} label={`Enlarge ${first.label.toLowerCase()} view of ${name}`}
      views={[first, ...(["complex", "pocket", "side"] as const).filter(a => a !== angle).map(view)]}>
      <picture>
        {angle === "complex" && <source srcSet={[480, 960, 1440].map(w => `${atlasImage(id, angle, w)} ${w}w`).join(", ")}
          sizes="(max-width: 767px) 80vw, 440px" />}
        <Image unoptimized={angle === "complex"} width={1440} height={1200} alt={first.alt} src={first.image}
          sizes="(max-width: 767px) 48vw, 270px" loading="eager" />
      </picture>
    </StructureViewer>
    <span>{angle === "pocket" ? "Binding pocket" : first.label}</span>
  </div>;
}

export function BindingViewer({ entry, models }: { entry: AtlasEntry; models: AtlasModel[] }) {
  const [selected, select] = useState(0);
  const model = models[selected];
  const { id, ligand, span, note, resolution } = model;
  const receptor = id === "9BUB" ? "CTR" : entry.symbol;
  return <div className={styles.binding}>
    {models.length > 1 &&
      <FigureSwitcher label={entry.id === "AMY1" ? "Receptor composition" : "Bound peptide"}
        options={models.map(row => row.label)} selected={selected} select={select} />}
    <div className={styles.projections} key={id}>
      <Projection angle="complex" model={model} receptor={receptor} />
      <Projection angle="pocket" model={model} receptor={receptor} />
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className={styles.key}>
        <span>{ligand} · {span}</span><span>{id === "9BP3" ? "CTR" : receptor}</span>
        {id === "9BP3" && <span>RAMP1</span>}
      </div>
      <p className={styles.note}>{note}</p>
      <div className={styles.provenance}>
        <a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
        <span>{resolution.toFixed(2)} Å</span>
        <a href={`https://doi.org/${model.doi}`}>Primary study</a>
      </div>
    </div>
  </div>;
}
