import { ATLAS, atlasPath, ligandRowId, receptorRowId } from "./atlas";
import { atlasEvidence } from "./atlas-evidence";
import { bindingEvidence } from "./comparison-matrix";
import { HORMONES } from "./hormones";
import { SITE_URL } from "./jsonld";

export const ATLAS_DATE = "2026-12-28";
export const ATLAS_VERSION = `${ATLAS_DATE}-r2`;
export const ATLAS_METHOD = "/methodology#receptor-binding";

// Keep bounds, tested forms and multi-value reports intact, including mixed units.
export const atlasRecords = ATLAS.flatMap(entry => HORMONES.flatMap(h => {
  const evidence = atlasEvidence(h, entry.id);
  if (!evidence) return [];
  const { binding, affinity } = bindingEvidence(h, entry.id);
  const value = binding?.value ?? "";
  const units = value.match(/pM|nM|µM|ng\/mL|−log M/g) ?? [];
  const endpoint = value.match(/^(Apparent Kd|Binding ED50|p?Ki|p?Kd|IC50)\s/)?.[1] ?? "";
  if (binding && (!endpoint || !units.length)) throw new Error(`Check binding format for ${h.slug} / ${entry.id}`);
  const receptor = SITE_URL + atlasPath(entry.id);
  const molecule = SITE_URL + "/hormones/" + h.slug;
  return [{
    version: ATLAS_VERSION,
    receptor_id: entry.id,
    receptor_symbol: entry.symbol,
    receptor_name: entry.name,
    molecule_id: h.slug,
    molecule_name: h.name,
    action: evidence.label,
    finding: evidence.finding,
    evidence_url: evidence.url,
    binding_status: binding ? "measured" : entry.id === "AMY" ? "family_level"
      : evidence.action === "inactive" ? "negative_assay" : "unavailable",
    binding_note: binding ? "" : affinity,
    endpoint,
    reported_value: value,
    units: [...new Set(units)].join(" | "),
    assay: binding?.assay ?? "",
    assay_url: binding?.url ?? "",
    receptor_url: receptor,
    molecule_url: molecule,
    methodology_url: SITE_URL + ATLAS_METHOD,
    atlas_entry_url: `${receptor}#${ligandRowId(h.slug)}`,
    monograph_entry_url: `${molecule}#${receptorRowId(entry.id)}`,
  }];
}));

const measurements = atlasRecords.filter(r => r.binding_status === "measured");
export const atlasDownloads = [
  { file: "binding.csv", label: "Binding measurements", rows: measurements },
  { file: "evidence.csv", label: "All atlas records", rows: atlasRecords },
];

export const atlasDataset = {
  path: ATLAS_METHOD,
  version: ATLAS_VERSION,
  date: ATLAS_DATE,
  pairings: atlasRecords.length,
  measurements: measurements.length,
  files: atlasDownloads.map(({ file, label, rows }) => ({
    href: `/data/receptor-atlas/${file}`, name: `${label} (${rows.length})`,
  })),
};

function cell(value: string) {
  // Guard spreadsheet formula prefixes, including after leading whitespace.
  const safe = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function atlasCsv(rows: typeof atlasRecords) {
  const lines = [Object.keys(atlasRecords[0]), ...rows.map(row => Object.values(row))];
  return "\uFEFF" + lines.map(line => line.map(cell).join(",")).join("\r\n") + "\r\n";
}
