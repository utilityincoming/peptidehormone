import { RECEPTORS } from "@/lib/receptor-actions";
import { comparisonMatrix, matrixText } from "@/lib/comparison-matrix";
import { ReceptorMatrix } from "./ReceptorMatrix";
import { FigurePlate } from "./figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";
import type { Hormone } from "@/lib/hormones";
import { SequenceDisclosure } from "./SequenceDisclosure";
import { sequenceFor, sequenceDifferences } from "@/lib/sequences";

export function MolecularComparison({ hormones, diffOnly = false, n }: { hormones: Hormone[]; diffOnly?: boolean; n: string }) {
  const reference = hormones[0];
  if (!reference || hormones.length < 2) return null;
  const base = sequenceFor(reference.slug);
  const names = hormones.map((h) => h.name).join(", ");
  const sequences = hormones.map(h => {
    const seq = sequenceFor(h.slug);
    const alignment = base && seq ? sequenceDifferences(base,seq) : null;
    const comparable = !!alignment;
    const lengths = base?.residues && seq?.residues
      ? `${reference.name} has ${base.residues.length} residues and ${h.name} has ${seq.residues.length} (difference: ${Math.abs(base.residues.length - seq.residues.length)}).`
      : "A complete pair of single-chain sequences is unavailable.";
    const summary = !seq ? "No verified sequence for this form. No alignment or FASTA available."
      : h === reference ? "Sequence reference" : alignment
      ? `${alignment.group.name} numbering · ${alignment.changes.join(" / ") || "Same one-letter backbone"}`
      : lengths + " No shared numbering register is documented for positional alignment.";
    return { h, seq, summary, comparable };
  });
  const matrix = comparisonMatrix(hormones, diffOnly);
  const aligned = sequences.slice(1).some(row => row.comparable);
  const heading = aligned ? "Sequence differences" : "Sequence lengths and forms";
  return <FigurePlate n={n} id="molecular-comparison" label="Receptor profile and sequence" pair={inkPairForFamily(reference.family)}
    caption={<>Which receptors {names} act on, and where their chains differ, position by position, when they share a numbering register.</>}
    credit={<>Catalog receptor records and the sequence sources listed under each form.</>}
    requiredTerms={["Direct receptor actions", heading, ...matrix.visible.map(row => RECEPTORS[row.id]), ...hormones.map(h => h.name)]}
    textVersion={<>
      <p>Direct receptor actions</p>
      <p className="whitespace-pre-line">{matrixText(matrix)}</p>
      <p>{heading}</p>
      {sequences.map(({ h, summary }) => <p key={h.slug}>{h.name}: {summary}</p>)}
    </>}>
    <ReceptorMatrix hormones={hormones} matrix={matrix} />
    <h3 className="sequence-heading">{heading}</h3>
    <div className="sequence-grid">
      {sequences.map(({ h, seq, summary }) => {
        return <div key={h.slug} className="sequence-record">
          <p className="font-semibold">{h.name}</p>
          <p className="figure-note mt-2">{summary}</p>
          {seq && <SequenceDisclosure seq={seq} compact />}
        </div>;
      })}
    </div>
    {aligned && <p className="figure-note mt-3">GLP-1 numbering begins at 7. Other shared registers begin at 1. X denotes a non-coded residue. Chemical attachments are listed under each form.</p>}
  </FigurePlate>;
}
