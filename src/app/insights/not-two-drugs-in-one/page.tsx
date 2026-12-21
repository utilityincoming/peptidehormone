import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink, Term, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("not-two-drugs-in-one")!;

export const metadata: Metadata = insightMetadata(insight, "How Does Tirzepatide Work? Imbalanced, Biased Agonism");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  surmount5: "https://pubmed.ncbi.nlm.nih.gov/40353578/", // Aronne et al. 2025, NEJM — tirzepatide vs semaglutide for obesity (SURMOUNT-5)
  coskun: "https://pubmed.ncbi.nlm.nih.gov/30473097/", // Coskun et al. 2018, Mol Metab — LY3298176, discovery to clinical proof of concept
  willard: "https://pubmed.ncbi.nlm.nih.gov/32730231/", // Willard et al. 2020, JCI Insight — tirzepatide is an imbalanced and biased dual agonist
  novikoff: "https://pubmed.ncbi.nlm.nih.gov/33556643/", // Novikoff et al. 2021, Mol Metab — receptor signaling and trafficking of mono- and dual agonists
  sun: "https://pubmed.ncbi.nlm.nih.gov/35333651/", // Sun et al. 2022, PNAS — structural determinants of dual incretin receptor agonism
  jones: "https://pubmed.ncbi.nlm.nih.gov/29686402/", // Jones et al. 2018, Nat Commun — GLP-1 receptor trafficking and agonist efficacy
  elk: "https://pubmed.ncbi.nlm.nih.gov/37277609/", // El et al. 2023, Nat Metab — tirzepatide requires GIPR in human islets
  heise: "https://pubmed.ncbi.nlm.nih.gov/35468322/", // Heise et al. 2022, Lancet Diabetes Endocrinol — islet function and insulin sensitivity on tirzepatide
  samms: "https://pubmed.ncbi.nlm.nih.gov/34003802/", // Samms et al. 2021, J Clin Invest — GIPR agonism and weight-independent insulin sensitization in mice
  zhang: "https://pubmed.ncbi.nlm.nih.gov/33571454/", // Zhang et al. 2021, Cell Metab — GIP regulates body weight via CNS GIPR signaling
  borner: "https://pubmed.ncbi.nlm.nih.gov/34380697/", // Borner et al. 2021, Diabetes — GIPR agonism attenuates GLP-1R agonist-induced nausea in animals
  roell: "https://pubmed.ncbi.nlm.nih.gov/41391569/", // Roell et al. 2026, Mol Metab — a long-acting selective GIPR agonist in humans (phase 1)
  killion: "https://pubmed.ncbi.nlm.nih.gov/33020469/", // Killion et al. 2020, Nat Commun — chronic GIPR agonism desensitizes adipocyte GIPR
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "How does tirzepatide work?",
    a: "Tirzepatide is a single peptide that activates GIP and GLP-1 receptors. Both help pancreatic cells release insulin in response to glucose.",
  },
  {
    q: "Is tirzepatide just a GLP-1 drug plus a GIP drug?",
    a: "No. The same chain binds both receptors. In the developing group’s assays it behaved differently from native GLP-1 at the GLP-1 receptor.",
  },
  {
    q: "What does biased agonism mean?",
    a: "Two molecules acting on the same receptor sometimes favor different responses. With tirzepatide, Willard and colleagues found stronger signaling through cAMP relative to beta-arrestin recruitment than with native GLP-1.",
  },
  {
    q: "Is tirzepatide more effective than semaglutide?",
    a: "In the head-to-head SURMOUNT-5 trial in adults with obesity and without diabetes, tirzepatide produced a mean weight reduction of 20.2% at 72 weeks compared with 13.7% for semaglutide. The trial was open-label and compared the maximum tolerated dose of each drug. It shows which molecule produced more weight loss; it does not show which feature of the molecule was responsible.",
  },
  {
    q: "Does the GIP part of tirzepatide actually do anything?",
    a: "Blocking the GIP receptor reduced the insulin response to tirzepatide in isolated human pancreatic islets. The experiment measured secretion from cells, leaving the size of any effect on body weight unresolved.",
  },
  {
    q: "Why can both activating and blocking the GIP receptor cause weight loss?",
    a: "This is an unresolved question. One proposal is that continuous activation of the GIP receptor eventually desensitizes it in fat tissue, so a long-acting activator ends up behaving partly like a blocker there. Another is that activation and blockade act through different tissues. Drugs of both kinds have produced weight loss in trials when combined with GLP-1 activity.",
  },
];

// The simple picture vs. what the pharmacology shows.
const PICTURE: { row: string; simple: string; shown: string }[] = [
  { row: "Backbone", simple: "A GLP-1 drug with GIP added", shown: "Built on the GIP sequence" },
  { row: "Balance", simple: "Equal activity at both receptors", shown: "Higher modeled occupancy at the GIP receptor" },
  { row: "At the GIP receptor", simple: "Acts like GIP", shown: "Acts like GIP" },
  { row: "At the GLP-1 receptor", simple: "Acts like GLP-1", shown: "Favors cAMP over beta-arrestin; less receptor internalization" },
  { row: "Why it beat semaglutide", simple: "Two receptors are better than one", shown: "Not isolated by any trial" },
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
            <Section title="Six and a half percentage points separated the groups">
              <P>After 72 weeks, the average participant assigned to <Link className={LINK} href="/hormones/tirzepatide">tirzepatide</Link> had lost 20.2% of starting weight. The average in the <Link className={LINK} href="/hormones/semaglutide">semaglutide</Link> group was 13.7%. Subtract one from the other and you get a tempting estimate of what a second receptor is worth.</P>
              <P>Look at the randomization in <a className={LINK} href={REF.surmount5}>SURMOUNT-5</a>. Louis Aronne and colleagues assigned 751 adults with obesity and without type 2 diabetes to two drugs at their maximum tolerated trial doses. Both participants and investigators knew the assignment. Lilly funded the comparison, published in 2025. No one received tirzepatide with its GIP activity removed.</P>
              <P>To see what else changed between the two injections, go back seven years to the molecule’s first name.</P>
            </Section>
            <Section title="LY3298176 started with GIP">
              <P>
                In 2018 Tamer Coskun and colleagues at Lilly described LY3298176, a 39-residue chain based on{" "}
                <Link href="/hormones/gip" className={LINK}>GIP</Link>, modified so that
                it also fits the{" "}
                <Link href="/hormones/glp-1" className={LINK}>GLP-1</Link> receptor,
                with a fatty-acid chain attached for once-weekly dosing (
                <a href={REF.coskun} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Coskun et&nbsp;al., 2018
                </a>
                ).
              </P>
              <P>In 2020 the developers called the drug <Em>imbalanced</Em>. In <a href={REF.willard} className={LINK}>Willard and colleagues’ receptor assays</a>, its activity at the GIP receptor resembled native GIP. At the GLP-1 receptor it was less potent than native GLP-1. Their estimates of receptor occupancy at clinical doses came from a model.</P>
            </Section>
            <Section title="One receptor sends several signals">
              <P>When GLP-1 binds its receptor, the cell produces a messenger called <Em>cAMP</Em> that helps drive insulin secretion. The receptor also recruits beta-arrestin, a protein involved in regulating the signal and moving receptors away from the cell surface.</P>
              <P>
                Tirzepatide does not pull both levers equally. At the GLP-1 receptor it
                favors the cAMP arm over beta-arrestin, and as a result it triggers
                less of the internalization that native GLP-1 causes (
                <a href={REF.willard} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Willard et&nbsp;al., 2020
                </a>
                ). That is what pharmacologists mean by <Term slug="biased-agonism"><Em>biased</Em> agonism</Term>:
                same receptor, different mix of downstream signals. The trafficking
                studies tell the same story, with tirzepatide keeping more receptor at
                the cell surface than matched GLP-1 agonists (
                <a href={REF.novikoff} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Novikoff et&nbsp;al., 2021
                </a>
                ), and the structural work shows why: tirzepatide closely mimics GIP at
                the GIP receptor but sits in the GLP-1 receptor in a way that resists
                desensitization (
                <a href={REF.sun} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Sun et&nbsp;al., PNAS, 2022
                </a>
                ).
              </P>
              <P>Two years before Willard’s paper, <a href={REF.jones} className={LINK}>Ben Jones and colleagues</a> followed engineered GLP-1 agonists through cells. Compounds that kept more receptors at the surface sustained insulin secretion for longer. The experiment supplied a reason to track where receptors go after binding.</P>
              <SignalPicture n={nextFigure()} />
            </Section>

            <Section title="Switch species and the answer changes">
              <P>In 2023, <a href={REF.elk} className={LINK}>Kimberley El and colleagues</a> tested pancreatic islets from mice and human donors. In mouse tissue, most of the insulin response to tirzepatide ran through the GLP-1 receptor. The drug was relatively weak at the mouse GIP receptor. In human tissue, blocking the GIP receptor consistently cut the insulin response.</P>
              <P>There is a human experiment one step closer to the clinic. <a className={LINK} href={REF.heise}>Heise and colleagues’ randomized trial</a> measured insulin secretion and sensitivity in people with type 2 diabetes. Even there, the investigators compared whole drugs.</P>
              <P>In mice, <a href={REF.samms} className={LINK}>Samms and colleagues</a> studied insulin sensitivity while controlling for weight. <a href={REF.zhang} className={LINK}>Zhang’s group</a> examined the GIP signal in the brain. <a href={REF.borner} className={LINK}>Borner and colleagues</a> studied signs of nausea in animals. The last experiment leaves a clinical question. Would fewer people discontinue treatment because of nausea?</P>
              <Callout label="Two receptors, different responses">
                Researchers have reported weight loss with both <Em>activating</Em> and{" "}
                <Em>blocking</Em> the GIP receptor alongside GLP-1 activity.
                A selective GIP receptor <Em>agonist</Em> caused modest weight loss on
                its own in an early human study (
                <a href={REF.roell} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Roell et&nbsp;al., 2026
                </a>
                ), yet GIP receptor <Em>blockers</Em> also drive weight loss in the
                same combination. One proposed reconciliation is that constant agonism
                eventually desensitizes the receptor in fat tissue, ending up
                functionally like blockade (
                <a href={REF.killion} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Killion et&nbsp;al., 2020
                </a>
                ). This catalog takes the puzzle up on its own in{" "}
                <Link href="/insights/the-gip-paradox" className={LINK}>
                  the GIP paradox
                </Link>
                .
              </Callout>
            </Section>

            <Section title="Three FDA decisions preceded SURMOUNT-5">
              <P>FDA approved <a className={LINK} href="https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215866">Mounjaro for type 2 diabetes in 2022</a> and <a className={LINK} href="https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=217806">Zepbound for chronic weight management in 2023</a>. On December 20, 2024, Zepbound gained an indication for moderate to severe obstructive sleep apnea in adults with obesity. All three decisions preceded the publication of SURMOUNT-5.</P>
              <P>That chronology is worth keeping beside the <Link className={LINK} href="/insights/mechanism-is-not-proof">mechanistic evidence</Link>. An approval identifies a use in a population. A receptor assay tells you which cellular responses to investigate.</P>
              <TheTwoReadings n={nextFigure()} />
            </Section>

            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/40353578/">Aronne LJ, Horn DB, le Roux CW, Ho W, Falcon BL, Gomez Valderas E, Das S, Lee CJ, Glass LC, Senyucel C, Dunn JP, SURMOUNT-5 Trial Investigators · N Engl J Med 2025</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/30473097/">Coskun T, Sloop KW, Loghin C, Alsina-Fernandez J, Urva S, Bokvist KB, Cui X, Briere DA, Cabrera O, Roell WC, Kuchibhotla U, Moyers JS, Benson CT, Gimeno RE, D&apos;Alessio DA, Haupt A · Mol Metab 2018</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/32730231/">Willard FS, Douros JD, Gabe MB, Showalter AD, Wainscott DB, Suter TM, Capozzi ME, van der Velden WJ, Stutsman C, Cardona GR, Urva S, Emmerson PJ, Holst JJ, D&apos;Alessio DA, Coghlan MP, Rosenkilde MM, Campbell JE, Sloop KW · JCI Insight 2020</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33556643/">Novikoff A, O&apos;Brien SL, Bernecker M, Grandl G, Kleinert M, Knerr PJ, Stemmer K, Klingenspor M, Zeigerer A, DiMarchi R, Tschöp MH, Finan B, Calebiro D, Müller TD · Mol Metab 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/35333651/">Sun B, Willard FS, Feng D, Alsina-Fernandez J, Chen Q, Vieth M, Ho JD, Showalter AD, Stutsman C, Ding L, Suter TM, Dunbar JD, Carpenter JW, Mohammed FA, Aihara E, Brown RA, Bueno AB, Emmerson PJ, Moyers JS, Kobilka TS, Coghlan MP, Kobilka BK, Sloop KW · Proc Natl Acad Sci U S A 2022</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/29686402/">Jones B, Buenaventura T, Kanda N, Chabosseau P, Owen BM, Scott R, Goldin R, Angkathunyakul N, Corrêa IR, Bosco D, Johnson PR, Piemonti L, Marchetti P, Shapiro AMJ, Cochran BJ, Hanyaloglu AC, Inoue A, Tan T, Rutter GA, Tomas A, Bloom SR · Nat Commun 2018</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/37277609/">El K, Douros JD, Willard FS, Novikoff A, Sargsyan A, Perez-Tilve D, Wainscott DB, Yang B, Chen A, Wothe D, Coupland C, Tschöp MH, Finan B, D&apos;Alessio DA, Sloop KW, Müller TD, Campbell JE · Nat Metab 2023</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/35468322/">Heise T, Mari A, DeVries JH, Urva S, Li J, Pratt EJ, Coskun T, Thomas MK, Mather KJ, Haupt A, Milicevic Z · Lancet Diabetes Endocrinol 2022</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/34003802/">Samms RJ, Christe ME, Collins KA, Pirro V, Droz BA, Holland AK, Friedrich JL, Wojnicki S, Konkol DL, Cosgrove R, Furber EPC, Ruan X, O&apos;Farrell LS, Long AM, Dogra M, Willency JA, Lin Y, Ding L, Cheng CC, Cabrera O, Briere DA, Alsina-Fernandez J, Gimeno RE, Moyers JS, Coskun T, Coghlan MP, Sloop KW, Roell WC · J Clin Invest 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33571454/">Zhang Q, Delessa CT, Augustin R, Bakhti M, Colldén G, Drucker DJ, Feuchtinger A, Caceres CG, Grandl G, Harger A, Herzig S, Hofmann S, Holleman CL, Jastroch M, Keipert S, Kleinert M, Knerr PJ, Kulaj K, Legutko B, Lickert H, Liu X, Luippold G, Lutter D, Malogajski E, Medina MT, Mowery SA, Blutke A, Perez-Tilve D, Salinno C, Sehrer L, DiMarchi RD, Tschöp MH, Stemmer K, Finan B, Wolfrum C, Müller TD · Cell Metab 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/34380697/">Borner T, Geisler CE, Fortin SM, Cosgrove R, Alsina-Fernandez J, Dogra M, Doebley S, Sanchez-Navarro MJ, Leon RM, Gaisinsky J, White A, Bamezai A, Ghidewon MY, Grill HJ, Crist RC, Reiner BC, Ai M, Samms RJ, De Jonghe BC, Hayes MR · Diabetes 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/41391569/">Roell W, Alsina-Fernandez J, Qu H, Coskun T, Benson C, Haupt A, Kelly RP, O&apos;Farrell L, Sloop KW, Steele JP, Ficorilli J, Regmi A, Rettiganti M, Urva S, Mather KJ, Pratt E · Mol Metab 2026</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33020469/">Killion EA, Chen M, Falsey JR, Sivits G, Hager T, Atangan L, Helmering J, Lee J, Li H, Wu B, Cheng Y, Véniant MM, Lloyd DJ · Nat Commun 2020</a></li>
              </ul>
            </details>
            <Section title="The missing arm belongs beside tirzepatide">
              <P><strong>Settled.</strong> SURMOUNT-5 measured a 6.5 percentage point difference in mean weight loss at 72 weeks.</P>
              <P><strong>Open.</strong> How much came from GIP receptor activation? Compare tirzepatide with a version matched for exposure and GLP-1 signaling that lacks GIP activity. Put both groups on the scale at week 72.</P>
            </Section>
            <AlsoOn essay="not-two-drugs-in-one" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/tirzepatide" label="Tirzepatide reference (dual GIP/GLP-1 agonist)" />
                <CrossLink href="/compare/semaglutide-vs-tirzepatide" label="Semaglutide vs. tirzepatide — the head-to-head comparison" />
                <CrossLink href="/insights/the-gip-paradox" label="The GIP paradox — why activating and blocking GIP both cause weight loss" />
                <CrossLink href="/insights/the-triple-agonist" label="The triple agonist explained — adding the glucagon receptor" />
                <CrossLink href="/families/incretins-metabolic" label="The incretins & metabolic family" />
                <CrossLink href="/insights/glp-3-bull-case" label="The GLP-3 bull case" />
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

/* ── The GLP-1 receptor's two signals, and which one tirzepatide favors ── */
function SignalPicture({ n }: { n: string }) {
  const W = 720;
  const H = 230;
  const INK = "var(--color-ink)";
  const cx = 150;
  const cy = 115;

  const Head = ({ x, y, dir = 1 }: { x: number; y: number; dir?: number }) => (
    <path d={`M ${x} ${y} l ${-7 * dir} -4 v 8 z`} fill={INK} fillOpacity={0.45} />
  );

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Native GLP-1 drives both arms. Tirzepatide leans on the cAMP arm and triggers less
        of the beta-arrestin shut-off, keeping more receptor at the cell surface. That is
        &ldquo;biased&rdquo; agonism.</>}>
      <EssayDiagram plated smallestLabel={10.5}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-2xl"
        role="img"
        aria-label="The GLP-1 receptor sends two signals. The G-protein / cAMP arm drives insulin release; the beta-arrestin arm switches the receptor off and pulls it inside the cell. Native GLP-1 drives both. Tirzepatide favors the cAMP arm and causes less internalization, which is what 'biased agonism' means."
      >
        {/* receptor */}
        <rect x={cx - 66} y={cy - 28} width={132} height={56} rx={12} fill="color-mix(in srgb, var(--accent) 13%, transparent)" stroke="var(--accent)" strokeOpacity={0.6} strokeWidth={1.2} />
        <text x={cx} y={cy - 4} textAnchor="middle" fill={INK} fillOpacity={0.9} fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">GLP-1 receptor</text>
        <text x={cx} y={cy + 14} textAnchor="middle" fill={INK} fillOpacity={0.5} fontSize="10.5">one receptor, two signals</text>

        {/* top arm: cAMP (favored) */}
        <line x1={cx + 66} y1={cy - 12} x2={454} y2={46} stroke="var(--accent)" strokeOpacity={0.75} strokeWidth={2.4} />
        <Head x={462} y={44} />
        <rect x={464} y={22} width={232} height={48} rx={10} fill="var(--panel)" stroke="var(--accent)" strokeOpacity={0.5} strokeWidth={1.2} />
        <text x={480} y={42} fill={INK} fillOpacity={0.9} fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">G-protein → cAMP</text>
        <text x={480} y={59} fill={INK} fillOpacity={0.55} fontSize="10.5">the insulin signal · tirzepatide favors this</text>

        {/* bottom arm: beta-arrestin (reduced) */}
        <line x1={cx + 66} y1={cy + 12} x2={454} y2={184} stroke={INK} strokeOpacity={0.3} strokeWidth={1.4} strokeDasharray="4 4" />
        <Head x={462} y={186} />
        <rect x={464} y={162} width={232} height={48} rx={10} fill="var(--panel)" stroke={INK} strokeOpacity={0.2} strokeWidth={1.2} />
        <text x={480} y={182} fill={INK} fillOpacity={0.7} fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">β-arrestin → internalize</text>
        <text x={480} y={199} fill={INK} fillOpacity={0.5} fontSize="10.5">the shut-off · tirzepatide drives this less</text>

        {/* labels for emphasis */}
        <text x={cx} y={cy + 52} textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="600">biased toward the top arm</text>
      </EssayDiagram>
    </EssayPlate>
  );
}

/* ── Two readings of the same head-to-head result ── */
function TheTwoReadings({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} setInText caption={<>The head-to-head trial lives in the last row: a measured difference in weight loss,
        with the molecular reason for it still unproven.</>}>
      <div tabIndex={0} aria-labelledby="scroll-table-caption" role="region" className="relative overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-[13px] leading-5">
          <caption id="scroll-table-caption" className="sr-only">
            The simple picture of tirzepatide compared with what the pharmacology actually shows.
          </caption>
          <thead>
            <tr className="border-b border-ink/10 font-mono text-[11px] uppercase tracking-wide text-ink/45">
              <th scope="col" className="px-4 py-3 font-normal"><span className="sr-only">Feature</span></th>
              <th scope="col" className="px-4 py-3 font-normal">The simple picture</th>
              <th scope="col" className="px-4 py-3 font-normal text-accent">What the pharmacology shows</th>
            </tr>
          </thead>
          <tbody>
            {PICTURE.map((p) => (
              <tr key={p.row} className="border-b border-ink/[0.06] align-top last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-ink">{p.row}</th>
                <td className="px-4 py-3 text-ink/65">{p.simple}</td>
                <td className="px-4 py-3 text-ink/80">{p.shown}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </EssayPlate>
  );
}
