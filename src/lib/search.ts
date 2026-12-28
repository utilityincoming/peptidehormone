import { readingPaths } from "./reading-paths";
import { searchText } from "./search-text";
// Site-wide search. A single flat index is assembled at module load from every
// content source — molecule monographs, editorial insights, signalling
// families, glossary terms, and the tools — and scored with a small,
// dependency-free ranking function. The same index and scorer back both the
// client command palette (SearchDialog) and the server-rendered /search page,
// so results are identical whether or not JavaScript runs.

import { ATLAS, ATLAS_DIRECTORY, ATLAS_METHOD, atlasPath } from "./atlas";
import { SEARCH_KIND, type ResultType } from "./search-types";
import { TOOLS } from "@/lib/tools";
import { HORMONES } from "@/lib/hormones";
import { INSIGHTS } from "@/lib/insights";
import { FAMILIES, getFamily } from "@/lib/families";
import { ALL_TERMS } from "@/lib/glossary";
import { catalogNames, normalizeName, type NameMatch } from "./catalog-search";
import { aliasesFor } from "@/lib/aliases";

export type SearchKind = "Hormone" | "Insight" | "Family" | "Term" | "Tool" | "Receptor" | "Path";

export interface SearchRecord {
  /** Stable id — unique across the whole index. */
  id: string;
  kind: SearchKind;
  badge?: "Dataset" | "Calculator" | "Tool";
  title: string;
  /** One-line description shown under the title. */
  subtitle: string;
  href: string;
  /**
   * Extra searchable text that should match but need not be displayed —
   * abbreviations, aliases, family names, structural class, etc. Lower-cased
   * and joined once at build time.
   */
  keywords: string;
  /**
   * Base importance, breaking ties between records that score equally on text.
   * Higher sorts first. Molecules and insights are the primary destinations.
   */
  weight: number;
  catalogNames?: { key: string; name: NameMatch }[];
  receptorKeys?: string[];
  matchedName?: NameMatch;
}

const STATIC_PAGES: { badge?: SearchRecord["badge"]; title: string; subtitle: string; href: string; keywords?: string }[] = [
  { title: "Catalog", subtitle: "Every molecule, filterable by family and evidence tier.", href: "/catalog" },
  { title: "Insights", subtitle: "Long-form, evidence-led deep-dives.", href: "/insights" },
  { title: "Reading paths", subtitle: "Follow a sequence of essays by topic.", href: "/insights#reading-path-options" },
  { badge: "Dataset", title: "Q4 2026 peptide development landscape", subtitle: "Clinical pipeline figures, downloads and source records.", href: "/pipeline#q4-2026", keywords: "clinical trials dataset registry" },
  { badge: "Dataset", title: "Half-life explorer", subtitle: "Compare reported durations, evidence and routes. Download the CSV.", href: "/tools/half-life#pk", keywords: "pk pharmacokinetics dataset half life half-life csv halflife" },
  { title: "Families", subtitle: "The signaling families and every molecule in each.", href: "/families" },
  { title: "Research-use status", subtitle: "Evidence and regulatory status of research-use peptides.", href: "/available" },
  { title: "Glossary", subtitle: "Peptide-science vocabulary, defined in plain language.", href: "/glossary" },
  { title: "Why peptides", subtitle: "Signalling as language — the idea behind the reference.", href: "/why-peptides" },
  {
    title: "Receptor atlas",
    subtitle: `Browse ${ATLAS.length} receptor profiles by name or symbol.`,
    href: ATLAS_DIRECTORY,
    keywords: "directory targets",
  },
  {
    badge: "Dataset", title: "Receptor binding data",
    subtitle: "Download receptor atlas CSV files with binding measurements, assay conditions and citations.",
    href: ATLAS_METHOD,
    keywords: "affinity dataset downloads",
  },
  { title: "Methodology", subtitle: "How entries are researched and evidence is graded.", href: "/methodology" },
];

function truncate(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

/**
 * Assemble the flat search index from all content sources. Pure and
 * deterministic — safe to compute once at module scope.
 */
export function buildSearchIndex(): SearchRecord[] {
  const records: SearchRecord[] = [];

// Extra search-only terms per molecule: development codes and closely associated
// names readers type that are NOT formal brand aliases (those live in aliases.ts).
// Matched for ranking, never displayed. EloraTZP is the eloralintide+tirzepatide
// combination — associated with the molecule, so it should find this page.
const HORMONE_SEARCH_TERMS: Record<string, string[]> = {
  eloralintide: ["LY3841136", "EloraTZP"],
  "thymosin-alpha-1": ["thymosin alpha-1", "thymosin alpha 1", "TA1"],
};

  for (const h of HORMONES) {
    const family = getFamily(h.family);
    const keywords = [
      h.abbr,
      h.class,
      h.receptor,
      family?.name,
      h.type,
      ...aliasesFor(h.slug),
      ...(HORMONE_SEARCH_TERMS[h.slug] ?? []),
    ]
      .filter(Boolean)
      .join(" ");
    records.push({
      id: `hormone:${h.slug}`,
      kind: "Hormone",
      title: h.name,
      subtitle: truncate(h.summary),
      href: `/hormones/${h.slug}`,
      keywords: keywords.toLowerCase(),
      weight: 5,
      catalogNames: catalogNames(h).map(name => ({ key: normalizeName(name.label), name })),
    });
  }

  for (const i of INSIGHTS) {
    const family = getFamily(i.family);
    const extra = i.slug === "eloratzp" ? "EloraTZP elora tzp" : "";
    const keywords = [family?.name, i.dek, ...(i.hormones ?? []), extra].filter(Boolean).join(" ");
    records.push({
      id: `insight:${i.slug}`,
      kind: "Insight",
      title: i.title,
      subtitle: i.summary,
      href: `/insights/${i.slug}`,
      keywords: keywords.toLowerCase(),
      weight: 4,
    });
  }

  for (const entry of ATLAS) {
    records.push({
      id: `receptor:${entry.id}`, kind: "Receptor",
      title: `${entry.name} (${entry.symbol})`, subtitle: truncate(entry.lead),
      receptorKeys: [entry.symbol, entry.id, entry.name].map(normalizeName),
      href: atlasPath(entry.id), keywords: `receptor atlas ${entry.id.toLowerCase()}`, weight: 4,
    });
  }

  for (const f of FAMILIES) {
    records.push({
      id: `family:${f.slug}`,
      kind: "Family",
      title: f.name,
      subtitle: truncate(f.blurb),
      href: `/families/${f.slug}`,
      keywords: `${f.examples} ${f.tagline}`.toLowerCase(),
      weight: 3,
    });
  }

  for (const t of ALL_TERMS) {
    const keywords = [t.abbr, ...(t.aka ?? [])].filter(Boolean).join(" ");
    records.push({
      id: `term:${t.slug}`,
      kind: "Term",
      title: t.term,
      subtitle: truncate(t.def),
      href: `/glossary#${t.slug}`,
      keywords: keywords.toLowerCase(),
      weight: 2,
    });
  }

  for (const path of readingPaths) {
    records.push({
      id: path.id, kind: "Path", title: path.name + " reading path",
      subtitle: path.question, href: "/insights#" + path.id,
      keywords: path.group.toLowerCase(), weight: 2,
    });
  }

  for (const t of TOOLS) {
    records.push({
      id: `tool:${t.href}`,
      kind: "Tool",
      badge: ["half-life","concentration"].includes(t.preview) ? "Calculator" : "Tool",
      title: t.name,
      subtitle: truncate(t.blurb),
      href: t.href,
      keywords: "tool calculator " + (t.keywords ?? ""),
      weight: 3,
    });
  }

  for (const p of STATIC_PAGES) {
    records.push({
      id: `page:${p.href}`,
      kind: p.href === "/insights#reading-path-options" ? "Path" : "Tool",
      badge: p.badge,
      title: p.title,
      subtitle: p.subtitle,
      href: p.href,
      keywords: p.keywords ? "page section " + p.keywords : "page section",
      weight: 1,
    });
  }

  return records;
}

/** Prebuilt index — content is static, so it is assembled once. */
export const SEARCH_INDEX: SearchRecord[] = buildSearchIndex();

/**
 * Score a single record against a set of lower-cased query tokens. Returns 0
 * when any token fails to match anywhere, so results always contain every word
 * the user typed (AND semantics). Higher is better.
 */
function scoreRecord(record: SearchRecord, tokens: string[]): number {
  const title = searchText(record.title);
  const haystack = searchText(`${title} ${record.keywords} ${record.subtitle}`);

  let score = 0;
  for (const token of tokens) {
    if (!haystack.includes(token)) return 0;

    if (title === token) {
      score += 100; // exact title hit
    } else if (title.startsWith(token)) {
      score += 60;
    } else if (new RegExp(`\\b${escapeRegExp(token)}`).test(title)) {
      score += 40; // word-boundary hit inside the title
    } else if (title.includes(token)) {
      score += 25;
    } else if (record.keywords.includes(token)) {
      score += 12;
    } else {
      score += 5; // subtitle-only hit
    }
  }

  return score + record.weight;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface SearchOptions {
  /** Max results to return. Default 20. */
  limit?: number;
  kind?: SearchKind;
}

/**
 * Run a query against an index (defaults to the prebuilt one). Returns records
 * ranked best-first. Empty/blank queries return an empty list.
 */
export function searchRecords(
  query: string,
  index: SearchRecord[] = SEARCH_INDEX,
  { limit = 20, kind }: SearchOptions = {},
): SearchRecord[] {
  const tokens = searchText(query)
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) return [];

  const nameKey = normalizeName(query);
  const scored: { record: SearchRecord; score: number }[] = [];
  for (const record of index) {
    if (kind && record.kind !== kind) continue;
    const catalogMatch = nameKey && record.catalogNames?.find(entry => entry.key === nameKey);
    if (catalogMatch) {
      const exactTitle = record.title.toLowerCase() === query.trim().toLowerCase();
      const name = catalogMatch.name;
      const showLabel = name.label !== record.title || name.note;
      scored.push({
        record: showLabel ? { ...record, matchedName: name } : record,
        score: 1000 + Number(exactTitle),
      });
      continue;
    }
    // Exact catalog names (including Humanin) win ties with atlas symbols.
    // Only normalize the complete identifier or name, preserving multi-word AND search.
    const score = record.receptorKeys?.includes(nameKey) ? 999 : scoreRecord(record, tokens);
    if (score > 0) scored.push({ record, score });
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.record.title.localeCompare(b.record.title);
  });

  return scored.slice(0, limit).map((s) => s.record);
}

/** Count the complete set of matches before applying the view's result limit. */
export function searchWithCounts(query: string, type: ResultType, limit: number) {
  const matches = searchRecords(query, SEARCH_INDEX, { limit: SEARCH_INDEX.length });
  const totals: Partial<Record<SearchKind, number>> = {};
  for (const record of matches) totals[record.kind] = (totals[record.kind] ?? 0) + 1;
  const counts = {
    all: matches.length,
    molecule: totals[SEARCH_KIND.molecule] ?? 0,
    family: totals[SEARCH_KIND.family] ?? 0,
    article: totals[SEARCH_KIND.article] ?? 0,
  };
  const kind = SEARCH_KIND[type];
  const results = kind ? matches.filter(record => record.kind === kind) : matches;
  const suggestion = !matches.length && (type === "all" || type === "molecule")
    ? spellingSuggestion(query.trim().toLowerCase()) : undefined;
  return { counts, results: results.slice(0, limit), suggestion };
}

// One insertion, deletion, substitution or adjacent transposition. Never guess
// numbered analogs, short symbols or ambiguous names.
function spellingSuggestion(word: string) {
  if (!/^[a-z]{6,40}$/.test(word)) return;
  const candidates = SEARCH_INDEX.filter(record => {
    if (record.kind !== "Hormone") return false;
    const name = record.title.toLowerCase();
    if (!/^[a-z]+$/.test(name) || Math.abs(name.length - word.length) > 1) return false;
    let i = 0;
    while (i < word.length && name[i] === word[i]) i++;
    if (name.length !== word.length) {
      const [long, short] = name.length > word.length ? [name, word] : [word, name];
      return long.slice(i + 1) === short.slice(i);
    }
    return name.slice(i + 1) === word.slice(i + 1) ||
      (name[i] === word[i+1] && name[i+1] === word[i] && name.slice(i+2) === word.slice(i+2));
  });
  return candidates.length === 1 ? candidates[0] : undefined;
}

export function relatedSearch(record: SearchRecord) {
  if (record.kind === "Hormone") return { href: record.href + "#receptor-actions", title: "Check receptor actions" };
  if (record.id.startsWith("path-") || record.kind === "Insight") return { href: "/insights#reading-path-options", title: "Browse reading paths" };
  if (record.kind === "Receptor") return { href: ATLAS_METHOD, title: "Inspect binding measurements" };
  if (record.badge === "Calculator" || record.badge === "Tool") return { href: "/tools", title: "Browse bench tools" };
  if (record.href === "/tools/half-life#pk") return { href: "/tools/half-life", title: "Open the half-life model" };
}
