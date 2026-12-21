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

const insight = getInsight("asking-the-cells-that-didnt-die")!;

export const metadata: Metadata = insightMetadata(insight, "What is Humanin? The Mitochondrial Survival Peptide — Reference Guide");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  discovery: "https://pubmed.ncbi.nlm.nih.gov/11371646/", // Hashimoto et al., PNAS 2001 — the rescue-factor screen
  bax: "https://pubmed.ncbi.nlm.nih.gov/12732850/", // Guo et al., Nature 2003 — humanin interferes with Bax activation
  receptor: "https://www.molbiolcell.org/doi/10.1091/mbc.e09-02-0168", // Hashimoto et al., Mol Biol Cell 2009 — CNTFR/WSX-1/gp130
  metabolism: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0006334",
} as const;

// FAQ — surfaced as FAQPage JSON-LD and mirrored in the visible Q&A block.
const FAQS = [
  {
    q: "Where did the original humanin sequence come from?",
    a: "Hashimoto’s group screened a library of genetic material from the occipital cortex of a person with Alzheimer’s disease. They tested cell survival in culture.",
  },
  {
    q: "Did humanin lower blood glucose in people?",
    a: "The glucose reduction in the 2009 report came from diabetic rats given HNGF6A. The human comparison measured circulating humanin across age groups.",
  },
  {
    q: "How does HNG differ from humanin?",
    a: "Glycine replaces serine at position 14 in HNG. HNGF6A carries a second change at position 6. Check which sequence the investigators used.",
  },
  {
    q: "What is the half-life of humanin in people?",
    a: "The cited pharmacokinetic study followed modified peptides in male rodents. It supplies no reliable estimate for native humanin in people.",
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
            <Section title="The tissue came from one brain">
              <P>In 2001, Y. Hashimoto and colleagues went looking for something that kept a cell alive. They started with a library of DNA copied from RNA in the occipital cortex of one person with Alzheimer’s disease. The cells whose survival they counted came from somewhere else.</P>
              <P>Look at the <a className={LINK} href="https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/">F11 cells in the original screen</a>. These were hybrid cells grown in a dish. The researchers had arranged for them to make a mutant form of amyloid precursor protein. Then they searched the library for a sequence that would keep those cells alive.</P>
              <P>One sequence encoded a peptide of 24 amino acids. The group named it <Link className={LINK} href="/hormones/humanin">humanin</Link>. In <a className={LINK} href={REF.discovery}>their PNAS report</a>, it protected cells against several insults associated with familial Alzheimer’s disease. It failed against mutant superoxide dismutase 1. Even in a dish, the cause of cell death mattered.</P>
            </Section>

            <Section title="Two signals in the cell experiments">
              <P>In <a className={LINK} href={REF.bax}>Nature in 2003</a>, B. Guo and colleagues followed Bax, a protein that moves to mitochondria as cells enter programmed death. Humanin bound Bax and interfered with that movement. The group also identified a matching reading frame in mitochondrial DNA.</P>
              <P>Six years later, <a className={LINK} href={REF.receptor}>Hashimoto and colleagues</a> examined the response to humanin outside the cell. Disabling and restoring receptor components implicated three partners in the response. One of them, gp130, also carries signals from other molecules.</P>
              <TwoRoomsDiagram n={nextFigure()} />
              <P>Those experiments give you two places to look for a protective effect. Neither counted how many words a patient remembered a year later.</P>
            </Section>

            <Section title="The glucose result belongs to a different sequence">
              <P>In 2009, <a className={LINK} href={REF.metabolism}>R. H. Muzumdar and colleagues</a> asked how humanin affected insulin action. In rats they held glucose steady while giving insulin. The amount of glucose they had to supply to maintain that level told them how strongly the animals responded to insulin.</P>
              <Callout label="Two small changes">Read the labels in Figure 7. HNG replaces serine with glycine at position 14. HNGF6A also replaces phenylalanine with alanine at position 6. The second change affects binding to the protein IGFBP-3.</Callout>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Three comparisons in the 2009 paper</caption>
                  <thead><tr><th scope="col" className="p-2">Experiment</th><th scope="col" className="p-2">What changed</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Humanin in rats</th><td className="p-2">Insulin sensitivity improved when researchers delivered humanin to the brain.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">HNGF6A in diabetic rats</th><td className="p-2">Blood glucose fell by nearly half after the analog. The saline group showed no such fall.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Blood samples in people</th><td className="p-2">Older participants had lower circulating humanin. Nobody received the peptide in this comparison.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>The sharp fall in Figure 7 came from Zucker diabetic fatty rats. Figure 8 includes people. There the horizontal axis marks age. It would take repeated measurements in the same people to tell whether each person’s level fell as they aged.</P>
            </Section>

            <Section title="Even the rodents kept different time">
              <P>In <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/23836030/">Endocrinology in 2013</a>, Y. P. Chin and colleagues followed HNG in male mice and rats. The signal lasted longer in rats. Even among mice, changing the peptide or removing its binding partner changed the estimate. A half-life in minutes for native humanin in a person would require another set of samples.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11371646/">Hashimoto Y, Niikura T, Tajima H, Yasukawa T, Sudo H, Ito Y, Kita Y, Kawasumi M, Kouyama K, Doyu M, Sobue G, Koide T, Tsuji S, Lang J, Kurokawa K, Nishimoto I · Proc Natl Acad Sci U S A 2001</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/12732850/">Guo B, Zhai D, Cabezas E, Welsh K, Nouraini S, Satterthwait AC, Reed JC · Nature 2003</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/19386761/">Hashimoto Y, Kurita M, Aiso S, Nishimoto I, Matsuoka M · Mol Biol Cell 2009</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/19623253/">Muzumdar RH, Huffman DM, Atzmon G, Buettner C, Cobb LJ, Fishman S, Budagov T, Cui L, Einstein FH, Poduval A, Hwang D, Barzilai N, Cohen P · PLoS One 2009</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/23836030/">Chin YP, Keni J, Wan J, Mehta H, Anene F, Jia Y, Lue YH, Swerdloff R, Cobb LJ, Wang C, Cohen P · Endocrinology 2013</a></li>
              </ul>
            </details>
            <FaqSection faqs={FAQS} />
            <Section title="An insulin clamp in adults">
              <P><strong>Settled.</strong> In rats, humanin altered insulin sensitivity. The striking glucose fall came from HNGF6A.</P>
              <P><strong>Open.</strong> Does native humanin change insulin sensitivity in adults? A placebo-controlled study would need to verify the sequence and repeat the insulin clamp in both groups. The comparison is how much glucose each group needs to hold blood sugar steady.</P>
            </Section>
            <AlsoOn essay="asking-the-cells-that-didnt-die" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/humanin" label="Humanin — the reference monograph" />
                <CrossLink href="/hormones/mots-c" label="MOTS-c — the metabolic sibling" />
                <CrossLink href="/families/mitochondrial" label="Mitochondrial-derived peptides — the family" />
                <CrossLink href="/insights/the-peptide-exercise-writes" label="The peptide exercise writes — MOTS-c and the mitochondrial signals" />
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

/* ── One peptide, two readings: intracellular Bax brake vs secreted receptor → STAT3 ── */
function TwoRoomsDiagram({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} caption={<>Guo tracked Bax inside cells. Hashimoto tested the response to extracellular humanin in neuronal models.</>}>
      <EssayDiagram plated smallestLabel={8.5}
        viewBox="0 0 620 372"
        className="mx-auto w-full max-w-xl"
        role="img"
        aria-label="Cell experiments linked humanin to Bax inside the cell and to a three-part receptor at the surface."
      >
        {/* origin badge */}
        <rect x="228" y="10" width="164" height="30" rx="15" fill="color-mix(in srgb, var(--accent-blue) 14%, transparent)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="310" y="30" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Humanin · 24 residues</text>

        {/* split arrows */}
        <path d="M 270 42 L 150 66" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M 350 42 L 470 66" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="2" />

        {/* ── LEFT: intracellular ── */}
        <rect x="20" y="70" width="270" height="284" rx="14" fill="var(--panel)" stroke="var(--color-ink)" strokeOpacity="0.1" />
        <text x="36" y="92" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-mono, monospace)" letterSpacing="0.1em">READ INSIDE · THE BRAKE</text>

        <rect x="96" y="104" width="118" height="26" rx="13" fill="color-mix(in srgb, var(--accent-blue) 16%, transparent)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="155" y="122" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Humanin</text>

        {/* inhibition tee → Bax */}
        <line x1="155" y1="130" x2="155" y2="146" stroke="var(--accent-blue)" strokeOpacity="0.85" strokeWidth="2" />
        <line x1="141" y1="146" x2="169" y2="146" stroke="var(--accent-blue)" strokeOpacity="0.85" strokeWidth="2.5" />

        <rect x="96" y="150" width="118" height="42" rx="10" fill="var(--surface)" stroke="var(--color-ink)" strokeOpacity="0.2" />
        <text x="155" y="169" textAnchor="middle" fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Bax</text>
        <text x="155" y="184" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">translocation blocked</text>

        {/* dashed (blocked) route to mito */}
        <line x1="155" y1="192" x2="155" y2="212" stroke="var(--color-ink)" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="4 4" />

        <rect x="66" y="216" width="178" height="52" rx="14" fill="var(--surface-deep)" stroke="var(--color-ink)" strokeOpacity="0.22" strokeWidth="1.5" />
        <text x="155" y="238" textAnchor="middle" fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Mitochondrion</text>
        <text x="155" y="255" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="11">less cytochrome c release</text>

        <text x="155" y="300" textAnchor="middle" fill="var(--accent-blue)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Less cell death</text>

        {/* ── RIGHT: secreted ── */}
        <rect x="330" y="70" width="270" height="284" rx="14" fill="var(--panel)" stroke="var(--color-ink)" strokeOpacity="0.1" />
        <text x="346" y="92" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-mono, monospace)" letterSpacing="0.1em">OUTSIDE THE CELL</text>

        <rect x="406" y="104" width="118" height="26" rx="13" fill="color-mix(in srgb, var(--accent-blue) 16%, transparent)" stroke="var(--accent-blue)" strokeWidth="1.5" />
        <text x="465" y="122" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Humanin</text>

        <line x1="465" y1="130" x2="465" y2="146" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 460 138 L 465 146 L 470 138" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        {/* proposed complex: three subunits */}
        <g>
          <rect x="398" y="150" width="42" height="40" rx="8" fill="var(--surface)" stroke="var(--accent-blue)" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="444" y="150" width="42" height="40" rx="8" fill="var(--surface)" stroke="var(--accent-blue)" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="490" y="150" width="42" height="40" rx="8" fill="var(--surface)" stroke="var(--accent-blue)" strokeOpacity="0.6" strokeWidth="1.5" />
          <text x="419" y="174" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.75" fontSize="8.5" fontFamily="var(--font-mono, monospace)">CNTFR</text>
          <text x="465" y="174" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.75" fontSize="8.5" fontFamily="var(--font-mono, monospace)">WSX-1</text>
          <text x="511" y="174" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.75" fontSize="8.5" fontFamily="var(--font-mono, monospace)">gp130</text>
        </g>
        <text x="465" y="205" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">proposed complex</text>

        <line x1="465" y1="212" x2="465" y2="228" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 460 220 L 465 228 L 470 220" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        <rect x="396" y="232" width="138" height="42" rx="10" fill="var(--surface)" stroke="var(--color-ink)" strokeOpacity="0.2" />
        <text x="465" y="251" textAnchor="middle" fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">JAK / STAT3</text>
        <text x="465" y="266" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">activated</text>

        <line x1="465" y1="274" x2="465" y2="290" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M 460 282 L 465 290 L 470 282" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />

        <text x="465" y="308" textAnchor="middle" fill="var(--accent-blue)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Pro-survival genes</text>
      </EssayDiagram>
    </EssayPlate>
  );
}
