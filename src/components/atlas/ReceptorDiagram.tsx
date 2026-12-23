"use client";

import { useState } from "react";
import { FigureSwitcher } from "../figure/FigureSwitcher";
import styles from "./atlas.module.css";

export function ReceptorDiagram({ cyclase, stages }: {
  cyclase: boolean; stages: readonly (readonly [string, string])[];
}) {
  const [selected, select] = useState(0);
  const teal = "var(--plate-receptor-text)";
  const amber = "var(--plate-ligand)";
  const ink = (stage: number) => selected === stage ? amber : teal;
  return <div className={styles.binding}>
    <FigureSwitcher label="Signal stages" options={stages.map(([label]) => label)} selected={selected} select={select} />
    <svg viewBox="0 0 380 234" className={styles.membrane} role="img"
      aria-label={cyclase ? "CNP above a pair of NPR-B chains spanning the membrane, with a cyclase inside the cell" :
        "Vasopressin above the seven membrane helices of V1b, with Gq on the inner face"}>
      <g fill={teal} opacity=".13">
        <rect y="91" width="380" height="49" rx="6"/>
        {Array.from({length: 31}, (_, i) => <g key={i}>
          <circle cx={10 + i * 12} cy="92" r="4"/><circle cx={10 + i * 12} cy="139" r="4"/>
        </g>)}
      </g>
      <g stroke={ink(0)} strokeWidth="6" fill="none" strokeLinecap="round">
        <ellipse cx="190" cy="43" rx="21" ry="13"/>
        <path d="M170 40 Q160 31 162 23 M209 48 Q220 55 225 44"/>
      </g>
      {cyclase ? <>
        {[0,1].map(i => <g transform={i ? "translate(380 0) scale(-1 1)" : undefined} key={i}>
          <path d="M149 36 Q127 52 159 70 L170 84 V170" fill="none" stroke={ink(1)} strokeWidth="12" strokeLinecap="round"/>
          <ellipse cx="174" cy="178" rx="15" ry="22" fill={ink(2)}/>
        </g>)}
      </> : <>
        <path d="M130 68 v78 q0 18 20 0 v-72 q0 -18 20 0 v72 q0 18 20 0 v-72 q0 -18 20 0 v72 q0 18 20 0 v-72 q0 -18 20 0 v90"
          fill="none" stroke={ink(1)} strokeWidth="3"/>
        {Array.from({length:7},(_,i) => <rect key={i} x={123+i*20} y={77+i%2*5} width="14" height="69" rx="7" fill={ink(1)}/>)}
        <g fill={ink(2)}><circle cx="177" cy="177" r="22"/><circle cx="210" cy="172" r="15"/><circle cx="220" cy="190" r="8"/></g>
      </>}
      <path d="M236 42 h17 M269 115 h17 M232 180 h19" stroke="currentColor"/>
      <g fill="currentColor" fontSize="14">
        <text x="258" y="47">{cyclase ? "CNP" : "Vasopressin"}</text>
        <text x="291" y="120">{cyclase ? "NPR-B" : "V1b"}</text>
        <text x="257" y="185">{cyclase ? "Cyclase" : "Gq"}</text>
        <text x="12" y="49">Outside</text><text x="12" y="185">Inside</text>
      </g>
    </svg>
    <p className={styles.note} aria-live="polite">{stages[selected][1]}</p>
  </div>;
}

export function ProposedComplex({ humanin, stages }: {
  humanin: boolean; stages: readonly (readonly [string, string])[];
}) {
  const [selected, select] = useState(0);
  const chains = humanin ? ["CNTFRα", "WSX-1", "gp130"] : ["EPOR", "CD131"];
  const ink = (stage: number) => selected === stage ? "var(--plate-ligand)" : "var(--plate-receptor-text)";
  return <div className={styles.binding}>
    <FigureSwitcher label="Proposed components" options={stages.map(([label]) => label)} selected={selected} select={select} />
    <svg viewBox="0 0 380 234" className={styles.membrane} role="img"
      aria-label={humanin ? "Proposed surface complex with lipid-anchored CNTFRα beside membrane-spanning WSX-1 and gp130" :
        "Proposed pairing of EPOR and CD131 across a cell membrane"}>
      <rect y="126" width="380" height="34" rx="5" fill="var(--plate-receptor-text)" opacity=".13"/>
      <g fontSize="15" fill="currentColor" textAnchor="middle">
        <text x="190" y="23">{humanin ? "Humanin" : "Cibinetide"}</text>
        <path d="M158 42 q8 -19 16 0 t16 0 t16 0 t16 0" stroke={ink(0)} strokeWidth="6" strokeLinecap="round" fill="none"/>
        {chains.map((chain, i) => {
          const tether = humanin && i === 0;
          return <g key={chain} transform={`translate(${190 + (i - (chains.length - 1) / 2) * 104} 0)`}>
            <text y="78">{chain}</text>
            <g fill={ink(1)}>
              <rect x="-20" y="88" width="40" height="31" rx="13"/>
              {tether ? <path d="M-3 116h6v9l7 14H4l-4-9-4 9h-6l7-14Z"/> :
                <rect x="-6" y="115" width="12" height="62" rx="6"/>}
            </g>
            {!tether && <circle cy="183" r="9" fill={ink(2)}/>}
          </g>;
        })}
        <text x="190" y="220">Inside the cell</text>
      </g>
    </svg>
    <p className={styles.note} aria-live="polite">{stages[selected][1]}</p>
  </div>;
}
