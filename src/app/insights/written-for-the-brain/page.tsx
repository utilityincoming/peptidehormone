import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink, Term, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("written-for-the-brain")!;

export const metadata: Metadata = insightMetadata(insight, "Semax and Selank: Russian Nootropic Peptides and the Evidence");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  dolotov: "https://pubmed.ncbi.nlm.nih.gov/16996037/", // Dolotov et al. 2006, Brain Res — Semax regulates BDNF and trkB expression in rat hippocampus
  zozulya: "https://pubmed.ncbi.nlm.nih.gov/18454096/", // Zozulya et al. 2008 — selank in GAD/neurasthenia, comparable to medazepam (Russian RCT)
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What are semax and selank?",
    a: "Semax derives from an ACTH fragment. Selank derives from tuftsin. The experiments discussed here measured different outcomes in different species.",
  },
  {
    q: "How does semax work?",
    a: "Semax is a fragment of ACTH(4-10) with the hormone's cortisol-releasing activity stripped out and a Pro-Gly-Pro tail added to resist the enzymes that would otherwise destroy it. Rather than acting as a melanocortin hormone, it appears to raise brain-derived neurotrophic factor (BDNF) and its receptor TrkB and to shift dopamine and serotonin tone. In rat hippocampus a single dose increased BDNF and trkB expression — a plausible mechanism for a nootropic, demonstrated in animals rather than in controlled human trials.",
  },
  {
    q: "Is selank as effective as a benzodiazepine?",
    a: "In 62 patients with generalized anxiety disorder or neurasthenia, the investigators reported similar anxiety responses to selank and medazepam. This comparison leaves longer-term safety and dependence unresolved.",
  },
  {
    q: "What do these studies establish about regulatory status?",
    a: "The studies report experimental results. Current authorization, formulation and indication require a dated entry in the relevant medicines register.",
  },
  {
    q: "What is DSIP, and why is it a cautionary tale here?",
    a: "Delta sleep-inducing peptide (DSIP) was isolated in the 1970s from the blood of sleeping rabbits and named for the deep-sleep brain waves it seemed to induce. Decades later it is still, in its own review literature, an 'unresolved riddle': endogenous, but with no established receptor, no defined pathway, and a namesake sleep effect that has been very hard to reproduce. It is the reminder that a brain peptide can be real, named, and studied for fifty years and still not have a confirmed job — which is the risk every under-audited neuropeptide carries.",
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
              <Link href="/families/neuropeptides" className="text-accent-purple hover:text-ink">
                Neuropeptides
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
            <Section title="A rat hippocampus and a human anxiety score">
              <P>
                <Link href="/hormones/semax" className={LINK}>Semax</Link> and{" "}
                <Link href="/hormones/selank" className={LINK}>selank</Link> appear together in nootropic catalogs. In the papers behind the two names, one group measured proteins in rat brain tissue. The other scored anxiety symptoms in patients.
              </P>
            </Section>

            <Section title="Cut from a hormone, kept for one clause">
              <P>
                Both peptides share a design philosophy this site keeps running into: take
                an endogenous human peptide, cut out the fragment that does the one thing
                you want, and armor it against the enzymes that would destroy it. Semax is
                a fragment of <Link href="/hormones/acth" className={LINK}>ACTH</Link>(4-10)
                — the stress hormone&rsquo;s sequence — with its cortisol-releasing activity
                stripped away and a Pro-Gly-Pro tail bolted on to resist peptidase
                cleavage. It keeps the neuroactive clause of its parent and sheds the
                endocrine one.
              </P>
              <P>
                That is exactly the move behind{" "}
                <Link href="/insights/the-last-three-words" className={LINK}>KPV</Link>, the
                anti-inflammatory tail cut from the <Term slug="melanocortin">melanocortin</Term> hormone α-MSH. Selank runs
                the same play on a different parent: it is a modified fragment of tuftsin,
                an immune-active peptide, re-pointed toward anxiety. In both cases the
                engineering is the believable part — a short, peptidase-resistant fragment
                that reaches the brain is a reasonable thing to build. What the fragment
                then <Em>does</Em> in a person is the part that needs evidence, not just a
                lineage.
              </P>
            </Section>

            <DerivationFigure n={nextFigure()} />

            <Section title="The mechanism that has animal support">
              <P>
                Semax has the more worked-out mechanism. Rather than acting as a
                melanocortin hormone, it appears to raise{" "}
                <Em>brain-derived neurotrophic factor</Em> (BDNF) — the growth factor
                behind synaptic plasticity and neuronal survival — and its receptor TrkB. In
                rat hippocampus, a single dose of semax increased BDNF and trkB expression (
                <a href={REF.dolotov} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Dolotov et&nbsp;al., Brain&nbsp;Res, 2006
                </a>
                ).
              </P>
              <P>
                The tissue measurement leaves a practical question open. Did people taking semax perform better on a cognitive test?
              </P>
            </Section>

            <Section title="Selank and medazepam">
              <P>
                In a Russian comparison, 30 patients received selank and 32 received medazepam. The authors reported similar anxiety responses on clinical scales including Hamilton and Zung (
                <a href={REF.zozulya} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Zozulya et&nbsp;al., 2008
                </a>
                ).
              </P>
              <P>
                The abstract gives you an active comparator and symptom scores. It supplies no long-term estimate of dependence risk.
              </P>
              <Callout label="Where the evidence lives">
                The recurring issue with both peptides is not a damning trial — it is the
                absence of the external trials that would make a verdict possible. A drug
                used for decades in one country, with plausible mechanisms and little
                independent replication, is neither vindicated nor debunked. It is
                under-audited, and the right response is to say so plainly rather than round
                it up to &ldquo;proven&rdquo; or down to &ldquo;fake.&rdquo;
              </Callout>
            </Section>

            <Section title="The cautionary coda: DSIP">
              <P>
                The <Term slug="neuropeptide">neuropeptide</Term> shelf holds a standing warning about how long a brain
                peptide can stay unresolved.{" "}
                <Link href="/hormones/dsip" className={LINK}>Delta sleep-inducing peptide</Link>{" "}
                was pulled from the blood of sleeping rabbits in the 1970s and named for the
                deep-sleep waves it appeared to produce. Half a century on it is, in the
                words of its own review literature, an &ldquo;unresolved riddle&rdquo;:
                unambiguously endogenous, yet with no established receptor, no defined
                pathway, and a namesake sleep effect that has proven stubbornly hard to
                reproduce.
              </P>
              <P>
                The name DSIP embeds a prediction about sleep. A replication would need to specify the sleep stage, the observation period and the comparison group. The same questions apply when you read a claim about cognition or anxiety.
              </P>
              <Bullets
                items={[
                  ["Two experiments", "The semax group studied rats. The selank investigators enrolled 62 patients."],
                  ["Engineered from endogenous fragments", "Semax is ACTH(4-10) with the hormone activity removed and a peptidase-resistant tail added; selank is a modified tuftsin fragment — the same 'keep one clause' move as KPV."],
                  ["Semax's BDNF mechanism is animal-grade", "A single dose raised BDNF and trkB in rat hippocampus — a coherent nootropic mechanism, but a rodent result, not a demonstrated human benefit."],
                  ["Anxiety scores", "The selank investigators reported similar responses with medazepam. The comparison leaves dependence risk open."],
                  ["DSIP", "A peptide name preserves the original hypothesis even when the reported effect proves difficult to reproduce."],
                ]}
              />
            </Section>

            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <AlsoOn essay="written-for-the-brain" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/semax" label="Semax reference (the ACTH-derived nootropic)" />
                <CrossLink href="/hormones/selank" label="Selank reference (the tuftsin-derived anxiolytic)" />
                <CrossLink href="/hormones/dsip" label="DSIP reference (the unresolved riddle)" />
                <CrossLink href="/insights/the-last-three-words" label="The last three words — KPV, a fragment kept for one clause" />
                <CrossLink href="/insights/the-touch-deficit" label="The touch deficit — a neuropeptide and its replication problem" />
                <CrossLink href="/families/neuropeptides" label="The neuropeptides family" />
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

/* ── Same play, two parents: keep the brain clause, drop the rest ── */
function DerivationFigure({ n }: { n: string }) {
  const Row = ({
    y, parent, parentSub, frag, keep, drop, tone,
  }: { y: number; parent: string; parentSub: string; frag: string; keep: string; drop: string; tone: string }) => (
    <>
      {/* parent */}
      <rect x="34" y={y - 20} width="112" height="40" rx="10" fill="var(--color-ink)" fillOpacity="0.06" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="1" />
      <text x="90" y={y - 2} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.8" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">{parent}</text>
      <text x="90" y={y + 13} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.45" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">{parentSub}</text>
      {/* arrow */}
      <line x1="150" y1={y} x2="246" y2={y} stroke={tone} strokeWidth="2" strokeOpacity="0.7" />
      <polygon points={`254,${y} 242,${y - 6} 242,${y + 6}`} fill={tone} />
      <text x="200" y={y - 12} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.45" fontSize="9.5" fontFamily="var(--font-geist-mono), monospace">cut + armor</text>
      {/* fragment */}
      <rect x="262" y={y - 20} width="104" height="40" rx="10" fill={tone} fillOpacity="0.14" stroke={tone} strokeOpacity="0.5" strokeWidth="1.5" />
      <text x="314" y={y + 5} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.85" fontSize="13.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">{frag}</text>
      {/* keep / drop */}
      <text x="386" y={y - 4} fill={tone} fontSize="11" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">keep · {keep}</text>
      <text x="386" y={y + 14} fill="var(--color-ink)" fillOpacity="0.4" fontSize="11" fontFamily="var(--font-geist-mono), monospace">✕ drop · {drop}</text>
    </>
  );
  return (
    <EssayPlate n={n} family={insight.family} caption={<>The same fragment-engineering play on two parents: keep the one clause that reaches the brain, armor it against
        peptidases, drop the rest. The cut is the believable half; what the kept clause does in a person still needs the trial.</>}>
      <EssayDiagram plated smallestLabel={9.5}
        viewBox="0 0 600 196"
        className="w-full"
        role="img"
        aria-label="Semax is cut from ACTH, keeping the neuroactive clause and dropping cortisol release; Selank is cut from tuftsin, keeping an anxiolytic effect and dropping immune signaling."
      >
        <Row y={54} parent="ACTH" parentSub="stress hormone" frag="Semax" keep="neuroactive · BDNF/TrkB" drop="cortisol release" tone="var(--accent-blue)" />
        <line x1="34" y1="104" x2="566" y2="104" stroke="var(--color-ink)" strokeOpacity="0.08" strokeWidth="1" />
        <Row y={148} parent="Tuftsin" parentSub="immune peptide" frag="Selank" keep="re-pointed to anxiety" drop="immune signaling" tone="var(--accent-teal)" />
      </EssayDiagram>
    </EssayPlate>
  );
}
