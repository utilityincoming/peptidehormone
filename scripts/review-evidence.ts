import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { HORMONES } from "../src/lib/hormones";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "../src/lib/evidence-live";
import { reviewEvidence } from "../src/lib/evidence-review";

async function main() {
  const previous = await import(pathToFileURL(resolve(process.argv[2])).href);
  const flags = reviewEvidence(previous.LIVE_EVIDENCE, LIVE_EVIDENCE, HORMONES.map(h => h.slug));
  console.log(`## Evidence review · ${previous.LIVE_EVIDENCE_RETRIEVED} → ${LIVE_EVIDENCE_RETRIEVED}

${HORMONES.length} catalog entries checked. Inspect new coverage, changed terms, transitions to or from zero and total changes of at least 25% and five hits. Search matches include related molecules.

${flags.join("\n") || "No review flags."}`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
