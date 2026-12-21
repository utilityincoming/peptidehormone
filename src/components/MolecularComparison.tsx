import { RECEPTORS } from "@/lib/receptor-actions";
import { comparisonMatrix, matrixText } from "@/lib/comparison-matrix";
import { ReceptorMatrix } from "./ReceptorMatrix";
import { FigurePlate } from "./figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";
import type { Hormone } from "@/lib/hormones";
import { sequenceFor } from "@/lib/sequences";

// Position-by-position comparison requires matching mature-chain registers.
// Each group is intentionally limited to forms with the same numbering origin.
const REGISTER_GROUPS = [
  ["oxytocin", "vasopressin"],
  ["amylin", "pramlintide", "cagrilintide"],
  ["glp-1", "semaglutide", "liraglutide"],
];

export function MolecularComparison({ hormones, diffOnly = false, article, n }: { hormones: Hormone[]; diffOnly?: boolean; article?: string; n: string }) {
  const reference = hormones[0];
  if (!reference || hormones.length < 2) return null;
  const group = REGISTER_GROUPS.find(slugs => slugs.includes(reference.slug));
  const base = sequenceFor(reference.slug);
  const names = hormones.map((h) => h.name).join(", ");
  const sequences = hormones.map(h => {
    const seq = sequenceFor(h.slug);
    const comparable = group?.includes(h.slug) && base?.residues && seq?.residues && base.residues.length === seq.residues.length;
    const changes: string[] = [];
    if (comparable && h !== reference) {
      const a = base.residues!;
      const b = seq.residues!;
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (a[i] !== b[i]) changes.push(`${i + 1} · ${a[i] ?? "–"} → ${b[i] ?? "–"}`);
      }
    }
    const lengths = base?.residues && seq?.residues
      ? `${reference.name} has ${base.residues.length} residues and ${h.name} has ${seq.residues.length} (difference: ${Math.abs(base.residues.length - seq.residues.length)}).`
      : "A complete pair of single-chain sequences is unavailable.";
    const summary = h === reference ? "Sequence reference" : comparable
      ? changes.join(" / ") || "Same one-letter backbone"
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
      {sequences.map(({ h, seq, summary, comparable }) => {
        return <div key={h.slug} className="sequence-record">
          <p className="font-semibold">{h.name}</p>
          <p className="figure-note mt-2">{summary}{h !== reference && !comparable && article && <> <a href={article} className="underline">Read the comparison article</a></>}</p>
          {seq && <details className="figure-note mt-1"><summary>Form and chemistry</summary><p>{seq.form}</p>
            <ul>{seq.marks.map((m,i) => <li key={i}>{m.label} · {m.detail}</li>)}</ul><p>{seq.source}</p>
          </details>}
        </div>;
      })}
    </div>
    {aligned && <p className="figure-note mt-3">Differences use one-based positions in the displayed forms. X denotes a non-coded residue. Chemical attachments are listed under each form.</p>}
  </FigurePlate>;
}
