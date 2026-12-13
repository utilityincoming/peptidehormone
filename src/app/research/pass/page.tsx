import { billingEnabled } from "@/lib/billing";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = pageMetadata({
  path: "/research/pass",
  title: "Research Pass",
  description: !billingEnabled() ? "The Research Pass is not yet on sale. The agent accepts a limited number of questions each day." : "One year of unlimited access to the PeptideHormone research assistant — cited answers grounded in PubMed, ClinicalTrials.gov, UniProt and PubChem. Educational reference only.",
  robots: { index: false },
});

export default function ResearchPassPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbLd([{ name: "Home", path: "/" }, { name: "Research Pass", path: "/research/pass" }]) }} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-16 md:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-panel/60 px-3 py-1 text-xs font-medium text-ink/60">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Research Pass
          </span>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Unlimited research questions
          </h1>
          {!billingEnabled() ? (
            <div className="mt-5 max-w-xl space-y-4 leading-7 text-secondary">
              <p>The Research Pass is not yet on sale. It will cover one year of questions without a daily personal limit.</p>
              <p>The agent is free during this test. You can ask up to five questions in 24 hours.</p>
              <a className="inline-block text-accent underline underline-offset-4" href="/research">Ask the agent →</a>
              <p className="text-sm">Already have a code? <a className="underline" href="/research/pass/success">Recover your code</a>.</p>
            </div>
          ) : <>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/65">
            One year of unlimited access to the research assistant: cited answers grounded in
            PubMed, ClinicalTrials.gov, UniProt and PubChem, with no daily limit. Educational
            reference only, not medical advice. After payment, copy your single-use code from the confirmation page.
          </p>
          <p className="mt-4 text-sm">
            <a className="underline" href="/research/pass/success">Lost your code?</a> · <a className="underline" href="#terms">Terms and refunds</a>
          </p>
          <div className="mt-8 min-h-64 max-w-xl">
            <CheckoutForm />
          </div>
          <section id="terms" className="mt-8 max-w-xl text-sm leading-6">
            <h2 className="font-semibold">Terms and refunds</h2>
            <p>This one-time payment provides educational software access for one year in the browser where you redeem the code. There is no automatic renewal or physical shipment. Clearing cookies removes browser access.</p>
            <p>For help with access or a refund request, contact <a className="underline" href="mailto:corrections@peptidehormone.com">corrections@peptidehormone.com</a> with your receipt. Leave out card details.</p>
          </section>
          </>}
        </Container>
      </main>
      <SiteFooter agent={billingEnabled()} />
    </>
  );
}
