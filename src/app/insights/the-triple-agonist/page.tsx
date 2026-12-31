import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { TierBadge } from "@/components/evidence";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink, StatusNote, Term, FaqSection, AlsoOn } from "@/components/insight";
import { DocumentedRange } from "@/components/DocumentedRange";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { EssayPlate } from "@/components/figure/EssayPlate";

const insight = getInsight("the-triple-agonist")!;

export const metadata: Metadata = insightMetadata(insight, "What Is Retatrutide? The GLP-1, GIP and Glucagon Triple Agonist");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  reta: "https://doi.org/10.1056/NEJMoa2301972", // Jastreboff et al. 2023, NEJM — retatrutide phase 2 obesity trial
  triumph1: "https://pubmed.ncbi.nlm.nih.gov/42814954/", // Jastreboff et al. 2026, NEJM — TRIUMPH-1, treatment-regimen weight
  triumph2: "https://pubmed.ncbi.nlm.nih.gov/42810372/", // Bellido et al. 2026, Lancet — TRIUMPH-2, obesity + type 2 diabetes
  triumph4: "https://pubmed.ncbi.nlm.nih.gov/43001755/", // Schnitzer et al. 2026, NEJM — TRIUMPH-4 and TRIUMPH-1 knee osteoarthritis
  lilly1: "https://investor.lilly.com/news-releases/news-release-details/lillys-triple-agonist-retatrutide-delivered-powerful-weight-loss", // 21 May 2026 — TRIUMPH-1 efficacy estimand + 104-week extension
  lilly23: "https://investor.lilly.com/news-releases/news-release-details/lillys-triple-agonist-retatrutide-successful-two-additional", // 23 July 2026 — TRIUMPH-2/3 topline; BLA plan
  lilly2: "https://investor.lilly.com/news-releases/news-release-details/lillys-triple-agonist-retatrutide-delivered-substantial-weight", // 29 Sept 2026 — TRIUMPH-2 efficacy estimand; BLA plan restated
  triumph5: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs", // 7 Dec 2026 — TRIUMPH-5 vs Zepbound
  transcend: "https://investor.lilly.com/news-releases/news-release-details/lillys-triple-agonist-retatrutide-demonstrated-significant", // 19 March 2026 — TRANSCEND-T2D-1 topline
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What is retatrutide?",
    a: "Retatrutide, originally LY3437943, is an investigational peptide that activates GIP, GLP-1 and glucagon receptors. All three activities travel together in the human weight trials.",
  },
  {
    q: "Why would a weight-loss drug activate the glucagon receptor, which raises blood sugar?",
    a: "In the developers’ mouse experiments, glucagon receptor activation increased energy expenditure. The other two receptors helped reduce food intake. Human trials of the whole molecule leave the contribution of each receptor uncertain.",
  },
  {
    q: "How much weight did retatrutide produce in phase 3?",
    a: "In TRIUMPH-1 the mean weight changes at 80 weeks were −17.6%, −23.7% and −25.0% for the 4, 9 and 12 mg groups, respectively, versus −3.9% for placebo. These estimates follow randomized assignment.",
  },
  {
    q: "Is retatrutide FDA approved?",
    a: "No. On December 7, 2026 Lilly restated plans to submit a U.S. biologics license application in the first quarter of 2027. A filing plan is not an approval. The December 10, 2026 Drugs@FDA file lists no retatrutide product.",
  },
  {
    q: "What dose of retatrutide was studied in phase 3?",
    a: "In TRIUMPH-1 and TRIUMPH-2 the assigned once-weekly subcutaneous targets were 4 mg, 9 mg, and 12 mg. Participants started at 2 mg and the dose was increased every four weeks until the assigned target. Those figures are the trial regimens, reported so the evidence can be read, not a dose for an individual. Retatrutide is not an approved medicine.",
  },
  {
    q: "Does a third receptor guarantee greater weight loss?",
    a: "Receptor count alone predicts neither weight change nor tolerability. TRIUMPH-5 compared retatrutide with tirzepatide. That comparison tests two whole drugs and leaves the effect of adding a third receptor unresolved.",
  },
];

const TRIALS: { trial: string; source: string; who: string; time: string; top: string; placebo: string }[] = [
  {
    trial: "TRIUMPH-1",
    source: REF.triumph1,
    who: "Obesity, no diabetes (n=2,339)",
    time: "80 weeks",
    top: "−25.0% at 12 mg",
    placebo: "−3.9%",
  },
  {
    trial: "TRIUMPH-2",
    source: REF.triumph2,
    who: "Obesity and type 2 diabetes (n=1,152)",
    time: "80 weeks",
    top: "−18.8% at 12 mg",
    placebo: "−5.1%",
  },
  {
    trial: "TRIUMPH-4",
    source: REF.triumph4,
    who: "Knee osteoarthritis and obesity (n=445)",
    time: "68 weeks",
    top: "−23.7% at 12 mg",
    placebo: "−4.6%",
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
              <Link href="/families/incretins-metabolic" className="text-accent hover:text-ink">
                Incretins &amp; metabolic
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
            <Section title="The same trial produced two weight estimates">
              <P>On May 21, 2026, Lilly announced that the highest-dose group in TRIUMPH-1 lost an average of 28.3% of starting weight. Open the <a className={LINK} href={REF.triumph1}>paper by Ania Jastreboff and colleagues</a> and the number beside 12 mg is 25.0%. The scale, the trial and the 80-week visit are the same.</P>
              <P>What changes is the question the statisticians asked about a participant who stopped treatment. Keep that person in mind as you read the three-receptor explanation for the result. The trial randomized people to one molecule at different doses or to placebo.</P>
              <P>Start with <Link className={LINK} href="/hormones/semaglutide">semaglutide</Link>, which activates the GLP-1 receptor. <Link className={LINK} href="/hormones/tirzepatide">Tirzepatide</Link> adds activity at the <Link className={LINK} href="/hormones/gip">GIP</Link> receptor. <Link className={LINK} href="/hormones/retatrutide">Retatrutide</Link> also activates the <Link className={LINK} href="/hormones/glucagon">glucagon</Link> receptor.</P>
              <AgonismMatrix n={nextFigure()} />
              <p className="text-sm leading-6 text-secondary"><StatusNote of={["retatrutide"]} /></p>
            </Section>

            <Section title="Glucagon made an unlikely third partner">
              <P>Glucagon tells the liver to release glucose. Why add that signal to a drug intended for people with diabetes? In 2022, while the molecule still went by LY3437943, Tamer Coskun and colleagues at Lilly <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/35985340/">separated two sides of the energy balance in mice</a>.</P>
              <P>The two <Term slug="incretin">incretins</Term>, GIP and GLP-1, helped reduce calorie intake. Glucagon receptor activity increased energy expenditure. In cells the researchers measured more activity at GIP receptors than at either of the other two. Three receptor names on a diagram tell you little about their relative contributions.</P>
              <P>The same paper reported a single-dose study in people. The investigators followed body weight out to day 43. The separation of intake from expenditure belonged to the animal experiments.</P>
            </Section>
            <Section title="At 80 weeks, the analysis follows the assignment">
              <P>
                In the placebo-controlled phase 2 study, the mean change in weight at week 48 was −24.2% in the 12 mg group and −2.1% with placebo (
                <a href={REF.reta} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Jastreboff et&nbsp;al., NEJM, 2023
                </a>
                ). The phase 3 study ran for 80 weeks in a new cohort.
              </P>
              <P>
                The trial to read first is{" "}
                <a href={REF.triumph1} target="_blank" rel="noopener noreferrer" className={LINK}>
                  TRIUMPH-1
                </a>
                , published in the <Em>New England Journal of Medicine</Em>. Adults with
                obesity and no diabetes — 2,339 of them — were assigned once-weekly
                retatrutide at 4&nbsp;mg, 9&nbsp;mg, or 12&nbsp;mg, or placebo, for 80
                weeks. In the treatment-regimen analysis, mean weight fell 17.6%, 23.7% and 25.0% respectively, against 3.9% with placebo. Lilly funded the trial.</P>
              <P>Different outcomes had different denominators. The knee pain analysis involved 574 participants with osteoarthritis. The sleep apnea analysis involved 243. For these outcomes the paper reports a hybrid approach to events such as treatment failure alongside intention-to-treat analyses.</P>
              <DocumentedRange id="retatrutide" />
              <P>Those numbers are trial targets. The <Link href="/insights/how-to-read-peptide-dosing" className={LINK}>guide to trial doses</Link> separates the starting amount from the assigned target.</P>
              <TrialTable n={nextFigure()} />
              <Callout label="The participant who stopped">The 25.0% estimate follows assignment, including people who stopped treatment. The 28.3% in <a href={REF.lilly1} className={LINK}>Lilly’s May release</a> estimates what would happen if participants continued their assigned treatment. The sponsor’s 30.3% comes from a further extension to 104 weeks in a subset with a starting BMI of at least 35.</Callout>
            </Section>
            <Section title="Diabetes changed the study population">
              <P>In Virginia Bellido and colleagues’{" "}
                <a href={REF.triumph2} target="_blank" rel="noopener noreferrer" className={LINK}>
                  TRIUMPH-2
                </a>
                , 1,152 adults with obesity and type 2 diabetes were followed for 80
                weeks. On the same treatment-regimen analysis, mean weight fell 11.9%
                (4&nbsp;mg), 16.8% (9&nbsp;mg), and 18.8% (12&nbsp;mg), against 5.1% on
                placebo. Lilly&rsquo;s on-treatment figure for that 12&nbsp;mg arm is
                20.8%, with A1C down 1.4 to 1.6 percentage points from a baseline of 7.7% (
                <a href={REF.lilly2} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Lilly, 29 September 2026
                </a>
                ). A separate, shorter diabetes trial — TRANSCEND-T2D-1, 40 weeks, in
                people not already on a diabetes drug — reported A1C reductions of 1.7%
                to 2.0% and up to 16.8% weight loss at 12&nbsp;mg on the efficacy
                estimand (
                <a href={REF.transcend} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Lilly, 19 March 2026
                </a>
                ). Do not average it into TRIUMPH-2. Different clock, different population,
                sponsor topline rather than the journal paper.
              </P>
              <P>
                Knee pain has its own paper. In TRIUMPH-4, 445 adults with obesity and
                painful knee osteoarthritis, and no diabetes, were followed for 68 weeks.
                Mean weight fell 20.0% at 9&nbsp;mg and 23.7% at 12&nbsp;mg, against 4.6%
                on placebo, and the WOMAC pain score fell further than on placebo (
                <a href={REF.triumph4} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Schnitzer et&nbsp;al., NEJM, 2026
                </a>
                ). The investigators analyzed pain and weight separately. A lower pain score alone leaves open how much relief followed from carrying less weight.
                The <Link href="/pipeline#q4-2026" className={LINK}>Q4 2026 registry snapshot</Link>{" "}
                dates the first results posting for TRIUMPH-4 to December 9.
              </P>
            </Section>
            <Section title="Fewer kilograms leave the heart question open">
              <P>For cardiovascular events, the record here is Lilly’s preliminary disclosure.
                TRIUMPH-3, in adults with severe obesity and established cardiovascular
                disease, reported an efficacy-estimand weight loss of 22.6% at 12&nbsp;mg
                versus 3.2% on placebo at 80 weeks (
                <a href={REF.lilly23} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Lilly, 23 July 2026
                </a>
                ). The sponsor reported a hazard ratio for a five-point cardiovascular outcome of
                0.82 (95% CI 0.55 to 1.22), and for cardiovascular death, heart attack,
                or stroke it was 1.12 (0.64 to 1.96). Both intervals cross 1. A weight
                result is not a cardiovascular-outcome result, and this one is still a
                sponsor topline.
              </P>
              <P>The <Link href="/insights/the-hormone-we-tried-to-block" className={LINK}>history of glucagon</Link> explains why researchers wanted to isolate that pathway. Neither cardiovascular comparison did so.</P>
            </Section>
            <Section title="The papers also counted altered skin sensation">
              <P>
                Investigators recorded dysesthesia, a
                sensory disturbance. In the published TRIUMPH-2 paper it was more common
                than placebo (4%, 6%, and 7% at 4, 9, and 12&nbsp;mg, versus 1%), and
                stopping permanently for an adverse event or death was more common at 9&nbsp;mg (12%) and
                12&nbsp;mg (8%) than on placebo (5%). Lilly&rsquo;s TRIUMPH-1 release
                reported dysesthesia in 5.1%, 12.3%, and 12.5%, versus 0.9%. Deaths
                occurred in TRIUMPH-2 in every arm, including placebo; the investigators
                judged them unrelated to the drug. Gastrointestinal events remain the
                ones the papers call most common.
              </P>
              <P>On <a className={LINK} href={REF.triumph5}>December 7, 2026</a>, Lilly reported TRIUMPH-5 topline results and restated plans to submit a US biologics license application in the first quarter of 2027. The efficacy estimand put mean weight loss at 25.7% with retatrutide and 20.3% with tirzepatide at 80 weeks. The <a className={LINK} href="https://www.fda.gov/media/89850/download">December 10 Drugs@FDA product file (ZIP)</a> lists no retatrutide product.</P>
            </Section>
            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/35985340/">Coskun T, Urva S, Roell WC, Qu H, Loghin C, Moyers JS, O&apos;Farrell LS, Briere DA, Sloop KW, Thomas MK, Pirro V, Wainscott DB, Willard FS, Abernathy M, Morford L, Du Y, Benson C, Gimeno RE, Haupt A, Milicevic Z · Cell Metab 2022</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/37366315/">Jastreboff AM, Kaplan LM, Frías JP, Wu Q, Du Y, Gurbuz S, Coskun T, Haupt A, Milicevic Z, Hartman ML, Retatrutide Phase 2 Obesity Trial Investigators · N Engl J Med 2023</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/42814954/">Jastreboff AM, Kaplan LM, Davies MJ, Wilding JPH, Ahmad NN, Murray M, Du Y, Makarova N, Giblin K, Schloot NC, Wang Y, TRIUMPH-1 Investigators · N Engl J Med 2026</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/42810372/">Bellido V, le Roux CW, Ekinci EI, Bjornstad P, Frias JP, Giblin K, Eyde S, Park SY, Ferro J, Johnson C, Taylor A · Lancet 2026</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/43001755/">Schnitzer TJ, Hunter DJ, Conaghan PG, Sharma AM, Pedersen SD, Chen K, Park SY, Makarova N, Giblin K, Forrester T, TRIUMPH-4 and TRIUMPH-1-OA Investigators · N Engl J Med 2026</a></li>
              </ul>
            </details>
            <Section title="The third receptor still needs a control">
              <P><strong>Settled.</strong> In TRIUMPH-1, mean weight fell 25.0% in the 12 mg group and 3.9% with placebo over 80 weeks.</P>
              <P><strong>Open.</strong> How much energy expenditure in people depends on glucagon receptor activity? TRIUMPH-5 compared two whole drugs. A matched analog with the same GIP and GLP-1 activity and exposure would still be needed. Hold calorie intake constant and measure oxygen consumption and carbon dioxide production over 24 hours.</P>
            </Section>
            <AlsoOn essay="the-triple-agonist" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/two-numbers-one-trial" label="Two numbers, one trial — why the headline and the label disagree" />
                <CrossLink href="/hormones/retatrutide" label="Retatrutide — the triple agonist" />
                <CrossLink href="/hormones/glucagon" label="Glucagon — the counter-regulatory hormone" />
                <CrossLink href="/insights/glp-1-signaling" label="What GLP-1 does: how the hormone actually works" />
                <CrossLink href="/families/incretins-metabolic" label="The incretins & metabolic family" />
                <CrossLink href="/insights/the-gip-paradox" label="The GIP paradox: two drugs, one receptor" />
                <CrossLink href="/insights/the-arm-that-points-at-the-liver" label="The arm that points at the liver — survodutide’s glucagon bet" />
                <CrossLink href="/insights/the-hormone-we-tried-to-block" label="The hormone we tried to block — glucagon's century, from villain to drug target" />
                <CrossLink href="/insights/not-two-drugs-in-one" label="Why tirzepatide isn’t two drugs in one — the imbalanced, biased dual agonist" />
                <CrossLink href="/insights/glp-3-bull-case" label="The GLP-3 bull case — what the phase 3 data support" />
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

/* ── Published phase 3 weight analyses — not the on-treatment headline ── */
function TrialTable({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} setInText caption={<>The trials report weight change at the highest published dose and with placebo.
        The analyses include participants who stopped treatment. TRIUMPH-1 and TRIUMPH-2 use
        the treatment-regimen estimand, and TRIUMPH-4 uses the treatment-policy estimand.
        Each trial name links to its publication.</>}>
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left text-[13px] leading-5">
          <caption className="sr-only">
            Published phase 3 weight results for retatrutide, using the analysis that counts everyone randomized, not the sponsor on-treatment figure.
          </caption>
          <thead>
            <tr className="border-b border-ink/10 font-mono text-[11px] uppercase tracking-wide text-ink/45">
              <th scope="col" className="px-4 py-3 font-normal">Trial</th>
              <th scope="col" className="px-4 py-3 font-normal">Who</th>
              <th scope="col" className="px-4 py-3 font-normal">Clock</th>
              <th scope="col" className="px-4 py-3 font-normal">Published top dose</th>
              <th scope="col" className="px-4 py-3 font-normal">Placebo</th>
            </tr>
          </thead>
          <tbody>
            {TRIALS.map((row) => (
              <tr key={row.trial} className="border-b border-ink/[0.06] align-top last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink"><a className="text-accent underline underline-offset-2" href={row.source}>{row.trial}</a></th>
                <td className="px-4 py-3 text-ink/70">{row.who}</td>
                <td className="px-4 py-3 text-ink/70">{row.time}</td>
                <td className="px-4 py-3 text-ink/80">{row.top} <TierBadge tier="clinical" /></td>
                <td className="px-4 py-3 text-ink/70">{row.placebo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EssayPlate>
  );
}

/* ── One / two / three receptors ── */
function AgonismMatrix({ n }: { n: string }) {
  const receptors = [
    { name: "GLP-1", color: "var(--accent)" },
    { name: "GIP", color: "var(--accent-blue)" },
    { name: "Glucagon", color: "var(--accent-amber)" },
  ];
  const rows: { drug: string; active: boolean[] }[] = [
    { drug: "Semaglutide", active: [true, false, false] },
    { drug: "Tirzepatide", active: [true, true, false] },
    { drug: "Retatrutide", active: [true, true, true] },
  ];
  const W = 560, colX = [300, 400, 500], headerY = 34, rowY = [90, 140, 190];

  return (
    <EssayPlate n={n} family={insight.family} textVersion={<ul>{rows.map(row => <li key={row.drug}>{row.drug} activates {receptors.filter((_, i) => row.active[i]).map(r => r.name).join(", ")}.</li>)}</ul>} caption={<>Filled circles mark receptors activated by each molecule. The matrix identifies targets without quantifying relative potency. <Link href="/hormones/retatrutide#mechanism">Retatrutide mechanism and deposited structures</Link></>}>
      <p className="diagram-hint">Scroll across to read the full diagram.</p>
      <div className="diagram-window [--diagram-width:35rem]" role="region" aria-label="Receptor activation matrix" tabIndex={0}>
      <svg viewBox={`0 0 ${W} 220`} className="w-full" role="img" aria-label="Receptor activation of single, dual, and triple agonists">
        {/* receptor headers */}
        {receptors.map((r, c) => (
          <text key={r.name} x={colX[c]} y={headerY} textAnchor="middle" fill={r.color} fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
            {r.name}
          </text>
        ))}
        <text x={24} y={headerY} fill="var(--color-ink)" fillOpacity="0.4" fontSize="12" fontFamily="var(--font-geist-mono), monospace" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Receptor →
        </text>
        {rows.map((row, ri) => (
          <g key={row.drug}>
            {ri > 0 && <line x1={24} y1={rowY[ri] - 25} x2={W - 24} y2={rowY[ri] - 25} stroke="var(--color-ink)" strokeOpacity="0.06" />}
            <text x={24} y={rowY[ri] + 5} fill="var(--color-ink)" fillOpacity="0.85" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
              {row.drug}
            </text>
            {receptors.map((r, c) => (
              <g key={c}>
                {row.active[c] ? (
                  <circle cx={colX[c]} cy={rowY[ri]} r="11" fill={r.color} />
                ) : (
                  <circle cx={colX[c]} cy={rowY[ri]} r="10" fill="none" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="1.5" />
                )}
              </g>
            ))}
          </g>
        ))}
      </svg>
      </div>
    </EssayPlate>
  );
}
