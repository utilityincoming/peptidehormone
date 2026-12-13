import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { expectedSnapshot } from "./snapshot.mjs";

test("only new or updated approvals override a fresh base screenshot", (t) => {
  const root = mkdtempSync(join(tmpdir(), "ux-baseline-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const base = join(root, "base");
  const candidate = join(root, "candidate");
  mkdirSync(base);
  mkdirSync(candidate);
  const file = "%2Fcompare.png";
  const fresh = join(root, file);
  const approved = join(candidate, file);
  const expected = () => expectedSnapshot(file, root, candidate, base);
  assert.equal(expected(), fresh);
  writeFileSync(approved, "first");
  assert.equal(expected(), approved);
  assert.equal(expectedSnapshot(file, root, candidate), fresh);
  writeFileSync(join(base, file), "first");
  assert.equal(expected(), fresh);
  writeFileSync(approved, "second");
  assert.equal(expected(), approved);
  rmSync(approved);
  assert.equal(expected(), fresh);
});
