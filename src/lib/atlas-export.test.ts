import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { atlasDataset, ATLAS_VERSION, atlasCsv, atlasDownloads, atlasRecords } from "./atlas-export";
import { RECEPTOR_AFFINITIES } from "./receptor-affinities";

test("exports one row per atlas pairing with the original assay, scale and citation", () => {
  assert.equal(atlasRecords.length, 117);
  assert.equal(new Set(atlasRecords.map(r => r.molecule_id + "/" + r.receptor_id)).size, 117);
  assert.equal(new Set(atlasRecords.map(r => r.receptor_id)).size, 56);
  const measured = atlasDownloads.find(d => d.file === "binding.csv")!.rows;
  assert.equal(measured.length, 95);
  assert.equal(measured.filter(r => r.action === "Binding only").length, 3);
  for (const row of atlasRecords) {
    const record = RECEPTOR_AFFINITIES[row.molecule_id]?.[row.receptor_id];
    assert.equal(measured.includes(row), !!record);
    assert.equal(row.reported_value, record?.value ?? "");
    assert.equal(row.assay, record?.assay ?? "");
    assert.equal(row.assay_url, record?.url ?? "");
    assert.equal(Boolean(row.units && row.endpoint), !!record);
    assert.equal(Boolean(row.binding_note), !record);
    assert.match(row.evidence_url, /^https:\/\//);
  }
  assert.ok(measured.some(r => r.units === "pM | nM"));
  assert.deepEqual(atlasRecords.filter(r => r.binding_status === "negative_assay").map(r => r.molecule_id).sort(), ["aod-9604", "mgf"]);
  assert.equal(atlasRecords.filter(r => r.binding_status === "family_level").length, 5);
  assert.equal(atlasRecords.filter(r => r.binding_status === "unavailable").length, 15);
});

test("each CSV appends unique evidence links and retains the overview URLs", () => {
  for (const { rows } of atlasDownloads) {
    assert.deepEqual(Object.keys(rows[0]).slice(-2), ["atlas_entry_url", "monograph_entry_url"]);
    assert.equal(new Set(rows.map(row => row.atlas_entry_url)).size, rows.length);
    assert.equal(new Set(rows.map(row => row.monograph_entry_url)).size, rows.length);
    for (const row of rows) {
      const receptor = row.receptor_id.toLowerCase();
      assert.equal(new URL(row.receptor_url).pathname, "/receptors/" + receptor);
      assert.equal(new URL(row.molecule_url).pathname, "/hormones/" + row.molecule_id);
      assert.equal(row.atlas_entry_url, row.receptor_url + "#ligand-" + row.molecule_id);
      assert.equal(row.monograph_entry_url, row.molecule_url + "#receptor-" + receptor);
    }
  }
});

test("CSV quotes cells, protects spreadsheet formulas and preserves Unicode", () => {
  const csv = atlasCsv([{ ...atlasRecords[0], finding: 'a, "β"\nline', molecule_name: " =1+1" }]);
  assert.ok(csv.includes('"a, ""β""\nline"'));
  assert.ok(csv.includes(`"' =1+1"`));
  assert.ok(csv.endsWith("\r\n"));
});

test("review changes and bump the export version when the snapshot changes", () => {
  const snapshots: Record<string, string> = {
    "2026-12-28-r2": "85ed6124653222e90e5e29df5bc67a0da1b96e5a09554fde9a9d8102e67555aa",
    "2026-12-28": "9f1b12581d20d54a80b0f901b0ffcbd2ea7b1a8b2c56ca045f8e069e79e0b71e",
  };
  assert.equal(createHash("sha256").update(atlasCsv(atlasRecords)).digest("hex"), snapshots[ATLAS_VERSION]);
});

test("atlas dataset describes the current revision and both CSV populations", () => {
  assert.equal(atlasDataset.version, ATLAS_VERSION);
  assert.equal(atlasDataset.pairings, atlasRecords.length);
  assert.equal(atlasDataset.measurements, atlasDownloads.find(item => item.file === "binding.csv")!.rows.length);
  assert.deepEqual(atlasDataset.files, atlasDownloads.map(({ file, label, rows }) => ({
    name: `${label} (${rows.length})`, href: "/data/receptor-atlas/" + file,
  })));
});
