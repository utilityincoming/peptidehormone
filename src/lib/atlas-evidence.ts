import type { Hormone } from "./hormones";
import { ACTION_LABELS, type ReceptorId } from "./receptor-actions";
import { RECEPTOR_AFFINITIES } from "./receptor-affinities";
import { documentedAction, sourceForAction } from "./receptor-sources";

export function atlasEvidence(h: Hormone, id: ReceptorId) {
  const source = sourceForAction(h, id);
  if (source) {
    const action = documentedAction(h, id);
    return { ...source, action, label: id === "IRR" ? "Proposed agonist" : ACTION_LABELS[action] };
  }
  if (id !== "CDH13" && id !== "VSIG4" && id !== "IL22RA2") return;
  const measurement = RECEPTOR_AFFINITIES[h.slug]?.[id];
  if (!measurement) return;
  const { value, assay, url } = measurement;
  return { action: "binding" as const, label: "Binding only", title: "Binding study", url, finding: `${value}. ${assay}` };
}
