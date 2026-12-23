"use client";

import { useState } from "react";
import { ink } from "@/lib/figure-palette";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./structure.module.css";

const line = ink("receptor", "metabolic");
const amber = ink("ligand", "metabolic");
const paper = ink("inset", "metabolic");
const text = ink("ink", "metabolic");

function Bead({ x, y, active, letter }: { x: number; y: number; active: boolean; letter: string }) {
  return (
    <g transform={`translate(${x} ${y})`} data-selected={active}>
      <circle r="15" fill={paper} stroke={line} strokeWidth="1.6" />
      {active && <circle r="13" fill={amber} fillOpacity=".25" stroke={amber} strokeWidth="3" />}
      <text y="6" fontSize="18" fontWeight="600">{letter}</text>
    </g>
  );
}

function Chain({ residues, sites }: { residues: string; sites: number[] }) {
  const columns = Math.min(residues.length, 10);
  const rows = Math.ceil(residues.length / columns);
  const points = Array.from(residues, (letter, i) => {
    const row = Math.floor(i / 10);
    const col = row % 2 ? 9 - i % 10 : i % 10;
    return { letter, x: 30 + (10 - columns) * 19 + col * 38, y: 25 + row * 58 };
  });
  const path = points.map(({ x, y }, i) => {
    if (!i) return `M${x} ${y}`;
    if (i % 10) return `H${x}`;
    const bend = x < 100 ? -36 : 36;
    return `c${bend} 0 ${bend} 58 0 58`;
  }).join(" ");
  return (
    <svg viewBox={`0 0 402 ${rows * 58 + 7}`} aria-hidden="true" textAnchor="middle" fill={text}>
      <path d={path} stroke={line} strokeWidth="2" fill="none" />
      {points.map(({ x, y, letter }, i) => (
        <g key={i}>
          <Bead x={x} y={y} active={sites.includes(i + 1)} letter={letter} />
          <text x={x} y={y + 31} fontSize="15">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}

function Alignment({ native, residues, sites }: { native: string; residues: string; sites: number[] }) {
  return (
    <svg viewBox="0 0 402 218" aria-hidden="true" textAnchor="middle" fill={text}>
      <g textAnchor="start" fontSize="16" fontWeight="600">
        <text x="10" y="24">Human amylin</text>
        <text x="10" y="207">Pramlintide</text>
      </g>
      <path d="M25 56H377M25 161H377" stroke={line} strokeWidth="2" />
      {Array.from(native.slice(22, 31), (letter, i) => {
        const at = i + 23;
        const x = 25 + i * 44;
        const active = sites.includes(at);
        return (
          <g key={at}>
            <Bead x={x} y={56} active={active} letter={letter} />
            {letter !== residues[at - 1] &&
              <path d={`M${x} 76v16m0 29v19m-6-6 6 6 6-6`} stroke={active ? amber : line} strokeWidth="2.5" fill="none" />}
            <text x={x} y="113" fontSize="16" fontWeight={active ? 700 : 400}>{at}</text>
            <Bead x={x} y={161} active={active} letter={residues[at - 1]} />
          </g>
        );
      })}
    </svg>
  );
}

export type Comparison = {
  reference: string;
  name: string;
  parent: string;
  // Parent position = analog position + offset, only within the shared span.
  offset: number;
  first: number;
  last: number;
};

function AlignedWindow({ comparison, residues, start, sites }: {
  comparison: Comparison; residues: string; start: number; sites: number[];
}) {
  const { parent, reference, name, offset, first, last } = comparison;
  const positions = Array.from({ length: 10 }, (_, i) => start + i);
  return (
    <svg viewBox="0 0 402 264" aria-hidden="true" textAnchor="middle" fill={text}>
      {[true, false].map(upper => {
        const label = upper ? parent : name;
        const sequence = upper ? reference : residues;
        const at = (i: number) => upper ? i + offset : i;
        const present = (i: number) => upper ? i >= first && i <= last : i > 0 && i <= residues.length;
        const window = positions.filter(present).map(at);
        return (
          <g key={label} transform={`translate(0 ${upper ? 0 : 136})`}>
            <text x="8" y="20" fontSize="18" fontWeight="600" textAnchor="start">{label}</text>
            <text x="394" y="20" fontSize="16" textAnchor="end">{sequence.length} residues</text>
            <rect x="8" y="34" width="386" height="7" rx="3" fill={line} opacity=".22" />
            {window.length > 0 && <rect x={8 + 386 * (window[0] - 1) / sequence.length} y="32"
              width={386 * window.length / sequence.length} height="11" rx="3" fill={line} />}
            {positions.map((pos, col) => {
              const x = 25 + col * 39;
              if (!present(pos)) return <path key={pos} d={`M${x - 7} 76h14`} stroke={line} strokeWidth="2" opacity=".5" />;
              const active = sites.includes(pos);
              return (
                <g key={pos}>
                  {col > 0 && present(pos - 1) && <path d={`M${x - 24} 76h9`} stroke={line} strokeWidth="2" />}
                  <Bead x={x} y={76} letter={sequence[at(pos) - 1]} active={active} />
                  <text x={x} y="114" fontSize="16" fontWeight={active ? 700 : 400}>{at(pos)}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function SequenceExplorer({ residues, native, comparison, features }: {
  residues: string;
  native?: string;
  comparison?: Comparison;
  features: { label: string; start?: number; sites: number[]; detail: string }[];
}) {
  const [index, select] = useState(0);
  if (!features.length || !residues) return <p data-figure-empty>No sequence features available.</p>;
  const { sites, detail, start = 1 } = features[index];
  return (
    <div className={styles.explorer}>
      <FigureSwitcher label="Highlight sequence features" options={features.map(item => item.label)}
        selected={index} select={select} />
      {comparison
        ? <AlignedWindow comparison={comparison} residues={residues} start={start} sites={sites} />
        : native ? <Alignment residues={residues} native={native} sites={sites} />
        : <Chain residues={residues} sites={sites} />}
      <p aria-live="polite">{detail}</p>
    </div>
  );
}
