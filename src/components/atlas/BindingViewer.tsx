"use client";

import { useState } from "react";
import Image from "next/image";
import { type AtlasEntry, atlasImage } from "@/lib/atlas";
import type { AtlasModel } from "@/lib/atlas-structures";
import { FigureSwitcher } from "../figure/FigureSwitcher";
import { StructureViewer } from "../figure/StructureViewer";
import styles from "./atlas.module.css";

function Projection({ model, receptor, index }: { model: AtlasModel; receptor: string; index: number }) {
  const { id, ligand, note, folder, details, colors } = model;
  const name = `${ligand} at ${receptor}`;
  const overview = id === "2V37" || id === "2ICC" ? "Domain" : receptor.startsWith("ADIPOR") ? "Receptor" : "Complex";
  const views = [
    { label: overview, image: atlasImage(id, "complex", 1440, folder), description: note }, ...details,
  ].map(v => ({ ...v, alt: `${v.label} view of ${name}. ${v.description}${v.label === overview ? " " + colors : ""}` }));
  const first = views[index];
  const whole = index === 0;
  return <div className={styles.projection} data-angle={whole ? "complex" : "detail"}
    data-crop={first.label === "Pocket" || first.label === "Binding site"}>
    <StructureViewer title={`${name} · ${id}`} label={`Enlarge ${first.label.toLowerCase()} view of ${name}`}
      views={[first, ...views.filter((_, i) => i !== index)]}>
      <picture>
        {whole && <source srcSet={[480, 720, 960, 1440].map(w => `${atlasImage(id, "complex", w, folder)} ${w}w`).join(", ")}
          sizes="(max-width: 767px) 80vw, 440px" />}
        <Image unoptimized={whole} width={1440} height={1200} alt={first.alt} src={first.image}
          sizes="(max-width: 767px) 48vw, 270px" loading="eager" />
      </picture>
    </StructureViewer>
    <span>{first.label === "Pocket" ? "Binding pocket" : first.label}</span>
  </div>;
}

export function BindingViewer({ entry, models }: { entry: AtlasEntry; models: AtlasModel[] }) {
  const [selected, select] = useState(0);
  const single = models.length === 1;
  const model = models[single ? 0 : selected];
  const { id, ligand, span, note, scale, accessory, details } = model;
  const receptor = model.receptor ?? (entry.id === "CALCR" || entry.id === "AMY1" ? "CTR" :
    entry.id === "GNRHR" ? "Porcine GnRHR" : entry.symbol);
  const inspect = single && model.folder !== undefined;
  const options = inspect ? details : models;
  const detailIndex = inspect ? selected : 0;
  const control = entry.id === "AMY" ? "RAMP partner" : entry.id === "INSR_A" ? "IGF-2 occupancy" : inspect ? "Structural detail" : entry.id === "AMY1" ? "Receptor composition" :
    entry.id === "CCK1R" ? "G protein partner" : "Peptide and receptor complex";
  return <div className={styles.binding}>
    {options.length > 1 &&
      <FigureSwitcher label={control} options={options.map(row => row.label)} selected={selected} select={select} />}
    <div className={styles.projections} key={id}>
      <Projection index={0} model={model} receptor={receptor} />
      <Projection key={detailIndex} index={detailIndex + 1} model={model} receptor={receptor} />
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div className={styles.key}>
        <span>{ligand} · {span}</span>{id !== "2V37" && id !== "2ICC" && <span>{receptor}</span>}
        {accessory && <span>{accessory}</span>}
      </div>
      <p className={styles.note}>{inspect && (detailIndex > 0 || entry.id === "GHR") ? details[detailIndex].description : note}</p>
      <div className={styles.provenance}>
        <a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>
        <span>{entry.id === "IGF1R" && model.method + " · "}{scale}</span>
        <a href={model.study}>{model.study.includes("/10.2210/") ? "Deposit DOI" : "Primary study"}</a>
      </div>
    </div>
  </div>;
}
