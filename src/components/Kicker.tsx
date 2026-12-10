/** Short editorial label immediately preceding a section heading. */
export function Kicker({ children }: { children: string }) {
  return <p className="section-kicker mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">{children}</p>;
}
