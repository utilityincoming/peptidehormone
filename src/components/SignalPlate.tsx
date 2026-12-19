import { MechanismEvidence } from "./MechanismEvidence";
import type { Hormone } from "@/lib/hormones";
import { sequenceFor } from "@/lib/sequences";
import { SequenceDisclosure } from "./SequenceDisclosure";
import { SequenceAnchor } from "./SequenceAnchor";
import { FigurePlate } from "./figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";

export function SignalPlate({ hormone: h, plate }: { hormone: Hormone; plate?: { n: string } }) {
  const seq = sequenceFor(h.slug);
  if (plate && seq) {
    const hasReceptor = !/^No established receptor/i.test(h.receptor);
    const residues = seq.residues ?? seq.chains?.map((c) => `${c.name}: ${c.residues}`).join("; ") ?? "";
    return <FigurePlate n={plate.n} id="sequence-to-signal" label="Sequence to signal" reference={seq.form}
      pair={inkPairForFamily(h.family)}
      caption={<>{h.name}’s cataloged chain, with curated chemical features marked along it, then the
        receptor it acts on and its signaling context. Rails and ticks are positional, not structural.</>}
      credit={seq.sourceUrl ? <a href={seq.sourceUrl}>{seq.source}</a> : seq.source}
      legend={[{ label: "Peptide chain and marked sites", role: "ligand" }, { label: "Receptor stage", role: "receptor" }, { label: "Signaling stage", role: "schematic" }]}
      textVersion={<>
        <p>{seq.form}. Sequence: {residues}.</p>
        {seq.marks.filter((m) => m.kind !== "terminus").length > 0 && <ul>{seq.marks.filter((m) => m.kind !== "terminus").map((m) =>
          <li key={m.label}>{m.label}: {m.detail}</li>)}</ul>}
        {hasReceptor && <p>Receptor or target: {h.receptor}.</p>}
        <p>Signaling context: {h.mechanism}</p>
        <p>Binding geometry, contact residues and relative receptor potency are omitted.</p>
      </>}>
      <SequenceAnchor hormone={h} />
      <SequenceDisclosure key={seq.slug} seq={seq} halfLifeMin={h.halfLifeMin} halfLife={h.halfLife} />
      <dl className="signal-stages">
        {hasReceptor && <div><dt>Receptor or target</dt><dd>{h.receptor}</dd></div>}
        <div><dt>Signaling context</dt><dd>{h.mechanism}</dd></div>
      </dl>
      <MechanismEvidence hormone={h} />
    </FigurePlate>;
  }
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
