import type { PeptideSequence } from "./sequences";

// A length diagram of the catalogued form. Each tick is one recorded position,
// including X. Keep separate chains separate. No inferred bonds or residues.
export function sequenceStrip(sequence?: PeptideSequence) {
  if (!sequence) return undefined;
  const chains = sequence.chains ?? [{ id: "", residues: sequence.residues ?? "" }];
  if (!chains.length || chains.some(c => !c.residues.length)) return undefined;
  const longest = Math.max(...chains.map(c => c.residues.length));
  const step = Math.min(12, 600 / longest);
  return {
    form: sequence.form,
    rows: chains.map(({ id, residues }) => ({
      id,
      count: residues.length,
      width: Math.min(600, Math.ceil(step * residues.length)),
      stroke: Math.min(5, step * 0.6),
      ticks: Array.from(residues, (_, i) => {
        const x = ((i + 0.5) * step).toFixed(2);
        return `M${x} ${(i + 1) % 10 === 0 ? 0 : 5}V16`;
      }).join(""),
    })),
  };
}
