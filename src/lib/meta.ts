import type { Metadata } from "next";
import { canonicalEssay, type Insight } from "./insights";

// Meta-description composition. Catalog and family records keep a terse
// `summary` / `tagline` for cards and heroes; those same one-liners were being
// emitted verbatim as <meta name="description">, leaving many pages well under
// the ~150–160 characters search engines will render. This composer keeps the
// visible one-liner untouched and lengthens only the meta/OG description by
// appending whole sentences of the page's own hand-written prose (a hormone's
// mechanism, a family's overview), clamped to a search-friendly length.

/** Longest meta description we emit. Google renders ~155–160 chars. */
const MAX = 158;
/** Below this, a description is worth enriching from body prose. */
const ENRICH_BELOW = MAX - 20;

/** Split prose into whole sentences, keeping terminal punctuation. */
function sentences(text: string): string[] {
  const trimmed = text.trim();
  return trimmed.match(/[^.!?]+[.!?]+(?=\s|$)/g)?.map((s) => s.trim()) ?? [trimmed];
}

/** Clamp to `budget` at a word boundary, trimming a dangling connector.
 *  The result — ellipsis included — never exceeds `budget`. */
function clampWords(s: string, budget: number): string {
  if (s.length <= budget) return s;
  const room = budget - 1; // reserve one char for the ellipsis
  let cut = s.slice(0, room + 1);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > 0) cut = cut.slice(0, lastSpace);
  cut = cut.slice(0, room).replace(/[\s,;:—–-]+$/u, "");
  return `${cut}…`;
}

/**
 * Build a meta description from a lead one-liner plus optional body prose.
 *
 * - `base` is always kept in full (it is the card/hero copy).
 * - When `base` is short, whole sentences of `extra` are appended until the
 *   budget is reached; if even the first sentence overflows, it is word-clamped.
 * - `suffix` (e.g. " Also known as …") is reserved out of the budget so brand
 *   aliases are never truncated.
 */
export function composeMetaDescription(
  base: string,
  extra?: string,
  opts?: { suffix?: string; max?: number },
): string {
  const max = opts?.max ?? MAX;
  const suffix = opts?.suffix ?? "";
  const budget = max - suffix.length;
  let body = base.trim();

  if (extra && body.length < Math.min(ENRICH_BELOW, budget)) {
    for (const s of sentences(extra)) {
      const candidate = `${body} ${s}`.trim();
      if (candidate.length <= budget) {
        body = candidate;
      } else {
        // The next whole sentence overflows. If we are still short of the
        // target, word-clamp it in so we reach a useful length rather than
        // leaving a stub; if we have already filled out, stop cleanly.
        if (body.length < ENRICH_BELOW) body = clampWords(candidate, budget);
        break;
      }
    }
  }

  return body + suffix;
}

/** Next replaces a nested openGraph object at each route boundary. Supply the
 * entire card here so a child cannot inherit the homepage URL or image. */
/** Must match the root layout's title template. */
const BRAND_SUFFIX = " · Peptide Hormone";
/** Longest <title> we aim for; Google shows roughly 60–65 characters. */
const MAX_TITLE = 65;

export function pageMetadata({ path, title, description, image = "/opengraph-image", article = false, robots, cardTitle }: {
  path: string; title: string; description: string; image?: string;
  article?: boolean; robots?: Metadata["robots"];
  /** Title for OG/Twitter cards when it differs from the <title> tag: the
   *  editorial title a reader sees as the H1 and the index label. */
  cardTitle?: string;
}): Metadata {
  const card = { title: cardTitle ?? title, description, images: [image] };
  // The layout template appends " · Peptide Hormone". When that would push the
  // <title> past what a result shows, emit the page title alone so the topic,
  // not the brand, survives Google's truncation.
  const fitsTemplate = title.length + BRAND_SUFFIX.length <= MAX_TITLE;
  return {
    title: fitsTemplate ? title : { absolute: title }, description, alternates: { canonical: path }, robots,
    openGraph: { ...card, type: article ? "article" : "website", url: path, siteName: "Peptide Hormone" },
    twitter: { ...card, card: "summary_large_image" },
  };
}

export function insightMetadata(insight: Insight, title: string): Metadata {
  const path = `/insights/${canonicalEssay(insight)}`;
  // " — Reference Guide" was a keyword filler on most essay titles; it added
  // length without describing the page.
  title = title.replace(/\s+[—·|-]\s+Reference Guide$/, "");
  return pageMetadata({
    path, title, cardTitle: insight.title, article: true, image: `/insights/${insight.slug}/opengraph-image`,
    description: clampWords(insight.dek, MAX),
  });
}
