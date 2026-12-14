import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, Term, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-clock-under-the-list")!;

export const metadata: Metadata = insightMetadata(insight, "How to Read a Peptide Stack: Half-Life and Seller Timing");

const REF = {
  teichman: "https://pubmed.ncbi.nlm.nih.gov/16352683/", // Teichman et al. 2006, JCEM — CJC-1295 terminal half-life ~6–8 days
  ionescu: "https://pubmed.ncbi.nlm.nih.gov/17018654/", // Ionescu & Frohman 2006, JCEM — GH pulses persist under continuous CJC-1295; trough rises
  jette: "https://pubmed.ncbi.nlm.nih.gov/15817669/",
  bowers: "https://pubmed.ncbi.nlm.nih.gov/2004615/",
  gobburu: "https://pubmed.ncbi.nlm.nih.gov/10496658/",
} as const;

const FAQS = [
  {
    q: "What does half-life tell you about a peptide stack?",
    a: "A half-life estimate describes one measured substance in a particular study. It tells you little about a combination unless the investigators also tested the combination and measured the outcome that interests you.",
  },
  {
    q: "Does the 5.8–8.1 day half-life apply to CJC-1295 without DAC?",
    a: "Teichman and colleagues tested the albumin-binding form. The 29-residue analog lacks the modified lysine that attaches the longer molecule to albumin. The cited trials give no human half-life for that shorter chain.",
  },
  {
    q: "Has the combination of CJC-1295 and ipamorelin been shown here to build muscle?",
    a: "The cited combination experiment used a different peptide in rats. The human studies measured circulating hormones after individual drugs. Neither design tests whether people gained muscle or strength on the pair.",
  },
  {
    q: "Where does a morning instruction for BPC-157 come from?",
    a: "A catalog gives a time of day. The human reports reviewed here leave the timing question open. A test of that claim would compare recovery at different times of administration.",
  },
];

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/growth-repair" className="text-accent hover:text-ink">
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
            <Section title="Three clocks ran after one injection">
              <P>Six days after a single injection, mean growth hormone was still above baseline. By day nine another signal, IGF-1, was still elevated. Which of those numbers gives you the drug’s <Term slug="half-life">half-life</Term>?</P>
              <P>Neither. In <a className={LINK} href={REF.teichman}>two randomized trials reported in 2006</a>, S. L. Teichman and colleagues followed healthy adults aged 21 to 61 at two sites. They measured the concentration of <Link className={LINK} href="/hormones/cjc-1295">CJC-1295</Link> itself alongside two hormones the body produced in response.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Teichman’s trials of albumin-binding CJC-1295</caption>
                  <thead><tr><th scope="col" className="p-2">Measured in blood</th><th scope="col" className="p-2">What the interval means</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">CJC-1295</th><td className="p-2">5.8–8.1 days, the estimated half-life of the drug.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Growth hormone (GH)</th><td className="p-2">At least six days above baseline on average after one injection.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">IGF-1</th><td className="p-2">Nine to eleven days above baseline on average after one injection.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>The numbers overlap. A reader following the IGF-1 curve would give the drug a longer life than the researchers measured.</P>
            </Section>

            <Section title="The extra lysine">
              <P>A year earlier, L. Jetté and colleagues at ConjuChem had set three candidates against each other. All three stimulated GH release in cultured rat pituitary cells. In rats, one candidate gave four times the GH exposure of the starting fragment over two hours. <a className={LINK} href={REF.jette}>The developers chose CJC-1295</a> for a closer look.</P>
              <P>Start with the first 29 residues of growth hormone-releasing hormone (GHRH). Four positions differ in the analog. Then comes residue 30, a lysine carrying the reactive group that fastens the peptide to albumin. Fifteen minutes after the injection, the researchers saw a signal on the albumin band in rat plasma. It was still there a day later.</P>
              <Callout label="Where the sequence ends">When you see “no DAC,” check the last residue. In <a className={LINK} href="https://www.fda.gov/media/183819/download">FDA’s comparison of the five proposed forms</a>, the shorter chain ends at arginine 29. The drug affinity complex (DAC) depends on the modified lysine that comes next.</Callout>
              <P>The difference matters in both directions. A six-day GH response belongs to the longer form. Calling the shorter one a pulse lasting minutes also takes a human measurement. Neither trial supplies it.</P>
            </Section>

            <Section title="The peaks kept their rhythm">
              <P>A long-lived drug still left room for short bursts of GH. In 2006, <a className={LINK} href={REF.ionescu}>M. Ionescu and L. A. Frohman</a> sampled healthy men every twenty minutes overnight. One week after long-acting CJC-1295, pulse frequency and magnitude were unchanged. Between pulses, GH had risen 7.5-fold.</P>
              <P>Now look at <Link className={LINK} href="/hormones/ipamorelin">ipamorelin</Link>. In <a className={LINK} href={REF.gobburu}>J. V. Gobburu’s 1999 infusion study</a>, GH peaked about 40 minutes after the start. The drug’s terminal half-life was two hours. At the GH peak the drug still had hours to go.</P>
            </Section>

            <Section title="A different pair in the 1991 experiment">
              <P><Link className={LINK} href="/hormones/tesamorelin">Tesamorelin</Link> and CJC-1295 act at the GHRH receptor. Ipamorelin acts at the ghrelin receptor. Those <Link className={LINK} href="/insights/two-ways-to-ask-for-growth">two routes to GH release</Link> explain why the names appear together. A claim of synergy needs the names of the molecules in the experiment.</P>
              <P>In <a className={LINK} href={REF.bowers}>Endocrinology in 1991</a>, C. Y. Bowers and colleagues studied GH release in rats. Their combination included GHRH and a synthetic peptide six residues long. Ipamorelin has five. Whether CJC-1295 and ipamorelin together improve strength in people remains unanswered.</P>
              <P>A calendar is a poor substitute for <Term slug="pharmacokinetics">pharmacokinetics</Term>. For <Link className={LINK} href="/hormones/semaglutide">semaglutide</Link>, trace a week on a <Link className={LINK} href="/insights/the-week-is-not-flat">human concentration curve</Link>. For <Link className={LINK} href="/hormones/bpc-157">BPC-157</Link>, the <Link className={LINK} href="/insights/the-trial-that-hasnt-reported">reports of knee pain</Link> give no such curve. Even a perfect curve would leave the best time of day for recovery unsettled.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/16352683/">Teichman SL, Neale A, Lawrence B, Gagnon C, Castaigne JP, Frohman LA · J Clin Endocrinol Metab 2006</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/15817669/">Jetté L, Léger R, Thibaudeau K, Benquet C, Robitaille M, Pellerin I, Paradis V, van Wyk P, Pham K, Bridon DP · Endocrinology 2005</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/17018654/">Ionescu M, Frohman LA · J Clin Endocrinol Metab 2006</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10496658/">Gobburu JV, Agersø H, Jusko WJ, Ynddal L · Pharm Res 1999</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/2004615/">Bowers CY, Sartor AO, Reynolds GA, Badger TM · Endocrinology 1991</a></li>
              </ul>
            </details>

            <FaqSection faqs={FAQS} />
            <Section title="The comparison missing from the calendar">
              <P><strong>Settled.</strong> The long-acting analog raised the level of GH between pulses a week later.</P>
              <P><strong>Open.</strong> Does adding ipamorelin improve strength? A randomized trial would need the verified DAC molecule alone, ipamorelin alone, both together and placebo, with the same strength test before and after. The last measurement would be the weight each participant lifted.</P>
            </Section>
            <AlsoOn essay="the-clock-under-the-list" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/tools/cycle-planner" label="Cycle planner — the same lists, with the clock written under each goal" />
                <CrossLink href="/insights/two-ways-to-ask-for-growth" label="Two ways to ask for growth — GHRH versus the ghrelin receptor" />
                <CrossLink href="/insights/peptide-half-life-engineering" label="Half-life engineering — how a minutes-long hormone is made to last a week" />
                <CrossLink href="/insights/the-week-is-not-flat" label="The week is not flat — what a seven-day half-life feels like" />
                <CrossLink href="/insights/the-trial-that-hasnt-reported" label="The trial that hasn't reported — BPC-157's human record" />
                <CrossLink href="/insights/mechanism-is-not-proof" label="Mechanism is not proof — the rung under any of these claims" />
                <CrossLink href="/tools/half-life" label="Half-life calculator — pulse versus plateau, once a half-life is real" />
                <CrossLink href="/insights/how-to-read-peptide-dosing" label="How to read a peptide dose — four kinds of milligram" />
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
