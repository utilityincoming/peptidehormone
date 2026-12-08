import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools";
import { FAMILIES } from "@/lib/families";
import { HORMONES } from "@/lib/hormones";
import { INSIGHTS } from "@/lib/insights";
import { uniqueComparePairs, comparePairPath } from "@/lib/compare";
import { VENDORS } from "@/lib/affiliate";

import { SITE_URL as BASE } from "@/lib/jsonld";
import { comparisonEditorial } from "@/lib/compare-editorials";

type Entry = MetadataRoute.Sitemap[number];

export default function sitemap(): MetadataRoute.Sitemap {
  // Hubs a crawler should reach first, then the reference bodies.
  const hubs = [
    "",
    "/catalog",
    "/insights",
    "/available",
    "/tools",
    "/glossary",
    "/what-is-a-peptide-hormone",
    "/why-peptides",
    "/methodology",
    "/research",
    "/compare",
  ];

  const entries: Entry[] = [
    ...hubs.map((path) => ({
      url: `${BASE}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.9,
    })),
    ...VENDORS.map((v) => ({
      url: `${BASE}/available/${v.key}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...FAMILIES.map((f) => ({
      url: `${BASE}/families/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...INSIGHTS.map((i) => ({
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
    ...TOOLS.map((tool) => ({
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
