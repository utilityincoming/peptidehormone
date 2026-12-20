import { EvidenceUpdates } from "@/components/EvidenceUpdates";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { referenceCounts } from "@/lib/reference-counts";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { INDEX_ESSAYS, INSIGHTS } from "@/lib/insights";
import InsightsBrowser from "@/components/InsightsBrowser";

export const metadata: Metadata = pageMetadata({
  path: "/insights",
  title: "Insights — mechanistic deep-dives",
  description: "Long-form, research-grade deep-dives into peptide hormone mechanisms and signaling — biology over benefits, sourced and explained.",
});

export default async function InsightsIndex() {
  // Render shared filters on the first request as well as after hydration.
  await connection();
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
        <section className="border-b border-ink/[0.06]" aria-labelledby="insights-title">
          <Container className="page-intro @container max-md:[font-family:system-ui,sans-serif]">
            <div>
              <h1 id="insights-title" className="page-title">
                Insights
              </h1>
              {/* Reserve the final italic Caslon line count while its narrower fallback is visible. */}
              <p className="page-summary min-h-[3lh] @[321px]:min-h-[2lh] @[635px]:min-h-0">
                Research essays on peptide hormones, their receptors, and how they signal.
              </p>
            </div>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-secondary">
              <span>{referenceCounts.essays} essays listed · {INSIGHTS.length - INDEX_ESSAYS.length} more under “Also on”</span>
              <span>{referenceCounts.families} signaling families</span>
              <Link href="/catalog" className="underline underline-offset-2">{referenceCounts.molecules} catalog molecules</Link>
              <Link href="/compare" className="underline underline-offset-2">{referenceCounts.comparisons} comparison pages</Link>
              <Link href="/tools" className="underline underline-offset-2">{referenceCounts.tools} tools</Link>
            </p>
          </Container>
        </section>

        <Container className="pb-12 pt-5 sm:pt-6 md:pb-16">
          <InsightsBrowser />
          <EvidenceUpdates />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
