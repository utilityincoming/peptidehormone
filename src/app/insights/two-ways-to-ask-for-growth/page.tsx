import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, Term, AlsoOn } from "@/components/insight";
import { DocumentedRange } from "@/components/DocumentedRange";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("two-ways-to-ask-for-growth")!;

export const metadata: Metadata = insightMetadata(insight, "GHRH vs Ghrelin Mimetics: How GH Secretagogues Work");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  bowers: "https://doi.org/10.1210/endo-128-4-2027", // Bowers et al. 1991, Endocrinology — GHRP dual hypothalamic/pituitary site, GHRH synergy not via somatostatin
  ionescu: "https://pubmed.ncbi.nlm.nih.gov/17018654/", // Ionescu & Frohman 2006, JCEM — single CJC-1295 injection preserves GH pulsatility, raises trough
  falutz: "https://pubmed.ncbi.nlm.nih.gov/18057338/", // Falutz et al. 2007, NEJM — tesamorelin 2 mg daily reduces visceral adipose tissue in HIV lipodystrophy
  egriftaWr: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf",
  raun: "https://pubmed.ncbi.nlm.nih.gov/9849822/", // Raun et al. 1998, Eur J Endocrinol — ipamorelin, the first selective GH secretagogue (no ACTH/cortisol rise)
  nass: "https://doi.org/10.7326/0003-4819-149-9-200811040-00003", // Nass et al. 2008, Ann Intern Med — oral MK-677 raises GH/IGF-1 and fat-free mass, no strength gain, glucose rises
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What is the difference between a GHRH analog and a GHRP?",
    a: "Sermorelin, tesamorelin and CJC-1295 act on the GHRH receptor. Growth hormone-releasing peptides such as ipamorelin act on GHS-R1a, the receptor for ghrelin. Both routes lead to pituitary growth hormone release.",
  },
  {
    q: "Why use a GH secretagogue instead of just injecting growth hormone?",
    a: "A secretagogue relies on pituitary cells to release growth hormone. Injected growth hormone bypasses that step. Whether a gland responds and whether a patient benefits are separate clinical questions.",
  },
  {
    q: "Does ipamorelin leave cortisol unchanged in people?",
    a: "Raun’s group compared ipamorelin with GHRH in swine. The human infusion study followed growth hormone and ipamorelin concentrations. Neither result establishes an unchanged cortisol response in people.",
  },
  {
    q: "Does CJC-1295 preserve the natural GH pulse?",
    a: "In the 2006 overnight study, long-acting CJC-1295 raised the level between pulses. Pulse frequency and magnitude were unchanged one week after a single injection. The investigators tested the albumin-binding molecule.",
  },
  {
    q: "Is any growth-hormone secretagogue actually FDA-approved?",
    a: "FDA approved Egrifta in 2010 for excess abdominal fat in adults with HIV-associated lipodystrophy. Macimorelin has a diagnostic indication in adults. The earlier Geref approvals for testing and pediatric treatment were withdrawn in 2009.",
  },
  {
    q: "What dose of tesamorelin was studied?",
    a: "The 2007 trial tested 2 mg daily for 26 weeks. The 2025 Egrifta WR label specifies 1.28 mg daily. Check the formulation before comparing the numbers.",
  },
  {
    q: "What does MK-677 (ibutamoren) actually do in people?",
    a: "MK-677 is an oral ghrelin-receptor agonist. In the 2008 trial, MK-677 increased pulsatile GH secretion in healthy older adults. Nass and colleagues reported higher fasting glucose and cautioned that the study lacked the statistical power to settle effects on physical function.",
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
            <Section title="The difference showed up between pulses">
              <P>Every twenty minutes for twelve hours, researchers took blood from healthy men aged 20 to 40. They repeated the overnight series a week after a single injection of long-acting CJC-1295. The peaks came just as often and were just as large. Down in the troughs, growth hormone levels had risen 7.5-fold.</P>
              <P>That was the surprise in <a className={LINK} href={REF.ionescu}>M. Ionescu and L. A. Frohman’s 2006 human physiology experiment</a>. If you had counted only peaks, you would have missed a 46% rise in mean <Link href="/hormones/growth-hormone" className={LINK}>growth hormone</Link> over the sampling period.</P>
              <P>
                Two hypothalamic signals set that rhythm, and they pull in opposite
                directions.{" "}
                <Link href="/hormones/ghrh" className={LINK}>GHRH</Link>{" "}
                — growth-hormone-releasing hormone — is the accelerator; <Link href="/hormones/somatostatin" className={LINK}>somatostatin</Link>
                is the brake. A GH pulse is what you get when GHRH rises while
                somatostatin falls. And there is a second accelerator the body
                discovered later:{" "}
                <Link href="/hormones/ghrelin" className={LINK}>ghrelin</Link>, the
                stomach&rsquo;s hunger hormone, which turns out to drive GH through a
                receptor of its own. These two routes explain why the <Term slug="secretagogue">secretagogues</Term> below fall into different groups.
              </P>
              <Callout label="The clock matters">The researchers tested the <Link className={LINK} href="/hormones/cjc-1295">albumin-binding analog</Link>. Their twelve-hour record tells us what happened one week after exposure. It leaves the next several months unobserved.</Callout>
            </Section>
            <Section title="The pituitary supplies the hormone">
              <P>Injected GH bypasses the gland. A releasing peptide depends on the pituitary’s own GH-producing cells, the somatotrophs. That dependence gave physicians a way to test the gland itself. The <Link className={LINK} href="/insights/the-pulse-is-the-message">reproductive axis</Link> also responds to the timing of a signal.</P>
              <TwoButtons n={nextFigure()} />
            </Section>

            <Section title="Two GHRH designs led to different indications">
              <P>
                Native GHRH is a 44-residue peptide, and its business end is the
                first 29 residues — GRF(1&ndash;29), the fragment that retains GH-releasing activity. Compare the two ends of the chain.{" "}
                <Link href="/hormones/sermorelin" className={LINK}>Sermorelin</Link>{" "}
                is the amidated 29-residue fragment. FDA approved diagnostic Geref in 1990
                and a separate product for pediatric growth hormone deficiency in 1997. Marketing
                ended in 2008. The <a href="https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm" className={LINK}>FDA withdrawal determination</a> dates
                formal withdrawal of both approvals to June 18, 2009. In 2013 FDA concluded that safety or effectiveness had not prompted the withdrawal from sale.
              </P>
              <P>
                <Link href="/hormones/tesamorelin" className={LINK}>Tesamorelin</Link>{" "}
                retains all 44 residues of GHRH and carries a trans-3-hexenoyl group at the N-terminus. See the{" "}
                <Link href="/compare/sermorelin-vs-tesamorelin" className={LINK}>sermorelin and tesamorelin comparison</Link> for the two sequences. In the US,
                the FDA approved <a href="https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=022505" className={LINK}>Egrifta in 2010</a>
                to reduce excess abdominal fat in adults with HIV-associated lipodystrophy. The
                ghrelin receptor agonist <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2017/205598s000lbl.pdf" className={LINK}>Macrilen</a> has a separate diagnostic indication. In{" "}
                <a className={LINK} href={REF.falutz}>Falutz and colleagues’ 2007 randomized trial</a>, 412 adults with HIV and excess abdominal fat underwent CT assessment. The primary endpoint was the percentage change in visceral adipose tissue. Men made up 86% of the sample.
              </P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Visceral fat on CT after 26 weeks, compared with baseline</caption>
                  <thead><tr><th scope="col" className="p-2">Randomized group</th><th scope="col" className="p-2">Mean change</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Tesamorelin, 2 mg daily</th><td className="p-2">−15.2%</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Placebo</th><td className="p-2">+5.0%</td></tr>
                  </tbody>
                </table>
              </div>
              <P>That scan measured fat inside the abdomen. It did not count heart attacks. The <a href={REF.egriftaWr} className={LINK}>2025 Egrifta WR prescribing information</a> specifies 1.28 mg daily for that formulation, excludes weight management and leaves long-term cardiovascular safety unsettled. Section 2.1 says WR and SV are not substitutable.
              </P>
              <DocumentedRange id="tesamorelin" />
            </Section>
            <Section title="In 1999 the search led to the stomach">
              <P>
                The other accelerator came from an unexpected place. In the 1980s,
                synthetic peptides were found to release GH through a receptor that
                was not the GHRH receptor — the growth-hormone-releasing peptides, or
                GHRPs. For years the natural ligand of that receptor was a mystery;
                when it was finally found, in 1999, it was{" "}
                <Link href="/hormones/ghrelin" className={LINK}>ghrelin</Link>, a
                stomach hormone better known for driving hunger. The GHRPs had been
                mimicking a gut hormone all along, and the receptor is GHS-R1a, the
                ghrelin receptor.
              </P>
              <P>In the <a href="https://pubmed.ncbi.nlm.nih.gov/10604470/" className={LINK}>1999 isolation paper in Nature</a>, Masayasu Kojima and colleagues recovered the active peptide from rat stomach. A fatty acid attached to the third residue was essential to the activity they measured.</P>
              <P>One year earlier, <a className={LINK} href={REF.raun}>K. Raun and colleagues</a> had already described <Link className={LINK} href="/hormones/ipamorelin">ipamorelin</Link>. They found it among molecules missing the central alanine and tryptophan of GHRP-1. The pentapeptide they chose released GH in rats and swine.</P>
            </Section>

            <Section title="The word “selective” came from swine">
              <P>Raun’s group measured more than GH. With two older compounds, GHRP-2 and GHRP-6, ACTH and cortisol rose. With ipamorelin those responses did not differ significantly from the response to GHRH. Keep the comparator as well as the species. A similar response to two drugs in swine leaves open what happens to cortisol in a person.</P>
              <P>In 1999, <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10496658/">J. V. Gobburu and colleagues</a> followed two concentrations in healthy men, with eight men at each infusion rate. GH peaked about 40 minutes after the infusion began. Ipamorelin itself had a terminal half-life of two hours. Neither measurement tells you whether a patient feels better.</P>
              <P>Fifteen years later, the test was a solid meal. In <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/25331030/">D. E. Beck’s multicenter trial</a>, the clock started with the first dose after bowel resection and stopped when the patient tolerated a standardized solid meal. Of 117 enrolled, 114 entered the analysis. The median was 25.3 hours with ipamorelin and 32.6 with placebo. The difference fell short of statistical significance (P = 0.15).</P>
              <P>In its <a className={LINK} href="https://www.fda.gov/media/182088/download">October 2024 review for the compounding committee</a>, FDA recorded two deaths in the ipamorelin arm after surgical complications. The reviewers could not determine whether the drug contributed to either death.</P>
            </Section>
            <Section title="The strength test left room for doubt">
              <P>In <a className={LINK} href={REF.bowers}>their 1991 rat experiments</a>, Bowers, Sartor, Reynolds and Badger studied a six-residue releasing peptide alongside GHRH. The two signals together released more GH than the sum of their separate effects. Neither the pentapeptide ipamorelin nor albumin-binding CJC-1295 was in that pair.</P>
              <P>In <a className={LINK} href={REF.nass}>Nass and colleagues’ randomized study of MK-677</a>, healthy older adults gained roughly a kilogram of fat-free mass over a year. The researchers detected no improvement in strength or physical function. They cautioned that the small sample and short follow-up limited their ability to detect functional changes. Fasting glucose rose. A blood draw, a body scan and a grip test each answered a different question.</P>
              <P>For athletes, check the <a href="https://www.wada-ama.org/en/prohibited-list" className={LINK}>WADA Prohibited List</a> for the competition year.</P>
            </Section>

            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Common questions</h2>
              <dl className="mt-6 space-y-5">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/40 p-5">
                    <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/17018654/">Ionescu M, Frohman LA · J Clin Endocrinol Metab 2006</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/18057338/">Falutz J, Allas S, Blot K, Potvin D, Kotler D, Somero M, Berger D, Brown S, Richmond G, Fessel J, Turner R, Grinspoon S · N Engl J Med 2007</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10604470/">Kojima M, Hosoda H, Date Y, Nakazato M, Matsuo H, Kangawa K · Nature 1999</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/9849822/">Raun K, Hansen BS, Johansen NL, Thøgersen H, Madsen K, Ankersen M, Andersen PH · Eur J Endocrinol 1998</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10496658/">Gobburu JV, Agersø H, Jusko WJ, Ynddal L · Pharm Res 1999</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/25331030/">Beck DE, Sweeney WB, McCarter MD, Ipamorelin 201 Study Group · Int J Colorectal Dis 2014</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/18981485/">Nass R, Pezzoli SS, Oliveri MC, Patrie JT, Harrell FE, Clasey JL, Heymsfield SB, Bach MA, Vance ML, Thorner MO · Ann Intern Med 2008</a></li>
                <li><a href={REF.bowers} className={LINK}>Bowers, Sartor, Reynolds, Badger · Endocrinology 1991</a></li>
              </ul>
            </details>
            <Section title="A CT scan leaves one question open">
              <P><strong>Settled.</strong> Tesamorelin reduced visceral fat over 26 weeks in the population Falutz studied.</P>
              <P><strong>Open.</strong> Would the difference persist as fewer cardiovascular events? Follow comparable randomized groups of adults with HIV-associated lipodystrophy for years and count heart attacks, strokes and cardiovascular deaths in each arm.</P>
            </Section>
            {/* Cross-links */}
            <AlsoOn essay="two-ways-to-ask-for-growth" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/ghrh" label="GHRH reference (the accelerator)" />
                <CrossLink href="/hormones/ghrelin" label="Ghrelin reference (the second button)" />
                <CrossLink href="/hormones/tesamorelin" label="Tesamorelin reference (the HIV lipodystrophy indication)" />
                <CrossLink href="/insights/how-to-read-peptide-dosing" label="How to read a peptide dose — four kinds of milligram" />
                <CrossLink href="/hormones/ipamorelin" label="Ipamorelin — the infusion study and the postoperative trial" />
                <CrossLink href="/hormones/cjc-1295" label="CJC-1295 reference (and the DAC trade-off)" />
                <CrossLink href="/families/growth-repair" label="The growth & repair family" />
                <CrossLink href="/insights/the-pulse-is-the-message" label="The pulse is the message — the same rhythm logic, one axis over" />
                <CrossLink href="/insights/the-other-pedal" label="The other pedal — the IGF-1 accelerator this axis feeds" />
                <CrossLink href="/insights/the-hormone-found-after-its-drug" label="The hormone found after its drug — ghrelin as the hunger signal" />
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

/* ── Two accelerators, one brake, one feedback loop, one pulse ── */
function TwoButtons({ n }: { n: string }) {
  const W = 720;
  const H = 384;

  // Pituitary node (center) and the pulse plot (right).
  const PIT = { x: 330, y: 192, r: 46 };
  const PLOT = { x0: 470, x1: 690, mid: 192, base: 300, top: 120 };

  // GH pulse waveform — sharp bursts over near-zero troughs.
  const peaks = [505, 560, 615, 668];
  const pulse: [number, number][] = [];
  for (let x = PLOT.x0; x <= PLOT.x1; x += 4) {
    let bump = 0;
    for (const p of peaks) { const d = (x - p) / 11; bump = Math.max(bump, Math.exp(-d * d)); }
    pulse.push([x, PLOT.base - (PLOT.base - PLOT.top) * bump]);
  }
  const pts = pulse.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

  const Node = ({ x, y, r, name, sub, kind }: { x: number; y: number; r: number; name: string; sub: string; kind: "plus" | "minus" | "gland" }) => {
    const stroke = kind === "minus" ? "var(--color-ink)" : "var(--accent-blue)";
    const op = kind === "minus" ? 0.35 : 0.7;
    return (
      <g>
        <circle cx={x} cy={y} r={r}
          fill={kind === "gland" ? "color-mix(in srgb, var(--accent-blue) 12%, transparent)" : kind === "minus" ? "color-mix(in srgb, var(--color-ink) 7%, transparent)" : "color-mix(in srgb, var(--accent-blue) 10%, transparent)"}
          stroke={stroke} strokeOpacity={op} strokeWidth={1.4} />
        <text x={x} y={y - 2} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.85} fontSize="12.5" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif">{name}</text>
        <text x={x} y={y + 14} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.45} fontSize="9.5">{sub}</text>
      </g>
    );
  };

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Two receptors signal the same pituitary cells. Somatostatin inhibits GH release,
        and IGF-1 feeds back on the system. The curve sketches normal pulses before stimulation.</>}>
      <EssayDiagram plated smallestLabel={9.5}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-2xl"
        role="img"
        aria-label="A signal-flow diagram of the growth-hormone axis. Two accelerators feed the pituitary somatotroph: GHRH (acting on the GHRH receptor) from the hypothalamus, and ghrelin or GHRPs (acting on the GHS-R1a receptor). Somatostatin applies a brake. The somatotroph fires growth hormone in sharp pulses over near-zero troughs. Liver IGF-1 feeds back to inhibit both the hypothalamus and the pituitary, so the loop self-limits."
      >
        <text x={W / 2} y={24} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.55} fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Two accelerators, one brake, one pulse
        </text>
        <text x={W / 2} y={42} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.4} fontSize="10.5">
          dashed = stimulate (+) · solid grey = inhibit (−)
        </text>

        {/* input arrows into the pituitary */}
        <defs>
          <marker id="ab-plus" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 L7 4 L0 8 z" fill="var(--accent-blue)" fillOpacity="0.75" />
          </marker>
          <marker id="ab-minus" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 3.2 L7 3.2 L7 4.8 L0 4.8 z" fill="var(--color-ink)" fillOpacity="0.4" />
          </marker>
        </defs>

        {/* GHRH accelerator (top-left) */}
        <Node x={96} y={110} r={44} name="GHRH" sub="accelerator" kind="plus" />
        <line x1={140} y1={126} x2={PIT.x - PIT.r - 4} y2={PIT.y - 20} stroke="var(--accent-blue)" strokeOpacity={0.55} strokeWidth={1.6} markerEnd="url(#ab-plus)" />
        <text x={212} y={142} fill="var(--accent-blue)" fillOpacity={0.8} fontSize="9.5">GHRH receptor</text>

        {/* Ghrelin / GHRP accelerator (bottom-left) */}
        <Node x={96} y={286} r={44} name="Ghrelin" sub="GHRP · MK-677" kind="plus" />
        <line x1={140} y1={270} x2={PIT.x - PIT.r - 4} y2={PIT.y + 20} stroke="var(--accent-blue)" strokeOpacity={0.55} strokeWidth={1.6} markerEnd="url(#ab-plus)" />
        <text x={214} y={258} fill="var(--accent-blue)" fillOpacity={0.8} fontSize="9.5">GHS-R1a</text>

        {/* Somatostatin brake (top, dashed) */}
        <Node x={330} y={66} r={38} name="SST" sub="brake" kind="minus" />
        <line x1={330} y1={104} x2={330} y2={PIT.y - PIT.r - 4} stroke="var(--color-ink)" strokeOpacity={0.3} strokeWidth={1.5} strokeDasharray="4 3" markerEnd="url(#ab-minus)" />

        {/* Pituitary somatotroph */}
        <Node x={PIT.x} y={PIT.y} r={PIT.r} name="Somatotroph" sub="pituitary" kind="gland" />

        {/* pituitary → pulse output */}
        <line x1={PIT.x + PIT.r + 2} y1={PIT.y} x2={PLOT.x0 - 6} y2={PIT.y} stroke="var(--accent-blue)" strokeOpacity={0.55} strokeWidth={1.6} markerEnd="url(#ab-plus)" />

        {/* GH pulse plot */}
        <line x1={PLOT.x0} y1={PLOT.base} x2={PLOT.x1} y2={PLOT.base} stroke="var(--color-ink)" strokeOpacity={0.12} strokeWidth={1} />
        <polyline points={pts} fill="none" stroke="var(--accent-blue)" strokeOpacity={0.9} strokeWidth={1.8} />
        <text x={(PLOT.x0 + PLOT.x1) / 2} y={PLOT.top - 6} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.6} fontSize="11" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">GH pulses</text>
        <text x={PLOT.x1} y={PLOT.base + 15} textAnchor="end" fill="var(--color-ink)" fillOpacity={0.4} fontSize="9.5">time →</text>

        {/* IGF-1 feedback arc (liver → back up, inhibitory, dashed) */}
        <path d={`M ${(PLOT.x0 + PLOT.x1) / 2} ${PLOT.base + 34} C 360 364, 150 360, 110 158`} fill="none" stroke="var(--color-ink)" strokeOpacity={0.28} strokeWidth={1.4} strokeDasharray="4 3" markerEnd="url(#ab-minus)" />
        <text x={360} y={360} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.5} fontSize="10">liver IGF-1 feedback (−) — the loop self-limits</text>
      </EssayDiagram>
    </EssayPlate>
  );
}
