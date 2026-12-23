"use client";

import { useState } from "react";
import { ink, type InkPair } from "@/lib/figure-palette";
import type { DiagramSlug } from "./MolecularDiagram";
import { FigureSwitcher } from "./FigureSwitcher";
import styles from "./structure.module.css";

type Drawing = { index: number; amber: string; line: string; paper: string };

function Conjugate({ index, line, amber }: Drawing) {
  return <>
    <text x="200" y="20">{index === 2 ? "Antibody blocks GIPR" : "Two GLP-1 analogs"}</text>
    <g stroke={line} fill="none" strokeWidth="18" strokeLinecap="round" opacity={index === 1 ? .3 : 1}>
      {[-1, 1].map(sign => <g key={sign} transform={"translate(200 0) scale(" + sign + " 1)"}>
        <path d="M13 225V155Q13 142 25 130L82 73M56 140L102 94" />
        <path d="M13 171V183M58 97L68 87M14 204V213M75 121L88 108" strokeWidth="21" strokeDasharray="2 4" />
        <path d="M0 153H9M0 161H9" strokeWidth="4" />
      </g>)}
    </g>
    <g opacity={index === 2 ? .32 : 1}>
      {[72, 328].map((x, i) => <g key={x} transform={"translate(" + x + " 0) scale(" + (i ? -1 : 1) + " 1)"}>
        <path d="M9 78Q24 88 34 61L44 72" fill="none" stroke={line} strokeDasharray="4 3" strokeWidth="3" />
        <path d="M-12 48L9 78" stroke={amber} strokeWidth="17" strokeLinecap="round" />
        <path d="M-18 52l14 -9m-8 18 14 -9m-8 18 14 -9m-8 18 14 -9" stroke={line} strokeWidth="2" />
      </g>)}
    </g>
    <path d={index === 1 ? "M72 98V187H132" : "M225 198H285"} stroke={line} fill="none" />
    {index === 1 ? <text x="104" y="212">Activate GLP-1R</text> : <text x="328" y="204">Antibody</text>}
  </>;
}

function Membrane({ index, line, amber, paper }: Drawing) {
  return <>
    <g stroke={line} strokeWidth="2.5" strokeLinejoin="round" fill="none">
      {[0, 1].map(side => <g key={side} transform={side ? "translate(0 355) scale(1 -1)" : ""}>
        {Array.from({ length: 12 }, (_, i) => {
          const selected = !side && (i === 5 || i === 6);
          return <g key={i} transform={"translate(" + (24 + i * 32) + " 122)"} opacity={selected ? 1 : .34}>
            <path d="M-4 8L-8 26L-3 33L-7 49M5 8L3 26L9 33L6 49" />
            <circle r="10" fill={selected ? amber : paper} />
          </g>;
        })}
      </g>)}
      <path d="M184 114L200 105L216 114" />
      {index === 2 && <path d="M164 66L184 104M236 66L216 104" strokeDasharray="4 5" />}
    </g>
    <g opacity={index === 1 ? .45 : 1}>
      <path d="M92 41H308" stroke={line} strokeWidth="3" />
      {["D-Arg", "Dmt", "Lys", "Phe"].map((name, i) => <g key={name} transform={"translate(" + (92 + i * 72) + " 41)"}>
        <circle r="28" stroke={line} strokeWidth="2" fill={paper} />
        <circle r="25" fill={amber} opacity=".26" /><text y="6">{name}</text>
      </g>)}
    </g>
    <text x="200" y="264">{index === 1 ? "Cardiolipin · four tails" : "Inner mitochondrial membrane"}</text>
  </>;
}

function Copper({ index, line, amber, paper }: Drawing) {
  return <>
    <path d="M78 53H324M78 53V142M200 53V100M200 53L315 142" fill="none" stroke={line} strokeWidth="2" />
    {["Gly", "His", "Lys"].map((residue, i) => <g key={i} transform={"translate(" + (78 + 122 * i) + " 53)"}>
      <circle r="25" stroke={line} strokeWidth="2" fill={paper} /><text y="6">{residue}</text>
    </g>)}
    {index > 0 && <g stroke={line} strokeWidth="2.5" strokeDasharray="4 4" fill="none">
      <path d="M78 162H315M200 100V162" />
      {index === 2 && <path d="M200 162V222" />}
    </g>}
    {[[78,162,"Amino"],[200,107,""],[315,162,"Ring"]].map(([x,y,name]) =>
      <g key={x} transform={"translate(" + x + " " + y + ")"}>
        <circle r="17" stroke={line} strokeWidth="2" fill={paper} /><text y="6">N</text>
        <text y="43">{name}</text>
      </g>)}
    <text x="137" y="112">Amide</text>
    {index > 0 && <g><circle cx="200" cy="162" r="27" fill={paper} stroke={amber} strokeWidth="4" />
      <text x="200" y="168">Cu²⁺</text></g>}
    {index === 2 && <g><circle cx="200" cy="223" r="16" fill={paper} stroke={line} strokeWidth="2" />
      <text x="200" y="229">O</text><text x="200" y="266">Neighboring carboxylate</text></g>}
  </>;
}

function Redox({ index, amber, line, paper }: Drawing) {
  return <>
    <text x="200" y="20">{["Reduced · 2 GSH", "Oxidized · GSSG", "Regenerated · 2 GSH"][index]}</text>
    {index === 1 && <path d="M200 116V164" stroke={amber} strokeWidth="6" />}
    {[66, 210].map(y => <g key={y} transform={"translate(0 " + y + ")"}>
      <path d={"M89 0H311M200 0V" + (y === 66 ? 48 : -48)} stroke={line} strokeWidth="3" />
      {["γ-Glu", "Cys", "Gly"].map((name, i) => <g key={name} transform={"translate(" + (89 + i * 111) + " 0)"}>
        <rect x="-35" y="-20" width="70" height="40" rx="20" stroke={line} strokeWidth="2" fill={paper} />
        <text y="6">{name}</text>
      </g>)}
      <g transform={"translate(200 " + (y === 66 ? 46 : -46) + ")"}>
        <circle r="18" fill={paper} stroke={amber} strokeWidth="3" /><text y="6">{index === 1 ? "S" : "SH"}</text>
      </g>
    </g>)}
    <text x="200" y="261">{["Two free thiols", "One disulfide", "Reductase · NADPH → NADP⁺"][index]}</text>
  </>;
}

const drawings = { "maridebart-cafraglutide": Conjugate, "ghk-cu": Copper, "ss-31": Membrane, glutathione: Redox };

export function DiagramExplorer({ slug, steps, pair }: {
  slug: DiagramSlug; steps: readonly (readonly [string, string])[]; pair: InkPair;
}) {
  const [index, select] = useState(0);
  const Illustration = drawings[slug];
  return (
    <div className={styles.explorer}>
      <FigureSwitcher label="Diagram views" options={steps.map(([name]) => name)} selected={index} select={select} />
      <svg viewBox="0 0 400 280" aria-hidden="true" fontSize="17" fontWeight="550" textAnchor="middle" fill={ink("ink", pair)}>
        <Illustration index={index} amber={ink("ligand", pair)} paper={ink("inset", pair)} line={ink("receptor", pair)} />
      </svg>
      <p aria-live="polite">{steps[index][1]}</p>
    </div>
  );
}
