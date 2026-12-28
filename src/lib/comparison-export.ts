import { comparisonMatrix } from "./comparison-matrix";
import { washoutNote, type Hormone } from "./hormones";
import { MECHANISM_SOURCES } from "./mechanism-sources";
import { pkRowFor } from "./pk-explorer";
import { ACTION_LABELS, RECEPTORS } from "./receptor-actions";

// Keep the original four profile columns first. A catalog value can describe
// several formulations, a range or a qualitative observation without a curve.
function profile(h: Hormone) {
  const pk = pkRowFor(h);
  return [
    h.name, h.receptor, h.evidence ?? "Established", pk.value,
    h.halfLifeMin == null ? "No curve" : "Curve available",
    pk.basis, pk.species, pk.route,
    [pk.limit, washoutNote(h)].filter(Boolean).join(" · "),
    pk.sources.map(s => s.label + " · " + s.url).join(" | ") || "No linked PK source",
  ];
}

// Copy all selected molecules, independent of the differing-rows display filter.
export function comparisonText(selected: Hormone[]) {
  const { rows } = comparisonMatrix(selected, false);
  const names = selected.map(h => h.name);
  const lines = [
    ["Molecule", "Receptor / target", "Evidence tier", "Catalog half-life", "Washout model",
      "PK basis", "Source species", "Route", "PK context", "PK sources"],
    ...selected.map(profile),
    [],
    ["Direct receptor actions", ...names],
    ...rows.map(({ id, cells }) => [RECEPTORS[id], ...cells.map(({ action }) => ACTION_LABELS[action])]),
    ["Receptor affinity", ...names],
    ...rows.map(({ id, cells }) => [RECEPTORS[id], ...cells.map(({ binding, affinity }) =>
      binding ? [affinity, binding.assay, binding.url].join(" · ") : affinity
    )]),
    ...selected.flatMap((h, index) => rows.flatMap(({ id, cells }) => {
      const { source, action } = cells[index];
      return source ? [[h.name, RECEPTORS[id], ACTION_LABELS[action], source.url]] : [];
    })),
    ...selected.flatMap(h => {
      const context = MECHANISM_SOURCES[h.slug];
      return context ? [[h.name, "Mechanism evidence", context.finding, context.url]] : [];
    }),
    ["Unknown = no catalog record for this field."],
  ];
  return lines.map(row => row.map(cell => cell.replace(/[\t\r\n]+/g, " ")).join("\t")).join("\n");
}
