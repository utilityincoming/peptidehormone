import type { Hormone } from "./hormones";
import { comparisonTargets, RECEPTOR_AFFINITIES } from "./receptor-affinities";
import { sourceForAction } from "./receptor-sources";
import { ACTION_LABELS, RECEPTORS, type ReceptorId } from "./receptor-actions";

function missingAffinity(id: ReceptorId, source: ReturnType<typeof sourceForAction>) {
  if (!source) return "Unknown";
  if (id === "AMY") return "Receptor family. Affinity depends on the subtype.";
  return source.negativeAssayNote ?? "No verified measurement";
}

export function comparisonMatrix(hormones: Hormone[], diffOnly: boolean) {
  const rows = comparisonTargets(hormones).map(id => {
    const cells = hormones.map(h => {
      const source = sourceForAction(h, id);
      const action = source?.actions[id] ?? "unknown";
      const binding = RECEPTOR_AFFINITIES[h.slug]?.[id];
      const affinity = binding?.value ?? missingAffinity(id, source);
      return { h, action, source, binding, affinity } as const;
    });
    const differs = new Set(cells.map(({ action, affinity, binding }) =>
      [action, affinity, binding?.assay].join("/"))).size > 1;
    return { id, cells, differs };
  });
  return { rows, visible: rows.filter(row => !diffOnly || row.differs) };
}

export function matrixText({ rows, visible }: ReturnType<typeof comparisonMatrix>) {
  if (!visible.length) return rows.length ? "No differing receptor rows." : "Affinity is unknown for each selected molecule.";
  return visible.map(({ id, cells }) => RECEPTORS[id] + ": " + cells.map(({ h, action, binding, affinity }) =>
    `${h.name}: ${ACTION_LABELS[action]}. Affinity · ${affinity}${binding ? " (" + binding.assay + ")" : ""}`
  ).join(" / ")).join("\n");
}
