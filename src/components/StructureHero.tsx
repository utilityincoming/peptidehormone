import { InstrumentHeader } from "@/components/InstrumentHeader";
import { ProfilePlateImage } from "./ProfilePlateImage";
import figure from "@/lib/structures/retatrutide-receptors.json";

/* ── Structure hero ──────────────────────────────────────────────────────────
   Retatrutide seated in each of its three receptors, drawn from deposited
   cryo-EM coordinates (PDB 8YW3 / 8YW4 / 8YW5). Nothing here is illustrated by
   hand: scripts/build-structure-figure.mjs downloads the entries from RCSB,
   takes the alpha-carbon traces, puts all three complexes in one peptide-
   defined frame and projects them. This component only paints the result.

   Receptor strands are grouped by depth and painted far → near; each group is
   laid over a paper-coloured outline so nearer strands occlude farther ones
   and the bundle reads as tubes rather than a tangle. The peptide is the one
   saturated element. Server component — no client JS. */

const NEAR = figure.structures[0].receptorPaths.length - 1;

function peptidePath(points: number[][]): string {
  return `M${points.map((p) => `${p[0]} ${p[1]}`).join("L")}`;
}

export function StructureHero({ compactPayload = false }: { compactPayload?: boolean }) {
  const { width, height, structures } = figure;
  const paper = structures[0];
  const counts = structures.map((s) => s.peptideResiduesModelled);
  const lo = Math.min(...counts);
  const hi = Math.max(...counts);

  return (
    <figure className="scientific-frame">
      <InstrumentHeader model label="Cryo-EM structures" reference={structures.map(s => s.id).join(" / ")} />
      <div className={compactPayload ? "profile-structures" : "grid grid-cols-3 gap-2 sm:gap-4"}>
        {structures.map((s) => {
          const pep = peptidePath(s.peptide);
          const nTerm = s.peptide[0];
          return (
            <div key={s.id} className="group/structure flex min-w-0 flex-col">
              {compactPayload ? <ProfilePlateImage id={s.id} width={width} height={height}
                alt={`Retatrutide inserted into the ${s.receptor} binding pocket, from PDB entry ${s.id}.`} /> : <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full rounded-md bg-surface transition-colors group-hover/structure:bg-panel group-focus-within/structure:bg-panel motion-reduce:transition-none"
                role="img"
                aria-label={`Retatrutide bound to the ${s.receptor}: backbone trace of the receptor with the peptide inserted from above, from PDB entry ${s.id}.`}
              >
                {s.receptorPaths.map((d, i) => (
                  <g key={i}>
                    <path
                      d={d}
                      fill="none"
                      stroke="var(--surface)"
                      strokeWidth="10.5"
                      strokeLinejoin="round"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="var(--figure-receptor)"
                      strokeOpacity={0.2 + (i / NEAR) * 0.5}
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                ))}
                {/* Peptide outline, backbone, and N-terminus */}
                <path
                  d={pep}
                  fill="none"
                  stroke="var(--surface)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={pep}
                  fill="none"
                  stroke="var(--figure-analog)"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={nTerm[0]} cy={nTerm[1]} r="6.5" fill="var(--ink)" />
                <circle cx={nTerm[0]} cy={nTerm[1]} r="3" fill="var(--figure-analog)" />
              </svg>}
              <p className="mt-2 text-center font-display text-sm font-semibold sm:text-base">
                <span className="sm:hidden">{s.short}</span>
                <span className="hidden sm:inline">{s.receptor}</span>
              </p>
              <a
                href={`https://www.rcsb.org/structure/${s.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-0.5 text-center font-mono text-xs text-secondary underline decoration-ink/25 underline-offset-2 transition-colors hover:text-accent"
              >
                PDB {s.id} · {s.resolution.toFixed(1)} Å
              </a>
            </div>
          );
        })}
      </div>

      <figcaption className="figure-caption">
        <p>The colored trace shows retatrutide bound inside each receptor. Each panel links to its deposited coordinates and lists the experimental resolution.</p>
        <details className="mt-3 text-xs leading-5 text-muted">
          <summary className="cursor-pointer text-secondary">How to read these structures</summary>
          <p className="mt-2">
            Backbone traces of deposited cryo-EM models, lightly smoothed. The dot marks
            the peptide’s N-terminus, deepest in the receptor core. Only resolved residues
            are drawn — the first {lo === hi ? hi : `${lo}–${hi}`} of the peptide.
            Its fatty-acid side chain, the G protein, and the stabilizing nanobody are omitted.
          </p>
        </details>
        {paper.doi && (
          <a href={`https://doi.org/${paper.doi}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-accent">
            Source: {paper.journal} {paper.year}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
