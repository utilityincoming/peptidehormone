import type { Metadata } from "next";
import { canonicalEssay, type Insight } from "./insights";

export const SITE_TITLE = "Peptide Hormones: Examples, Functions & Evidence Guide";
export const SITE_DESCRIPTION =
  "Explore peptide hormone mechanisms and pharmacokinetics in an evidence-graded reference. Compare analogs and use bench calculators for reconstitution and half-life.";

// The budget limits optional enrichment. Keep the authored lead and aliases intact.
const MAX = 158;
const ENRICH_BELOW = MAX - 20;
const sentences = new Intl.Segmenter("en", { granularity: "sentence" });

/** Append only complete, consecutive sentences from the page's own prose. */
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
    for (const { segment } of sentences.segment(extra)) {
      const sentence = segment.trim();
      const candidate = `${body} ${sentence}`.trim();
      if (candidate.length > budget || !/[.!?]["’”)]?$/.test(sentence)) break;
      body = candidate;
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
    description: insight.summary,
  });
}
