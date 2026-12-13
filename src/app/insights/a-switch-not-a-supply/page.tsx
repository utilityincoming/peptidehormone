import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("a-switch-not-a-supply")!;

export const metadata: Metadata = insightMetadata(insight, "GHK-Cu and skin remodeling in fibroblasts and wounds");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  mmp2: "https://pubmed.ncbi.nlm.nih.gov/11045606/", // Siméon et al., Life Sciences 2000 — GHK-Cu stimulates MMP-2 expression in fibroblast cultures
  mmpWound: "https://pubmed.ncbi.nlm.nih.gov/10383745/", // Siméon et al., J Invest Dermatol 1999 — MMP expression/activation in wounds modulated by GHK-Cu
} as const;

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family))} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/repair" className="text-accent-rose hover:text-ink">
                Repair &amp; regenerative
              </Link>
            </nav>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {insight.title}
            </h1>
            <EssayAnchor post={insight} />
            <p className="mt-5 text-lg leading-8 text-ink/70">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="What changes when a fibroblast encounters GHK-Cu?">
              <P>
                When skin repairs a wound, fibroblasts produce collagen and help reshape the scaffold around them.
                One way to study that second job is to measure enzymes that break down parts of the scaffold.
                A higher enzyme reading can mean more turnover even when the amount of collagen stays the same.
              </P>
              <P>
                In a <a className={LINK} href={REF.mmp2}>fibroblast culture experiment</a>, Siméon and colleagues
                found that GHK-Cu increased expression of one such enzyme, matrix metalloproteinase 2 (MMP-2).
                That result tells us how cells responded to the copper complex. It leaves two questions open.
                How much active enzyme reached the matrix? And what did the tissue look like after remodeling?
              </P>
            </Section>

            <Section title="What the wound study adds">
              <P>
                The same research group studied <a className={LINK} href={REF.mmpWound}>experimental wounds in rats</a>.
                They looked at enzyme production and activation in a setting where cells interact with one another.
                Measuring both matters because a cell can release an inactive enzyme that only starts cutting proteins
                after another chemical step.
              </P>
              <P>
                A healing wound and intact human skin also present different barriers. A result in a rat wound
                leaves open whether a cosmetic applied to the skin surface will reach fibroblasts in the dermis.
              </P>
            </Section>

            <Section title="From a copper peptide to a skin cream">
              <P>
                Two creams can list the same peptide and deliver different amounts to the skin. A{" "}
                <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/39963574/">2025 review of topical GHK</a>{" "}
                describes how stability, water solubility and the formulation affect penetration. The authors
                discuss several derivatives, including copper-bound GHK and a version with a fatty acid attached.
                Those ingredients have different physical properties.
              </P>
              <P>
                For a claim about wrinkles, look for a human study comparing the finished cream with the same
                base cream without the peptide. That comparison helps separate the effect of the peptide from
                the moisturizing effect of the base. A standardized measure of wrinkle depth answers a different
                question from an assay of MMP-2.
              </P>
              <Callout label="Does GHK-Cu need to be cycled?">
                The studies above did not compare continuous and intermittent use in people. They cannot
                establish a benefit from taking breaks or specify how long a break should last.
                The <Link href="/hormones/ghk-cu" className={LINK}>GHK-Cu monograph</Link> covers the
                molecule’s structure and the limits of evidence for systemic use.
              </Callout>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="a-switch-not-a-supply" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/ghk-cu" label="GHK-Cu — the reference monograph" />
                <CrossLink href="/families/repair" label="Repair & regenerative — the family, graded honestly" />
              </ul>
            </div>

          </article>
          <EssayClose post={insight} />
        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
