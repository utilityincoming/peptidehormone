/** Short editorial label immediately preceding a section heading. */
export function Kicker({ children }: { children: string }) {
  return <p className="section-kicker mb-3 text-muted">{children}</p>;
}
