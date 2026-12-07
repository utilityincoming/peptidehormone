import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site";
import ResearchAgent from "@/components/ResearchAgent";

export const metadata: Metadata = {
  title: "Research agent",
  alternates: { canonical: "/research" },
  description:
    "Ask the peptide hormone research agent — grounded answers with linked citations from PubChem, UniProt, ClinicalTrials.gov, and PubMed.",
};

export default function ResearchPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <Suspense fallback={<p role="status" className="p-6 text-secondary">Loading research agent…</p>}>
          <ResearchAgent />
        </Suspense>
      </main>
    </>
  );
}
