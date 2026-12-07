"use client";

import { controlStates } from "@/lib/interaction-states";
import { useState, type KeyboardEvent } from "react";
import type { PeptideSequence } from "@/lib/sequences";

export function SequenceViewer({ seq, disabled = false }: { seq: PeptideSequence; disabled?: boolean }) {
  const [description, setDescription] = useState("");
  const [positions, setPositions] = useState<Record<string, number>>({});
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
  return (
    <div>
      <p className="font-semibold">{seq.form}</p>
      {chains.map(chain => {
        const key = chain.id ?? "single";
        return <div key={key}>
          {chain.name && <p className="figure-note">{chain.name}</p>}
          <noscript>
            <style>{".residue-strip, .residue-instructions { display: none; }"}</style>
            <p className="break-all font-mono">{chain.residues}</p>
          </noscript>
          <div className="residue-strip" role="group" aria-label={chain.name || "Amino acid sequence"} onKeyDown={navigate}>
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
      {seq.marks.length > 0 && <details className="figure-note">
        <summary>All sequence annotations</summary>
        <ul>{seq.marks.map((mark, index) =>
          <li key={index}><strong>{mark.label}</strong> · {mark.detail}</li>)}</ul>
      </details>}
    </div>
  );
}

SequenceViewer.states = controlStates(".residue-strip button", "[data-sequence-empty]");
