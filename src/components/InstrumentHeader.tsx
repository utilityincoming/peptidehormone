/** The two ends of the rail identify the drawing and its source or scale. */
export function InstrumentHeader({ label, reference }: { label: string; reference: string }) {
  return <div className="instrument-header"><span>{label}</span><span>{reference}</span></div>;
}
