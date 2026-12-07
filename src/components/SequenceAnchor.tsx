import { FamilyGlyph } from "./FamilyGlyph";
import { sequenceFor } from "@/lib/sequences";
import type { Hormone } from "@/lib/hormones";

/** Each rail spans one chain. Ticks locate curated features in chain-relative coordinates. */
export function SequenceAnchor({ hormone }: { hormone: Hormone }) {
  const seq = sequenceFor(hormone.slug);
  if (!seq) return <div className="sequence-rail figure-note"><FamilyGlyph slug={hormone.family} className="size-5" />Sequence unavailable</div>;
  const chains = seq.chains ?? [{ id: undefined, name: "", residues: seq.residues ?? "" }];
  const origin = hormone.type === "analog" ? "Analog" : hormone.type === "endogenous" ? "Native" : "Research";
  return (
    <div className="sequence-anchor" data-origin={hormone.type}>
      {chains.map(chain => {
        const sites = new Set<number>();
        for (const mark of seq.marks) {
          if (mark.kind === "terminus") continue;
          if (mark.chain === chain.id) {
            for (const pos of [mark.at].flat()) sites.add(pos);
          }
          if (mark.to && mark.to.chain === chain.id) sites.add(mark.to.at);
        }
        return (
          <div className="sequence-rail" key={chain.id ?? "single"}>
            <span>{origin} · {chain.name || "sequence"} · {chain.residues.length} aa</span>
            <svg viewBox="0 0 160 16" preserveAspectRatio="none" role="img"
              aria-label={sites.size ? `Annotated sites at positions ${[...sites].sort((a,b) => a-b).join(", ")}` : "Chain span without additional site marks"}>
              <path d="M4 8H156 M4 4v8 M156 4v8" stroke="currentColor" fill="none" />
              {[...sites].map(pos => <line key={pos} x1={4 + 152 * (pos - 1) / Math.max(1, chain.residues.length - 1)}
                x2={4 + 152 * (pos - 1) / Math.max(1, chain.residues.length - 1)} y1="2" y2="14" stroke="currentColor" strokeWidth="3" />)}
            </svg>
          </div>
        );
      })}
    </div>
  );
}
