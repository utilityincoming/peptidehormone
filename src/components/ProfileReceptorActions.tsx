import { ATLAS, atlasPath, ligandRowId, receptorRowId } from "@/lib/atlas";
import type { Hormone } from "@/lib/hormones";
import { ACTION_LABELS, comparedReceptors, RECEPTORS } from "@/lib/receptor-actions";
import { atlasEvidence } from "@/lib/atlas-evidence";
import { documentedAction, sourceForAction } from "@/lib/receptor-sources";

export function ProfileReceptorActions({ hormone }: { hormone: Hormone }) {
  const targets = comparedReceptors([hormone.receptorActions]);
  const bindingOnly = ATLAS.filter(({ id }) => atlasEvidence(hormone, id)?.action === "binding");
  return (
    <section className="profile-actions" aria-labelledby="receptor-actions">
      <h2 id="receptor-actions" className="matrix-heading">Direct receptor actions</h2>
      {targets.length ? (
        <dl className="mt-4">
          {targets.map(id => {
            const action = documentedAction(hormone, id);
            const source = sourceForAction(hormone, id);
            return (
              <div className="profile-target" key={id}>
                <dt>{source ? (
                  <a id={receptorRowId(id)} href={`${atlasPath(id)}#${ligandRowId(hormone.slug)}`} className="text-accent underline underline-offset-4"
                    aria-label={`${RECEPTORS[id]} evidence for ${hormone.name} in the receptor atlas`}>{RECEPTORS[id]}</a>
                ) : RECEPTORS[id]}</dt>
                <dd><span className="action-label" data-action={action}>{ACTION_LABELS[action]}</span></dd>
                <dd className="profile-finding">
                  {source ? <>{source.finding} <a href={source.url}>{source.title}</a></> : "The catalog has no source for this pairing."}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : (
        <div className="profile-empty">
          <span className="action-label" data-action="unknown">Unknown</span>
          <p>{hormone.slug === "thymosin-beta-4" ? "Full-length thymosin β4 sequesters actin. The atlas links cover separate binding measurements that cannot establish receptor activation." : hormone.receptorActions === "indirect"
            ? "The catalog describes a receptor-independent mechanism and has no documented direct receptor pairing."
            : "The catalog has no documented direct receptor action for this peptide."}</p>
        </div>
      )}
      {bindingOnly.length > 0 && (
        <nav aria-label="Receptor atlas" className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-medium">Binding only · Receptor atlas</span>
          {bindingOnly.map(({ id, symbol }) => (
            <a key={id} id={receptorRowId(id)} href={`${atlasPath(id)}#${ligandRowId(hormone.slug)}`} className="text-accent underline underline-offset-4">
              {symbol}
            </a>
          ))}
        </nav>
      )}
    </section>
  );
}
