import { INSIGHTS } from "./insights";
import { getHormone } from "./hormones";
import { getFamily } from "./families";

/**
 * One label per URL. Navigation, footer, breadcrumbs and cross-links all name
 * a destination the same way: an essay by its editorial title, a molecule by
 * its name, a family by its name, a hub by the label below.
 */
export const HUB_LABELS: Record<string, string> = {
  "/": "Peptide Hormone",
  "/catalog": "Catalog",
  "/families": "Families",
  "/insights": "Insights",
  "/compare": "Comparisons",
  "/tools": "Tools",
  "/glossary": "Glossary",
  "/available": "Research-use status",
  "/methodology": "Methodology",
  "/research": "Research agent",
  "/research/pass": "Research Pass",
  "/tools/compare": "Analog comparison",
  "/why-peptides": "Why peptides",
  "/what-is-a-peptide-hormone": "What a peptide hormone actually is",
};

/** The canonical anchor text for an internal path, when it has one. */
export function canonicalLabel(href: string): string | undefined {
  if (/[?#]/.test(href)) return undefined;
  if (HUB_LABELS[href]) return HUB_LABELS[href];
  const [, kind, slug] = href.split("/");
  if (kind === "insights") return INSIGHTS.find((i) => i.slug === slug)?.title;
  if (kind === "hormones") return getHormone(slug)?.name;
  if (kind === "families") return getFamily(slug)?.name;
  return undefined;
}

/** Other names a writer may already have used for the same destination. */
const HUB_ALIASES: Record<string, string[]> = {
  "/catalog": ["The catalog", "The full catalog", "Browse the catalog", "Browse the full catalog", "The evidence-graded catalog", "See the evidence-graded catalog"],
  "/families": ["Signaling families", "All families"],
  "/tools": ["Tools & calculators", "Research tools & calculators", "All tools & calculators"],
  "/methodology": ["Methodology & standards"],
  "/available": ["Research-use status of catalog peptides", "The research-use status index", "Research-use status index"],
  "/insights": ["All insights"],
  "/compare": ["Compare", "All comparisons"],
};

function namesFor(href: string, anchor: string): string[] {
  const [, kind, slug] = href.split("/");
  const names = [anchor, ...(HUB_ALIASES[href] ?? [])];
  if (kind === "hormones") {
    const h = getHormone(slug);
    if (h?.abbr) names.push(h.abbr, `${h.name} (${h.abbr})`);
  }
  if (kind === "families") {
    const short = anchor.replace(/\s+signaling$/i, "");
    names.push(`The ${anchor} family`, `${anchor} family`, `The ${short} family`, `${short} family`);
  }
  return names.sort((a, b) => b.length - a.length);
}

const fold = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/&amp;/g, "&").replace(/(?<=\w)-(?=\w)/g, " ").trim();
const strip = (s: string) => s.replace(/^\s*→\s*/, "").trim();

/**
 * Split a hand-written cross-link label into the canonical anchor and a gloss
 * shown as plain text beside it. The gloss is whatever the old label said
 * beyond the destination's name, so nothing the writer added is lost; a label
 * that only restated the name leaves no gloss.
 */
export function splitLabel(href: string, label: string): { anchor: string; gloss?: string } {
  const anchor = canonicalLabel(href);
  if (!anchor) return { anchor: label };
  const raw = strip(label);
  const r = fold(raw).replace(/[.?!]+$/, "");
  for (const name of namesFor(href, anchor)) {
    const n = fold(name).replace(/[.?!]+$/, "");
    if (r === n || fold(anchor).includes(r)) return { anchor };
    for (const lead of ["", "the ", "a ", "an "]) {
      if (!r.startsWith(lead + n)) continue;
      const rest = raw.slice(lead.length + n.length);
      if (rest && !/^[\s,:;—–(-]/u.test(rest)) continue;
      const gloss = rest.replace(/^[\s,:;—–-]+/u, "").trim();
      if (!gloss || /^family$/i.test(gloss)) return { anchor };
      return { anchor, gloss };
    }
  }
  // "Part of the title — gloss": the part before the dash already names it.
  for (const sep of [/\s+[—–]\s+/u, /:\s+/u]) {
    const [head, ...tail] = raw.split(sep);
    if (tail.length && fold(anchor).includes(fold(head))) return { anchor, gloss: tail.join(", ") };
  }
  // The label names the destination some other way: keep all of it as the gloss.
  const gloss = raw.replace(/\s+[—–]\s+/gu, ", ");
  // Lower-case an opening common word so the gloss reads as a continuation;
  // names and acronyms keep their case.
  const common = /^(Why|How|What|When|Where|Which|The|A|An|Another|One|Two|Three|Four|Time|Keeping|Early)\b/;
  return { anchor, gloss: common.test(gloss) ? gloss[0].toLowerCase() + gloss.slice(1) : gloss };
}
