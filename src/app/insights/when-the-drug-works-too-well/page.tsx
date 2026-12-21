import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink, AlsoOn } from "@/components/insight";
import { DocumentedRange } from "@/components/DocumentedRange";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("when-the-drug-works-too-well")!;

export const metadata: Metadata = insightMetadata(insight, "Stopping Ozempic: What Happens When You Quit GLP-1 Drugs — Reference Guide");

// External primary sources - named inline so the evidence stays checkable.
const REF = {
  step1ext: "https://doi.org/10.1111/dom.14725",
  step4: "https://jamanetwork.com/journals/jama/fullarticle/2777886",
  surmount4: "https://pubmed.ncbi.nlm.nih.gov/38078870/",
  sumithran: "https://www.nejm.org/doi/full/10.1056/NEJMoa1105816",
  fothergill: "https://doi.org/10.1002/oby.21538",
  regainMeta: "https://www.thelancet.com/journals/eclinm/article/PIIS2589-5370(26)00043-X/fulltext",
} as const;

export default function Article() {
  const nextFigure = figureRegistry();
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
            <DocumentedRange id="semaglutide" />
            <P>
              The box is Wegovy&rsquo;s published maintenance span — 1.7 or 2.4&nbsp;mg
              once weekly — not the 0.25&nbsp;mg titration start, and not Ozempic&rsquo;s
              0.5–2&nbsp;mg diabetes label. How those milligrams come apart is{" "}
              <Link href="/insights/how-to-read-peptide-dosing" className={LINK}>
                how to read a peptide dose
              </Link>
              .
            </P>
            <Section title="When treatment ends">
              <P>
                If you lost weight on a <Link href="/hormones/glp-1" className={LINK}>GLP-1</Link>
                {" "}drug, a trial average tells you how a group fared after stopping.
                It leaves open how much of that change you will experience.
              </P>
            </Section>

            <Section title="Your body is defending a number">
              <P>
                Bodyweight is not a passive readout of calories in and out. It is a
                regulated variable, held near a value the brain treats as correct - the
                so-called defended weight, or set point. Lose a meaningful amount of it
                and the hypothalamus does not shrug; it mounts a coordinated,
                multi-system defense to get the fat back. Three arms of that defense do
                most of the work:
              </P>
              <Bullets
                items={[
                  ["Hunger turns up", "Ghrelin, the stomach's hunger signal, rises. Appetite climbs above where it sat before you ever lost the weight - the drive to eat is not just restored, it is amplified."],
                  ["Fullness turns down", <>Leptin, the hormone fat tissue uses to report how much fuel is in the tank, falls with fat mass - and satiety signals like <Link href="/hormones/pyy" className={LINK}>PYY</Link> drop with it. Meals stop registering as filling as quickly.</>],
                  ["The engine idles lower", "Energy expenditure falls by more than the smaller body should require - adaptive thermogenesis. You burn fewer calories at rest than a never-dieted person of the same size."],
                ]}
              />
              <P>
                The cruel part is how long this lasts. In a landmark study, people who
                lost weight on a strict diet still had elevated hunger hormones and
                suppressed satiety hormones a <Em>full year</Em> later - the appetite
                changes had not reverted at all (
                <a href={REF.sumithran} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Sumithran et&nbsp;al., 2011, NEJM
                </a>
                ). Follow-up of &ldquo;The Biggest Loser&rdquo; contestants found the
                metabolic slowdown persisted <Em>six years</Em> on (
                <a href={REF.fothergill} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Fothergill et&nbsp;al., 2016
                </a>
                ). The defense does not know the weight came off on purpose. It just
                knows the tank looks low, and it pushes to refill it - for years.
              </P>
              <DefenseDiagram n={nextFigure()} />
            </Section>

            <Section title="What the drug is actually doing">
              <P>
                Once you see the defense clearly, the GLP-1 stops looking like a weight-
                loss trick and starts looking like what it is: a <Em>counterweight</Em>.
                The drug does not delete the hunger signal or reset the set point. It sits
                on the other side of the scale, pharmacologically opposing the defense -
                turning appetite down, slowing gastric emptying, and making the brain read
                &ldquo;enough&rdquo; sooner. The size of each effect varies.
              </P>
              <P>
                After treatment ends, appetite and weight often rise again. Following
                participants over time shows how much the group average changes.
              </P>
            </Section>

            <Section title="The withdrawal trials">
              <P>
                STEP 4 and SURMOUNT-4 compared continued treatment with a switch to
                placebo. The STEP 1 extension followed people after treatment ended.
              </P>
              <TrajectoryChart n={nextFigure()} />
              <TrialTable n={nextFigure()} />
              <P>
                A 2026 meta-analysis also found weight regain after treatment ended (
                <a href={REF.regainMeta} target="_blank" rel="noopener noreferrer" className={LINK}>
                  eClinicalMedicine, 2026
                </a>
                ). The authors of the first big withdrawal study put it plainly: the
                results &ldquo;confirm the chronicity of obesity.&rdquo;
              </P>
            </Section>

            <Section title="What the withdrawal trials leave open">
              <P>
                In STEP 4, participants who completed the semaglutide run-in were
                randomized to continue the drug or switch to placebo. SURMOUNT-4
                used a similar design with tirzepatide. Both trials measured weight
                change after that choice. Neither randomized people to different
                tapering schedules.
              </P>
              <P>
                In the <a href="https://pubmed.ncbi.nlm.nih.gov/35441470/" className={LINK}>STEP 1 extension</a>,
                researchers followed a subset of participants after both semaglutide and
                the structured lifestyle intervention ended. The study leaves the separate
                contribution of each change unresolved.
              </P>
              <Callout label="Reading the graph">
                If you follow the line for the placebo group, each point represents a
                group average. The study did not test a weight threshold for restarting treatment.
              </Callout>
            </Section>

            {/* Cross-links */}
            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              We removed tapering and restart instructions. The withdrawal studies did not compare those strategies.
            </p>

            <AlsoOn essay="when-the-drug-works-too-well" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/glp-1-muscle-preservation" label="Keeping the muscle on GLP-1 (build the scaffolding)" />
                <CrossLink href="/hormones/leptin" label="Leptin - the hormone that reports your fat stores" />
                <CrossLink href="/hormones/ghrelin" label="Ghrelin - the hunger signal that rises after loss" />
                <CrossLink href="/insights/peptide-half-life-engineering" label="Why one dose lasts a week (and where dosing is headed)" />
                <CrossLink href="/hormones/semaglutide" label="Semaglutide reference" />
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

/* ── The body's defense of its fat mass: three arms converging on regain ── */
function DefenseDiagram({ n }: { n: string }) {
  const arms: { label: string; sub: string; color: string }[] = [
    { label: "Ghrelin ↑", sub: "hunger climbs above baseline", color: "var(--accent-amber)" },
    { label: "Leptin · PYY ↓", sub: "fullness signals fall", color: "var(--accent-blue)" },
    { label: "Expenditure ↓", sub: "the body burns less at rest", color: "var(--accent-teal)" },
  ];
  const W = 560, H = 250;
  const boxW = 150, boxH = 74, gap = 20;
  const totalW = arms.length * boxW + (arms.length - 1) * gap;
  const x0 = (W - totalW) / 2;
  const boxY = 26;
  const targetY = 176, targetH = 52, targetW = 300, targetX = (W - targetW) / 2;

  return (
    <EssayPlate n={n} family={insight.family} caption={<>A GLP-1 drug works against all three arms at once. Stop it and the three arms,
        which never went away, are simply unopposed again.</>}>
      <EssayDiagram plated smallestLabel={11.5} viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-lg" role="img" aria-label="After weight loss the body defends its fat mass three ways - rising hunger, falling fullness signals, and lower energy expenditure - all pushing weight back up">
        {arms.map((a, i) => {
          const x = x0 + i * (boxW + gap);
          const cx = x + boxW / 2;
          return (
            <g key={a.label}>
              <rect x={x} y={boxY} width={boxW} height={boxH} rx={13} fill="var(--panel)" stroke={a.color} strokeOpacity={0.4} />
              <text x={cx} y={boxY + 30} textAnchor="middle" fill="var(--color-ink)" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
                {a.label}
              </text>
              <text x={cx} y={boxY + 51} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11.5">
                {a.sub}
              </text>
              {/* connector to the target */}
              <line x1={cx} y1={boxY + boxH} x2={W / 2} y2={targetY - 8} stroke="var(--color-ink)" strokeOpacity="0.2" strokeWidth="1.5" />
            </g>
          );
        })}
        <path d={`M ${W / 2 - 6} ${targetY - 9} L ${W / 2} ${targetY - 1} L ${W / 2 + 6} ${targetY - 9}`} fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="2" />
        <rect x={targetX} y={targetY} width={targetW} height={targetH} rx={14} fill="color-mix(in srgb, var(--accent-rose) 12%, transparent)" stroke="var(--accent-rose)" strokeOpacity={0.65} strokeWidth={2} />
        <text x={W / 2} y={targetY + 24} textAnchor="middle" fill="var(--color-ink)" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Weight pushed back up
        </text>
        <text x={W / 2} y={targetY + 43} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="11.5">
          the defended weight, reasserting itself
        </text>
      </EssayDiagram>
    </EssayPlate>
  );
}

/* ── Schematic of the randomized-withdrawal pattern: keep going vs. stop ── */
function TrajectoryChart({ n }: { n: string }) {
  const W = 560, H = 340;
  const yFor = (pct: number) => 40 + -pct * 11.5; // 0% → 40, −20% → 270
  const x0 = 70, xR = 250, xE = 510;
  const grid = [0, -5, -10, -15, -20];

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Illustrative group trajectories in a randomized withdrawal trial. Individual responses vary.</>}>
      <EssayDiagram plated smallestLabel={11} viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-xl" role="img" aria-label="Schematic weight trajectory: everyone loses weight on the drug, then at the stop point those who keep taking it hold or keep losing while those who stop regain most of it within a year">
        {/* gridlines + y labels */}
        {grid.map((g) => (
          <g key={g}>
            <line x1={x0} y1={yFor(g)} x2={xE} y2={yFor(g)} stroke="var(--color-ink)" strokeOpacity="0.08" strokeWidth="1" />
            <text x={x0 - 10} y={yFor(g) + 4} textAnchor="end" fill="var(--color-ink)" fillOpacity="0.4" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">
              {g}%
            </text>
          </g>
        ))}

        {/* randomization marker */}
        <line x1={xR} y1={yFor(0)} x2={xR} y2={yFor(-20)} stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={xR} y={yFor(0) - 8} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11">
          stop point
        </text>

        {/* shared lead-in: everyone loses on the drug */}
        <path d={`M ${x0} ${yFor(0)} Q 150 ${yFor(-7)} ${xR} ${yFor(-11)}`} fill="none" stroke="var(--accent-blue)" strokeWidth="3" strokeLinecap="round" />

        {/* keep going: holds and keeps drifting down */}
        <path d={`M ${xR} ${yFor(-11)} Q 380 ${yFor(-15)} ${xE} ${yFor(-18)}`} fill="none" stroke="var(--accent-teal)" strokeWidth="3" strokeLinecap="round" />
        {/* stop: climbs back toward baseline */}
        <path d={`M ${xR} ${yFor(-11)} Q 380 ${yFor(-6)} ${xE} ${yFor(-4)}`} fill="none" stroke="var(--accent-rose)" strokeWidth="3" strokeLinecap="round" />

        {/* end dots + labels */}
        <circle cx={xE} cy={yFor(-18)} r="4.5" fill="var(--accent-teal)" />
        <circle cx={xE} cy={yFor(-4)} r="4.5" fill="var(--accent-rose)" />
        <text x={xE - 8} y={yFor(-18) + 20} textAnchor="end" fill="var(--color-ink)" fillOpacity="0.7" fontSize="12" fontWeight="600">
          kept taking it
        </text>
        <text x={xE - 8} y={yFor(-4) - 10} textAnchor="end" fill="var(--color-ink)" fillOpacity="0.7" fontSize="12" fontWeight="600">
          stopped - most of it back
        </text>

        {/* x-axis labels */}
        <text x={x0} y={H - 14} textAnchor="start" fill="var(--color-ink)" fillOpacity="0.4" fontSize="11">
          start on drug
        </text>
        <text x={xE} y={H - 14} textAnchor="end" fill="var(--color-ink)" fillOpacity="0.4" fontSize="11">
          about a year later
        </text>
      </EssayDiagram>
    </EssayPlate>
  );
}

/* ── The withdrawal trials, with checkable results ── */
function TrialTable({ n }: { n: string }) {
  const rows: { trial: React.ReactNode; drug: string; result: string }[] = [
    {
      trial: (
        <a href={REF.step1ext} target="_blank" rel="noopener noreferrer" className={LINK}>
          STEP&nbsp;1 extension
        </a>
      ),
      drug: "Semaglutide",
      result: "One year after stopping, participants had regained about two-thirds of the weight they had lost - the group mean drifting back from roughly −17% toward −6%.",
    },
    {
      trial: (
        <a href={REF.step4} target="_blank" rel="noopener noreferrer" className={LINK}>
          STEP&nbsp;4
        </a>
      ),
      drug: "Semaglutide",
      result: "Randomized at week 20 after an initial loss. Those who kept taking it lost a further 7.9%; those switched to placebo regained 6.9% - a 14.8-point gap that opened the moment the drug came off.",
    },
    {
      trial: (
        <a href={REF.surmount4} target="_blank" rel="noopener noreferrer" className={LINK}>
          SURMOUNT-4
        </a>
      ),
      drug: "Tirzepatide",
      result: "After a 36-week lead-in, continuing lost another 5.5% while placebo regained 14.0%. Nearly 90% of continuers held most of their loss, versus about 17% of those who stopped.",
    },
  ];

  return (
    <EssayPlate n={n} family={insight.family} setInText caption={<>STEP 4 and SURMOUNT-4 randomized the withdrawal decision. The STEP 1 extension was observational.</>}>
      <div className="overflow-x-auto" tabIndex={0} role="region">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">
          Weight after stopping semaglutide or tirzepatide
        </caption>
        <thead className="font-mono text-[10px] uppercase tracking-wide text-ink/40">
          <tr className="border-b border-ink/10">
            <th scope="col" className="p-3 font-medium">Trial</th>
            <th scope="col" className="p-3 font-medium">Drug</th>
            <th scope="col" className="p-3 font-medium">What stopping did</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-ink/[0.06] align-top last:border-0">
              <th scope="row" className="p-3 font-normal whitespace-nowrap">{r.trial}</th>
              <td className="p-3 text-ink/70">{r.drug}</td>
              <td className="p-3 text-ink/70">{r.result}</td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </EssayPlate>
  );
}
