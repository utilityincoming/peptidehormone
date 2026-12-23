"use client";

import Link from "next/link";
import { useState } from "react";
import { atlasPath, type AtlasId } from "@/lib/atlas";
import { controlStates } from "@/lib/interaction-states";
import styles from "./atlas.module.css";

const displayName = (id: AtlasId) => id === "INSR_A" ? "IR-A" : id === "HN_COMPLEX" ? "Humanin" : id;

export type ComparisonRow = { id: AtlasId; signal: string; text: string; measurement?: string };

export function ReceptorComparison({ current, title, rows, source, credit }: {
  current: AtlasId; title: string; rows: ComparisonRow[]; source: string; credit: string;
}) {
  const [selection, select] = useState(current);
  if (!rows.length) return <p data-comparison-empty>No receptors available for comparison.</p>;
  const active = rows.find(row => row.id === selection) ?? rows[0];
  const affinity = !!active.measurement;
  return <section className={styles.subtypes} data-atlas-comparison>
    <h3>{title}</h3>
    {affinity && <p>In the same human receptor assay, a lower IC50 means less pasireotide displaced half the tracer. The bars show concentration on a logarithmic scale from 0.1 to 100 nM. The arrow marks a lower bound.</p>}
    <div className={styles.choices} role="group" aria-label={title}>
      {rows.map(({ id, signal, measurement }) => {
        const value = measurement?.match(/^IC50 >?([\d.]+) nM$/)?.[1];
        return <button type="button" disabled={rows.length === 1} key={id} aria-pressed={active.id === id} onClick={() => select(id)}>
          <strong>{displayName(id)}</strong><span>{measurement ?? signal}</span>
          {value && <span aria-hidden="true" className={styles.track}>
            <span style={{ width: 100 * (1 + Math.log10(Number(value))) / 3 + "%" }} />
            {measurement?.includes(">") && <b>→</b>}
          </span>}
        </button>;
      })}
    </div>
    <p aria-live="polite" className={styles.comparisonText}><strong>{active.signal}. </strong>{active.text}</p>
    <noscript><ul>{rows.map(row => <li key={row.id}>{displayName(row.id)} · {row.measurement ?? row.signal}. {row.text}</li>)}</ul></noscript>
    <nav aria-label={title}>{rows.filter(row => row.id !== current).map(({ id }) =>
      <Link key={id} href={atlasPath(id)}>{displayName(id)}</Link>)}</nav>
    <a href={source}>{credit}</a>
    {rows.some(row => row.id === "AMY1") && <> · <Link href="/hormones/eloralintide">Eloralintide evidence</Link></>}
    {rows.some(row => row.id === "IRR") && <> · <a href="https://pubmed.ncbi.nlm.nih.gov/32345869/">Mouse graft study</a></>}
    {rows.some(row => row.id === "CDH13") && <> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5427265/">T-cadherin binding</a></>}
    {rows.some(row => row.id === "INSR_A") && <> · <a href="https://pubmed.ncbi.nlm.nih.gov/24389353/">IR-A signaling</a></>}
    {rows.some(row => row.id === "MC5R") && <> · <a href="https://pubmed.ncbi.nlm.nih.gov/9413988/">Mouse gland study</a></>}
  </section>;
}

ReceptorComparison.states = controlStates("[data-atlas-comparison] button", "[data-comparison-empty]");
