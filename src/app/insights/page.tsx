import { catalogNames } from "@/lib/catalog-search";
import { ReadingPaths } from "./ReadingPaths";
import { SequencePlate } from "./SequencePlate";
import { figureRegistry } from "@/lib/figure-registry";
import styles from "./insights.module.css";
import { EvidenceUpdates } from "@/components/EvidenceUpdates";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { referenceCounts, relatedEssayCount } from "@/lib/reference-counts";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { getHormone } from "@/lib/hormones";
import { INDEX_ESSAYS } from "@/lib/insights";
import InsightsBrowser from "@/components/InsightsBrowser";

// Resolve labels here so the filter bundle doesn't include the monograph registry.
const subjects = Object.fromEntries(INDEX_ESSAYS.map(post => {
  const primary = post.hormones?.[0];
  const molecule = primary && getHormone(primary);
  if (!molecule) return [post.slug, "Essay"];
  const { name, abbr } = molecule;
  return [post.slug, name.length > 18 && abbr ? abbr : name];
}));

const essayTerms = Object.fromEntries(INDEX_ESSAYS.map(post => [
  post.slug,
  post.hormones?.flatMap(slug => {
    const hormone = getHormone(slug);
    return hormone ? catalogNames(hormone).map(entry => entry.label) : [];
  }).join(" ") ?? "",
]));

export const metadata: Metadata = pageMetadata({
  path: "/insights",
  title: "Insights — mechanistic deep-dives",
  description: "Long-form, research-grade deep-dives into peptide hormone mechanisms and signaling — biology over benefits, sourced and explained.",
});

export default async function InsightsIndex() {
  // Render shared filters on the first request as well as after hydration.
  await connection();
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/insights",
          name: "Insights — mechanistic deep-dives",
          description:
            "Long-form, research-grade deep-dives into peptide hormone mechanisms and signaling.",
          items: INDEX_ESSAYS.map((i) => ({ name: i.title, path: `/insights/${i.slug}` })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className={`${styles.hero} border-b border-ink/[0.06]`} aria-labelledby="insights-title">
          <Container className={`${styles.layout} max-md:[font-family:system-ui,sans-serif]`}>
            <div className="@container">
              <h1 id="insights-title" className="page-title">
                Insights
              </h1>
              {/* Reserve the final italic Caslon line count while its narrower fallback is visible. */}
              <p className="page-summary min-h-[3lh] @[321px]:min-h-[2lh] @[635px]:min-h-0">
                Research essays on peptide hormones, their receptors, and how they signal.
              </p>
              <p className={styles.stats}>
                <span>{referenceCounts.essays} essays listed · {relatedEssayCount} more under “Also on”</span>
                <Link href="/families">{referenceCounts.families} signaling families</Link>
                <Link href="/catalog">{referenceCounts.molecules} molecules</Link>
                <Link href="/compare">{referenceCounts.comparisons} comparison pages</Link>
                <Link href="/tools">{referenceCounts.tools} tools</Link>
              </p>
            </div>
            <SequencePlate n={nextFigure()} />
          </Container>
        </section>

        <Container className="pb-12 pt-5 sm:pt-6 md:pb-16">
          <InsightsBrowser subjects={subjects} terms={essayTerms}>
            <ReadingPaths />
          </InsightsBrowser>
          <EvidenceUpdates />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
