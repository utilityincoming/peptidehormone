"use client";

import { controlStates } from "@/lib/interaction-states";
import { Fragment, useId, useState } from "react";
import { MechanismEvidence } from "./MechanismEvidence";
import { comparisonTargets, RECEPTOR_AFFINITIES } from "@/lib/receptor-affinities";
import { documentedAction, sourceForAction } from "@/lib/receptor-sources";
import { ComparisonScroll } from "./ComparisonScroll";
import Link from "next/link";
import type { Hormone } from "@/lib/hormones";
import { ACTION_LABELS, RECEPTORS, type ReceptorId } from "@/lib/receptor-actions";

export function ReceptorMatrix({ hormones, diffOnly = false, disabled = false }: { hormones: Hormone[]; disabled?: boolean; diffOnly?: boolean }) {
  const [expanded, setExpanded] = useState<ReceptorId | null>(null);
  const detailId = useId();
  const receptors = comparisonTargets(hormones);

  const differs = (id: ReceptorId) => new Set(hormones.map(h => {
    const binding = RECEPTOR_AFFINITIES[h.slug]?.[id];
    return [documentedAction(h, id), binding?.value, binding?.assay].join("/");
  })).size > 1;
  const visible = diffOnly ? receptors.filter(differs) : receptors;

  return <section data-receptor-empty={!visible.length || undefined} className="receptor-panel">
    <h3 className="matrix-heading">Direct receptor actions</h3>
    <p className="figure-note mt-1">Select a receptor to inspect the action evidence. Affinity values link to the binding assay for the tested molecular form. Unknown marks a field without a verified measurement or action.</p>
    {hormones.length === 2 && hormones[0].family !== hormones[1].family &&
      !receptors.some(id => hormones.every(h => documentedAction(h, id) !== "unknown")) &&
      <p className="figure-note mt-2">This pair has no shared documented receptor action to compare. Review the individual receptor records below or choose another molecule.</p>}
    {!receptors.length && <p className="figure-note mt-2">Receptor affinity · Unknown for each selected molecule.</p>}
    {diffOnly && receptors.length > 0 && !visible.length && <p className="figure-note">No differing receptor rows.</p>}
    {visible.length > 0 && (
      <ComparisonScroll label="Receptor comparison" className="matrix-scroll">
        <table className="action-matrix">
          <caption className="sr-only">Direct receptor actions by molecule</caption>
          <thead><tr>
            <th scope="col" className="p-2">Receptor</th>
            {hormones.map(h => <th scope="col" className="min-w-28 p-2" key={h.slug}>{h.abbr ?? h.name}</th>)}
          </tr></thead>
          <tbody>{visible.map(id => <Fragment key={id}>
            <tr className={`matrix-values ${differs(id) ? "bg-accent/5" : ""}`}>
              <th scope="row">
                <button type="button" disabled={disabled} aria-expanded={expanded === id}
                  aria-controls={`${detailId}-${id}`} onClick={() => setExpanded(expanded === id ? null : id)}>
                  {RECEPTORS[id]}<i aria-hidden="true" />
                </button>
              </th>
              {hormones.map(h => {
                const action = documentedAction(h, id);
                const source = sourceForAction(h, id);
                const binding = RECEPTOR_AFFINITIES[h.slug]?.[id];
                return <td key={h.slug} data-label={h.abbr ?? h.name}>
                  <span className="action-label" data-action={action}>
                    {source ? <a href={source.url}
                      aria-label={`${h.name} · ${RECEPTORS[id]} · ${ACTION_LABELS[action]}. ${source.title}`}
                      title={source.finding}>{ACTION_LABELS[action]}</a> : ACTION_LABELS[action]}
                  </span>
                  <small className="mt-1 block text-xs text-secondary">
                    Affinity · {binding ? <a className="underline" href={binding.url} title={binding.assay}>{binding.value}</a> : "Unknown"}
                    {binding && <span className="mt-1 block">{binding.assay}</span>}
                  </small>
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
      </ComparisonScroll>
    )}
    <ul className="molecule-notes">
      {hormones.map(h => <li key={h.slug}>
        <Link href={`/hormones/${h.slug}#mechanism`} className="font-medium underline">{h.name}</Link>
        {" · "}{h.receptorActions === "indirect" ? "Receptor-independent mechanism. " :
          h.receptorActions === "unidentified" || !h.receptorActions ? "Direct receptor unknown. " : ""}
        {h.receptor.replace(/^No established receptor(?:[;.]|\s)+/i, "")}
        <MechanismEvidence hormone={h} />
      </li>)}
    </ul>
  </section>;
}

ReceptorMatrix.states = controlStates(".receptor-panel button", "[data-receptor-empty]");
