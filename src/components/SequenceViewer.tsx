"use client";

import { useState } from "react";
import type { PeptideSequence } from "@/lib/sequences";

export function SequenceViewer({ seq }: { seq: PeptideSequence }) {
  const [selected, setSelected] = useState({ id: "", description: "" });
  const chains = seq.chains ?? [{ id: undefined, name: "", residues: seq.residues ?? "" }];
  return (
    <div>
      <p className="font-semibold">{seq.form}</p>
      {chains.map(chain => (
        <div key={chain.id ?? "single"}>
          {chain.name && <p className="figure-note">{chain.name}</p>}
          <div className="residue-strip">
            {Array.from(chain.residues, (aa, i) => {
              const pos = i + 1;
              const hits = seq.marks.filter(m =>
                (m.chain === chain.id && [m.at].flat().includes(pos)) ||
                (m.to?.at === pos && m.to.chain === chain.id));
              if (!hits.length) return <span key={pos}>{aa}</span>;
              const id = `${chain.id ?? ""}-${pos}`;
              const label = `${chain.name} ${aa}${pos} · ${hits.map(m => m.label).join(", ")}`;
              const description = `${label}. ${hits.map(m => m.detail).join(" ")}`;
              return <button key={pos} type="button" title={label} aria-label={label} aria-pressed={selected.id === id}
                onClick={() => setSelected({ id, description })}>{aa}</button>;
            })}
          </div>
        </div>
      ))}
      {seq.marks.length > 0 && <>
        <p className="figure-note" aria-live="polite">{selected.description || "Select an outlined residue to inspect its annotation."}</p>
        <details className="figure-note">
          <summary>All sequence annotations</summary>
          <ul>{seq.marks.map((mark, index) =>
            <li key={index}><strong>{mark.label}</strong> · {mark.detail}</li>)}</ul>
        </details>
      </>}
    </div>
  );
}
