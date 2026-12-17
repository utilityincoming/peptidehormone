"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useRef, useState } from "react";
import type { PeptideSequence } from "@/lib/sequences";
import type { SequenceViewer } from "./SequenceViewer";

export function SequenceDisclosure({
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
  const disclosure = useRef<HTMLDetailsElement>(null);
  const [Viewer, setViewer] = useState<typeof SequenceViewer | null>(null);
  const chains = seq.chains ?? [{name: "", residues: seq.residues ?? ""}];

  function enhance() {
    if (disclosure.current?.open && !Viewer) {
      void import("./SequenceViewer").then(module => setViewer(() => module.SequenceViewer))
        .catch(() => { /* The native sequence and annotations remain readable. */ });
    }
  }
  // The reader may have opened the server-rendered disclosure before hydration.
  useEffect(() => {
    if (disclosure.current?.open) enhance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!chains.some(c => c.residues)) return <p data-disclosure-empty>No sequence is documented for this form. Check the source record.</p>;
  return <details data-sequence-disclosure ref={disclosure} className="mt-2" onToggle={enhance}>
    <summary aria-disabled={disabled || undefined} onClick={disabled ? event => event.preventDefault() : undefined}>Inspect sequence and chemical features</summary>
    {Viewer ? <Viewer seq={seq} halfLifeMin={halfLifeMin} halfLife={halfLife} /> : <div>
      <p className="font-semibold">{seq.form}</p>
      {chains.map((c, i) => <div key={i}>
        {c.name && <p className="figure-note">{c.name}</p>}
        <p className="break-all font-mono">{c.residues}</p>
      </div>)}
      {seq.marks.length > 0 && <details className="figure-note">
        <summary>All sequence annotations</summary>
        <ul>{seq.marks.map((mark, i) => <li key={i}><strong>{mark.label}</strong> · {mark.detail}</li>)}</ul>
      </details>}
    </div>}
  </details>;
}

SequenceDisclosure.states = { ...controlStates("[data-sequence-disclosure] > summary", "[data-disclosure-empty]"), disabled: "[data-sequence-disclosure] > summary[aria-disabled=true]" };
