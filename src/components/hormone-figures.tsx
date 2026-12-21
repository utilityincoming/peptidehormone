import { ReceptorFrame, RelayNode, RelayStep } from "./figure/Relay";
import type { ReactNode } from "react";
import { ink, type InkPair } from "@/lib/figure-palette";

/**
 * Per-monograph figures. Keyed by hormone slug; each is an original,
 * theme-aware inline SVG that carries part of the molecule's story the prose
 * can only gesture at. Optional by design — a slug with no figure simply
 * renders none. Colors come from the shared token set (var(--accent…)) so the
 * art tracks the site theme rather than hard-coding hex.
 */
export interface HormoneFigure {
  /** Accessible one-line description of what the figure shows. */
  alt: string;
  /** Short caption rendered under the frame. */
  caption: ReactNode;
  /** The SVG itself. */
  svg: ReactNode;
  compact?: ReactNode;
  /** Plate metadata. A figure with it renders in <FigurePlate>; rollout fills the rest. */
  plate?: { pair: InkPair; credit: ReactNode; textVersion: ReactNode };
}

const RETATRUTIDE_ARMS = [
  { receptor: "GLP-1R", effect: "Satiety · insulin" },
  { receptor: "GIPR", effect: "Insulin · adipose" },
  { receptor: "GCGR", effect: "Energy expenditure" },
];

function AgonistArms({ name, arms, description, note }: {
  name: string; arms: { receptor: string; effect: string }[]; description: string; note?: string;
}) {
  const mid = arms.length * 38;
  return (
    <svg viewBox={`0 0 480 ${mid * 2 + (note ? 32 : 0)}`} width="100%" role="img" aria-label={description}>
      <text x="12" y={mid - 10} fill={ink("ink", "metabolic")} fontSize="17">{name}</text>
      {arms.map(({ receptor, effect }, i) => {
        const y = i * 76 + 38;
        return (
          <g key={receptor}>
            <path d={`M12 ${mid}H118C170 ${mid} 174 ${y} 220 ${y}`} fill="none" stroke={ink("ligand", "metabolic")} strokeWidth="3" />
            <RelayNode kind="receptor" pair="metabolic" x={220} y={y} label={receptor} />
            <text x="242" y={y + 24} fontSize="14" fill={ink("ink", "metabolic")}>{effect}</text>
          </g>
        );
      })}
      {note && <text x="12" y={mid * 2 + 17} fontSize="14" fill={ink("ink", "metabolic")}>{note}</text>}
    </svg>
  );
}

/** Brenipatide: the same two incretin receptors tirzepatide plays — GLP-1R and
 *  GIPR, both live — but the signal is routed forward to the brain's reward
 *  circuitry rather than to metabolic tissue. A left-to-right flow (peptide →
 *  two receptors → reward node) makes the destination, not the receptor pair,
 *  the point. The reward node is amber — the "new place this class is pointed",
 *  echoing how amber marks what's added elsewhere in the set. */
function BrenipatideRewardArm(): ReactNode {
  const pepX = 88;
  const pepY = 150;
  // mid column: the two incretin receptor chips
  const chipX = 214;
  const chipW = 132;
  const chipRight = chipX + chipW; // 346
  const glpY = 121;
  const gipY = 179;
  // right column: the brain reward node
  const rewX = 402;
  const rewW = 214;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Brenipatide agonizes the same two incretin receptors as tirzepatide — GLP-1R and GIPR, both engaged — with a proposed route to the brain's reward circuitry, the dopamine pathways behind craving and mood, rather than to metabolic tissue"
    >
      {/* peptide → each receptor chip */}
      {[
        { y: glpY, color: "var(--accent, #033D3D)" },
        { y: gipY, color: "var(--accent-blue, #033D3D)" },
      ].map((a) => (
        <g key={a.y}>
          <path
            d={`M ${pepX + 50} ${pepY} C ${pepX + 100} ${pepY}, ${chipX - 40} ${a.y}, ${chipX + 4} ${a.y}`}
            fill="none"
            stroke={a.color}
            strokeOpacity="0.55"
            strokeWidth="var(--plot-stroke, 2)"
          />
        </g>
      ))}

      {/* Reward-circuit effects remain a proposed mechanism. */}
      {[glpY, gipY].map(y => (
        <RelayStep key={y} pair="metabolic" unresolved
          d={`M${chipRight - 4} ${y} C${chipRight + 30} ${y}, ${rewX - 30} 150, ${rewX} 150`} />
      ))}

      {/* the single peptide */}
      <g>
        <circle
          cx={pepX}
          cy={pepY}
          r="50"
          fill="color-mix(in srgb, var(--accent, #033D3D) 12%, transparent)"
          stroke="var(--accent, #033D3D)"
          strokeOpacity="0.65"
          strokeWidth="var(--plot-stroke, 2)"
        />
        <text x={pepX} y={pepY - 5} textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Brenipatide
        </text>
        <text x={pepX} y={pepY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="11">
          long-acting
        </text>
      </g>

      {/* the two incretin receptor chips */}
      {[
        { y: glpY, label: "GLP-1R", color: "var(--accent, #033D3D)" },
        { y: gipY, label: "GIPR", color: "var(--accent-blue, #033D3D)" },
      ].map((c) => (
        <g key={c.label}>
          <ReceptorFrame x={chipX} y={c.y - 22} width={chipW} height={44} />
          <text x={chipX + 14} y={c.y - 1} fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            {c.label}
          </text>
          <text x={chipX + 14} y={c.y + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
            agonist
          </text>
        </g>
      ))}

      {/* the brain reward node — the destination that sets brenipatide apart */}
      <g>
        <rect x={rewX} y={94} width={rewW} height={112} rx={16} fill="color-mix(in srgb, var(--accent-amber, #B77805) 9%, var(--panel, #F7F3EB))" stroke="var(--accent-amber, #B77805)" strokeOpacity="0.55" strokeWidth="var(--stroke-fine, 1.5)" />
        <text x={rewX + 20} y={136} fill="var(--color-ink, #14110F)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Proposed reward route
        </text>
        <text x={rewX + 20} y={160} fill="var(--color-ink, #14110F)" fillOpacity="0.6" fontSize="12">
          dopamine pathways
        </text>
        <text x={rewX + 20} y={178} fill="var(--color-ink, #14110F)" fillOpacity="0.6" fontSize="12">
          craving · mood
        </text>
      </g>
    </svg>
  );
}

/** Maridebart cafraglutide (MariTide): the inverted-arm twist. Same two-arm
 *  layout as tirzepatide, but the GIP arm is turned OFF rather than on — the
 *  antibody scaffold carries a live GLP-1R agonist arm and a blocked GIPR arm,
 *  the mirror image of tirzepatide's live blue GIPR. Left node is an antibody
 *  conjugate, not a bare peptide, which is what buys the monthly half-life. */
function MaridebartInvertedArm(): ReactNode {
  const startX = 196;
  const startY = 150;
  const recX = 372;
  const glpY = 100;
  const gipY = 200;
  // where the blocked arm stops short of the receptor — the stop-bar sits here
  const stopX = recX - 34;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Maridebart cafraglutide is a peptide–antibody conjugate whose GLP-1 receptor arm is a live agonist while its GIP receptor arm is an antagonist — the GIPR is blocked, the mirror image of tirzepatide which activates the same receptor"
    >
      {/* live GLP-1R agonist arm — brand accent, same as the trilogy */}
      <path
        d={`M ${startX} ${startY} C ${startX + 60} ${startY}, ${recX - 60} ${glpY}, ${recX + 4} ${glpY}`}
        fill="none"
        stroke="var(--accent, #033D3D)"
        strokeOpacity="0.55"
        strokeWidth="var(--plot-stroke, 2)"
      />

      {/* GIP antagonist arm — blue like tirzepatide's GIPR, but capped by a
          stop-bar short of the receptor: the signal is delivered to block, not
          to activate */}
      <path
        d={`M ${startX} ${startY} C ${startX + 60} ${startY}, ${stopX - 40} ${gipY}, ${stopX} ${gipY}`}
        fill="none"
        stroke={ink("receptor", "metabolic")}
        strokeOpacity="0.5"
        strokeWidth="var(--plot-stroke, 2)"

      />
      {/* the ⊣ stop-bar — antagonism, drawn as a blockade cap */}
      <line
        x1={stopX}
        y1={gipY - 11}
        x2={stopX}
        y2={gipY + 11}
        stroke={ink("receptor", "metabolic")}
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* the antibody conjugate — deliberately NOT the trilogy's "one peptide"
          circle: a rounded scaffold, because the antibody is what it is */}
      <g>
        <rect
          x={startX - 150}
          y={startY - 40}
          width={108}
          height={80}
          rx={20}
          fill="color-mix(in srgb, var(--accent, #033D3D) 12%, transparent)"
          stroke="var(--accent, #033D3D)"
          strokeOpacity="0.65"
          strokeWidth="var(--plot-stroke, 2)"
        />
        <text
          x={startX - 96}
          y={startY - 6}
          textAnchor="middle"
          fill="var(--color-ink, #14110F)"
          fontSize="15"
          fontWeight="600"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          MariTide
        </text>
        <text
          x={startX - 96}
          y={startY + 14}
          textAnchor="middle"
          fill="var(--color-ink, #14110F)"
          fillOpacity="0.5"
          fontSize="11"
        >
          antibody conjugate
        </text>
      </g>

      {/* live GLP-1R */}
      <g>
        <ReceptorFrame x={recX} y={glpY - 26} width={244} height={52} />
        <text x={recX + 16} y={glpY - 4} fill="var(--color-ink, #14110F)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          GLP-1R
        </text>
        <text x={recX + 16} y={glpY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="12">
          Agonist · satiety · insulin
        </text>
      </g>

      {/* blocked GIPR — blue outline, but a "blocked" note; the twist */}
      <g>
        <ReceptorFrame x={recX} y={gipY - 26} width={244} height={52} />
        <text x={recX + 16} y={gipY - 4} fill="var(--color-ink, #14110F)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          GIPR
        </text>
        <text x={recX + 16} y={gipY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="12">
          Antagonist · receptor blocked
        </text>
      </g>
    </svg>
  );
}

/** Cagrilintide: two separate peptides, each holding its own axis. Cagrilintide
 *  (blue, amylin) is drawn above semaglutide (accent, GLP-1); their signals
 *  converge on a shared "satiety" node on the right. The point is stacking —
 *  two distinct pathways run in parallel, two pens, one regimen (CagriSema). */
function CagrilintideStackedAxes(): ReactNode {
  const pepX = 96;
  const cagY = 100;
  const semY = 200;
  const recX = 300;
  const outX = 462;
  const outY = 150;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Cagrilintide and semaglutide are two separate peptides: cagrilintide engages the amylin receptor while semaglutide engages the GLP-1 receptor, and their signals converge on a shared satiety outcome — the additive stacking that defines the CagriSema combination"
    >
      {/* cagrilintide → AMYR */}
      <path
        d={`M ${pepX + 52} ${cagY} C ${pepX + 100} ${cagY}, ${recX - 40} ${cagY}, ${recX + 4} ${cagY}`}
        fill="none"
        stroke={ink("receptor", "metabolic")}
        strokeOpacity="0.55"
        strokeWidth="var(--plot-stroke, 2)"
      />

      {/* semaglutide → GLP-1R */}
      <path
        d={`M ${pepX + 52} ${semY} C ${pepX + 100} ${semY}, ${recX - 40} ${semY}, ${recX + 4} ${semY}`}
        fill="none"
        stroke="var(--accent, #033D3D)"
        strokeOpacity="0.55"
        strokeWidth="var(--plot-stroke, 2)"
      />

      {/* each receptor → shared satiety node (amber: the convergent outcome) */}
      {[cagY, semY].map((y) => (
        <g key={`conv-${y}`}>
          <path
            d={`M ${recX + 132} ${y} C ${recX + 170} ${y}, ${outX - 30} ${outY}, ${outX - 6} ${outY}`}
            fill="none"
            stroke="var(--accent-amber, #B77805)"
            strokeOpacity="0.5"
            strokeWidth="var(--plot-stroke, 2)"
          />
          <circle cx={outX - 6} cy={outY} r="3" fill="var(--accent-amber, #B77805)" />
        </g>
      ))}

      {/* cagrilintide peptide */}
      <g>
        <circle
          cx={pepX}
          cy={cagY}
          r="46"
          fill="color-mix(in srgb, var(--accent-blue, #033D3D) 12%, transparent)"
          stroke={ink("receptor", "metabolic")}
          strokeOpacity="0.65"
          strokeWidth="var(--plot-stroke, 2)"
        />
        <text x={pepX} y={cagY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Cagrilintide
        </text>
        <text x={pepX} y={cagY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="10">
          weekly
        </text>
      </g>

      {/* semaglutide peptide */}
      <g>
        <circle
          cx={pepX}
          cy={semY}
          r="46"
          fill="color-mix(in srgb, var(--accent, #033D3D) 12%, transparent)"
          stroke="var(--accent, #033D3D)"
          strokeOpacity="0.65"
          strokeWidth="var(--plot-stroke, 2)"
        />
        <text x={pepX} y={semY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Semaglutide
        </text>
        <text x={pepX} y={semY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="10">
          weekly
        </text>
      </g>

      {/* amylin receptor chip */}
      <g>
        <ReceptorFrame x={recX} y={cagY - 22} width={132} height={44} />
        <text x={recX + 14} y={cagY - 1} fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          AMYR
        </text>
        <text x={recX + 14} y={cagY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
          amylin axis
        </text>
      </g>

      {/* GLP-1 receptor chip */}
      <g>
        <ReceptorFrame x={recX} y={semY - 22} width={132} height={44} />
        <text x={recX + 14} y={semY - 1} fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          GLP-1R
        </text>
        <text x={recX + 14} y={semY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
          incretin axis
        </text>
      </g>

      {/* shared satiety outcome node */}
      <g>
        <rect x={outX} y={outY - 26} width={152} height={52} rx={12} fill="var(--panel, #F7F3EB)" stroke="var(--accent-amber, #B77805)" strokeOpacity="0.5" strokeWidth="var(--stroke-fine, 1.5)" />
        <text x={outX + 14} y={outY - 3} fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Satiety
        </text>
        <text x={outX + 14} y={outY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
          additive (CagriSema)
        </text>
      </g>
    </svg>
  );
}

/** Exenatide: the durability story drawn as an enzyme encounter. Two peptides —
 *  native GLP-1 and exendin-4 — approach DPP-4's scissors. The native peptide
 *  is drawn severed (short segments, broken arm); exendin-4 passes through
 *  intact to the GLP-1R. The figure is why the class exists. */
function ExenatideScissorproof(): ReactNode {
  const enzX = 330;
  const glpY = 100;
  const exeY = 200;
  const recX = 500;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Native GLP-1 and exendin-4 both approach the clearing enzyme DPP-4: the native peptide is cut in two and its signal dies, while exendin-4 — the Gila monster peptide exenatide copies — passes through intact and reaches the GLP-1 receptor"
    >
      {/* native GLP-1 arm — severed at the enzyme */}
      <path
        d={`M 150 ${glpY} C 210 ${glpY}, ${enzX - 50} ${glpY}, ${enzX - 12} ${glpY}`}
        fill="none"
        stroke="var(--color-ink, #14110F)"
        strokeOpacity="0.35"
        strokeWidth="var(--plot-stroke, 2)"
      />
      <path
        d={`M ${enzX + 14} ${glpY - 5} l 14 -9 M ${enzX + 14} ${glpY + 5} l 18 7`}
        fill="none"
        stroke="var(--color-ink, #14110F)"
        strokeOpacity="0.2"
        strokeWidth="var(--plot-stroke, 2)"
        strokeLinecap="round"
      />
      {/* severed label */}
      <text x={enzX + 44} y={glpY + 4} fill="var(--color-ink, #14110F)" fillOpacity="0.35" fontSize="11">
        cut · gone in minutes
      </text>

      {/* exendin-4 arm — passes through, intact */}
      <path
        d={`M 150 ${exeY} C 230 ${exeY}, ${recX - 60} ${exeY}, ${recX + 4} ${exeY}`}
        fill="none"
        stroke="var(--accent, #033D3D)"
        strokeOpacity="0.55"
        strokeWidth="var(--plot-stroke, 2)"
      />

      {/* the two peptides */}
      <g>
        <circle cx={96} cy={glpY} r="44" fill="none" stroke="var(--color-ink, #14110F)" strokeOpacity="0.3" strokeWidth="var(--plot-stroke, 2)" />
        <text x={96} y={glpY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.45" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          GLP-1
        </text>
        <text x={96} y={glpY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.35" fontSize="10">
          native · ~2 min
        </text>
      </g>
      <g>
        <circle cx={96} cy={exeY} r="44" fill="color-mix(in srgb, var(--accent, #033D3D) 12%, transparent)" stroke="var(--accent, #033D3D)" strokeOpacity="0.65" strokeWidth="var(--plot-stroke, 2)" />
        <text x={96} y={exeY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Exendin-4
        </text>
        <text x={96} y={exeY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="10">
          Gila monster
        </text>
      </g>

      {/* DPP-4 scissors */}
      <g>
        <circle cx={enzX} cy={exeY} r="16" fill="var(--panel, #F7F3EB)" stroke="var(--accent-amber, #B77805)" strokeOpacity="0.6" strokeWidth="var(--stroke-fine, 1.5)" />
        <path
          d={`M ${enzX - 6} ${exeY - 6} l 12 12 M ${enzX + 6} ${exeY - 6} l -12 12`}
          stroke="var(--accent-amber, #B77805)"
          strokeOpacity="0.6"
          strokeWidth="var(--stroke-fine, 1.5)"
          strokeLinecap="round"
        />
        <text x={enzX} y={exeY + 34} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">
          DPP-4
        </text>
        <text x={enzX} y={exeY + 49} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.4" fontSize="10">
          cannot cut exendin-4
        </text>
      </g>

      {/* the live receptor */}
      <g>
        <ReceptorFrame x={recX} y={exeY - 26} width={120} height={52} />
        <text x={recX + 14} y={exeY - 3} fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          GLP-1R
        </text>
        <text x={recX + 14} y={exeY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
          fully activated
        </text>
      </g>
    </svg>
  );
}

/** Liraglutide: the durability ladder. Three steps — native GLP-1 at minutes,
 *  liraglutide at hours, semaglutide at a week — drawn as an ascending
 *  staircase, with the middle step lit: liraglutide is the rung the weekly
 *  analogs climbed past, but the rung that proved the climb was possible. */
function LiraglutideDurabilityLadder(): ReactNode {
  const steps = [
    {
      label: "GLP-1",
      note: "native · ~2 min",
      y: 232,
      h: 30,
      lit: false,
    },
    {
      label: "Liraglutide",
      note: "once daily · ~13 h",
      y: 176,
      h: 86,
      lit: true,
    },
    {
      label: "Semaglutide",
      note: "once weekly · ~7 days",
      y: 120,
      h: 142,
      lit: false,
    },
  ];
  const stepW = 168;
  const gap = 24;
  const x0 = 24;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="A three-step durability ladder for the GLP-1 class: native GLP-1 lasts about two minutes, liraglutide — the lit middle step — stretches it to a thirteen-hour once-daily drug, and semaglutide extends the same playbook to a once-weekly half-life"
    >
      {/* ascending connector */}
      <path
        d={`M ${x0 + stepW} ${steps[0].y + 15} L ${x0 + stepW + gap} ${steps[1].y + 15} L ${x0 + 2 * stepW + gap} ${steps[1].y + 15} L ${x0 + 2 * stepW + 2 * gap} ${steps[2].y + 15}`}
        fill="none"
        stroke="var(--color-ink, #14110F)"
        strokeOpacity="0.2"
        strokeWidth="var(--plot-stroke, 2)"

      />

      {steps.map((s, i) => {
        const x = x0 + i * (stepW + gap);
        const stroke = s.lit ? "var(--accent, #033D3D)" : "var(--color-ink, #14110F)";
        return (
          <g key={s.label}>
            <rect
              x={x}
              y={s.y}
              width={stepW}
              height={s.h}
              rx={10}
              fill={s.lit ? "color-mix(in srgb, var(--accent, #033D3D) 10%, transparent)" : "var(--panel, #F7F3EB)"}
              stroke={stroke}
              strokeOpacity={s.lit ? 0.65 : 0.25}
              strokeWidth={s.lit ? 2 : 1.5}
            />
            <text
              x={x + 16}
              y={s.y + 24}
              fill="var(--color-ink, #14110F)"
              fillOpacity={s.lit ? 1 : 0.55}
              fontSize="14"
              fontWeight="600"
              fontFamily="var(--font-space-grotesk), sans-serif"
            >
              {s.label}
            </text>
            <text x={x + 16} y={s.y + 42} fill="var(--color-ink, #14110F)" fillOpacity={s.lit ? 0.6 : 0.4} fontSize="11">
              {s.note}
            </text>
          </g>
        );
      })}

      {/* the lit step's annotation */}
      <text x={x0 + stepW + gap + 16} y={steps[1].y - 12} fill="var(--accent, #033D3D)" fillOpacity="0.85" fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
        first human-sequence analog
      </text>
    </svg>
  );
}

/** Pramlintide: the fibril edit. Top: native human amylin as a chain that
 *  tangles into fibrils (drawn as a knotted scribble ending in a stuck arrow).
 *  Bottom: the same chain with three proline marks — straightened, flowing
 *  cleanly to the amylin receptor. Three edits turn an undruggable hormone
 *  into the first amylin drug. */
function PramlintideFibrilEdit(): ReactNode {
  const natY = 90;
  const praY = 210;
  const recX = 520;

  return (
    <svg
      viewBox="0 0 640 300"
      className="w-full"
      role="img"
      aria-label="Native human amylin tangles into fibrils and cannot be formulated as a drug, while pramlintide — the same peptide carrying three proline substitutions, borrowed from rodent amylin — stays straight and reaches the amylin receptor"
    >
      {/* native amylin — the tangle */}
      <g>
        <circle cx={88} cy={natY} r="42" fill="none" stroke="var(--color-ink, #14110F)" strokeOpacity="0.3" strokeWidth="var(--plot-stroke, 2)" />
        <text x={88} y={natY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.45" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Amylin
        </text>
        <text x={88} y={natY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.35" fontSize="10">
          native · fibrils
        </text>
      </g>
      {/* the knot — a scribble where the signal dies */}
      <path
        d={`M 140 ${natY} q 20 -24 34 0 q 14 22 30 0 q 12 -20 28 2 q 12 18 26 -2`}
        fill="none"
        stroke="var(--color-ink, #14110F)"
        strokeOpacity="0.3"
        strokeWidth="var(--plot-stroke, 2)"
        strokeLinecap="round"
      />
      <text x={200} y={natY + 34} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.35" fontSize="11">
        aggregates in the vial
      </text>

      {/* pramlintide — straight through */}
      <g>
        <circle cx={88} cy={praY} r="42" fill="color-mix(in srgb, var(--accent-blue, #033D3D) 12%, transparent)" stroke={ink("receptor", "metabolic")} strokeOpacity="0.65" strokeWidth="var(--plot-stroke, 2)" />
        <text x={88} y={praY - 4} textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Pramlintide
        </text>
        <text x={88} y={praY + 14} textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="10">
          3× proline
        </text>
      </g>
      {/* straight arm with three proline tick-marks */}
      <path
        d={`M 140 ${praY} C 260 ${praY}, ${recX - 60} ${praY}, ${recX + 4} ${praY}`}
        fill="none"
        stroke={ink("receptor", "metabolic")}
        strokeOpacity="0.55"
        strokeWidth="var(--plot-stroke, 2)"
      />
      {[220, 290, 360].map((x) => (
        <line
          key={x}
          x1={x}
          y1={praY - 9}
          x2={x}
          y2={praY + 9}
          stroke="var(--accent-amber, #B77805)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}
      <text x={290} y={praY + 30} textAnchor="middle" fill="var(--accent-amber, #B77805)" fillOpacity="0.85" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">
        three prolines, borrowed from the rat
      </text>

      {/* amylin receptor */}
      <g>
        <ReceptorFrame x={recX} y={praY - 26} width={100} height={52} />
        <text x={recX + 14} y={praY - 3} fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          AMYR
        </text>
        <text x={recX + 14} y={praY + 15} fill="var(--color-ink, #14110F)" fillOpacity="0.55" fontSize="11">
          druggable
        </text>
      </g>
    </svg>
  );
}

/** Apelin: one receptor, output up and pressure down, with elabela as the second ligand. */
function ApelinTwoDirections(): ReactNode {
  return (
    <svg viewBox="0 0 640 280" className="w-full" role="img" aria-label="Apelin and elabela both reach the apelin receptor. From the receptor, one arrow rises to higher cardiac output and one arrow falls to lower blood pressure.">
      <text x="150" y="36" textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="12" fontFamily="var(--font-space-grotesk), sans-serif">two ligands</text>
      <rect x="36" y="52" width="228" height="48" rx="12" fill="color-mix(in srgb, var(--accent-teal, #033D3D) 14%, transparent)" stroke="var(--accent-teal, #033D3D)" strokeOpacity="0.65" />
      <text x="150" y="82" textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Apelin</text>
      <rect x="36" y="112" width="228" height="48" rx="12" fill="var(--panel, #F7F3EB)" stroke="var(--color-ink, #14110F)" strokeOpacity="0.2" />
      <text x="150" y="142" textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Elabela</text>
      <path d="M264 76 H300 V140 H264" fill="none" stroke="var(--accent-teal, #033D3D)" strokeOpacity="0.55" strokeWidth="1.6" />
      <path d="M300 108 H338" fill="none" stroke="var(--accent-teal, #033D3D)" strokeWidth="1.8" />
      <path d="M338 108 l -7 -4 v 8 z" fill="var(--accent-teal, #033D3D)" />
      <ReceptorFrame x={334} y={94} width={116} height={88} />
      <text x="392" y="136" textAnchor="middle" fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">APJ</text>
      <text x="392" y="154" textAnchor="middle" fill="var(--color-ink, #14110F)" fillOpacity="0.5" fontSize="11">one receptor</text>
      <path d="M444 118 C 490 90, 500 70, 520 62" fill="none" stroke="var(--accent-teal, #033D3D)" strokeWidth="var(--plot-stroke, 2)" />
      <path d="M520 62 l -9 2 4 8 z" fill="var(--accent-teal, #033D3D)" />
      <path d="M444 162 C 490 190, 500 214, 520 222" fill="none" stroke={ink("receptor", "metabolic")} strokeWidth="var(--plot-stroke, 2)" />
      <path d="M520 222 l -9 -2 4 -8 z" fill="var(--accent-blue, #033D3D)" />
      <text x="534" y="66" fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Output rises</text>
      <text x="534" y="228" fill="var(--color-ink, #14110F)" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Pressure falls</text>
    </svg>
  );
}

const FIGURES: Record<string, HormoneFigure> = {
  semaglutide: {
    alt: "Semaglutide's single peptide signalling through one incretin receptor",
    caption: (
      <>
        One peptide, one receptor — the single note. Everything else on this
        page is engineering to make that note <em>last</em>: the GIP and
        glucagon slots stay empty until the co-agonists arrive.
      </>
    ),
    svg: <AgonistArms name="Semaglutide" arms={[
        { receptor: "GLP-1R", effect: "Satiety · insulin" },
      ]}
      description="Semaglutide is a single acylated peptide signalling through one receptor, the GLP-1 receptor — the single incretin note that tirzepatide and retatrutide later build into a chord"
      note="Tirzepatide adds GIPR. Retatrutide also adds GCGR." />,
  },
  retatrutide: {
    alt: "Retatrutide's single peptide signalling through three receptors",
    caption: (
      <>
        Retatrutide activates GLP-1R, GIPR, and GCGR. Each branch is labeled with a selected physiological effect of that receptor. Branch width carries no potency information.
      </>
    ),
    plate: {
      pair: "metabolic",
      credit: (
        <>
          Receptor agonism: <a href="https://pubmed.ncbi.nlm.nih.gov/35985340/">Cell Metab 2022, PMID 35985340</a>.
          Branch labels summarize each receptor’s established physiology, not effects measured for retatrutide.
        </>
      ),
      textVersion: (
        <>
          <p>Schematic. One retatrutide peptide connects to three receptors with branches of equal weight.</p>
          <ul>{RETATRUTIDE_ARMS.map((a) => <li key={a.receptor}>{a.receptor}: {a.effect}.</li>)}</ul>
          <p>Branch width does not show potency. The developing group studied food intake and energy expenditure in animals.</p>
        </>
      ),
    },
    compact: (
      <div>
        <p className="text-sm font-semibold">Retatrutide activates three receptors</p>
        <dl className="mt-3 grid gap-3">
          {RETATRUTIDE_ARMS.map(({ receptor, effect }) => (
            <div key={receptor} className="pl-3">
              <dt className="font-semibold">
                <svg width="120" height="26" role="img" aria-label={receptor}>
                  <RelayNode kind="receptor" pair="metabolic" x={17} y={13} label={receptor} />
                </svg>
              </dt>
              <dd className="text-sm text-secondary">{effect}</dd>
            </div>
          ))}
        </dl>
      </div>
    ),
    svg: <AgonistArms name="Retatrutide" arms={RETATRUTIDE_ARMS}
      description="Retatrutide is a single acylated peptide whose signal fans out to three receptors — GLP-1R, GIPR and the glucagon receptor — each labeled with a selected physiological effect" />,
  },
  tirzepatide: {
    alt: "Tirzepatide's single peptide signalling through two incretin receptors",
    caption: (
      <>
        One peptide, two receptor arms — the incretin chord. The glucagon slot
        sits empty by design; playing that third note is exactly the step{" "}
        retatrutide takes.
      </>
    ),
    svg: <AgonistArms name="Tirzepatide" arms={[
        { receptor: "GLP-1R", effect: "Satiety · insulin" },
        { receptor: "GIPR", effect: "Insulin · adipose" },
      ]}
      description="Tirzepatide is a single acylated peptide whose signal fans out to two incretin receptors — GLP-1R and GIPR — the dual-agonist chord that retatrutide later extends with a third receptor"
      note="GCGR is not engaged." />,
  },
  survodutide: {
    alt: "Survodutide's single peptide signalling through the GLP-1 and glucagon receptors, with the GIP arm left unplayed",
    caption: (
      <>
        The same two-arm shape as tirzepatide, one arm swapped. Survodutide skips GIPR. Its glucagon arm reaches the{" "}
        <em>liver</em> — the energy-expenditure and hepatic-fat lever that makes
        this a dual agonist aimed as much at MASH as at the scale.
      </>
    ),
    svg: <AgonistArms name="Survodutide" arms={[
        { receptor: "GLP-1R", effect: "Satiety · insulin" },
        { receptor: "GCGR", effect: "Energy expenditure · liver fat" },
      ]}
      description="Survodutide is a single acylated peptide signalling through two receptors — the GLP-1 receptor and the glucagon receptor — pairing appetite and insulin with an energy-expenditure and hepatic-fat arm, rather than the second incretin GIP that tirzepatide adds"
      note="GIPR is not engaged." />,
  },
  brenipatide: {
    alt: "Brenipatide agonizing GLP-1R and GIPR with the signal routed to the brain's reward circuitry",
    caption: (
      <>
        The same two receptors tirzepatide plays — but read the arrows to the
        right. The signal is pointed at the brain&rsquo;s reward circuitry, not
        the pancreas and fat; the bet is that an incretin duo can quiet{" "}
        <em>craving</em>, not just appetite.
      </>
    ),
    svg: <BrenipatideRewardArm />,
  },
  "maridebart-cafraglutide": {
    alt: "Maridebart cafraglutide's antibody conjugate agonizing GLP-1R while blocking GIPR",
    caption: (
      <>
        The same two arms as tirzepatide, one of them inverted. GLP-1R is
        switched <em>on</em>; the GIP arm reaches its receptor only to switch it{" "}
        <em>off</em>. That both directions on the same receptor reduce weight is
        the paradox the design leans into.
      </>
    ),
    svg: <MaridebartInvertedArm />,
  },
  cagrilintide: {
    alt: "Cagrilintide and semaglutide as two separate peptides each engaging its own receptor — the CagriSema stacking of an amylin axis onto a GLP-1 axis",
    caption: (
      <>
        Two molecules, two receptors, one regimen. Cagrilintide holds the
        amylin note; semaglutide holds the GLP-1 note. CagriSema is the bet
        that the two satiety signals <em>stack</em> — the combination amycretin
        later tries to write as a single peptide.
      </>
    ),
    svg: <CagrilintideStackedAxes />,
  },
  amycretin: {
    alt: "Amycretin's single peptide engaging both the GLP-1 receptor and the amylin receptor — the unimolecular collapse of the CagriSema stack",
    caption: (
      <>
        One peptide, two receptor arms — the same pair CagriSema plays with
        two separate molecules. Amycretin is the <em>unimolecular</em> bet,
        with an oral form chasing convenience alongside the injection.
      </>
    ),
    svg: <AgonistArms name="Amycretin" arms={[
        { receptor: "GLP-1R", effect: "Satiety · insulin" },
        { receptor: "AMYR", effect: "Satiety · gastric" },
      ]}
      description="Amycretin is a single peptide whose signal fans out to two receptors — the GLP-1 receptor and the amylin receptor — the same two satiety pathways CagriSema stacks with two separate molecules, collapsed into one" />,
  },
  exenatide: {
    alt: "Exendin-4 passing DPP-4 intact while native GLP-1 is cut — the natural enzyme resistance that made long-acting GLP-1 therapy possible",
    caption: (
      <>
        Same receptor, different fate at the enzyme. DPP-4 severs native
        GLP-1 in minutes; the Gila monster&rsquo;s exendin-4 slips through{" "}
        <em>uncut</em> — the natural durability the whole weekly-injection
        class was reverse-engineered from.
      </>
    ),
    svg: <ExenatideScissorproof />,
  },
  liraglutide: {
    alt: "The GLP-1 durability ladder: native GLP-1 at minutes, liraglutide as the lit middle rung at once-daily, semaglutide at once-weekly",
    caption: (
      <>
        The durability ladder. Liraglutide is the lit middle rung — the first
        analog to stretch GLP-1 from minutes into a day while keeping the
        hormone&rsquo;s own face. Semaglutide climbed the same ladder to a week
        and left the daily pen behind.
      </>
    ),
    svg: <LiraglutideDurabilityLadder />,
  },
  apelin: {
    alt: "Apelin and elabela converging on one receptor, which raises cardiac output and lowers blood pressure",
    caption: (
      <>
        Two ligands, one receiver. Apelin is the peptide in the blood; elabela
        is the second endogenous agonist, and the one the embryo uses to build
        the heart. From APJ the instruction splits: a stronger beat, a lower pressure.
      </>
    ),
    svg: <ApelinTwoDirections />,
  },
  elabela: {
    alt: "Elabela joining apelin at the apelin receptor, with the same split into higher output and lower pressure",
    caption: (
      <>
        Elabela does not look like apelin and still docks the same receptor.
        The developmental job is its own. The adult hemodynamic job — output
        up, pressure down — is the one it shares.
      </>
    ),
    svg: <ApelinTwoDirections />,
  },
  pramlintide: {
    alt: "Native amylin tangling into fibrils versus pramlintide — the same peptide with three proline edits — flowing straight to the amylin receptor",
    caption: (
      <>
        Same hormone, three edits. Native amylin tangles into fibrils and dies
        in the vial; three prolines, borrowed from the rat, straighten it into
        the first amylin drug — the proof of concept the whole amylin
        renaissance is built on.
      </>
    ),
    svg: <PramlintideFibrilEdit />,
  },
};

export function hormoneFigure(slug: string): HormoneFigure | undefined {
  return FIGURES[slug];
}
