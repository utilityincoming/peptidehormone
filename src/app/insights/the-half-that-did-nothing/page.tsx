import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, CrossLink, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-half-that-did-nothing")!;

export const metadata: Metadata = insightMetadata(insight, "What Is AOD-9604? The GH Fragment Whose Obesity Trials Failed");

// External primary source — named inline so the evidence grade stays checkable.
const REF = {
  heffernan: "https://pubmed.ncbi.nlm.nih.gov/11713213/",
  witkamp: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/",
  stier: "https://doi.org/10.4021/jem157w",
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What is AOD-9604?",
    a: "AOD-9604 is a synthetic fragment of human growth hormone — its C-terminal tail, residues 176–191, with an added tyrosine. It was designed on the theory that GH's fat-burning (lipolytic) activity lives in that fragment and can be separated from GH's growth, IGF-1 and glucose effects. The goal was a clean fat-loss drug with none of growth hormone's baggage. The clinical program stopped for insufficient efficacy.",
  },
  {
    q: "Does AOD-9604 actually cause fat loss?",
    a: "In mice, Heffernan and colleagues found increased β3 receptor expression and concluded that the effect on lipolysis was indirect with respect to that receptor. In people, Witkamp’s review reports insufficient efficacy in a 24-week obesity trial with 536 participants.",
  },
  {
    q: "Why did AOD-9604's obesity trials fail?",
    a: "The trial result alone does not explain why. A change in fat metabolism in a mouse and a sustained change in body weight in people are different endpoints.",
  },
  {
    q: "Is AOD-9604 approved or proven for weight loss?",
    a: "No. Development for obesity stopped in 2007 after a 24-week trial showed insufficient efficacy, according to Witkamp’s 2011 review.",
  },
];

export default function Article() {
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
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="A fragment with a clean idea">
              <P>
                <Link href="/hormones/growth-hormone" className={LINK}>Growth hormone</Link>{" "}
                does several different things at once: it grows tissue, it raises{" "}
                <Link href="/hormones/igf-1" className={LINK}>IGF-1</Link>, it pushes glucose
                up, and — the part this molecule cares about — it mobilizes fat.{" "}
                <Link href="/hormones/aod-9604" className={LINK}>AOD-9604</Link> is the tail
                end of that hormone, the C-terminal fragment hGH(176-191), isolated on a clean
                and appealing theory: that the fat-burning lives in this fragment, separate from the other actions of GH. A fat-loss drug with none of growth
                hormone&rsquo;s growth, no IGF-1 rise, no glucose problem.
              </P>
              <P>
                That is a move this reference admires elsewhere. It is exactly what{" "}
                <Link href="/insights/the-last-three-words" className={LINK}>KPV</Link> does
                with α-MSH&rsquo;s anti-inflammatory clause, and what{" "}
                <Link href="/insights/epo-without-the-blood" className={LINK}>ARA-290</Link>{" "}
                does with erythropoietin&rsquo;s tissue-protective one: keep the clause you
                want, drop the rest. AOD-9604 is the same design — and the instructive case
                where it did not pay off.
              </P>
            </Section>

            <ClauseFigure />

            <Section title="What changed in the mice">
              <P>
                Heffernan and colleagues reported increased expression of the β3-adrenergic
                receptor in mice. They concluded that the fragment’s effect on lipolysis
                was <Em>not directly mediated</Em> through that receptor (
                <a href={REF.heffernan} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Heffernan et&nbsp;al., Endocrinology, 2001
                </a>
                ). An increase in the amount of a receptor leaves open how the signal reaches it.
              </P>
            </Section>

            <Section title="What happened in the obesity trial">
              <P>
                In a <a className={LINK} href={REF.witkamp}>2011 review of weight management drugs</a>,
                R. F. Witkamp reported that development stopped in 2007 after a 24-week
                trial in 536 people showed insufficient efficacy. That account gives the
                reason for stopping. It supplies no estimate of the difference in weight
                between groups.
              </P>
              <P>
                If you open the <a href={REF.stier} className={LINK}>human studies reported by Stier and colleagues</a>,
                check the outcome in the title. Their safety and tolerability paper describes 502 adults in a 24-week study.
                The two accounts give different counts. Neither provides enough detail here
                to reconcile them or calculate a treatment effect on weight.
              </P>
            </Section>

            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              We corrected the account of β3 receptor activity in mice and identified the human trial evidence separately.
            </p>

            <AlsoOn essay="the-half-that-did-nothing" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/aod-9604" label="AOD-9604 reference (the lipolytic fragment)" />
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
function ClauseFigure() {
  return (
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram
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
        <text x="300" y="214" textAnchor="middle" fill="var(--accent-amber)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">People · insufficient efficacy at 24 weeks</text>
      </EssayDiagram>
      <figcaption className="figure-caption">
        The mouse experiment measured fat metabolism. The 24-week human trial tested weight loss.
      </figcaption>
    </figure>
  );
}
