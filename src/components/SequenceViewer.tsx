"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState, type KeyboardEvent } from "react";
import type { PeptideSequence } from "@/lib/sequences";
import { FigureCredit, FigureText, ScaleBar } from "@/components/figure/FigureChrome";

const CELL = 26;

export function SequenceViewer({
  seq,
  disabled = false,
  halfLifeMin,
  halfLife,
}: {
  seq: PeptideSequence;
  disabled?: boolean;
  halfLifeMin?: number;
  halfLife?: string;
}) {
  const [description, setDescription] = useState("");
  const [positions, setPositions] = useState<Record<string, number>>({});
  const [hours, setHours] = useState(halfLifeMin ? Math.min(halfLifeMin / 60, 24) : 1);
  const chains = seq.chains ?? [{ id: undefined, name: "", residues: seq.residues ?? "" }];

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 };
    if (!Object.hasOwn(next, event.key)) return;
    event.preventDefault();
    buttons[Math.max(0, Math.min(buttons.length - 1, next[event.key as keyof typeof next]))].focus();
  }

  if (!chains.some(chain => chain.residues.length)) {
    return <p data-sequence-empty>No sequence is documented for this form. Check the linked reference record.</p>;
  }

  const span = halfLifeMin ? Math.max(halfLifeMin / 60, 1) * 4 : 24;
  const fraction = halfLifeMin ? 0.5 ** ((hours * 60) / halfLifeMin) : null;

  return (
    <div>
      <p className="font-semibold">{seq.form}</p>
      {chains.map(chain => {
        const key = chain.id ?? "single";
        const brackets = seq.marks.flatMap(mark => {
          if (mark.chain && mark.chain !== chain.id) return [];
          const pair = Array.isArray(mark.at) ? mark.at : null;
          if (!pair) return [];
          return [{ label: mark.label, from: pair[0], to: pair[1] }];
        });
        const width = chain.residues.length * CELL;
        return <div key={key} className="residue-ladder">
          {chain.name && <p className="figure-note">{chain.name}</p>}
          <noscript>
            <style>{".residue-strip, .residue-instructions, .residue-brackets { display: none; }"}</style>
            <p className="break-all font-mono">{chain.residues}</p>
          </noscript>
          {brackets.length > 0 && (
            <svg className="residue-brackets" width={width} height="18" viewBox={`0 0 ${width} 18`} aria-hidden>
              {brackets.map(b => {
                const x1 = (b.from - 1) * CELL + 4;
                const x2 = b.to * CELL - 6;
                const mid = (x1 + x2) / 2;
                return (
                  <g key={b.label}>
                    <path className="annotation-bracket" d={`M${x1} 16 V8 H${x2} V16`} />
                    <text x={mid} y="7" textAnchor="middle" fontSize="8" fill="currentColor">{b.label}</text>
                  </g>
                );
              })}
            </svg>
          )}
          <div className="residue-strip" role="group" aria-label={chain.name || "Amino acid sequence"} onKeyDown={navigate} style={{ width }}>
            {Array.from(chain.residues, (aa, i) => {
              const pos = i + 1;
              const hits = seq.marks.filter(m =>
                (m.chain === chain.id && [m.at].flat().includes(pos)) ||
                (m.to?.at === pos && m.to.chain === chain.id));
              const label = [chain.name, aa + pos, ...hits.map(m => m.label)].filter(Boolean).join(" · ");
              function inspect() {
                setPositions(previous => ({ ...previous, [key]: i }));
                setDescription([label, ...hits.map(m => m.detail)].join(". "));
              }
              return <button key={pos} type="button" disabled={disabled} aria-label={label} title={label}
                data-marked={hits.length > 0} tabIndex={(positions[key] ?? 0) === i ? 0 : -1}
                onFocus={inspect} onClick={inspect}>{aa}</button>;
            })}
          </div>
        </div>;
      })}
      <p className="figure-note residue-instructions" aria-live="polite">{description || "Use the arrow keys to inspect residues, or Home and End to reach either end."}</p>
      <div className="figure-well mt-3 p-2">
        <svg className="decay-plot" viewBox="0 0 320 120" role="img" aria-label="Plasma fraction remaining versus time">
          <path d="M32 8 V100 H308" fill="none" stroke="currentColor" strokeWidth="1" />
          {Array.from({ length: 4 }, (_, i) => {
            const y = 100 - i * 23;
            return <path key={i} d={`M32 ${y} H308`} fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />;
          })}
          {fraction !== null && (
            <path
              d={Array.from({ length: 64 }, (_, i) => {
                const t = (i / 63) * span;
                const y = 100 - 92 * (0.5 ** ((t * 60) / halfLifeMin!));
                const x = 32 + (i / 63) * 276;
                return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
              }).join("")}
              fill="none"
              stroke="var(--sequence-decay, #805721)"
              className="ligand-stroke"
              strokeWidth="1.5"
            />
          )}
          {fraction !== null && (
            <circle
              className="ligand-stroke"
              cx={32 + (hours / span) * 276}
              cy={100 - 92 * fraction}
              r="3"
              fill="var(--sequence-decay, #805721)"
            />
          )}
          <text x="4" y="16" fontSize="9" fill="currentColor">1</text>
          <text x="4" y="104" fontSize="9" fill="currentColor">0</text>
        </svg>
        <ScaleBar label={halfLifeMin ? "model time, hours" : "not to scale"} />
        {halfLifeMin ? (
          <label className="numeral text-xs">
            Hours
            <input
              className="ml-2 w-40 align-middle"
              type="range"
              min={0}
              max={span}
              step={span / 40}
              value={hours}
              onChange={(event) => setHours(Number(event.target.value))}
            />
            <span> {hours.toFixed(1)} h · {(fraction! * 100).toFixed(0)}% remaining</span>
          </label>
        ) : (
          <p className="figure-credit">Half-life is not cataloged for this form, so the decay curve is omitted.</p>
        )}
        <FigureCredit>
          {halfLife ? `Catalog half-life ${halfLife}. ` : ""}
          Single-compartment exponential. {seq.source}
        </FigureCredit>
        <FigureText>
          <p>
            {seq.form}. Residues {chains.map(c => c.residues).join(" / ")}.
            {halfLifeMin ? ` At ${hours.toFixed(1)} hours the model retains ${(fraction! * 100).toFixed(0)} percent, using t½ ${halfLife ?? `${halfLifeMin} min`}.` : " No half-life is attached."}
          </p>
        </FigureText>
      </div>
      {seq.marks.length > 0 && <details className="figure-note">
        <summary>All sequence annotations</summary>
        <ul>{seq.marks.map((mark, index) =>
          <li key={index}><strong>{mark.label}</strong> · {mark.detail}</li>)}</ul>
      </details>}
    </div>
  );
}

SequenceViewer.states = controlStates(".residue-strip button", "[data-sequence-empty]");
