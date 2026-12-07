import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import type { RootContent } from "mdast";
import { TIERS, type Tier } from "./evidence/types";

export interface SearchLog { source: string; query: string; outcome: "records" | "empty" | "failed" }
export interface Citation { url: string; resolved: boolean; tier: Tier | null }
const names: Record<string, string> = {
  search_pubmed: "PubMed", search_pubchem: "PubChem", search_uniprot: "UniProt",
  search_clinical_trials: "ClinicalTrials.gov", search_drug_label: "US drug labels",
};

function key(url: string) { return url.split("#")[0].replace(/\/$/, ""); }

export function recordLookup(tool: string, input: Record<string, unknown>, output: string, failed: boolean, records: Map<string, Tier | null>): SearchLog {
  let found = false;
  if (!failed && output.startsWith("{")) {
    JSON.parse(output, (_key, row) => {
      if (row && typeof row.url === "string" && row.url.startsWith("https://")) {
        // Registrations document study design. PubMed indexing alone does not establish a study type.
        const tier = tool === "search_pubmed" ? (row.clinicalTrial === true ? "clinical" : null) : "reference";
        records.set(key(row.url), tier);
        found = true;
      }
      return row;
    });
  }
  return { source: names[tool] ?? tool, query: String(input.query ?? input.name ?? ""), outcome: failed ? "failed" : found ? "records" : "empty" };
}

export function answerSources(content: string, records: Map<string, Tier | null>) {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(content);
  const definitions = new Map<string, string>();
  const links: string[] = [];
  function walk(nodes: RootContent[], collect: boolean) {
    for (const node of nodes) {
      if (node.type === "definition") definitions.set(node.identifier, node.url);
      if (collect && node.type === "link") links.push(node.url);
      if (collect && node.type === "linkReference") links.push(definitions.get(node.identifier) ?? "");
      if ("children" in node) walk(node.children, collect);
    }
  }
  walk(tree.children, false);
  walk(tree.children, true);
  const cited = new Map<string, Citation>();
  for (const url of links) {
    if (!/^https?:\/\//i.test(url) || !URL.canParse(url) || new URL(url).hostname === "peptidehormone.com") continue;
    cited.set(key(url), { url, resolved: records.has(key(url)), tier: records.get(key(url)) ?? null });
  }
  const citations = [...cited.values()];
  const tiers = citations.map(c => c.tier);
  const weakest = tiers.length && tiers.every((t): t is Tier => t !== null)
    ? tiers.reduce((a, b) => TIERS[a].weight <= TIERS[b].weight ? a : b) : null;
  return { citations, weakest, citesRecord: citations.some(c => c.resolved) };
}
