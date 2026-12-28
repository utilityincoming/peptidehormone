"use client";

import { controlStates } from "@/lib/interaction-states";
import { Fragment, useId, useState, useSyncExternalStore } from "react";
import { MechanismEvidence } from "./MechanismEvidence";
import type { comparisonMatrix } from "@/lib/comparison-matrix";
import { Inline } from "./Inline";

import { ComparisonScroll } from "./ComparisonScroll";
import Link from "next/link";
import { atlasPath, receptorRowId } from "@/lib/atlas";
import type { Hormone } from "@/lib/hormones";
import { ACTION_LABELS, RECEPTORS, type ReceptorId } from "@/lib/receptor-actions";

function subscribeFragment(notify: () => void) {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
}

export function ReceptorMatrix({ hormones, matrix, disabled = false }: { hormones: Hormone[]; disabled?: boolean; matrix: ReturnType<typeof comparisonMatrix> }) {
  const [expanded, setExpanded] = useState<ReceptorId | null>(null);
  const detailId = useId();
  // Filtering replaces the DOM node, so the browser loses its original :target.
  const fragment = useSyncExternalStore(subscribeFragment, () => location.hash.slice(1), () => "");
  const { rows, visible } = matrix;
  return <section data-receptor-empty={!visible.length || undefined} className="receptor-panel">
    <h3 className="matrix-heading">Direct receptor actions</h3>
    <p className="figure-note mt-1">Select a receptor to inspect the action evidence. Affinity values link to the binding assay for the tested molecular form. “Unknown” marks a missing record. An action alone gives no binding value.</p>
    {hormones.length === 2 && hormones[0].family !== hormones[1].family &&
      !rows.some(row => row.cells.every(cell => cell.action !== "unknown")) &&
      <p className="figure-note mt-2">This pair has no shared documented receptor action to compare. Review the individual receptor records below or choose another molecule.</p>}
    {!rows.length && <p className="figure-note mt-2">Receptor affinity · Unknown for each selected molecule.</p>}
    {rows.length > 0 && !visible.length && <p className="figure-note">No differing receptor rows.</p>}
    {rows.filter(row => receptorRowId(row.id) === fragment && !visible.includes(row)).map(({ id }) => (
      <p key={id} id={receptorRowId(id)} tabIndex={-1} className="filtered-receptor figure-note">
        The differences filter hides {RECEPTORS[id]}. Clear “Show differing rows only” to see this row.{" "}
        <Link href={atlasPath(id)} prefetch={false} className="underline">Back to the receptor atlas</Link>
      </p>
    ))}
    {visible.length > 0 && (
      <ComparisonScroll label="Receptor comparison" className="matrix-scroll">
        <table className="action-matrix">
          <caption className="sr-only">Direct receptor actions by molecule</caption>
          <thead><tr>
            <th scope="col" className="p-2">Receptor</th>
            {hormones.map(h => <th scope="col" className="min-w-28 p-2" key={h.slug}>{h.abbr ?? h.name}</th>)}
          </tr></thead>
          <tbody>{visible.map(({id, cells, differs}) => <Fragment key={id}>
            <tr className={`matrix-values ${differs ? "bg-accent/5" : ""}`}>
              <th scope="row" id={receptorRowId(id)} tabIndex={-1}
                data-origin={fragment === receptorRowId(id) || undefined}>
                <button type="button" disabled={disabled} aria-expanded={expanded === id}
                  aria-controls={`${detailId}-${id}`} onClick={() => setExpanded(expanded === id ? null : id)}>
                  {RECEPTORS[id]}<i aria-hidden="true" />
                </button>
                {cells.some(cell => cell.source || cell.binding) && (
                  <Link href={atlasPath(id)} prefetch={false}
                    className="inline-flex min-h-11 items-center text-xs font-medium text-accent underline underline-offset-4">
                    <span><span className="atlas-return">Back to </span>Receptor atlas<span className="sr-only"> for {RECEPTORS[id]}</span></span><span aria-hidden="true"> →</span>
                  </Link>
                )}
              </th>
              {cells.map(({ h, action, source, binding, affinity }) => {
                return <td key={h.slug} data-label={h.abbr ?? h.name}>
                  <Inline><span className="action-label" data-action={action}>
                    {source ? <a href={source.url}
                      aria-label={`${h.name} · ${RECEPTORS[id]} · ${ACTION_LABELS[action]}. ${source.title}`}
                      title={source.finding}>{ACTION_LABELS[action]}</a> : ACTION_LABELS[action]}
                  </span>
                  <small className="mt-1 block text-xs text-secondary">
                    Affinity · {binding ? <a className="underline" href={binding.url} title={binding.assay}>{affinity}</a> : affinity}
                    {" "}{binding && <span className="mt-1 block">{binding.assay}</span>}
                  </small></Inline>
                </td>;
              })}
            </tr>
            <tr id={`${detailId}-${id}`} hidden={expanded !== id}>
              <td colSpan={hormones.length + 1} className="target-evidence">
                {expanded === id && <dl>{cells.map(({h, source}) => {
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
    <details><summary>Direct receptor actions by molecule</summary>
    <ul className="molecule-notes">
      {hormones.map(h => <li key={h.slug}>
        <Link href={`/hormones/${h.slug}#mechanism`} className="font-medium underline">{h.name}</Link>
        {" · "}{h.receptorActions === "indirect" ? "Receptor-independent mechanism. " :
          h.receptorActions === "unidentified" || !h.receptorActions ? "Direct receptor unknown. " : ""}
        {h.receptor.replace(/^No established receptor(?:[;.]|\s)+/i, "")}
        {" "}<MechanismEvidence hormone={h} />
      </li>)}
    </ul></details>
  </section>;
}

ReceptorMatrix.states = controlStates(".receptor-panel button", "[data-receptor-empty]");
