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

export function MolecularComparison({ hormones, diffOnly = false, n }: { hormones: Hormone[]; diffOnly?: boolean; n: string }) {
  const reference = hormones[0];
  if (!reference || hormones.length < 2) return null;
  const group = REGISTER_GROUPS.find(slugs => slugs.includes(reference.slug));
  const base = sequenceFor(reference.slug);
  const names = hormones.map((h) => h.name).join(", ");
  return <FigurePlate n={n} id="molecular-comparison" label="Receptor profile and sequence" pair={inkPairForFamily(reference.family)}
    caption={<>Which receptors {names} act on, and where their chains differ, position by position, when they share a numbering register.</>}
    credit={<>Catalog receptor records and the sequence sources listed under each form.</>}
    textVersion={<p>The receptor matrix above is a table, and the sequence differences are listed as text under each molecule. Both read in order with styles turned off.</p>}>
    <ReceptorMatrix hormones={hormones} diffOnly={diffOnly} />
    <h3 className="sequence-heading">Sequence differences</h3>
    <div className="sequence-grid">
      {hormones.map(h => {
        const seq = sequenceFor(h.slug);
        const comparable = group?.includes(h.slug) && base?.residues && seq?.residues;
        const changes: string[] = [];
        if (comparable && h !== reference) {
          const a = base.residues!;
          const b = seq.residues!;
          for (let i = 0; i < Math.max(a.length, b.length); i++) {
            if (a[i] !== b[i]) changes.push(`${i + 1} · ${a[i] ?? "–"} → ${b[i] ?? "–"}`);
          }
        }
        return <div key={h.slug} className="sequence-record">
          <p className="font-semibold">{h.name}</p>
          <p className="figure-note mt-2">{h === reference ? "Sequence reference" : comparable ? changes.join(" / ") || "Same one-letter backbone" : "Positional alignment unavailable"}</p>
          {seq && <details className="figure-note mt-1"><summary>Form and chemistry</summary><p>{seq.form}</p>
            <ul>{seq.marks.map((m,i) => <li key={i}>{m.label} · {m.detail}</li>)}</ul><p>{seq.source}</p>
          </details>}
        </div>;
      })}
    </div>
    <p className="figure-note mt-3">Differences use one-based positions in the displayed forms. X denotes a non-coded residue. Chemical attachments are listed under each form.</p>
  </FigurePlate>;
}
