import Link from "next/link";
import { referenceCounts } from "@/lib/reference-counts";
import type { Metadata } from "next";
import Image from "next/image";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import CatalogBrowser from "@/components/CatalogBrowser";
import { SourcingLine } from "@/components/Sourcing";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { HORMONES } from "@/lib/hormones";

export const metadata: Metadata = {
  title: "Catalog — every peptide hormone, one index",
  alternates: { canonical: "/catalog" },
  description: `Browse and search the full catalog of ${referenceCounts.molecules} peptide hormones across ${referenceCounts.families} signaling families — by molecule, receptor, source, or class. Research-grade and independent.`,
};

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
          <Container className="page-intro grid items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <div>
              <h1 className="page-title">
                The catalog
              </h1>
              <p className="page-summary">
                Browse {referenceCounts.molecules} molecules across {referenceCounts.families} signaling families. Search by molecule, receptor,
                source, class, alias, or development code, filter by signaling family, and open any entry for
                the full reference — identity, mechanism, and the evidence behind it.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-secondary">
                <Link href="/insights" className="underline underline-offset-2">{referenceCounts.essays} essays</Link>
                <Link href="/compare" className="underline underline-offset-2">{referenceCounts.comparisons} comparisons</Link>
                <Link href="/tools" className="underline underline-offset-2">{referenceCounts.tools} tools</Link>
              </div>
              <div className="mt-6">
                <SourcingLine />
              </div>
            </div>
            <div className="grid max-w-md grid-cols-4 gap-1 overflow-hidden rounded-sm bg-panel lg:justify-self-end">
              {["sage", "teal", "ochre", "indigo"].map((tone) => (
                <Image
                  key={tone}
                  src={`/artwork/atlas-catalog-${tone}.webp`}
                  alt=""
                  width={560}
                  height={560}
                  sizes="(min-width: 1024px) 110px, 25vw"
                  className="aspect-square size-full object-cover"
                />
              ))}
            </div>
          </Container>
        </section>

        <Container className="py-12 md:py-16">
          <CatalogBrowser />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
