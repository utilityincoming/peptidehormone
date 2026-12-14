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
              {insight.readingMinutes} min read
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="Copper alone reproduced the signal">
              <P>Leave out the three amino acids and the enzyme signal survives. Leave out the copper and it disappears.</P>
              <P>In 2000, A. Siméon and colleagues measured matrix metalloproteinase 2 (MMP-2) in the liquid surrounding cultured skin fibroblasts. The enzyme helps dismantle the scaffold around cells. The investigators tried three ways of changing how much of it the cells released.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">MMP-2 in the culture medium</caption>
                  <thead><tr><th scope="col" className="p-2">Added to the culture</th><th scope="col" className="p-2">What changed</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">GHK bound to copper</th><td className="p-2">MMP-2 rose.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Copper ions alone</th><td className="p-2">The rise persisted without GHK.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">GHK alone</th><td className="p-2">The peptide did not reproduce the rise.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>The <a className={LINK} href={REF.mmp2}>culture report by Siméon A, Emonard H, Hornebeck W, Maquart FX · Life Sci 2000</a> contains a second surprise. GHK-Cu also increased secretion of TIMP-1 and TIMP-2, two proteins that inhibit enzymes in the same family. The enzyme count alone leaves you guessing how much of the scaffold broke down.</P>
            </Section>
            <Section title="Inside a rat wound, timing mattered">
              <P>A year earlier, the same laboratory had put wound chambers under the skin of Sprague-Dawley rats. In the <a className={LINK} href={REF.mmpWound}>animal experiment by Siméon A, Monier F, Emonard H, Gillery P, Birembaut P, Hornebeck W, Maquart FX · J Invest Dermatol 1999</a>, the investigators distinguished the inactive precursor from active MMP-2. The increases after GHK-Cu injections came late in healing, on day 18 or 22 depending on the form measured.</P>
              <P>Follow the copper across those experiments. In one it went straight into the culture medium. In the other it went into a chamber under the skin. A cream starts on the other side of the barrier.</P>
            </Section>
            <Section title="The cream has a further obstacle">
              <P>Before you compare two creams, check which ingredient the formulation study used. The <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/39963574/">topical delivery review by Mortazavi SM, Mohammadi Vadoud SA, Moghimi HR · Bioimpacts 2025</a> distinguishes GHK-Cu from GHK with a fatty acid attached. Water solubility and stability affect how much of each reaches the skin.</P>
              <Callout label="Does GHK-Cu need to be cycled?">Neither experiment compared continuous and intermittent use in people. Neither supplies a reason to take a break of any particular length.</Callout>
              <P>The <Link href="/hormones/ghk-cu" className={LINK}>GHK-Cu monograph</Link> separates topical delivery from systemic exposure.</P>
            </Section>
            <Section title="The other cheek supplies the control">
              <P><strong>Settled.</strong> Copper ions alone reproduced the rise in MMP-2 in the fibroblast experiment.</P>
              <P><strong>Open.</strong> Does GHK-Cu reduce wrinkle depth beyond the effect of the moisturizer? Randomize which side of the face gets the finished cream and give the other side the identical base without GHK-Cu. Have a blinded reader measure the same creases before and after treatment.</P>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="a-switch-not-a-supply" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/ghk-cu" label="GHK-Cu — the reference monograph" />
                <CrossLink href="/families/repair" label="Repair & regenerative — the family, evidence by molecule" />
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
