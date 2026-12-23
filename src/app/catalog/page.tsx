import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { referenceCounts } from "@/lib/reference-counts";
import type { Metadata } from "next";

import { Container, SiteHeader, SiteFooter } from "@/components/site";
import CatalogBrowser from "@/components/CatalogBrowser";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { HORMONES } from "@/lib/hormones";

export const metadata: Metadata = pageMetadata({
  path: "/catalog",
  title: "List of Peptide Hormones and Analogs by Function",
  description: `Browse and search the full catalog of ${referenceCounts.molecules} peptide hormones across ${referenceCounts.families} signaling families — by molecule, receptor, source, or class. Research-grade and independent.`,
});

export default function CatalogPage() {
  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/catalog",
          name: "The catalog — every peptide hormone",
          description: `The full catalog of ${referenceCounts.molecules} peptide hormones across ${referenceCounts.families} signaling families.`,
          items: HORMONES.map((h) => ({ name: h.name, path: `/hormones/${h.slug}` })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Catalog", path: "/catalog" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="py-6">
            <header className="compare-hero catalog-hero">
              <div><h1>The catalog</h1>
                <p>Explore {referenceCounts.molecules} molecules across {referenceCounts.families} signaling families. Find peptides by receptor, action, and supporting evidence.</p>
              </div>
              <nav aria-label="Related indexes" className="catalog-links">
                <Link href="/families">{referenceCounts.families} families</Link>{" "}
                <Link href="/insights">{referenceCounts.essays} essays</Link>{" "}
                <Link href="/compare">{referenceCounts.comparisons} comparison pages</Link>{" "}
                <Link href="/tools">{referenceCounts.tools} tools</Link>
              </nav>
            </header>
          </Container>
        </section>

        <Container className="py-6 md:py-8">
          <CatalogBrowser />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
