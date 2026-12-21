import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink, StatusNote, Term, AlsoOn } from "@/components/insight";
import { DocumentedRange } from "@/components/DocumentedRange";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("peptide-half-life-engineering")!;

export const metadata: Metadata = insightMetadata(insight, "Peptide Half-Life Engineering: How Semaglutide Lasts a Week — Reference Guide");

// External primary sources — named inline so each engineering claim stays checkable.
const REF = {
  eng: "https://pubmed.ncbi.nlm.nih.gov/1313797/", // Eng et al. 1992, JBC — exendin-4, the DPP-4-resistant lizard peptide
  lau: "https://doi.org/10.1021/acs.jmedchem.5b00726", // Lau et al. 2015, J Med Chem — discovery of once-weekly semaglutide (acylation)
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
            <Section title="The 46.1 hours came from mini-pigs">
              <P>Turn to the 2015 discovery paper for <Link className={LINK} href="/hormones/semaglutide">semaglutide</Link> and the half-life you find is 46.1 hours. What happened to the rest of the week?</P>
              <P>Jesper Lau and colleagues at Novo Nordisk were choosing a molecule. The <a href={REF.lau} className={LINK}>developers’ medicinal chemistry paper</a> reports an intravenous experiment in mini-pigs. The same abstract gives a second number for an injection under the skin. Even the name of the measurement changes.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Three time estimates and the experiments behind them</caption>
                  <thead><tr><th scope="col" className="p-2">Record</th><th scope="col" className="p-2">Time measured</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Mini-pigs, intravenous</th><td className="p-2">46.1 hours · plasma half-life</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Mini-pigs, subcutaneous</th><td className="p-2">63.6 hours · mean residence time</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Humans, subcutaneous Ozempic</th><td className="p-2">About one week · elimination half-life</td></tr>
                  </tbody>
                </table>
              </div>
              <P>Mean residence time describes the average time molecules spend in the body. Elimination half-life describes the time for concentration to fall by half during the elimination phase. For the human figure, open <a className={LINK} href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27f15fac-7d98-4114-a2ec-92494a91da98">section 12.3 of the Ozempic label</a>.</P>
              <P>After a meal, the active form of <Link href="/hormones/glp-1" className={LINK}>native GLP-1</Link> has a half-life of roughly two minutes. At that point about half remains.</P>
              <P>
                Semaglutide has two ways to stay in circulation. Aib at position 8 makes cleavage by DPP-4 harder. A fatty diacid attached through a linker promotes albumin binding. Each modification addresses a different route of loss.
              </P>
              <HalfLifeLadder n={nextFigure()} />
              <p className="text-sm leading-6 text-secondary"><StatusNote of={["maridebart-cafraglutide", "semaglutide", "liraglutide"]} /></p>
            </Section>

            <Section title="Venom supplied an early clue">
              <P>In 1992 John Eng and colleagues isolated <a className={LINK} href={REF.eng}>exendin-4 from Gila monster venom</a>. The second residue of that chain is glycine. In active human GLP-1 the second residue is alanine, a detail that matters to the enzyme <Term slug="dpp-4">DPP-4</Term>, which clips off the first two amino acids.</P>
              <P>The venom sequence became the basis for <Link href="/hormones/exenatide" className={LINK}>exenatide</Link>. The semaglutide developers started from human GLP-1 and put aminoisobutyric acid at the vulnerable site. It is called position 8 because the numbering starts at 7 for the active peptide.</P>
            </Section>
            <Section title="Arginine left one lysine for the side chain">
              <P>The human sequence has lysines at 26 and 34. Replacing the latter with arginine left Lys26 for a spacer and a fatty diacid. That chain binds <Term slug="albumin">albumin</Term>, a large plasma protein. Bound drug is less readily filtered by the kidneys.</P>
              <P>
                Crucially the binding is <Em>reversible</Em>. At any moment a small
                fraction rides free, active and available to the receptor, while the bulk
                sits in reserve. Albumin becomes a circulating depot that meters the drug
                out continuously — the reason a weekly injection produces a fairly steady
                exposure rather than a spike followed by nothing.
              </P>
              <P>
                <Link href="/hormones/liraglutide" className={LINK}>Liraglutide</Link>{" "}
                carries a 16-carbon chain on a short spacer and reaches about thirteen
                hours: once daily. Semaglutide lengthens the chain to an 18-carbon diacid
                and adds a longer, more flexible spacer between peptide and fat, which
                tightens albumin binding considerably — about a week (
                <a href={REF.lau} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Lau et&nbsp;al., J&nbsp;Med&nbsp;Chem, 2015
                </a>
                ).{" "}
                <Link href="/hormones/tirzepatide" className={LINK}>Tirzepatide</Link>{" "}
                pushes to twenty carbons. Three drugs, one idea, refined by a few atoms at
                a time.
              </P>
            </Section>

            <Section title="Inside a cell, albumin takes a return trip">
              <P>
                Albumin survives repeated trips into cells. Cells constantly
                sample plasma proteins into internal compartments bound for degradation,
                and a receptor called FcRn reaches into those compartments, grabs albumin
                and antibodies specifically, and carries them back out to the bloodstream
                before they can be broken down. It is a salvage system, and it is the
                reason albumin and IgG survive for around three weeks while an unmodified peptide
                in circulation may last only minutes.
              </P>
              <SalvageLoop n={nextFigure()} />
              <P>Another way to use this recycling pathway is to fuse a peptide to the Fc region of an antibody, as in dulaglutide. The experimental <Link href="/hormones/maridebart-cafraglutide" className={LINK}>maridebart cafraglutide</Link> carries GLP-1 peptides on an antibody. The designs share a route through the cell, but their clearance rates still need measuring separately.</P>
              <Callout label="What the developers gave up">Lau’s group reported stronger albumin binding alongside roughly threefold lower GLP-1 receptor affinity than liraglutide. The weekly candidate gave up some affinity for the very receptor it was meant to activate.</Callout>
            </Section>

            <Section title="Slow release changes the curve before the drug reaches blood">
              <P>
                A polymer depot releases small amounts of drug over time. If release takes longer than elimination, the slowest step happens before the drug reaches the bloodstream.
              </P>
              <P>
                <Link href="/hormones/leuprolide" className={LINK}>Leuprolide</Link> is the
                classic case: the peptide itself clears in hours, yet depot formulations
                cover one to six months, because the polymer matrix releases it a fragment
                at a time.{" "}
                <Link href="/hormones/lanreotide" className={LINK}>Lanreotide</Link> uses a
                self-assembling gel to the same end. The peptide was never made durable —
                only slow to leave the injection site. The fatty-acid drugs quietly borrow
                this too: they aggregate at the injection site and dissolve gradually, so
                absorption and albumin binding stretch the curve together.
              </P>
              <P>
                This produces a confusing consequence. When absorption is slower
                than elimination, the half-life you observe is really the release rate
                wearing elimination&rsquo;s clothes — the number describes the depot, not
                the drug. It is worth knowing before comparing two half-lives as though
                they measure the same thing. Our{" "}
                <Link href="/tools/half-life" className={LINK}>half-life calculator</Link>{" "}
                makes the downstream consequences visible: how many doses until
                concentrations plateau, how high the accumulation runs at <Term slug="steady-state">steady state</Term>, and
                how far the peak-to-trough swing travels between injections.
              </P>
            </Section>

            <Section title="Four approvals put one sequence on different clocks">
              <P>FDA approved Ozempic injection in 2017 and Rybelsus tablets in 2019 for type 2 diabetes. Wegovy injection followed in 2021 for weight management. On December 22, 2025, the <a className={LINK} href="https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/218316Orig1s000ltr.pdf">Wegovy tablet</a> joined it. A weekly injection and a daily tablet deliver the same active molecule across very different barriers.</P>
              <DocumentedRange id="semaglutide" />
              <P>The range above refers to injected Wegovy. Check the product and route before you compare <Link href="/insights/how-to-read-peptide-dosing" className={LINK}>the milligrams on two labels</Link>.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/1313797/">Eng J, Kleinman WA, Singh L, Singh G, Raufman JP · J Biol Chem 1992</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/26308095/">Lau J, Bloch P, Schäffer L, Pettersson I, Spetzler J, Kofoed J, Madsen K, Knudsen LB, McGuire J, Steensgaard DB, Strauss HM, Gram DX, Knudsen SM, Nielsen FS, Thygesen P, Reedtz-Runge S, Kruse T · J Med Chem 2015</a></li>
              </ul>
            </details>
            <Section title="Seven days is only the halfway mark">
              <P><strong>Settled.</strong> The Ozempic label gives an elimination half-life of about one week. It describes detectable drug in circulation for about five weeks after the final injection.</P>
              <P><strong>Open.</strong> When does the appetite effect fade relative to the fall in blood concentration? A withdrawal study would need serial plasma measurements and standardized meals in the same participants. Weigh the food left on each plate.</P>
            </Section>
            {/* Cross-links */}
            <AlsoOn essay="peptide-half-life-engineering" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/tools/half-life" label="Half-life calculator — see accumulation and swing" />
                <CrossLink href="/insights/getting-the-molecule-in" label="Why peptides need the needle: the delivery problem" />
                <CrossLink href="/hormones/semaglutide" label="Semaglutide — the week-long analog" />
                <CrossLink href="/hormones/maridebart-cafraglutide" label="Maridebart cafraglutide — the monthly scaffold" />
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

/* ── Half-life on a log scale: each trick buys roughly an order of magnitude ── */
function HalfLifeLadder({ n }: { n: string }) {
  const W = 600;
  // log10(minutes) mapped onto x. 1 minute sits at the axis origin.
  const X0 = 92, SPAN = 468, MAX = 4.7;
  const x = (minutes: number) => X0 + (Math.log10(minutes) / MAX) * SPAN;

  const ticks: [string, number][] = [
    ["1 min", 1],
    ["1 hr", 60],
    ["1 day", 1440],
    ["1 wk", 10080],
    ["1 mo", 43200],
  ];

  const rows: { name: string; trick: string; minutes: number; label: string; accent: string }[] = [
    { name: "GLP-1", trick: "native — nothing added", minutes: 2, label: "~2 min", accent: "var(--color-ink)" },
    { name: "Exenatide", trick: "one amino acid the protease can't read", minutes: 144, label: "~2.4 hr", accent: "var(--accent-teal)" },
    { name: "Liraglutide", trick: "+ C16 fatty acid → rides albumin", minutes: 780, label: "~13 hr", accent: "var(--accent-teal)" },
    { name: "Semaglutide", trick: "+ C18 diacid, longer spacer → holds tighter", minutes: 10080, label: "~1 wk", accent: "var(--accent)" },
    { name: "Maridebart", trick: "+ antibody scaffold → rides the antibody itself", minutes: 30240, label: "~3 wk", accent: "var(--accent-amber)" },
  ];

  const TOP = 44, ROW = 42, H = TOP + rows.length * ROW + 8;

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Logarithmic scale — each step right is ten times longer. Every rung above the first
        is a way of borrowing something the body keeps.</>}>
      <EssayDiagram plated smallestLabel={8.5}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Half-life on a logarithmic scale: native GLP-1 about two minutes, exenatide about 2.4 hours, liraglutide about 13 hours, semaglutide about one week, maridebart cafraglutide about three weeks"
      >
        {/* time gridlines */}
        {ticks.map(([label, minutes]) => (
          <g key={label}>
            <line
              x1={x(minutes)} y1={TOP - 14} x2={x(minutes)} y2={H - 14}
              stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="2 4"
            />
            <text
              x={x(minutes)} y={TOP - 22} textAnchor="middle"
              fill="var(--color-ink)" fillOpacity="0.35" fontSize="10"
              fontFamily="var(--font-geist-mono), monospace"
            >
              {label}
            </text>
          </g>
        ))}

        {rows.map((r, i) => {
          const yc = TOP + i * ROW + 10;
          const end = x(r.minutes);
          return (
            <g key={r.name}>
              {/* molecule name, right-aligned in the left gutter */}
              <text
                x={X0 - 10} y={yc + 4} textAnchor="end"
                fill="var(--color-ink)" fillOpacity="0.8" fontSize="11.5" fontWeight="600"
                fontFamily="var(--font-space-grotesk), sans-serif"
              >
                {r.name}
              </text>
              {/* what bought the extra time, tucked under the bar */}
              <text
                x={X0 + 2} y={yc + 21}
                fill="var(--color-ink)" fillOpacity="0.38" fontSize="8.5"
                fontFamily="var(--font-geist-mono), monospace"
              >
                {r.trick}
              </text>

              {/* duration bar */}
              <rect
                x={X0} y={yc - 7} width={Math.max(end - X0, 3)} height="14" rx="7"
                fill={r.accent} fillOpacity={r.accent === "var(--color-ink)" ? 0.22 : 0.28}
                stroke={r.accent} strokeOpacity="0.55" strokeWidth="1"
              />
              <text
                x={end + 9} y={yc + 4}
                fill={r.accent} fillOpacity={r.accent === "var(--color-ink)" ? 0.6 : 1}
                fontSize="11" fontWeight="600"
                fontFamily="var(--font-geist-mono), monospace"
              >
                {r.label}
              </text>
            </g>
          );
        })}
      </EssayDiagram>
    </EssayPlate>
  );
}

/* ── The FcRn salvage loop: why albumin (and its peptide passenger) survives ── */
function Albumin({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {/* fatty-acid tail linking peptide passenger to albumin */}
      <path
        d={`M${x + 15} ${y - 4} q6 -5 11 -2 q5 3 9 -1`}
        fill="none" stroke="var(--accent-amber)" strokeOpacity="0.85" strokeWidth="1.4"
      />
      <circle
        cx={x + 36} cy={y - 9} r="4.5"
        fill="var(--accent-amber)" fillOpacity="0.35" stroke="var(--accent-amber)" strokeWidth="1.3"
      />
      {/* albumin body */}
      <ellipse
        cx={x} cy={y} rx="17" ry="12"
        fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeOpacity="0.65" strokeWidth="1.3"
      />
      <text
        x={x} y={y + 3} textAnchor="middle" fontSize="8.5" fontWeight="600"
        fill="var(--accent)" fillOpacity="0.9" fontFamily="var(--font-geist-mono), monospace"
      >
        ALB
      </text>
    </g>
  );
}

function FreePeptide({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 8} ${y + 5} q4 -4 8 -1`} fill="none" stroke="var(--accent-amber)" strokeOpacity="0.7" strokeWidth="1.3" />
      <circle cx={x} cy={y} r="4.5" fill="var(--accent-amber)" fillOpacity="0.3" stroke="var(--accent-amber)" strokeWidth="1.2" />
    </g>
  );
}

function SalvageLoop({ n }: { n: string }) {
  const W = 620, H = 300;
  // compartments
  const A = { x: 16, w: 150 }, B = { x: 250, w: 150 }, C = { x: 474, w: 130 };
  const RY = 150, RH = 118;
  const cx = (c: { x: number; w: number }) => c.x + c.w / 2;

  const Box = ({ c, title, sub }: { c: { x: number; w: number }; title: string; sub: string }) => (
    <g>
      <rect
        x={c.x} y={RY} width={c.w} height={RH} rx="14"
        fill="var(--color-ink)" fillOpacity="0.02" stroke="var(--color-ink)" strokeOpacity="0.12" strokeWidth="1"
      />
      <text x={cx(c)} y={RY + 22} textAnchor="middle" fontSize="10.5" fontWeight="700"
        fill="var(--color-ink)" fillOpacity="0.7" fontFamily="var(--font-space-grotesk), sans-serif" letterSpacing="0.5">
        {title}
      </text>
      <text x={cx(c)} y={RY + 36} textAnchor="middle" fontSize="8.5"
        fill="var(--color-ink)" fillOpacity="0.4" fontFamily="var(--font-geist-mono), monospace">
        {sub}
      </text>
    </g>
  );

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Everything in plasma gets sampled into the cell. FcRn rescues only what it
        recognizes — albumin, antibodies, and whatever is hitched to them — and returns it
        to the blood. A fatty-acid chain buys the peptide a seat on that rescue; a naked one
        rides the other arrow.</>}>
      <EssayDiagram plated smallestLabel={8.5}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="The FcRn salvage loop. A cell samples plasma into an acidic endosome; the FcRn receptor grabs albumin and whatever is hitched to it and recycles it back to the bloodstream, where it survives about three weeks, while unbound peptides continue to the lysosome and are degraded."
      >
        <defs>
          <marker id="sl-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--color-ink)" fillOpacity="0.4" />
          </marker>
          <marker id="sl-ah-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--accent-teal)" />
          </marker>
        </defs>

        {/* ── the recycle arc: FcRn returns albumin to the blood ── */}
        <path
          d={`M${cx(B)} ${RY} C ${cx(B)} 44, ${cx(A)} 44, ${cx(A)} ${RY}`}
          fill="none" stroke="var(--accent-teal)" strokeOpacity="0.75" strokeWidth="1.8"
          markerEnd="url(#sl-ah-teal)"
        />
        <text x={(cx(A) + cx(B)) / 2} y="48" textAnchor="middle" fontSize="10" fontWeight="600"
          fill="var(--accent-teal)" fontFamily="var(--font-space-grotesk), sans-serif">
          FcRn grabs albumin → recycled to blood
        </text>
        <text x={(cx(A) + cx(B)) / 2} y="63" textAnchor="middle" fontSize="8.5"
          fill="var(--accent-teal)" fillOpacity="0.85" fontFamily="var(--font-geist-mono), monospace">
          survives ~3 weeks
        </text>

        {/* ── compartments ── */}
        <Box c={A} title="BLOODSTREAM" sub="pH 7.4" />
        <Box c={B} title="ENDOSOME" sub="acidic · pH ~6" />
        <Box c={C} title="LYSOSOME" sub="degradation" />

        {/* A → B : the cell samples everything indiscriminately */}
        <line x1={A.x + A.w} y1="215" x2={B.x - 4} y2="215" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="1.4" markerEnd="url(#sl-ah)" />
        <text x={(A.x + A.w + B.x) / 2} y="206" textAnchor="middle" fontSize="8.5"
          fill="var(--color-ink)" fillOpacity="0.45" fontFamily="var(--font-geist-mono), monospace">
          pinocytosis
        </text>

        {/* B → C : whatever FcRn doesn't grab moves on to be destroyed */}
        <line x1={B.x + B.w} y1="235" x2={C.x - 4} y2="235" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="1.4" markerEnd="url(#sl-ah)" />
        <text x={(B.x + B.w + C.x) / 2} y="226" textAnchor="middle" fontSize="8.5"
          fill="var(--color-ink)" fillOpacity="0.45" fontFamily="var(--font-geist-mono), monospace">
          unbound
        </text>

        {/* ── contents: bloodstream ── */}
        <Albumin x={A.x + 42} y={210} />
        <FreePeptide x={A.x + 118} y={238} />

        {/* ── contents: endosome — FcRn on the wall grabs albumin; free peptide drifts on ── */}
        <g stroke="var(--accent-teal)" strokeWidth="1.7" strokeLinecap="round" fill="none">
          <path d={`M${B.x + 14} 206 l-9 0`} />
          <path d={`M${B.x + 14} 206 l10 -7`} />
          <path d={`M${B.x + 14} 206 l10 7`} />
        </g>
        <Albumin x={B.x + 58} y={210} />
        {/* short teal cue: the grabbed albumin heads up into the arc */}
        <path d={`M${B.x + 58} 197 q6 -22 ${cx(B) - (B.x + 58)} -47`} fill="none" stroke="var(--accent-teal)" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="2 3" />
        <FreePeptide x={B.x + B.w - 22} y={238} />

        {/* ── contents: lysosome — fragments ── */}
        {[[-14, -6], [6, -10], [16, 4], [-6, 8], [0, -2], [-18, 6]].map(([dx, dy], i) => (
          <line
            key={i}
            x1={cx(C) + dx} y1={222 + dy} x2={cx(C) + dx + 6} y2={222 + dy + 4}
            stroke="var(--accent-amber)" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round"
          />
        ))}
        <text x={cx(C)} y={RY + RH - 12} textAnchor="middle" fontSize="8.5"
          fill="var(--color-ink)" fillOpacity="0.4" fontFamily="var(--font-geist-mono), monospace">
          → amino acids
        </text>
      </EssayDiagram>
    </EssayPlate>
  );
}
