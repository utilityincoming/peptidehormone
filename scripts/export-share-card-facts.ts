import { writeFileSync } from "node:fs";
import { allShareCardFacts, exampleShareCardFacts } from "../src/lib/share-card-facts";

const examples = exampleShareCardFacts();
writeFileSync("distribution/examples.json", JSON.stringify(examples, null, 2) + "\n");
writeFileSync("distribution/catalog-facts.json", JSON.stringify(allShareCardFacts(), null, 2) + "\n");
console.log(`Wrote ${examples.length} example records and ${allShareCardFacts().length} catalog records.`);
