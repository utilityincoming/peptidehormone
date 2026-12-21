import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, FaqSection, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-peptide-exercise-writes")!;

export const metadata: Metadata = insightMetadata(insight, "MOTS-c and Exercise: Human Measurements and Mouse Experiments");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  lee2015: "https://pubmed.ncbi.nlm.nih.gov/25738459/",
  kim2018: "https://pubmed.ncbi.nlm.nih.gov/29983246/",
  reynolds2021: "https://www.nature.com/articles/s41467-020-20790-0",
  registry: "https://clinicaltrials.gov/study/NCT07505745",
  wada: "https://www.wada-ama.org/en/prohibited-list",
} as const;

// FAQ — surfaced as FAQPage JSON-LD and mirrored in the visible Q&A block.
const FAQS = [
  {
    q: "Does exercise raise MOTS-c in people?",
    a: "In the cycling study, researchers measured higher levels in muscle and blood after exercise. The two measurements returned toward baseline at different rates.",
  },
  {
    q: "Did MOTS-c improve endurance?",
    a: "Mice given the peptide ran farther on a treadmill. The men in the cycling study received no MOTS-c. Their samples tell us how the body responded to exercise.",
  },
  {
    q: "Does MOTS-c improve insulin sensitivity in people?",
    a: "A sponsor registered a 12-week placebo comparison in adults with prediabetes. The entry lists no results. The prevention of diet-induced insulin resistance was a finding in mice.",
  },
  {
    q: "Does a result for elamipretide apply to MOTS-c?",
    a: "Elamipretide is a separate synthetic peptide. Its trials tell us about the product the participants received.",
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
              <Link href="/families/mitochondrial" className="text-accent-blue hover:text-ink">
                Mitochondrial-derived peptides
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
            <Section title="Four hours after the ride">
              <P>By the time the cyclists had rested for four hours, the blood samples looked much as they had before the ride. The muscle samples still held more <Link className={LINK} href="/hormones/mots-c">MOTS-c</Link> than they had before the ride.</P>
              <P>J. C. Reynolds and colleagues recruited ten healthy young men who did fewer than four hours of aerobic exercise a week. In <a className={LINK} href={REF.reynolds2021}>Figure 1 of their 2021 Nature Communications paper</a>, the stationary bicycle is the intervention. The men supplied blood during the ride. The muscle samples bracketed the exercise and recovery periods.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Blood and muscle in the same cycling study</caption>
                  <thead><tr><th scope="col" className="p-2">Sample</th><th scope="col" className="p-2">Change from the pre-ride level</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Plasma</th><td className="p-2">1.6-fold during exercise and 1.5-fold afterward. Back to baseline after four hours.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Skeletal muscle</th><td className="p-2">11.9-fold immediately after exercise. Still elevated four hours later.</td></tr>
                  </tbody>
                </table>
              </div>
              <Callout label="Two measurements">The researchers used an immunoblot for muscle and an immunoassay for plasma. Each multiple compares a sample with its own starting value. Dividing 11.9 by 1.5 would tell you little about how much peptide moved between the two.</Callout>
            </Section>

            <Section title="The mice got the peptide">
              <P>Turn one figure further in the same paper. The bicycle gives way to a treadmill. In young male CD-1 mice, every animal in the higher-dose group reached the sprint stage, compared with one in six controls. In a separate experiment the investigators started treatment at 23½ months of age. Even that late start improved physical capacity in mice.</P>
              <P>The direction of the experiment has reversed. In the men, exercise came first and the peptide rose. In the mice, the peptide came first and the researchers timed the run. The missing human comparison is how far the same kind of volunteers would ride after MOTS-c or placebo.</P>
              <P>Two authors, Pinchas Cohen and Changhan Lee, disclosed consulting roles and shareholdings in CohBar. Both had also signed the paper that first described the peptide.</P>
            </Section>

            <Section title="Sixteen residues inside a ribosomal gene">
              <P>In <a className={LINK} href={REF.lee2015}>Cell Metabolism in 2015</a>, Lee’s group described a short reading frame inside the mitochondrial 12S ribosomal RNA gene. The sequence encodes 16 amino acids. In cells the investigators linked disruption of folate metabolism to activation of AMPK, an enzyme that responds to energy stress.</P>
              <P>The metabolic finding that matters for diabetes came from the animals in that paper. MOTS-c prevented insulin resistance in mice fed a high-fat diet. Preventing that change in a mouse leaves open whether an adult with established insulin resistance would improve.</P>
              <P>In 2018, <a className={LINK} href={REF.kim2018}>K. H. Kim and colleagues</a> followed the peptide into the nucleus during metabolic stress in cultured cells. AMPK activity mattered for that movement.</P>
              <SignalFlow n={nextFigure()} />
            </Section>
            <Section title="A glucose drink supplies the next test">
              <P>In <a className={LINK} href={REF.registry}>NCT07505745</a>, Hudson Biotech registered a placebo comparison in adults with prediabetes and overweight or obesity. The planned endpoint is the change at 12 weeks in the Matsuda index, an estimate of insulin sensitivity derived from glucose and insulin measurements after an oral glucose drink.</P>
              <P>The sponsor calls the intervention MOTS-c (MDP). The listing gives no amino acid sequence and posts no results. A trial of <Link className={LINK} href="/hormones/ss-31">elamipretide</Link> or a blood measurement of <Link className={LINK} href="/hormones/humanin">humanin</Link> leaves both gaps intact.</P>
              <P>For competition rules, check the <a className={LINK} href={REF.wada}>WADA list</a> for the relevant year.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33473109/">Reynolds JC, Lai RW, Woodhead JST, Joly JH, Mitchell CJ, Cameron-Smith D, Lu R, Cohen P, Graham NA, Benayoun BA, Merry TL, Lee C · Nat Commun 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/25738459/">Lee C, Zeng J, Drew BG, Sallam T, Martin-Montalvo A, Wan J, Kim SJ, Mehta H, Hevener AL, de Cabo R, Cohen P · Cell Metab 2015</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/29983246/">Kim KH, Son JM, Benayoun BA, Lee C · Cell Metab 2018</a></li>
              </ul>
            </details>
            <FaqSection faqs={FAQS} />
            <Section title="The missing column in the cycling study">
              <P><strong>Settled.</strong> A ride raised endogenous MOTS-c in the blood and muscle of young men.</P>
              <P><strong>Open.</strong> Would verified MOTS-c improve human endurance? Randomize comparable riders to peptide or placebo, keep training equal and repeat a fixed-work cycling test. The number to compare is the time each rider takes to finish.</P>
            </Section>
            <AlsoOn essay="the-peptide-exercise-writes" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/slu-pp-332-vs-bam15" label="SLU-PP-332 vs BAM15: fuel burning is not fitness" />
                <CrossLink href="/hormones/mots-c" label="MOTS-c reference (the peptide itself)" />
                <CrossLink href="/hormones/ss-31" label="SS-31 / elamipretide — a separate synthetic peptide" />
                <CrossLink href="/hormones/humanin" label="Humanin — the original neuronal screen" />
                <CrossLink href="/families/mitochondrial" label="The mitochondrial-derived peptide family" />
                <CrossLink href="/insights/the-other-pedal" label="The IGF-1 accelerator on muscle" />
                <CrossLink href="/insights/asking-the-cells-that-didnt-die" label="Asking the cells that didn’t die — humanin" />
                <CrossLink href="/insights/a-mechanism-in-search-of-a-disease" label="A mechanism in search of a disease — elamipretide (SS-31)" />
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

/* ── Signal flow: energy stress → AMPK → MOTS-c relay → adaptive gene program ── */
function SignalFlow({ n }: { n: string }) {
  const nodes: { label: string; sub: string; color: string; highlight?: boolean }[] = [
    { label: "Glucose restriction", sub: "metabolic stress in cultured cells", color: "var(--accent-teal)" },
    { label: "AMPK activity", sub: "required for the movement measured here", color: "var(--accent-blue)" },
    { label: "MOTS-c enters the nucleus", sub: "a shift in the peptide’s location", color: "var(--accent-blue)", highlight: true },
    { label: "Changes in gene expression", sub: "including genes involved in stress responses", color: "var(--accent-purple)" },
  ];
  const W = 520, nodeH = 62, gap = 30, x = 60, w = 400;
  const H = nodes.length * nodeH + (nodes.length - 1) * gap + 20;
  const yAt = (i: number) => 10 + i * (nodeH + gap);

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Kim’s group tracked the location of MOTS-c during metabolic stress in cells. The cycling study measured its abundance in blood and muscle.</>}>
      <EssayDiagram plated smallestLabel={12} viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-md" role="img" aria-label="Under glucose restriction in cells, MOTS-c movement into the nucleus depended on AMPK activity. Researchers also measured changes in gene expression.">
        {nodes.slice(0, -1).map((_, i) => {
          const y1 = yAt(i) + nodeH;
          const y2 = yAt(i + 1);
          return (
            <g key={i}>
              <line x1={W / 2} y1={y1} x2={W / 2} y2={y2 - 8} stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" />
              <path d={`M ${W / 2 - 5} ${y2 - 9} L ${W / 2} ${y2 - 1} L ${W / 2 + 5} ${y2 - 9}`} fill="none" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
            </g>
          );
        })}
        {nodes.map((n, i) => (
          <g key={n.label}>
            <rect
              x={x}
              y={yAt(i)}
              width={w}
              height={nodeH}
              rx={14}
              fill={n.highlight ? "color-mix(in srgb, var(--accent-blue) 12%, transparent)" : "var(--panel)"}
              stroke={n.color}
              strokeOpacity={n.highlight ? 0.7 : 0.35}
              strokeWidth={n.highlight ? 2 : 1}
            />
            <text x={W / 2} y={yAt(i) + 26} textAnchor="middle" fill="var(--color-ink)" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
              {n.label}
            </text>
            <text x={W / 2} y={yAt(i) + 46} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="12">
              {n.sub}
            </text>
          </g>
        ))}
      </EssayDiagram>
    </EssayPlate>
  );
}
