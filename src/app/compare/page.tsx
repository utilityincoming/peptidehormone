import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import PairPicker from "@/components/tools/PairPicker";
import { HORMONES, getHormone } from "@/lib/hormones";
import { uniqueComparePairs, comparePairPath } from "@/lib/compare";
import { aliasesFor } from "@/lib/aliases";

const DESCRIPTION =
  "Static side-by-side comparisons of peptide hormones and their engineered analogs — receptor, half-life, evidence tier, and molecular weight. Educational only.";

export const metadata: Metadata = {
  title: "Peptide comparisons",
  alternates: { canonical: "/compare" },
  description: DESCRIPTION,
  openGraph: {
    title: "Peptide comparisons · Peptide Hormone",
    description: DESCRIPTION,
    url: "/compare",
    type: "website",
    siteName: "Peptide Hormone",
    images: ["/opengraph-image"],
  },
};

function pairLabel(slug: string): string {
  const h = getHormone(slug);
  if (!h) return slug;
  const brand = aliasesFor(h.slug)[0];
  if (brand) return `${h.name} (${brand})`;
  return h.abbr ? `${h.name} (${h.abbr})` : h.name;
}

export default function CompareIndex() {
  const pairs = uniqueComparePairs();
  const items = pairs.map(([a, b]) => ({
    name: `${pairLabel(a)} vs ${pairLabel(b)}`,
    path: `/compare/${comparePairPath(a, b)}`,
    a,
    b,
  }));

  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/compare",
          name: "Peptide comparisons",
          description:
            "Static side-by-side comparisons of peptide hormones and their engineered analogs.",
          items: items.map((it) => ({ name: it.name, path: it.path })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Comparisons", path: "/compare" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-12 md:py-16">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">Comparisons</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/65">
            Native hormone next to the analog engineered from it, or two analogs
            that share a receptor. Every page is generated from the catalog — no
            new claims. For a custom lineup, use the{" "}
            <Link href="/tools/compare" className="text-accent hover:underline">
              interactive tool
            </Link>
            .
          </p>
          <PairPicker options={HORMONES.map(({slug,name}) => ({slug,name}))} pairs={pairs} initial={pairs[0]} />
          <h2 className="mt-10 font-display text-2xl font-semibold">Catalog comparisons</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {items.map((it) => (
              <li key={it.path} className="reference-card">
                <Link href={it.path} className="block p-3 text-sm font-medium hover:text-accent">
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
