import { MechanismEvidence } from "./MechanismEvidence";
import type { Hormone } from "@/lib/hormones";
import { sequenceFor } from "@/lib/sequences";
import { SequenceDisclosure } from "./SequenceDisclosure";
import { SequenceAnchor } from "./SequenceAnchor";
import { FigurePlate } from "./figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";

export function SignalPlate({ hormone: h, n }: { hormone: Hormone; n: string }) {
  const seq = sequenceFor(h.slug);
  const hasReceptor = !/^No established receptor/i.test(h.receptor);
  const residues = seq ? seq.residues ?? seq.chains?.map((c) => `${c.name}: ${c.residues}`).join("; ") ?? "" : "";
  const marks = seq ? seq.marks.filter((m) => m.kind !== "terminus") : [];
  return <FigurePlate n={n} id="sequence-to-signal" label="Sequence to signal" reference={seq?.form ?? "No cataloged chain"}
    pair={inkPairForFamily(h.family)}
    secondLine={h.slug === "oxytocin" ? "A disulfide joins residues one and six." : undefined}
    caption={h.slug === "oxytocin" ? "Oxytocin folds into a six-residue ring." : seq
      ? <>{h.name}’s cataloged chain, with curated chemical features marked along it, then the
        receptor it acts on and its signaling context. Rails and ticks are positional, not structural.</>
      : <>{h.name} has no single cataloged peptide chain to draw, so the plate starts at the receptor it acts on
        and its signaling context.</>}
    creditSubject={seq ? "Sequence" : undefined}
    credit={seq ? (seq.sourceUrl ? <a href={seq.sourceUrl}>{seq.source}</a> : seq.source) : <>The receptor and mechanism sources cited in this monograph.</>}
    legend={seq ? [{ label: "Peptide chain and marked sites", role: "ligand" }] : undefined}
    textVersion={<>
      {h.slug === "oxytocin" ? (
          <p>
            The nine residues of mature oxytocin are {residues}. Mature oxytocin is released from a larger precursor. Its
            Cys1–Cys6 disulfide constrains the ring, and Gly9 is amidated. The sequence strip is a chemical index, not
            a claim that unbound oxytocin is linear. Precursor processing is not pictured.
          </p>
      ) : seq ? <p>{seq.form}. Sequence: {residues}.</p> : <p>No single peptide chain is cataloged for {h.name}.</p>}
      {marks.length > 0 && <ul>{marks.map((m) => <li key={m.label}>{m.label}: {m.detail}</li>)}</ul>}
      {hasReceptor && <p>Receptor or target: {h.receptor}.</p>}
      <p>Signaling context: {h.mechanism}</p>
      <p>Binding geometry, contact residues and relative receptor potency are omitted.</p>
    </>}>
    <SequenceAnchor hormone={h} />
    {seq && <SequenceDisclosure key={seq.slug} seq={seq} halfLifeMin={h.halfLifeMin} halfLife={h.halfLife} />}
    <dl className="signal-stages">
      {hasReceptor && <div><dt>Receptor or target</dt><dd>{h.receptor}</dd></div>}
      <div><dt>Signaling context</dt><dd>{h.mechanism}</dd></div>
    </dl>
    <MechanismEvidence hormone={h} />
  </FigurePlate>;
}
