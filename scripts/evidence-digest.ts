import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { draftChanges, snapshot, type Snapshot } from "../src/lib/evidence-digest";

const file = "docs/evidence/catalog.json";
const previous: Snapshot = JSON.parse(readFileSync(file, "utf8"));
const next = snapshot();
const draft = draftChanges(previous, next);
if (draft) {
  const id = createHash("sha256").update(draft).digest("hex").slice(0, 12);
  const path = `docs/evidence/draft-${new Date().toISOString().slice(0, 10)}-${id}.md`;
  writeFileSync(path, draft, {flag:"wx"});
  console.log("Ready for editorial review", path);
}
const data = JSON.stringify(next, null, 2) + "\n";
if (JSON.stringify(previous) !== JSON.stringify(next)) writeFileSync(file, data);
