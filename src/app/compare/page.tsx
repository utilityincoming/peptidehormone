import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import PairPicker from "@/components/tools/PairPicker";
import { HORMONES, getHormone } from "@/lib/hormones";
import { uniqueComparePairs, comparePairPath } from "@/lib/compare";
import { aliasesFor } from "@/lib/aliases";
import { FAMILIES } from "@/lib/families";
import { FamilyGlyph } from "@/components/FamilyGlyph";

const DESCRIPTION =
  "Static side-by-side comparisons of peptide hormones and their engineered analogs — receptor, half-life, evidence tier, and molecular weight. Educational only.";

export const metadata: Metadata = pageMetadata({
  path: "/compare",
  title: "Peptide comparisons",
  description: DESCRIPTION,
});

function pairParts(slug: string): { name: string; tag?: string } {
  const h = getHormone(slug);
  if (!h) return { name: slug };
  return { name: h.name, tag: aliasesFor(h.slug)[0] ?? h.abbr };
}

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
  // Group by the first molecule's family, in registry order, so a reader can
  // jump to the lineage they care about instead of scanning 70+ links.
  const groups = FAMILIES.map((f) => ({
    family: f,
    items: items.filter((it) => getHormone(it.a)?.family === f.slug),
  })).filter((g) => g.items.length);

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
          <div className="mt-12 flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-4">
            <div>
              <h2 className="font-display text-2xl font-semibold">Catalog comparisons</h2>
              <p className="mt-1 text-sm text-secondary">
                {items.length} pairs, grouped by signaling family.
              </p>
            </div>
            <nav aria-label="Jump to family" className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <a
                  key={g.family.slug}
                  href={`#${g.family.slug}`}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:border-accent hover:text-accent"
                >
                  {g.family.name}
                  <span className="font-mono tabular-nums text-muted">{g.items.length}</span>
                </a>
              ))}
            </nav>
          </div>
          {groups.map((g) => (
            <section key={g.family.slug} id={g.family.slug} aria-labelledby={`${g.family.slug}-h`} className="mt-10 scroll-mt-24">
              <div className="flex items-center gap-3">
                <FamilyGlyph slug={g.family.slug} className="h-5 w-5 text-accent" />
                <h3 id={`${g.family.slug}-h`} className="font-display text-lg font-semibold">
                  {g.family.name}
                </h3>
                <span className="font-mono text-xs tabular-nums text-muted">{g.items.length}</span>
                <Link href={`/families/${g.family.slug}`} className="ml-auto shrink-0 whitespace-nowrap text-sm text-accent underline-offset-4 hover:underline">
                  Family hub →
                </Link>
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((it) => {
                  const [pa, pb] = [pairParts(it.a), pairParts(it.b)];
                  return (
                    <li key={it.path}>
                      <Link
                        href={it.path}
                        aria-label={it.name}
                        className="group flex h-full items-center gap-3 rounded-[var(--card-radius)] border border-[var(--card-rule)] bg-surface px-3.5 py-3 transition-colors hover:border-accent hover:bg-panel"
                      >
                        <span className="grid min-w-0 flex-1 gap-0.5 text-sm leading-5">
                          <span className="min-w-0">
                            <span className="font-semibold text-ink">{pa.name}</span>
                            {pa.tag && <span className="ml-1.5 text-xs text-muted">{pa.tag}</span>}
                          </span>
                          <span className="min-w-0">
                            <span className="mr-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-muted">vs</span>
                            <span className="font-semibold text-ink">{pb.name}</span>
                            {pb.tag && <span className="ml-1.5 text-xs text-muted">{pb.tag}</span>}
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          <aside className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-[var(--card-radius)] border border-[var(--card-rule)] border-t-[3px] border-t-[var(--accent-teal)] bg-panel p-5">
            <div>
              <p className="font-display text-lg font-semibold">Need a pairing that isn&rsquo;t listed?</p>
              <p className="mt-1 text-sm text-secondary">Line up any catalog molecules by receptor action, or model their half-lives.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/tools/compare" className="search-submit">Open the comparer</Link>
              <Link href="/tools/half-life" className="inline-flex items-center rounded-[.35rem] border border-ink/20 px-3.5 py-[.45rem] text-sm font-semibold hover:border-accent hover:text-accent">Half-life model</Link>
            </div>
          </aside>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
