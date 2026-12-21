import type { Hormone } from "./hormones";
import { comparisonTargets, RECEPTOR_AFFINITIES } from "./receptor-affinities";
import { documentedAction, sourceForAction } from "./receptor-sources";
import { ACTION_LABELS, RECEPTORS } from "./receptor-actions";

export function comparisonMatrix(hormones: Hormone[], diffOnly: boolean) {
  const rows = comparisonTargets(hormones).map(id => {
    const cells = hormones.map(h => ({
      h, action: documentedAction(h, id), source: sourceForAction(h, id),
      binding: RECEPTOR_AFFINITIES[h.slug]?.[id],
    } as const));
    const differs = new Set(cells.map(({ action, binding }) =>
      [action, binding?.value, binding?.assay].join("/"))).size > 1;
    return { id, cells, differs };
  });
  return { rows, visible: rows.filter(row => !diffOnly || row.differs) };
}

export function matrixText({ rows, visible }: ReturnType<typeof comparisonMatrix>) {
  if (!visible.length) return rows.length ? "No differing receptor rows." : "Affinity is unknown for each selected molecule.";
  return visible.map(({ id, cells }) => RECEPTORS[id] + ": " + cells.map(({ h, action, binding }) =>
    `${h.name}: ${ACTION_LABELS[action]}. Affinity · ${binding ? binding.value + " (" + binding.assay + ")" : "Unknown"}`
  ).join(" / ")).join("\n");
}
