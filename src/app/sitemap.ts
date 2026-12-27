import type { MetadataRoute } from "next";
import { primerDates } from "@/lib/primer";
import { TOOLS } from "@/lib/tools";
import { ATLAS, atlasPath } from "@/lib/atlas";
import { FAMILIES } from "@/lib/families";
import { HORMONES } from "@/lib/hormones";
import { INDEX_ESSAYS } from "@/lib/insights";
import { uniqueComparePairs, comparePairPath } from "@/lib/compare";

import { SITE_URL as BASE } from "@/lib/jsonld";
import { comparisonEditorial } from "@/lib/compare-editorials";

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  // Hubs a crawler should reach first, then the reference bodies.
  const hubs = [
    "",
    "/catalog",
    "/pipeline",
    "/families",
    "/insights",
    "/available",
    "/tools",
    "/glossary",
    "/what-is-a-peptide-hormone",
    "/why-peptides",
    "/methodology",
    "/corrections",
    "/research",
    "/compare",
  ];

  const entries: Entry[] = [
    ...hubs.map((path) => ({
      url: `${BASE}${path || "/"}`,
      ...(path === "/what-is-a-peptide-hormone" ? { lastModified: primerDates.dateModified } : {}),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.9,
    })),
    ...FAMILIES.map((f) => ({
      url: `${BASE}/families/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ATLAS.map(({ id }) => ({
      url: BASE + atlasPath(id),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...INDEX_ESSAYS.map((i) => ({
      url: `${BASE}/insights/${i.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      lastModified: i.updated,
    })),
    ...HORMONES.map((h) => ({
      url: `${BASE}/hormones/${h.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...TOOLS.filter((tool) => !tool.href.includes("#")).map((tool) => ({
      url: `${BASE}${tool.href}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // One direction per pair: the reverse route canonicalises to this one, and a
    // sitemap that lists both tells Search Console we have twice the duplicates.
    ...uniqueComparePairs().map(([a, b]) => ({
      url: `${BASE}/compare/${comparePairPath(a, b)}`,
      lastModified: comparisonEditorial(a, b)?.updated,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];

  return entries;
}
