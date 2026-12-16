#!/usr/bin/env node
/**
 * Live evidence counts for every catalog molecule — how much registered trial
 * activity and indexed literature exists for it, from the two
 * primary public registries. The monograph "In the literature" block renders
 * these as retrieval-stamped counts with a link to the exact live query, so a
 * reader can re-run the search and get the same (or a newer) number.
 *
 * These are SEARCH HITS, not curated sets. A count is a retrieval, not a verdict:
 * it says how much work exists, not how good it is. We deliberately do not roll
 * the numbers into a score — see /methodology. Tier the claim, not the compound.
 *
 * Sources
 *   ClinicalTrials.gov API v2  — studies whose INTERVENTION matches the molecule
 *     exactly (query.intr, EXPANSION[None]), by phase (aggFilters) + recruiting.
 *   PubMed E-utilities esearch — molecule-specific Title/Abstract queries,
 *     with a second count restricted by publication year.
 *
 * Node 26 with tsx for the local editorial snapshot. Writes src/lib/evidence-live.ts.
 *   node scripts/fetch-evidence.mjs            # refresh everything
 *   node scripts/fetch-evidence.mjs bpc-157    # one molecule (debug, no write)
 *
 * Uses process.exitCode, not process.exit — see fetch-identifiers.mjs.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const UA = "peptidehormone-evidence-bot/1.0 (https://peptidehormone.com; educational reference)";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { "user-agent": UA, accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (i === tries - 1) throw new Error(`${e.message} for ${url}`);
      await sleep(1500 * (i + 1));
    }
  }
}

// ── Catalog (regex over hormones.ts + aliases.ts, no build step) ──
function readCatalog() {
  const src = readFileSync(join(ROOT, "src/lib/hormones.ts"), "utf8").replace(/\r\n/g, "\n");
  const chunks = src.split(/\n {2}\{\n/).filter((c) => /^\s+slug:/.test(c));
  const field = (chunk, name) => (chunk.match(new RegExp(`\\b${name}:\\s*"([^"]+)"`)) || [])[1];
  return chunks
    .map((c) => ({ slug: field(c, "slug"), name: field(c, "name"), abbr: field(c, "abbr") }))
    .filter((h) => h.slug && h.name);
}
function readAliases() {
  const src = readFileSync(join(ROOT, "src/lib/aliases.ts"), "utf8");
  const body = src.split("export const ALIASES")[1].split("};")[0];
  const out = {};
  for (const m of body.matchAll(/"?([\w-]+)"?:\s*\[([^\]]*)\]/g)) {
    out[m[1]] = [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  }
  return out;
}

// Abbreviations too ambiguous to search on their own (they collide with
// unrelated terms in the literature). The full name still carries the query.
const SKIP_ABBR = new Set(["ELA", "GH", "GIP", "MGF", "CNP", "ADH", "SST", "IAPP", "Tβ4", "α-MSH", "GDF-8"]);

// Molecule-specific extra terms the catalog name alone would miss — verified
// INNs and the spellings the literature actually uses. Additive only.
const EXTRA_TERMS = {
  eloralintide: ["LY3841136"],
  "growth-hormone": ["somatropin"],
  "alpha-msh": ["alpha-melanocyte-stimulating hormone", "alpha-MSH"],
  "thymosin-beta-4": ["thymosin beta4", "thymosin beta-4"],
  "ghk-cu": ["GHK-Cu", "copper tripeptide"],
  "igf-1-lr3": ["Long R3 IGF-1", "LR3-IGF-1"],
  "cjc-1295": ["CJC1295"],
  "pt-141": ["bremelanotide"],
  "ss-31": ["elamipretide"],
  "ara-290": ["cibinetide"],
  leptin: ["metreleptin"],
  "igf-1": ["mecasermin"],
  pth: ["teriparatide"],
  vasopressin: ["desmopressin"],
  gnrh: ["gonadorelin"],
  somatostatin: ["somatostatin-14"],
  "activin-a": ["activin A"],
  hcg: ["chorionic gonadotropin"],
  "glp-1": ["glucagon-like peptide 1"],
  gip: ["glucose-dependent insulinotropic polypeptide"],
  anp: ["atrial natriuretic peptide"],
  bnp: ["brain natriuretic peptide", "nesiritide"],
  cnp: ["C-type natriuretic peptide", "vosoritide"],
  mgf: ["mechano growth factor"],
  "mots-c": ["MOTS-c"],
};

function termsFor(h, aliases) {
  const out = [];
  const seen = new Set();
  for (const term of [h.name, h.abbr, ...(aliases[h.slug] ?? []), ...(EXTRA_TERMS[h.slug] ?? [])]) {
    if (!term || (term === h.abbr && SKIP_ABBR.has(term))) continue;
    const key = term.toLowerCase(); // both registries search case-insensitively
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(term);
  }
  return out;
}

// ── Queries ──
const CT = "https://clinicaltrials.gov/api/v2/studies";
const PM = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi";

// EXPANSION[None] = exact term, no synonym expansion. Without it CT.gov turns
// "Mechano growth factor" into every IGF-1 trial (105 hits vs 0). Exact is the
// honest count, and the linked search uses the same expression.
const ctQuery = (terms) => terms.map((t) => `EXPANSION[None]${/[\s-]/.test(t) ? `"${t}"` : t}`).join(" OR ");
const pmQuery = (terms) => terms.map((t) => `"${t}"[tiab]`).join(" OR ");

// Keep registry aliases separate. PubMed tokenizes hyphens and folds case,
// so e.g. CCK also matches the unrelated Cell Counting Kit-8 assay.
const contextual = {
  cck: ["CCK", "CCK receptor", "CCK receptors", "CCK neurons", "CCK release", "satiety", "gastrin"],
  lh: ["LH", "FSH", "GnRH", "gonadotropin", "gonadotrophin", "ovulation", "testosterone", "LH surge", "LH pulses"],
  anp: ["ANP", "natriuretic", "BNP", "NPPA", "atrial", "natriuresis"],
  crh: ["CRH", "corticotropin", "corticotrophin", "ACTH", "CRH neurons", "hypothalamic", "cortisol"],
  trh: ["TRH", "thyrotropin", "thyroid", "TSH", "prolactin", "TRH receptor"],
  pth: ["PTH", "parathyroid", "calcium", "phosphate", "vitamin D", "osteoporosis", "bone", "hyperparathyroidism"],
  dsip: ["DSIP", "sleep", "peptide", "nonapeptide"],
};

// A longer molecule name can contain the entire shorter name. Retain mixed
// papers when they independently name a familiar endpoint or receptor.
const overlaps = {
  glucagon: ["glucagon-like peptide", "glucagon receptor", "glucagon secretion", "plasma glucagon", "glucagon levels", "glucagon concentrations"],
  calcitonin: ["calcitonin gene related peptide", "calcitonin receptor", "serum calcitonin", "salmon calcitonin", "calcitonin levels"],
  insulin: ["insulin-like growth factor", "insulin resistance", "insulin sensitivity", "insulin secretion", "insulin therapy", "insulin receptor", "plasma insulin", "insulin levels"],
};

export function pubmedQuery(slug, terms) {
  if (slug === "vasopressin") return pmQuery(["vasopressin", "antidiuretic hormone", "desmopressin"]);
  if (slug === "retatrutide") return pmQuery(["retatrutide", "LY3437943"]);
  if (slug === "secretin") {
    return `(${pmQuery(terms)}) NOT (${pmQuery(["PilQ", "YscC", "secretin domain", "outer membrane secretin", "TonB"])})`;
  }
  if (Object.hasOwn(contextual, slug)) {
    const [short, ...context] = contextual[slug];
    const names = terms.filter(t => t !== short);
    if (slug === "lh") names.push("luteinising hormone");
    return `${pmQuery(names)} OR ("${short}"[tiab] AND (${pmQuery(context)}))`;
  }
  if (Object.hasOwn(overlaps, slug)) {
    const [longer, ...specific] = overlaps[slug];
    return `((${pmQuery(terms)}) NOT "${longer}"[tiab]) OR (${pmQuery(specific)})`;
  }
  return pmQuery(terms);
}

async function ctCount(q, extra = "") {
  const url = `${CT}?query.intr=${encodeURIComponent(q)}&countTotal=true&pageSize=1&fields=NCTId${extra}`;
  const { totalCount } = await getJson(url);
  if (!Number.isSafeInteger(totalCount) || totalCount < 0) throw new Error("Invalid ClinicalTrials.gov count");
  return totalCount;
}
async function pmCount(term) {
  const url = `${PM}?db=pubmed&retmode=json&retmax=0&term=${encodeURIComponent(term)}`;
  const { esearchresult } = await getJson(url);
  if (!/^\d+$/.test(esearchresult?.count) || esearchresult.error) throw new Error("Invalid PubMed count");
  return Number(esearchresult.count);
}

const FIVE_Y = new Date().getFullYear() - 4; // inclusive: this year plus the previous four

export async function fetchPapers(slug, terms) {
  const pq = pubmedQuery(slug, terms);
  const papers = await pmCount(pq);
  await sleep(400);
  const recent = await pmCount(`(${pq}) AND ${FIVE_Y}:3000[dp]`);

  return {
    papers: { total: papers, recent, recentSince: FIVE_Y },
    url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(pq)}`,
  };
}

export async function fetchOne(h, aliases) {
  const terms = termsFor(h, aliases);
  const cq = ctQuery(terms);

  // Apply the same study-type filters to counts and reader-facing links.
  const search = (type) => `&aggFilters=studyType:${type}`;
  const link = (type) => `https://clinicaltrials.gov/search?intr=${encodeURIComponent(cq)}${search(type)}`;
  const all = await ctCount(cq);
  const total = await ctCount(cq, search("int"));
  const observational = await ctCount(cq, search("obs"));
  const expandedAccess = await ctCount(cq, search("exp"));
  if (total + observational + expandedAccess !== all) {
    throw new Error("ClinicalTrials.gov study types do not reconcile");
  }
  const phases = {};
  for (const p of ["1", "2", "3", "4"]) {
    phases[p] = await ctCount(cq, `${search("int")},phase:${p}`);
    await sleep(150);
  }
  const recruiting = await ctCount(cq, search("int") + "&filter.overallStatus=RECRUITING");
  await sleep(400); // NCBI: max 3 req/s without an API key
  const { papers, url } = await fetchPapers(h.slug, terms);

  return {
    terms,
    registry: { all, observational, expandedAccess },
    trials: { total, phase1: phases["1"], phase2: phases["2"], phase3: phases["3"], phase4: phases["4"], recruiting },
    papers,
    urls: {
      trials: link("int"),
      observational: link("obs"),
      expandedAccess: link("exp"),
      papers: url,
    },
  };
}

// ── Emit ──
function emit(data, retrieved) {
  const lines = Object.entries(data).map(([slug, d]) => `  ${JSON.stringify(slug)}: ${JSON.stringify(d)},`);
  return `// GENERATED by scripts/fetch-evidence.mjs — do not edit by hand.
// Live registry counts per molecule: ClinicalTrials.gov interventional-search
// hits by phase, and PubMed Title/Abstract hits (all-time + last five years).
// Search hits, not curated sets; see the script header and /methodology.
// Retrieved ${retrieved}.

export interface LiveEvidence {
  /** The exact search terms used (name, abbreviation, verified aliases). */
  terms: string[];
  registry: { all: number; observational: number; expandedAccess: number };
  /** Only interventional studies contribute to these counts. */
  trials: { total: number; phase1: number; phase2: number; phase3: number; phase4: number; recruiting: number };
  papers: { total: number; recent: number; recentSince: number };
  /** The live queries the counts came from — re-run them to check. */
  urls: { trials: string; observational: string; expandedAccess: string; papers: string };
}

export const LIVE_EVIDENCE_RETRIEVED = ${JSON.stringify(retrieved)};

export const LIVE_EVIDENCE: Record<string, LiveEvidence> = {
${lines.join("\n")}
};
`;
}

async function main() {
  const only = process.argv[2];
  if (!only || only === "--digest-only") {
    const { tsImport } = await import("tsx/esm/api");
    await tsImport("./evidence-digest.ts", import.meta.url);
    if (only) return;
  }
  const aliases = readAliases();
  const catalog = readCatalog().filter((h) => !only || h.slug === only);
  const retrieved = new Date().toISOString().slice(0, 10);
  const data = {};
  let failed = 0;
  for (const h of catalog) {
    try {
      data[h.slug] = await fetchOne(h, aliases);
      const d = data[h.slug];
      console.log(
        `${h.slug.padEnd(24)} trials ${String(d.trials.total).padStart(6)}  papers ${String(d.papers.total).padStart(7)}  (${d.terms.join(" | ")})`,
      );
    } catch (e) {
      failed++;
      console.error(`FAIL ${h.slug}: ${e.message}`);
    }
  }
  if (only) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  if (failed) {
    console.error(`${failed} molecule(s) failed; not writing.`);
    process.exitCode = 1;
    return;
  }
  writeFileSync(join(ROOT, "src/lib/evidence-live.ts"), emit(data, retrieved));
  console.log(`wrote src/lib/evidence-live.ts (${Object.keys(data).length} molecules, ${retrieved})`);
}

if (import.meta.main) main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
