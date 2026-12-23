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

// The diagrams are qualitative. The paired readout and the figure's text
// version describe the selected tissue, experiment or molecular interaction.
function Gut({ index }: { index: number }) {
  const [x, y, source, name, effect] = ([
    [95, 98, "Upper intestine", "CCK", "Digestive enzymes"],
    [80, 79, "Duodenum", "Secretin", "Bicarbonate"],
    [147, 164, "Ileum and colon", "PYY", "Fullness"],
    [117, 115, "Small intestine", "Motilin", "Fasting contractions"],
  ] as const)[index];
  return <>
    <g fill="none" stroke={line} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M89 9v20c0 11 6 12 4 21s-6 14-15 14H65c-19 0-20 29 2 29h12m23-84v17c0 7 5 8 11 4 42-28 63 37 12 51-15 4-27-6-38-6H65c-6 0-6 8 0 8h18"/>
      <path d="M80 88q15 0 15 13t13 14h13q17 0 17 11t-13 11H78q-11 0-11 10t11 10h49q11 0 11 10t-11 10H82q-11 0-11-8" strokeWidth="8" opacity=".17"/>
      <path d="M80 88q15 0 15 13t13 14h13q17 0 17 11t-13 11H78q-11 0-11 10t11 10h49q11 0 11 10t-11 10H82q-11 0-11-8H51"/>
      <path d="M44 179v-56q0-17 18-17h16l37-10h28q15 0 15 15v56q0 22-17 22h-25q-12 0-12 18" strokeWidth="13" opacity=".15"/>
      <path d="M44 179v-56q0-17 18-17h16l37-10h28q15 0 15 15v56q0 22-17 22h-25q-12 0-12 18" strokeDasharray="6 3" strokeWidth="3"/>
      <path d={`M${x} ${y}L180 74H201`} strokeDasharray="3 3" />
    </g>
    <circle cx={x} cy={y} r="7" fill={amber} stroke={paper} strokeWidth="2" />
    <text x="266" y="40">{source}</text>
    <Node x={266} y={74} text={name} width={125} active />
    <Arrow d="M266 91V137" />
    <text x="266" y="162">{effect}</text>
  </>;
}

function Adipose({ index }: { index: number }) {
  return <>
    <text x="57" y="29">Fat cells</text>
    <g stroke={line} strokeWidth="1.6" fill={paper}>
      {[[35, 94], [74, 86], [60, 123]].map(([x, y]) => <g key={x}>
        <circle cx={x} cy={y} r="21" />
        <circle cx={x-2} cy={y-2} r="15" fill={line} fillOpacity=".08" />
        <ellipse cx={x+14} cy={y+9} rx="2.3" ry="4.5" fill={line} transform={`rotate(40 ${x+14} ${y+9})`} />
      </g>)}
    </g>
    <Arrow d="M92 105H121" />
    <Node x={181} y={105} text={index ? "Adiponectin" : "Leptin"} width={115} active />
    <Arrow d="M239 105H265" />
    <text x="306" y="29">{["Brain", "Muscle", "Liver"][index]}</text>
    <g transform="translate(266 64)" stroke={line} strokeWidth="2" strokeLinecap="round" fill="none">
      {index === 0 && <>
        <path d="M39 7C29 1 19 10 18 17 4 20-1 42 11 48c1 10 11 14 21 8 10 4 10 13 17 17h9L51 56c19 5 30-12 23-25C76 20 65 14 59 13 55 6 44 3 39 7Z"/>
        <path d="M18 17q13-4 13 8m8-18q-5 18 11 18m10-11q6 10-1 18M9 46q6-12 18-7t14-6m13 13q12-1 14-9M30 55q8-10 17-4"/>
        <circle cx="36" cy="49" r="4" fill={amber} stroke="none"/>
      </>}
      {index === 1 && <g transform="rotate(-32 42 40)">
        {[29,41,53].map(y => <g key={y}>
          <rect x="4" y={y-5} width="75" height="10" rx="5" />
          {[16,27,38,49,60,71].map(x => <path key={x} d={`M${x} ${y-4}v8`} strokeWidth="1" />)}
        </g>)}
      </g>}
      {index === 2 && <>
        <path d="M6 45C6 25 25 11 43 17Q59 22 79 20C76 38 60 43 40 48Q20 51 11 64Q5 66 6 45Z"/>
        <path d="M45 18q4 18-5 30m-9 4q7 15 13 1" />
      </>}
    </g>
    <text x="180" y="178">{["Leptin receptor", "AdipoR1", "AdipoR2"][index]}</text>
    <text className={styles.fine} x="180" y="200">{["Appetite regulation", "Glucose uptake", "Glucose production"][index]}</text>
  </>;
}

function Muscle({ index }: { index: number }) {
  const bound = index === 2;
  const y = bound ? 69 : 92;
  return <>
    <text x="180" y="20">{["Myostatin", "Activin A", "Ligand with follistatin"][index]}</text>
    <g stroke={line} fill="none" strokeWidth="1.4">
      <path d="M20 132H340M20 144H340" />
      {[136, 224].map(x => <g key={x}>
        <path d={`M${x-13} 94q13 26 26 0m-13 13v55`} strokeWidth="5" />
        <rect x={x-9} y="153" width="18" height="19" rx="4" fill={paper}/>
      </g>)}
    </g>
    <g transform={`translate(180 ${y})`} stroke={line} strokeWidth="1.3">
      {[-1, 1].map(sign => <g key={sign} transform={`scale(${sign} 1)`}>
        <path d="M-5 0C2-23 60-29 54-10Q54 11 19 1L2 10Z" fill={amber} />
        {bound && <path d="M4-25C80-54 90 19 24 16" stroke={line} strokeWidth="9" fill="none" strokeLinecap="round" />}
      </g>)}
    </g>
    <text x="64" y="118" className={styles.fine}>Type II</text>
    <text x="299" y="118" className={styles.fine}>Type I</text>
    <path d="M87 113h44m98 0h47" stroke={line} strokeDasharray="3 3" />
    {!bound && <Arrow d="M150 163H208"/>}
    <text x="180" y="202">{bound ? "Receptor access blocked" : "SMAD2 and SMAD3 signaling"}</text>
  </>;
}

function Circulation({ index }: { index: number }) {
  const kidney = index < 2;
  return <>
    <text x="57" y="24">{kidney ? "Heart" : "Vessel"}</text>
    <g fill="none" stroke={line} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {kidney ? <>
        <path d="M55 72Q48 41 78 47l7 11-11 6q-13-10-9 11M31 82l-5-27h13l4 17"/>
        <path d="M53 78C16 59 5 109 40 132Q59 147 70 149C90 131 99 83 75 76Q65 71 53 78Z"/>
        <path d="M47 83q5-20 33-14l2 11q-16-3-23 9m-11 5q19 17 22 55m-50-40q8-11 24-10" />
        <path d={index === 0 ? "M26 92q2-17 16-9l-3 10Z" : "M59 97q15-15 21-3t-7 35Z"} fill={amber} stroke="none"/>
      </> : <>
        <path d="M18 80Q43 89 92 80M18 90Q43 99 92 90M18 123Q43 114 92 123M18 133Q43 124 92 133"/>
        {[31, 55, 79].map(x => <ellipse cx={x} cy={x === 55 ? 89 : 86} rx="6" ry="3" key={x} fill={amber} stroke="none" />)}
        <path d="M25 107H74m-8-7 8 7-8 7"/>
      </>}
    </g>
    <Arrow d="M98 106H128" />
    <Node x={179} y={106} width={96} text={["ANP", "BNP", "CNP", "Apelin"][index]} active/>
    <Arrow d="M228 106H253" />
    <Node x={302} y={106} width={91} text={kidney ? "NPR-A" : index === 2 ? "NPR-B" : "APJ"} />
    <text x="302" y="24">{kidney ? "Kidney" : "Vessel wall"}</text>
    <text x="180" y="181">{["Sodium and water excretion", "Cyclic GMP production", "Local vessel signaling", "Changes in blood flow"][index]}</text>
  </>;
}

function Repair({ index }: { index: number }) {
  const rows = [
    ["Enzyme reaction", "Redox state"],
    ["Cell experiment", "Migration"],
    ["Case series", "Knee pain"],
    ["Randomized trial", "Nerve fibers"],
  ];
  return <>
    <text x="93" y="19">Study design</text>
    <text x="271" y="19">Measurement</text>
    {rows.map(([setting, outcome], i) => <g key={setting} transform={`translate(0 ${53 + i*44})`}>
      {i === index && <rect x="6" y="-19" width="348" height="38" fill={amber} fillOpacity=".1" stroke={amber} strokeWidth="2" rx="5"/>}
      <text x="93" y="5" fontWeight={i === index ? 700 : 450}>{setting}</text>
      <path d="M170 0H198" stroke={line} strokeDasharray={i === index ? undefined : "3 3"} strokeWidth={i === index ? 2 : 1} />
      <text x="271" y="5" fontWeight={i === index ? 700 : 450}>{outcome}</text>
    </g>)}
  </>;
}

function Mitochondrial({ index }: { index: number }) {
  const humanin = index === 1;
  return <>
    <g transform="translate(82 105)">
      <g fill="none" stroke={line}>
        <circle r="64" strokeWidth="1.6"/>
        <circle r="53" strokeWidth="1.6"/>
        {Array.from({ length: 36 }, (_, i) =>
          <path key={i} transform={`rotate(${i*10})`} d="M0-53V-64" strokeWidth=".9"/>)}
        <path d="M15-57A59 59 0 0 1 34-48" stroke={humanin ? line : amber} strokeWidth="10" />
        <path d="M39-44A59 59 0 0 1 57-14" stroke={humanin ? amber : line} strokeWidth="10" />
      </g>
      <text y="-4">mtDNA</text>
      <text y="16" className={styles.fine}>{humanin ? "16S rRNA" : "12S rRNA"}</text>
    </g>
    <Arrow d={humanin ? "M144 77L186 54H205" : "M120 47L164 54H205"}/>
    <Node x={275} y={54} text={humanin ? "Humanin" : "MOTS-c"} width={134} active />
    <text x="275" y="95" className={styles.fine}>{humanin ? "24 residues" : "16 residues"}</text>
    <Arrow d="M275 106V143"/>
    <text x="275" y="168">{["Cell metabolism", "Neuronal cells", "Muscle and blood"][index]}</text>
    <text x="90" y="200" className={styles.fine}>Approximate locations</text>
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
      {slug === "gut-appetite" && <Gut index={index} />}
      {slug === "adipokines" && <Adipose index={index} />}
      {slug === "muscle-tgfb" && <Muscle index={index} />}
      {slug === "cardiovascular" && <Circulation index={index} />}
      {slug === "repair" && <Repair index={index} />}
      {slug === "mitochondrial" && <Mitochondrial index={index} />}
    </svg>
    <div aria-live="polite">
      <p className={styles.readout}>{view.text}</p>
      <Link className={styles.molecule} href={`/hormones/${view.slug}`}>{view.name}<span aria-hidden> →</span></Link>
    </div>
  </>;
}
