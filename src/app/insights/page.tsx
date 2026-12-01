import Link from "next/link";
import { referenceCounts } from "@/lib/reference-counts";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { collectionLd } from "@/lib/jsonld";
import { INSIGHTS, recentInsights } from "@/lib/insights";
import { InsightCard } from "@/components/InsightCard";
import AtlasArticleArt from "@/components/AtlasArticleArt";
import InsightsBrowser from "@/components/InsightsBrowser";

export const metadata: Metadata = {
  title: "Insights — mechanistic deep-dives",
  alternates: { canonical: "/insights" },
  description:
    "Long-form, research-grade deep-dives into peptide hormone mechanisms and signaling — biology over benefits, sourced and explained.",
};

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
          items: INSIGHTS.map((i) => ({ name: i.title, path: `/insights/${i.slug}` })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
          ],
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="border-b border-ink/[0.06]" aria-labelledby="insights-title">
          <Container className="page-intro">
            <div>
              <h1 id="insights-title" className="page-title">
                Insights
              </h1>
              <p className="page-summary">
                Research essays on peptide hormones, their receptors, and how they signal.
              </p>
            </div>
            <p className="mt-3 text-sm text-secondary">
              {referenceCounts.essays} essays <span aria-hidden>·</span> {referenceCounts.families} signaling families <span aria-hidden>·</span>{" "}
              <Link href="/catalog" className="underline underline-offset-2">{referenceCounts.molecules} catalog molecules</Link>
            </p>
          </Container>
        </section>

        <Container className="pb-12 pt-5 sm:pt-6 md:pb-16">
          <AtlasArticleArt className="mb-8" />
          <section className="mb-8">
            <h2 className="font-display text-lg font-semibold">Recently added</h2>
            <ul className="mt-3 grid gap-3 sm:auto-rows-fr sm:grid-cols-2">
              {recentInsights(4).map((item) => (
                <li key={item.slug}>
                  <InsightCard post={item} />
                </li>
              ))}
            </ul>
          </section>
          <InsightsBrowser />
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
