"use client";

import { Fragment, useId, useState } from "react";
import { MechanismEvidence } from "./MechanismEvidence";
import { documentedAction, sourceForAffinity, sourceForAction } from "@/lib/receptor-sources";
import Link from "next/link";
import type { Hormone } from "@/lib/hormones";
import { ACTION_LABELS, comparedReceptors, RECEPTORS, type ReceptorId } from "@/lib/receptor-actions";

export function ReceptorMatrix({ hormones, diffOnly = false }: { hormones: Hormone[]; diffOnly?: boolean }) {
  const [expanded, setExpanded] = useState<ReceptorId | null>(null);
  const detailId = useId();
  const receptors = comparedReceptors(hormones.map(h => h.receptorActions));

  const differs = (id: ReceptorId) => new Set(hormones.map(h =>
    [documentedAction(h, id), sourceForAffinity(h, id)?.affinity?.[id] ?? "Unknown"].join("/")
  )).size > 1;
  const visible = diffOnly ? receptors.filter(differs) : receptors;

  return <section className="receptor-panel">
    <h3 className="matrix-heading">Direct receptor actions</h3>
    <p className="figure-note mt-1">Select a receptor to inspect the evidence. Unknown means the catalog has no documented action for that pairing. Binding affinity is Unknown unless a source reports it for the specific receptor.</p>
    {diffOnly && receptors.length > 0 && !visible.length && <p className="figure-note">No differing receptor rows.</p>}
    {visible.length > 0 && (
      <div className="matrix-scroll" role="region" aria-label="Receptor comparison" tabIndex={0}>
        <table className="action-matrix">
          <caption className="sr-only">Direct receptor actions by molecule</caption>
          <thead><tr>
            <th scope="col" className="p-2">Receptor</th>
            {hormones.map(h => <th scope="col" className="min-w-28 p-2" key={h.slug}>{h.abbr ?? h.name}</th>)}
          </tr></thead>
          <tbody>{visible.map(id => <Fragment key={id}>
            <tr className={`matrix-values ${differs(id) ? "bg-accent/5" : ""}`}>
              <th scope="row">
                <button type="button" aria-expanded={expanded === id}
                  aria-controls={`${detailId}-${id}`} onClick={() => setExpanded(expanded === id ? null : id)}>
                  {RECEPTORS[id]}<i aria-hidden="true" />
                </button>
              </th>
              {hormones.map(h => {
                const action = documentedAction(h, id);
                const source = sourceForAction(h, id);
                const binding = sourceForAffinity(h, id);
                return <td key={h.slug}>
                  <span className="action-label" data-action={action}>
                    {source ? <a href={source.url}
                      aria-label={`${h.name} · ${RECEPTORS[id]} · ${ACTION_LABELS[action]}. ${source.title}`}
                      title={source.finding}>{ACTION_LABELS[action]}</a> : ACTION_LABELS[action]}
                  </span>
                  {hormones.some(item => sourceForAffinity(item, id)) && <small className="mt-1 block text-xs text-secondary">
                    Affinity · {binding ? <a className="underline" href={binding.url} title={binding.title}>{binding.affinity?.[id]}</a> : "Unknown"}
                  </small>}
                </td>;
              })}
            </tr>
            <tr id={`${detailId}-${id}`} hidden={expanded !== id}>
              <td colSpan={hormones.length + 1} className="target-evidence">
                {expanded === id && <dl>{hormones.map(h => {
                  const source = sourceForAction(h, id);
                  return <div key={h.slug}><dt>{h.name}</dt><dd>{source ? <>
                    {source.finding} <a href={source.url}>{source.title}</a>
                  </> : "No documented action for this pairing."}</dd></div>;
                })}</dl>}
              </td>
            </tr>
          </Fragment>)}</tbody>
        </table>
      </div>
    )}
    <ul className="molecule-notes">
      {hormones.map(h => <li key={h.slug}>
        <Link href={`/hormones/${h.slug}#mechanism`} className="font-medium underline">{h.name}</Link>
        {" · "}{h.receptorActions === "indirect" ? "Receptor-independent mechanism. " :
          h.receptorActions === "unidentified" || !h.receptorActions ? "Direct receptor unknown. " : ""}
        {h.receptor}
        <MechanismEvidence hormone={h} />
      </li>)}
    </ul>
  </section>;
}
