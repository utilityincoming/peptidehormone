import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site";
import { VENDORS } from "@/lib/affiliate";
import ResearchAgent from "@/components/ResearchAgent";

export const metadata: Metadata = pageMetadata({
  path: "/research",
  title: "Research agent",
  description: "Ask the peptide hormone research agent — grounded answers with linked citations from PubChem, UniProt, ClinicalTrials.gov, and PubMed.",
});

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <noscript><p className="p-6">Sending a research question requires JavaScript. <a className="text-accent underline" href="/catalog">Browse the molecule catalog</a> or <a className="text-accent underline" href="/insights">read the research essays</a>.</p></noscript>
        <Suspense fallback={<p role="status" className="p-6 text-secondary">Loading research agent…</p>}>
          <ResearchAgent vendorHosts={VENDORS.map(v => new URL(v.base).hostname.replace(/^www\./, ""))} />
        </Suspense>
      </main>
    </>
  );
}
