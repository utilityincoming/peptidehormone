"use client";

import { controlStates } from "@/lib/interaction-states";
import { useEffect, useRef, useState } from "react";
import { backboneFasta, registerFor, type PeptideSequence } from "@/lib/sequences";
import type { SequenceViewer } from "./SequenceViewer";

export function SequenceDisclosure({
  seq,
  disabled = false,
  compact = false,
  halfLifeMin,
  halfLife,
}: {
  seq: PeptideSequence;
  disabled?: boolean;
  compact?: boolean;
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
  const fasta = backboneFasta(seq);
  const start = registerFor(seq.slug)?.start ?? 1;
  return <details data-sequence-disclosure ref={disclosure} className="mt-2" onToggle={enhance}>
    <summary aria-disabled={disabled || undefined} onClick={disabled ? event => event.preventDefault() : undefined}>Inspect sequence and chemical features</summary>
    <p className="figure-note">{start === 7 ? "GLP-1 scaffold numbering starts at 7." : "Positions start at 1 on each chain."} Select a residue to inspect its annotations.</p>
    {Viewer ? <Viewer compact={compact} seq={seq} halfLifeMin={halfLifeMin} halfLife={halfLife} /> : <div>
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
    <p className="figure-note mt-3">{seq.sourceUrl ? <a href={seq.sourceUrl} className="underline">{seq.source}</a> : seq.source}</p>
    {fasta ? <>
      <a download={seq.slug+".fasta"} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(fasta)}
        className="inline-flex min-h-11 items-center text-accent underline">Download backbone FASTA</a>
      <p className="figure-note">Backbone letters only. Attachments, bridges and terminal chemistry are omitted.</p>
    </> : <p className="figure-note">FASTA withheld because standard letters omit residue or linkage chemistry. Check the annotations.</p>}
  </details>;
}

SequenceDisclosure.states = { ...controlStates("[data-sequence-disclosure] > summary", "[data-disclosure-empty]"), disabled: "[data-sequence-disclosure] > summary[aria-disabled=true]" };
