import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// A reviewed image approves a change relative to this base revision.
// Once merged, the freshly rendered base is the reference again.
export function expectedSnapshot(file, reference, candidateSnapshots, baseSnapshots) {
  const approved = join(candidateSnapshots, file);
  if (baseSnapshots && existsSync(approved)) {
    const previous = join(baseSnapshots, file);
    if (!existsSync(previous) || !readFileSync(previous).equals(readFileSync(approved))) {
      return approved;
    }
  }
  return join(reference, file);
}
