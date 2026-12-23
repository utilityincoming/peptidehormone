import { SITE_URL } from "@/lib/jsonld";
import { primerDates } from "@/lib/primer";

export const dynamic = "force-static";

// A separate Search Console report for the introductory guides. Keep these
// in the full sitemap as well so existing subscribers still see every page.
const guides = [
  "/what-is-a-peptide-hormone",
  "/glossary",
  "/hormones/insulin",
  "/hormones/glucagon",
  "/hormones/glp-1",
  "/compare/glp-1-vs-insulin",
];

export function GET() {
  const entries = guides.map(path => {
    const modified = path === "/what-is-a-peptide-hormone" ? `<lastmod>${primerDates.dateModified}</lastmod>` : "";
    return `<url><loc>${SITE_URL}${path}</loc>${modified}</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join("\n")}
</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
