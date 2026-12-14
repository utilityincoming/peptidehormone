import { JsonLd } from "@/components/JsonLd";
import { standalonePageLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader, SiteFooter } from "@/components/site";
import { BLOCKED_SUPPLIER_HOSTS } from "@/lib/blocked-hosts";
import ResearchAgent from "@/components/ResearchAgent";

export const metadata: Metadata = pageMetadata({
  path: "/research",
  title: "Research agent",
  description: "Ask about a peptide hormone, receptor or study. Answers come with their sources attached.",
});

export default function ResearchPage() {
  return (
    <>
      <JsonLd data={standalonePageLd("/research", "Research agent")} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <noscript><p className="p-6">Sending a research question requires JavaScript. <a className="text-accent underline" href="/catalog">Browse the molecule catalog</a> or <a className="text-accent underline" href="/insights">read the research essays</a>.</p></noscript>
        <Suspense fallback={<p role="status" className="p-6 text-secondary">Loading research agent…</p>}>
          <ResearchAgent vendorHosts={[...BLOCKED_SUPPLIER_HOSTS]} />
        </Suspense>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
