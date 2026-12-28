import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { ATLAS_VERSION, atlasCsv, atlasDownloads, atlasRecords } from "./atlas-export";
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

test("CSV quotes cells, protects spreadsheet formulas and preserves Unicode", () => {
  const csv = atlasCsv([{ ...atlasRecords[0], finding: 'a, "β"\nline', molecule_name: " =1+1" }]);
  assert.ok(csv.includes('"a, ""β""\nline"'));
  assert.ok(csv.includes(`"' =1+1"`));
  assert.ok(csv.endsWith("\r\n"));
});

test("review changes and bump the export version when the snapshot changes", () => {
  const snapshots: Record<string, string> = {
    "2026-12-28": "9f1b12581d20d54a80b0f901b0ffcbd2ea7b1a8b2c56ca045f8e069e79e0b71e",
  };
  assert.equal(createHash("sha256").update(atlasCsv(atlasRecords)).digest("hex"), snapshots[ATLAS_VERSION]);
});
