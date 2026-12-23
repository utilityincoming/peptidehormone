import type { MetadataRoute } from "next";

import { SITE_URL as BASE } from "@/lib/jsonld";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // JSON endpoints (chat, checkout, pass, webhook) are not pages; crawling
      // them only produces "Blocked"/"Soft 404" noise in Search Console.
      // /search and /research/pass stay crawlable so their noindex tags are read.
      disallow: ["/api/"],
    },
    sitemap: [`${BASE}/sitemap.xml`, `${BASE}/sitemap-guides.xml`],
    host: BASE,
  };
}
