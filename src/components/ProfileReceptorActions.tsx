import { AskResearch } from "@/components/AskResearch";
import type { Hormone } from "@/lib/hormones";
import { ACTION_LABELS, comparedReceptors, RECEPTORS } from "@/lib/receptor-actions";
import { documentedAction, sourceForAction } from "@/lib/receptor-sources";

export function ProfileReceptorActions({ hormone }: { hormone: Hormone }) {
  const targets = comparedReceptors([hormone.receptorActions]);
  return (
    <>
    <section className="profile-actions" aria-labelledby="receptor-actions">
      <h2 id="receptor-actions" className="matrix-heading">Direct receptor actions</h2>
      {targets.length ? (
        <dl className="mt-4">
          {targets.map(id => {
            const action = documentedAction(hormone, id);
            const source = sourceForAction(hormone, id);
            return (
              <div className="profile-target" key={id}>
                <dt>{RECEPTORS[id]}</dt>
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
          <p>{hormone.receptorActions === "indirect"
            ? "The catalog describes a receptor-independent mechanism and has no documented direct receptor pairing."
            : "The catalog has no documented direct receptor action for this peptide."}</p>
        </div>
      )}
    </section>
      <AskResearch source="profile" topic={hormone.name}
        question={`Which effects of ${hormone.name} have been shown in humans, and which come only from receptor or animal studies? Cite the primary studies.`} />
    </>
  );
}
