"use client";

import Link from "next/link";
import { Fragment, useId, useState } from "react";
import type { MapSlug } from "@/lib/family-maps";
import { FigureSwitcher } from "../figure/FigureSwitcher";
import styles from "./atlas.module.css";

const amber = "var(--plate-ligand)";
const line = "var(--plate-receptor-text)";
const paper = "var(--plate-inset)";

function Node({ x, y, text, width = 98, active = false }: {
  x: number; y: number; text: string; width?: number; active?: boolean;
}) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-width/2} y="-16" width={width} height="32" rx="16" stroke={active ? amber : line}
      strokeWidth={active ? 2.7 : 1.1} fill={paper} />
    <text y="5">{text}</text>
  </g>;
}

function Arrow({ d, stop = false, muted = false }: { d: string; stop?: boolean; muted?: boolean }) {
  const id = useId();
  return <g stroke={line} strokeWidth="1.7" fill="none" opacity={muted ? .38 : 1}>
    <defs>
      <marker id={id} markerUnits="userSpaceOnUse" viewBox="0 0 12 14" refX="10" refY="7" markerWidth="12" markerHeight="14" orient="auto">
        <path d={stop ? "M10 0V14" : "M3 2L10 7L3 12"} stroke={line} fill="none" strokeWidth={stop ? 3 : 2} />
      </marker>
    </defs>
    <path d={d} markerEnd={`url(#${id})`} />
  </g>;
}

function Incretins({ index }: { index: number }) {
  const hormones = ["GLP-1", "GIP", "Glucagon"];
  const drugs = ["", "Semaglutide", "Tirzepatide", "Retatrutide", "MariTide"];
  return <>
    <text x="77" y="21">{index === 0 ? "Hormone" : index === 4 ? "Conjugate" : "Analog"}</text>
    <text x="291" y="21">Receptor</text>
    {["GLP-1R", "GIPR", "GCGR"].map((name, i) => {
      const y = 59 + 58*i;
      const on = index === 0 || i === 0 || (i === 1 && index >= 2) || index === 3;
      const block = index === 4 && i === 1;
      return <Fragment key={name}>
        {!index && <Node text={hormones[i]} x={77} y={y} active width={120} />}
        {on && <Arrow d={index ? `M143 117C176 117 196 ${y} 237 ${y}` : `M137 ${y}H237`} stop={block} />}
        {block && <text x="201" y="134" className={styles.fine}>blocks</text>}
        <g opacity={on ? 1 : .72}><Node text={name} x={291} y={y} /></g>
      </Fragment>;
    })}
    {index > 0 && <Node text={drugs[index]} x={77} y={117} active width={132} />}
  </>;
}

function Growth({ index }: { index: number }) {
  const inhibit = index === 2;
  return <>
    <text x="180" y="18">{index === 1 ? "Stomach" : "Hypothalamus"}</text>
    <Node x={180} y={45} text={["GHRH", "Ghrelin", "Somatostatin", "GHRH"][index]} width={138} active={index < 3} />
    <Arrow d="M180 62V91" stop={inhibit} />
    <text x="74" y="115">Pituitary</text>
    <Node x={180} y={111} text="GH" width={90} />
    <Arrow d="M180 128V162" />
    <text x="74" y="187">Liver</text>
    <Node x={180} y={182} text="IGF-1" width={90} active={index === 3} />
    <Arrow d="M225 182H299Q313 182 313 168V125Q313 111 299 111H230" stop muted={index !== 3} />
    <text x="270" y="150" className={styles.fine}>Feedback</text>
  </>;
}

function Gonadal({ index }: { index: number }) {
  return <>
    <text x="180" y="20">{["GnRH pulses", "Continuous agonist", "Receptor antagonist"][index]}</text>
    <path d="M30 71H330" stroke={line} opacity=".42" />
    <path d={index === 0 ? "M30 71h20l6 -34 8 34h52l6 -34 8 34h52l6 -34 8 34h52l6 -34 8 34h68"
      : "M30 71H61V38H330"} fill="none" stroke={amber} strokeWidth="3" strokeLinejoin="round" />
    <text x="318" y="89" className={styles.fine}>Time</text>
    <Arrow d="M180 76V99" stop={index === 2} />
    <Node text="Pituitary GnRHR" x={180} y={120} width={165} active />
    <Arrow d="M180 136V151H86V165" muted={index === 2} />
    <Arrow d="M180 136V151H274V165" muted={index === 2} />
    <Node text="LH" x={86} y={185} />
    <Node text="FSH" x={274} y={185} />
  </>;
}

function Neuropeptides({ index, sequences }: { index: number; sequences: string[] }) {
  if (!index) return <>
    {sequences.map((sequence, row) => <g key={sequence} transform={`translate(0 ${row * 97})`}>
      <text x="180" y="22">{row ? "Vasopressin" : "Oxytocin"}</text>
      <path d="M24 55H336" stroke={line} />
      {Array.from(sequence, (letter, i) => <g key={i} transform={`translate(${24 + i*39} 55)`}>
        <circle r="15" fill={paper} stroke={line} />
        {sequences[0][i] !== sequences[1][i] && <circle r="17" fill="none" stroke={amber} strokeWidth="3" />}
        <text y="5">{letter}</text><text y="34" className={styles.fine}>{i+1}</text>
      </g>)}
    </g>)}
  </>;
  const ox = index === 1;
  return <>
    <Node x={180} y={29} text={ox ? "Oxytocin" : "Vasopressin"} active width={140} />
    {[83, 277].map((x,i) => <g key={x}>
      <Arrow d={`M180 45V62H${x}V83`} />
      <Node x={x} y={102} text={ox ? "OXTR" : i ? "V1a" : "V2"} width={85} />
      <Arrow d={`M${x} 119V144`} />
      <text x={x} y="166">{ox ? (i ? "Breast" : "Uterus") : (i ? "Vessels" : "Kidney")}</text>
      <text x={x} y="189" className={styles.fine}>{ox ? (i ? "Milk ejection" : "Contraction") : (i ? "Contraction" : "Water uptake")}</text>
    </g>)}
  </>;
}

function Melanocortins({ index, targets }: { index: number; targets: string[] }) {
  return <>
    {index !== 2 && <>
      <Node x={80} y={32} text="POMC" width={92} />
      <Arrow d="M126 32H191" />
      <Node x={257} y={32} text="ACTH 1–39" width={124} active={index === 1} />
      <Arrow d="M257 48V66H180V80" />
    </>}
    {index === 2 && <text x="180" y="44">Synthetic analog</text>}
    <Node x={180} y={100} width={169} active={index !== 1}
      text={["α-MSH · 1–13", "Adrenal signal", "Bremelanotide"][index]} />
    {[1, 2, 3, 4, 5].map(num => {
      const name = `MC${num}R`;
      const x = num*72 - 36;
      const on = targets.includes(name);
      return <g key={num}>
        {on && <Arrow d={`M180 116C180 140 ${x} 133 ${x} 160`} />}
        <g opacity={on ? 1 : .72}><Node x={x} y={180} text={name} width={64} /></g>
      </g>;
    })}
  </>;
}

function Calcium({ index }: { index: number }) {
  const calcitonin = index === 3;
  return <>
    <Node x={180} y={27} text={calcitonin ? "Calcitonin" : "PTH"} width={112} active />
    {!calcitonin && <Arrow d="M180 43V58H63V84" muted={index === 2} />}
    <Arrow d="M180 43V58H297V84" muted={index < 2} stop={calcitonin} />
    {!calcitonin && <text x="63" y="46" className={styles.fine}>PTH1R</text>}
    <text x="297" y="46" className={styles.fine}>{calcitonin ? "CTR" : "PTH1R"}</text>
    <Node x={63} y={104} text="Kidney" active={index === 0} width={89} />
    <Node x={297} y={104} text="Bone" active={index > 1} width={89} />
    <Arrow d="M63 120V172" muted={index !== 0} />
    <Arrow d="M297 120V172" muted={index < 2 || calcitonin} />
    <Arrow d="M108 104H131" muted={index !== 1} />
    <text x="180" y="79" className={styles.fine}>Calcitriol</text>
    <Node x={185} y={104} text="Intestine" active={index === 1} width={98} />
    <Arrow d="M185 120V172" muted={index !== 1} />
    <rect x="14" y="176" width="332" height="32" rx="5" stroke={line} fill={paper} />
    <text x="180" y="197">Blood calcium</text>
  </>;
}

type Choice = { label: string; text: string; slug: string; name: string; targets: string[] };
export function FamilyExplorer({ slug, views, sequences }: { slug: MapSlug; views: Choice[]; sequences: string[] }) {
  const [index, select] = useState(0);
  const view = views[index];
  return <>
    <FigureSwitcher label="Family map views" options={views.map(v => v.label)} selected={index} select={select} />
    <svg viewBox="0 0 360 218" className={styles.map} aria-hidden="true" textAnchor="middle" fill={line}>
      {slug === "incretins-metabolic" && <Incretins index={index} />}
      {slug === "growth-repair" && <Growth index={index} />}
      {slug === "reproductive-gonadal" && <Gonadal index={index} />}
      {slug === "neuropeptides" && <Neuropeptides index={index} sequences={sequences} />}
      {slug === "melanocortins" && <Melanocortins index={index} targets={view.targets} />}
      {slug === "calcium-bone" && <Calcium index={index} />}
    </svg>
    <div aria-live="polite">
      <p className={styles.readout}>{view.text}</p>
      <Link className={styles.molecule} href={`/hormones/${view.slug}`}>{view.name}<span aria-hidden> →</span></Link>
    </div>
  </>;
}
