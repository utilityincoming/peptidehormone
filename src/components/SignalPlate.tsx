import { MechanismEvidence } from "./MechanismEvidence";
import type { Hormone } from "@/lib/hormones";
import { sequenceFor } from "@/lib/sequences";
import { SequenceDisclosure } from "./SequenceDisclosure";
import { SequenceAnchor } from "./SequenceAnchor";

export function SignalPlate({ hormone: h }: { hormone: Hormone }) {
  const seq = sequenceFor(h.slug);
  return <figure className="signal-plate" data-origin={h.type}>
    <figcaption className="font-display text-lg font-semibold">Sequence to signal</figcaption>
    <SequenceAnchor hormone={h} />
    {seq && <SequenceDisclosure key={seq.slug} seq={seq} halfLifeMin={h.halfLifeMin} halfLife={h.halfLife} />}
    {seq && <p className="figure-note mt-1">{seq.sourceUrl ? <a className="underline" href={seq.sourceUrl}>{seq.source}</a> : seq.source}</p>}
    <dl className="signal-stages">
      {!/^No established receptor/i.test(h.receptor) && <div><dt>Receptor or target</dt><dd>{h.receptor}</dd></div>}
      <div><dt>Signaling context</dt><dd>{h.mechanism}</dd></div>
    </dl>
    <MechanismEvidence hormone={h} />
    <details className="figure-note"><summary>What is shown and omitted</summary>
      <p>Solid rails span the cataloged chains. Ticks locate curated features within each chain. Dashed panels summarize the monograph. Binding geometry, contact residues and relative receptor potency are omitted from this schematic.</p>
      {h.slug !== "oxytocin" && h.slug !== "retatrutide" && <p>No experimental backbone trace is displayed for this molecule.</p>}
    </details>
  </figure>;
}
