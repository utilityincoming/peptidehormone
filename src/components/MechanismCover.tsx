import { RelayNode, RelayStep } from "./figure/Relay";
const SUBJECTS: Record<string, { kind: string; label: string }> = {
  "glp-1-signaling": { kind: "signal", label: "A signal becomes a response" },
  "the-note-without-the-incretin": { kind: "binding", label: "A different receptor target" },
  "glp-1-in-a-pill": { kind: "barrier", label: "Crossing the gut barrier" },
  "the-triple-agonist": { kind: "three", label: "One molecule, three targets" },
  "glp-1-muscle-preservation": { kind: "muscle", label: "Preserving muscle during weight loss" },
};

/** Editorial schematics, not molecular structures or quantitative data. */
export function MechanismCover({ slug, className = "" }: { slug: string; className?: string }) {
  const subject = SUBJECTS[slug];
  if (!subject) return null;
  return (
    <div className={`relative overflow-hidden bg-surface-deep text-accent ${className}`}>
      <svg viewBox="0 0 320 180" className="h-full w-full" role="img" aria-label={`${subject.label}. Conceptual illustration, not a molecular structure.`}>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {subject.kind === "barrier" ? <>
            {[40, 80, 120, 200, 240, 280].map(x => <rect key={x} x={x - 16} y="70" width="32" height="44" rx="8" opacity="0.5" />)}
            <path d="M160 30 V140 M150 130 L160 140 L170 130" />
            <circle cx="160" cy="46" r="7" fill="currentColor" />
          </> : subject.kind === "muscle" ? <>
            {[55, 80, 105, 130].map(y => <g key={y}><path d={`M65 ${y} Q160 ${y - 18} 255 ${y}`} />{[100, 130, 160, 190, 220].map(x => <path key={x} d={`M${x} ${y - 9} v14`} opacity="0.5" />)}</g>)}
          </> : subject.kind === "three" ? <>
            <text x="160" y="35" textAnchor="middle" stroke="none" fill="currentColor">Retatrutide</text>
            {["GLP-1R", "GIPR", "GCGR"].map((label, i) => (
              <g key={label}>
                <RelayStep pair="metabolic" d={`M160 42L${60 + 100 * i} 92`} />
                <RelayNode pair="metabolic" kind="receptor" x={60 + 100 * i} y={92} label={label} side="below" />
              </g>
            ))}
          </> : subject.kind === "binding" ? <>
            <text x="160" y="35" textAnchor="middle" stroke="none" fill="currentColor">Amylin</text>
            <RelayStep pair="metabolic" d="M160 42V92" />
            <RelayNode pair="metabolic" kind="receptor" x={160} y={92} label="AMYR" side="below" />
          </> : <>
            <RelayStep pair="metabolic" d="M55 80H255" />
            <RelayNode pair="metabolic" kind="receptor" x={55} y={80} label="GLP-1R" side="below" />
            <RelayNode pair="metabolic" kind="effector" x={155} y={80} label="Gαs" side="below" />
            <RelayNode pair="metabolic" kind="messenger" x={255} y={80} label="cAMP" side="below" />
          </>}
        </g>
      </svg>
      <p className="absolute bottom-3 left-4 right-4 text-xs text-secondary">{subject.label} · schematic</p>
    </div>
  );
}

export function hasMechanismCover(slug: string) {
  return slug in SUBJECTS;
}
