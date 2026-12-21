import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-half-that-did-nothing")!;

export const metadata: Metadata = insightMetadata(insight, "What Is AOD-9604? The GH Fragment Whose Obesity Trials Failed");

// The clinical sources report different stages of enrollment.
const REF = {
  heffernan: "https://pubmed.ncbi.nlm.nih.gov/11713213/",
  witkamp: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/",
  stier: "https://doi.org/10.4021/jem157w",
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What part of growth hormone is AOD-9604?",
    a: "A tyrosine precedes residues 177–191 of human growth hormone. That makes a modified chain of 16 amino acids.",
  },
  {
    q: "Did AOD-9604 increase fat oxidation?",
    a: "Yes, in obese mice. They also gained less weight than controls during the 14-day experiment.",
  },
  {
    q: "Did the oral fragment produce weight loss in adults?",
    a: "In OPTIONS the sponsor found no significant weight-loss advantage over placebo at 12 or 24 weeks. Both groups also received diet and exercise support.",
  },
  {
    q: "Why did obesity development stop?",
    a: "Witkamp’s 2011 review dates the decision to 2007. The sponsor reported that the additional weight loss fell short of what it needed to continue development.",
  },
];

export default function Article() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/growth-repair" className="text-accent-blue hover:text-ink">
                Growth &amp; repair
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
            <Section title="The trial began four weeks before randomization">
              <P>R. F. Witkamp counted 536 people in a <a className={LINK} href={REF.witkamp}>2011 review of obesity drugs</a>. H. Stier, E. Vos and D. Kenley described 502 adults in their <a className={LINK} href={REF.stier}>2013 safety paper</a>. Both accounts describe a 24-week test of <Link className={LINK} href="/hormones/aod-9604">AOD-9604</Link>.</P>
              <P>Open the <a className={LINK} href="https://www.sec.gov/Archives/edgar/vprr/0702/07021963.pdf">company filing</a> and you find the difference in two verbs. Metabolic Pharmaceuticals enrolled 536 adults and randomized 502. FDA reviewers traced the figures to the OPTIONS study in <a className={LINK} href="https://www.fda.gov/media/183584/download">their December 2024 briefing, pages 21–22</a>. They describe the trial as an apparent match for the one in the safety paper.</P>
              <Callout label="Before the first comparison">For four weeks everyone received placebo and started the diet and exercise program. On page 9 of the filing, the four groups at randomization number 125, 127, 125 and 125. They sum to 502, the count FDA uses. The graph on page 10 says “All data (N=503).” The filing leaves the extra person unexplained.</Callout>
            </Section>
            <Section title="The last fifteen residues">
              <P>The developers wanted to keep the effect of <Link className={LINK} href="/hormones/growth-hormone">growth hormone</Link> on fat metabolism apart from its effects on growth and <Link className={LINK} href="/hormones/igf-1">IGF-1</Link>. They took residues 177 through 191 and put a tyrosine at the front.</P>
              <ClauseFigure n={nextFigure()} />
              <P>In <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11673763/">a 14-day experiment published in 2001</a>, M. A. Heffernan and colleagues measured fat oxidation in obese ob/ob mice. The treated mice burned more fat and gained less weight than controls. Slower weight gain in a growing mouse is a different outcome from weight loss in an adult.</P>
              <P>That same year, <a className={LINK} href={REF.heffernan}>Heffernan’s group reported in Endocrinology</a> that the fragment increased expression of the β3-adrenergic receptor in mice. They concluded that the fragment did not stimulate fat breakdown directly through that receptor.</P>
            </Section>
            <Section title="The scales came out halfway through">
              <P>The adults in OPTIONS received diet and exercise support whichever group they joined. To learn what the fragment added, the investigators compared weight change against placebo. The main comparison came at week twelve.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">The OPTIONS study, as reported by the sponsor</caption>
                  <thead><tr><th scope="col" className="p-2">Number</th><th scope="col" className="p-2">What it counts</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">536</th><td className="p-2">Adults enrolled.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">502</th><td className="p-2">Adults randomized to oral AOD-9604 or placebo.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">12 weeks</th><td className="p-2">Primary weight assessment. No dose showed a statistically significant advantage over placebo.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">24 weeks</th><td className="p-2">Secondary weight assessment. The difference remained statistically nonsignificant.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>The sponsor put the extra weight loss at less than 1 kg in every dose group after accounting for diet and exercise. A larger number also appears in the filing. The sponsor designed the trial around a difference of 1.8 kg. That figure appears in the statistical planning. Quoting it as the amount people lost would turn a design assumption into a result.</P>
              <P>Witkamp dates the end of obesity development to 2007. The safety paper followed six years later. It is the sponsor’s disclosure that gives the weight verdict at both visits.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11673763/">Heffernan MA, Thorburn AW, Fam B, Summers R, Conway-Campbell B, Waters MJ, Ng FM · Int J Obes Relat Metab Disord 2001</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11713213/">Heffernan M, Summers RJ, Thorburn A, Ogru E, Gianello R, Jiang WJ, Ng FM · Endocrinology 2001</a></li>
              </ul>
            </details>
            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              We corrected the account of β3 receptor activity in mice and identified the human trial evidence separately.
            </p>
            <Section title="The distance between the two groups">
              <P><strong>Settled.</strong> The oral fragment missed the weight endpoint at both visits.</P>
              <P><strong>Open.</strong> How large a benefit did the trial rule out? A reanalysis of the randomized groups would need to report the difference in kilograms with its confidence interval. The graph gives four lines and no interval around the gap between them.</P>
            </Section>
            <AlsoOn essay="the-half-that-did-nothing" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/aod-9604" label="AOD-9604 reference (the modified fragment)" />
                <CrossLink href="/hormones/growth-hormone" label="Growth hormone reference (the parent molecule)" />
                <CrossLink href="/insights/epo-without-the-blood" label="EPO without the blood — a 'keep one clause' split that's elegant but unproven" />
                <CrossLink href="/insights/the-last-three-words" label="The last three words — KPV, a split that kept a real effect" />
                <CrossLink href="/insights/two-ways-to-ask-for-growth" label="Two ways to ask for growth — the GH axis AOD-9604 comes from" />
                <CrossLink href="/families/growth-repair" label="The growth & repair family" />
                <CrossLink href="/insights/the-active-site-sold-as-the-whole" label="The active site, sold as the whole — TB-500 vs thymosin β4" />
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

/* ── Keep one clause: isolate the GH tail, lose the payoff ── */
function ClauseFigure({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} caption={<>The mouse experiment measured fat metabolism. The 24-week human trial tested weight loss.</>}>
      <EssayDiagram plated
        viewBox="0 0 600 236"
        className="w-full"
        role="img"
        aria-label="The C-terminal region of growth hormone inspired AOD-9604. Researchers measured lipolysis in mice and weight change in people."
      >
        {/* clause labels above the GH chain */}
        <text x="118" y="26" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.45" fontSize="10.5" fontFamily="var(--font-geist-mono), monospace">grow tissue</text>
        <text x="250" y="26" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.45" fontSize="10.5" fontFamily="var(--font-geist-mono), monospace">↑ IGF-1</text>
        <text x="368" y="26" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.45" fontSize="10.5" fontFamily="var(--font-geist-mono), monospace">↑ glucose</text>
        <text x="505" y="26" textAnchor="middle" fill="var(--accent-blue)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">mobilize fat</text>

        {/* GH chain */}
        <text x="300" y="46" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">Growth hormone — hGH(1–191)</text>
        <rect x="70" y="54" width="460" height="26" rx="8" fill="var(--color-ink)" fillOpacity="0.06" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="1" />
        {/* highlighted tail 176-191 */}
        <rect x="492" y="54" width="38" height="26" rx="8" fill="var(--accent-blue)" fillOpacity="0.18" stroke="var(--accent-blue)" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="76" y="71" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-geist-mono), monospace">1</text>
        <text x="511" y="98" textAnchor="middle" fill="var(--accent-blue)" fontSize="10" fontFamily="var(--font-geist-mono), monospace">176–191</text>

        {/* cut-away arrow */}
        <line x1="511" y1="104" x2="511" y2="128" stroke="var(--accent-blue)" strokeWidth="2.5" />
        <polygon points="511,136 504,123 518,123" fill="var(--accent-blue)" />

        {/* AOD-9604 fragment */}
        <rect x="455" y="138" width="75" height="24" rx="8" fill="var(--accent-blue)" fillOpacity="0.14" stroke="var(--accent-blue)" strokeOpacity="0.5" strokeWidth="1.5" />
        <text x="300" y="155" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.7" fontSize="12.5" fontFamily="var(--font-space-grotesk), sans-serif">AOD-9604 = a modified GH fragment →</text>

        {/* outcomes */}
        <text x="300" y="192" textAnchor="middle" fill="var(--accent-teal)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Mice · increased lipolysis</text>
        <text x="300" y="214" textAnchor="middle" fill="var(--accent-amber)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Adults · no significant advantage at 12 or 24 weeks</text>
      </EssayDiagram>
    </EssayPlate>
  );
}
