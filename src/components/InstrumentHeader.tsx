/** Keep the source or scale visible alongside the model designation. */
export function InstrumentHeader({ label, reference, model = false }: {
  label: string; reference: string; model?: boolean;
}) {
  return <div className="instrument-header">
    <span>{label}</span>
    {model && <span className="rounded border border-accent/40 bg-panel px-1.5 text-accent">Model</span>}
    <span>{reference}</span>
  </div>;
}
