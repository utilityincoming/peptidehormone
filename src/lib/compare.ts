// Static A-vs-B comparison routes, derived from catalog parent/child links
// plus a small allowlist of high-intent cross-lineage pairs. Selected pairs
// carry sourced editorial content in addition to the catalog fields.

import { comparedReceptors, RECEPTORS, type ReceptorId } from "./receptor-actions";
import { documentedAction } from "./receptor-sources";
import { referencesFor } from "./references";
import { composeMetaDescription } from "./meta";
import { HORMONES, getHormone, halfLifeAnswer, type Hormone } from "./hormones";
import { aliasesFor } from "./aliases";
import { comparisonEditorial } from "./compare-editorials";

export function comparePairPath(a: string, b: string): string {
  return `${a}-vs-${b}`;
}

/** Link target for a comparison, always in canonical (alphabetical) order so it never redirects. */
export function compareHref(a: string, b: string): string {
  const [first, second] = a < b ? [a, b] : [b, a];
  return `/compare/${comparePairPath(first, second)}`;
}

export function parseComparePair(pair: string): [string, string] | null {
  const parts = pair.split("-vs-");
  if (parts.length !== 2) return null;
  const [a, b] = parts;
  if (!a || !b || a === b) return null;
  if (!getHormone(a) || !getHormone(b)) return null;
  return [a, b];
}

// Cross-lineage pairs people actually search. Same-parent pairs are generated
// from `Hormone.parent` automatically; this list is only the extras.
const EXTRA_PAIRS: [string, string][] = [
  // Preserve published pairs after retiring single model inputs for
  // formulation-specific tesamorelin and fragment-specific kisspeptin.
  ...["growth-hormone", "igf-1", "ghrelin", "somatostatin", "octreotide", "pasireotide"]
    .map((slug): [string, string] => ["tesamorelin", slug]),
  ...["gnrh", "lh", "fsh", "hcg", "leuprolide", "goserelin", "cetrorelix"]
    .map((slug): [string, string] => ["kisspeptin", slug]),
  // Preserve existing DSIP comparisons without assuming human clearance.
  ...["oxytocin", "crh", "vasopressin", "trh"]
    .map((slug): [string, string] => ["dsip", slug]),
  // ARA-290 has a review estimate without a human modeling cohort.
  ["ara-290", "ss-31"],
  ["semaglutide", "tirzepatide"],
  ["tirzepatide", "retatrutide"],
  ["survodutide", "tirzepatide"],
  ["cjc-1295", "ipamorelin"],
  ["sermorelin", "ipamorelin"],
  ["tesamorelin", "ipamorelin"],
  ["bpc-157", "tb-500"],
  ["semaglutide", "cagrilintide"],
  ["eloralintide", "tirzepatide"],
  ["brenipatide", "tirzepatide"],
];

function undirectedKey(a: string, b: string): string {
  return a < b ? `${a}\0${b}` : `${b}\0${a}`;
}

// New pairs need two quantified axes, context and independent sources on
// both sides. Keep published lineage and editorial URLs even with missing data.
export function comparisonReady(h: Hormone) {
  return Boolean(h.mw && h.mw > 0 && h.halfLifeMin && h.halfLifeMin > 0 &&
    h.receptor.trim() && h.mechanism.trim().length >= 150 && h.facts.length >= 2 &&
    new Set(referencesFor(h.slug).map(r => r.pmid)).size >= 2);
}

/** Both directions of every static pair, for generateStaticParams. */
export function staticComparePairs(): [string, string][] {
  const undirected = new Set<string>();
  const add = (a: string, b: string) => {
    if (a === b) return;
    if (!getHormone(a) || !getHormone(b)) return;
    undirected.add(undirectedKey(a, b));
  };

  const byParent = new Map<string, string[]>();
  for (const h of HORMONES) {
    if (!h.parent) continue;
    const list = byParent.get(h.parent) ?? [];
    list.push(h.slug);
    byParent.set(h.parent, list);
  }
  for (const [parent, kids] of byParent) {
    for (const k of kids) add(parent, k);
    for (let i = 0; i < kids.length; i++) {
      for (let j = i + 1; j < kids.length; j++) add(kids[i], kids[j]);
    }
  }
  for (const [a, b] of EXTRA_PAIRS) add(a, b);

  const eligible = HORMONES.filter(comparisonReady);
  for (const a of eligible) {
    for (const b of eligible) {
      if (a.slug < b.slug && a.family === b.family) add(a.slug, b.slug);
    }
  }

  const out: [string, string][] = [];
  for (const key of undirected) {
    const [x, y] = key.split("\0");
    out.push([x, y], [y, x]);
  }
  return out;
}

/** Stable alphabetical slug order, including parent and child records. */
export function canonicalComparePair(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a];
}

/** Unique undirected pairs, each in its canonical direction. */
export function uniqueComparePairs(): [string, string][] {
  const seen = new Set<string>();
  const out: [string, string][] = [];
  for (const [a, b] of staticComparePairs()) {
    const key = undirectedKey(a, b);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(canonicalComparePair(a, b));
  }
  return out;
}

// Catalog parents group related records. They do not establish sequence origin.
export function comparisonSummary(h: Hormone) {
  if (h.slug === "tesamorelin") return h.lead;
  if (h.slug === "pt-141") {
    return "The FDA approved bremelanotide for acquired, generalized hypoactive sexual desire disorder in premenopausal women.";
  }
  return h.summary;
}

const targetList = new Intl.ListFormat("en");

function targetName(id: ReceptorId) {
  if (id === "AMY") return "amylin receptors";
  if (id === "GLP1R") return "the GLP-1 receptor (GLP-1R)";
  const name = RECEPTORS[id];
  if (!name.includes("receptor")) return name;
  return "the " + name.replace(/^[A-Z](?=[a-z]{2})/, c => c.toLowerCase());
}

function targetDescription(h: Hormone): string {
  switch (h.slug) {
    case "exenatide":
      return "Exenatide is synthetic exendin-4, a peptide that activates the GLP-1 receptor.";
    case "ipamorelin":
      return "Ipamorelin is a synthetic pentapeptide that activates the ghrelin receptor.";
    case "mgf":
      return "Full-length MGF activated the IGF-1 receptor in a laboratory assay. The isolated E-peptide showed no activation in that assay and its direct receptor remains unknown.";
    case "ara-290":
      return "Researchers have proposed the EPOR–CD131 complex as a target of cibinetide.";
    case "ss-31":
      return "Elamipretide binds cardiolipin, a lipid in the inner mitochondrial membrane.";
    case "thymosin-beta-4":
      return "Full-length thymosin β4 binds individual actin molecules.";
    case "tb-500":
      return "TB-500 is an acetylated seven-residue fragment of thymosin β4 with no established receptor.";
    case "ghrelin":
      return "Acylated ghrelin is the natural ligand for the ghrelin receptor (GHS-R1a).";
    case "glp-1":
      return "Native GLP-1 activates the GLP-1 receptor and is rapidly cleaved by DPP-4.";
    case "pyy":
      return "The PYY3–36 form of peptide YY activates the Y2 receptor.";
  }
  if (h.receptorActions === "unidentified") return `No direct receptor has been established for ${h.name}.`;

  const targets = comparedReceptors([h.receptorActions]);
  const actions = (["agonist", "antagonist"] as const).flatMap(action => {
    const names = targets.filter(id => documentedAction(h, id) === action).map(targetName);
    if (!names.length) return [];
    const verb = action === "agonist" ? "activates" : "blocks";
    return [`${verb} ${targetList.format(names)}`];
  });
  return actions.length ? `${h.name} ${actions.join(" and ")}.` : h.mechanism;
}

// Some monographs cite a trial, poster or registry directly on the fact rather
// than in the reading list. Keep these links separate from route eligibility.
export function comparisonFacts(h: Hormone) {
  // Exenatide also needs the isolation paper to substantiate its origin.
  if (h.slug !== "exenatide" && referencesFor(h.slug).length) return [];
  return h.facts.flatMap((text, i) => {
    const sources = h.factSources[i];
    return sources?.length ? [{ text, sources }] : [];
  });
}

function label(h: Hormone): string {
  return h.abbr ?? h.name;
}

export function compareFaq(a: Hormone, b: Hormone): { q: string; a: string }[] {
  const editorial = comparisonEditorial(a.slug, b.slug);
  if (editorial) return editorial.faqs;
  const faqs = [
    {
      q: `How do ${a.name} and ${b.name} act?`,
      a: `${targetDescription(a)} ${targetDescription(b)}`,
    },
  ];
  if (a.halfLife || b.halfLife || a.pkNote || b.pkNote) {
    const describe = (h: Hormone) => `${h.name} — ${h.halfLife ? h.halfLife + "." : halfLifeAnswer(h)}`;
    faqs.push({
      q: `How do the half-lives of ${label(a)} and ${label(b)} compare?`,
      a: `${describe(a)} ${describe(b)}`,
    });
  }
  const aAliases = aliasesFor(a.slug);
  // Brand-name FAQ only. Retatrutide's alias is a media nickname (GLP-3), not a brand —
  // the monograph FAQ explains that; a compare page must not call it a brand name.
  if (aAliases.length && a.slug !== "retatrutide") {
    faqs.push({
      q: `Is ${a.name} the same as ${aAliases[0]}?`,
      a: `${aAliases.join(", ")} ${aAliases.length === 1 ? "is a brand name" : "are brand names"} of ${a.name}. This comparison describes the molecules, not branded products.`,
    });
  }
  return faqs;
}

export function compareMetaTitle(a: Hormone, b: Hormone): string {
  if (comparisonEditorial(a.slug, b.slug)) return `${label(a)} vs ${label(b)}: Evidence & Safety`;
  const left = aliasesFor(a.slug)[0] ? `${a.name} (${aliasesFor(a.slug)[0]})` : label(a);
  const right = aliasesFor(b.slug)[0] ? `${b.name} (${aliasesFor(b.slug)[0]})` : label(b);
  return `${left} vs ${right}`;
}

export function compareMetaDescription(a: Hormone, b: Hormone): string {
  const editorial = comparisonEditorial(a.slug, b.slug);
  if (compareHref(a.slug, b.slug) === "/compare/sermorelin-vs-tesamorelin") {
    return "Sermorelin uses 29 amino acids of GHRH and tesamorelin uses 44. Compare Geref and Egrifta, their FDA histories and the outcomes studied in humans.";
  }
  if (editorial) return editorial.description;
  // Clamped by the shared composer: the old concatenation ran 250–345 characters,
  // twice what a result snippet shows, so Google rewrote it from page text.
  return composeMetaDescription(
    `${a.name} vs ${b.name}: type, evidence tier, receptor, molecular weight, and half-life side by side.`,
    `${comparisonSummary(a)} ${comparisonSummary(b)}`,
  );
}
