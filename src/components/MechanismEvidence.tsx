import type { Hormone } from "@/lib/hormones";
import { MECHANISM_SOURCES } from "@/lib/mechanism-sources";
import { comparedReceptors } from "@/lib/receptor-actions";
import { sourceForAction } from "@/lib/receptor-sources";

export function MechanismEvidence({ hormone }: { hormone: Hormone }) {
  const context = MECHANISM_SOURCES[hormone.slug];
  const targets = comparedReceptors([hormone.receptorActions]);
  const actions = targets.flatMap(id => sourceForAction(hormone, id) ?? []);
  const sources = [...new Set(actions), ...(context ? [context] : [])];
  if (!sources.length) return null;
  return <details className="figure-note">
    <summary>{context ? "Mechanism evidence" : "Receptor evidence"} for {hormone.abbr ?? hormone.name}</summary>
    {sources.map(source => <p key={source.url} className="mt-1">
      {source.finding} <a className="underline" href={source.url}>{source.title}</a>
    </p>)}
  </details>;
}
