import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-active-site-sold-as-the-whole")!;

export const metadata: Metadata = insightMetadata(insight, "What Is TB-500? The Thymosin β4 Fragment and Its Evidence");

// External primary sources — named inline so each evidence grade stays checkable.
const REF = {
  cardiac: "https://pubmed.ncbi.nlm.nih.gov/15565145/",
  rahaman: "https://pubmed.ncbi.nlm.nih.gov/38382158/",
  fda: "https://www.fda.gov/media/193349/download",
  ho: "https://pubmed.ncbi.nlm.nih.gov/23084823/", // Ho et al. — J Chromatogr A 2012: TB-500, LKKTETQ actin-binding site, doping assay
  esposito: "https://pubmed.ncbi.nlm.nih.gov/22962027/", // Esposito et al. — Drug Test Anal 2012: Ac 17–23 fragment in TB-500, doping potential
  philp: "https://pubmed.ncbi.nlm.nih.gov/12581423/",
  rgn352: "https://clinicaltrials.gov/study/NCT01311518", // RegeneRx RGN-352, IV thymosin β4, acute MI
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd() and mirrored in the visible block.
const FAQS = [
  {
    q: "What is TB-500?",
    a: "Esposito and colleagues found Ac-LKKTETQ in the product they examined. That seven-residue fragment of thymosin β4 carries an acetyl group on the first leucine. The same label on another product tells you little about its contents.",
  },
  {
    q: "Is TB-500 the same as thymosin β4?",
    a: "Full-length thymosin β4 contains 43 amino acids. The fragment in the tested sample spans positions 17 through 23. A result for the whole chain needs a separate test with the fragment.",
  },
  {
    q: "Does TB-500 actually work in humans?",
    a: "The cited records give no controlled human result showing that verified Ac-LKKTETQ speeds wound or tendon healing. A knee series combined BPC-157 with a product described as TB4. It leaves both the sequence and the fragment’s contribution unresolved.",
  },
  {
    q: "Which fragment improved wound repair in mice?",
    a: "Philp and colleagues tested LKKTETQ without the acetyl group in aged mice. The analytical paper identified the acetylated form in a TB-500 sample nine years later.",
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
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{ background: "radial-gradient(55% 55% at 78% 0%, rgba(197,122,146,0.16), transparent 70%)" }}
          />
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/repair" className="text-accent-rose hover:text-ink">
                Repair &amp; regenerative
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
            <Section title="The mice were 26 months old">
              <P>Skin closed slowly over a wound in a mouse that old. In 2003, <a className={LINK} href={REF.philp}>D. Philp and colleagues</a> reported that a synthetic copy of seven amino acids from a much longer chain did about as well as the whole chain in those mice. They printed the seven letters in the abstract. LKKTETQ.</P>
              <P>Nine years later, S. Esposito and colleagues put a product labeled <Link className={LINK} href="/hormones/tb-500">TB-500</Link> through a mass spectrometer. The <a className={LINK} href={REF.esposito}>analysts identified the same seven letters</a> with a small addition at the front. Ac-LKKTETQ.</P>
              <Callout label="The first leucine">If you compare the two papers, keep the prefix. “Ac” marks an acetyl group attached to the first amino acid. <a className={LINK} href={REF.fda}>FDA reviewers checked the 2003 mouse experiment</a> for their July 2026 briefing. The mice received the fragment without that group.</Callout>
              <FragmentFigure n={nextFigure()} />
            </Section>

            <Section title="A stretch of the actin-binding site">
              <P>Count along <Link className={LINK} href="/hormones/thymosin-beta-4">thymosin β4</Link> to residue 17. The next seven letters, counting that leucine, sit in a region that binds actin. The full peptide has 43 residues. Keeping this particular stretch was a reasonable bet if you wanted to preserve some of the parent’s activity.</P>
              <P>The 2003 paper in <em>Wound Repair and Regeneration</em> included both diabetic and aged mice. That distinction gets lost even before the chemistry does. Philp reported the seven-residue result in the aged animals. In the diabetic mice the paper describes wound contraction and collagen deposition with the parent peptide.</P>
              <P>Another year, another tissue. In <a className={LINK} href={REF.cardiac}>Nature in 2004</a>, I. Bock-Marquette and colleagues reported better cardiac function in mice after tying off a coronary artery. They used thymosin β4. The later <a className={LINK} href={REF.rgn352}>RGN-352 heart attack trial</a> lists injectable thymosin β4 and an enrollment of zero. The sponsor withdrew it before anyone entered.</P>
            </Section>

            <Section title="Two more letters came off">
              <P>In 2024, <a className={LINK} href={REF.rahaman}>K. A. Rahaman and colleagues</a> followed the breakdown of Ac-LKKTETQ. Their paper contains a small experiment that puts the acetylated fragment and its breakdown products in the same contest. The researchers scratched a sheet of cultured fibroblasts and measured how much of the gap closed in eight hours.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Three short sequences in the repair literature</caption>
                  <thead><tr><th scope="col" className="p-2">Sequence</th><th scope="col" className="p-2">Experiment and finding</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">LKKTETQ</th><td className="p-2">In aged mice, the unacetylated fragment promoted skin repair.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Ac-LKKTETQ</th><td className="p-2">In the cell experiment, closure did not differ significantly from control.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Ac-LKKTE</th><td className="p-2">In that same experiment, only this shorter product significantly improved closure versus control.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>Look at the right end this time. The shorter product has lost a threonine and a glutamine. The investigators tested one concentration in the scratch experiment. It leaves open whether enough of that five-residue product ever reaches an injured tendon.</P>
            </Section>

            <Section title="A product label leaves the sequence unresolved">
              <P>In 2012, <a className={LINK} href={REF.ho}>E. N. Ho and colleagues</a> measured the acetylated fragment and its breakdown products in horses. The question for the racing laboratory was whether prior exposure left a detectable trace in plasma or urine. No one measured how soon a horse returned to racing.</P>
              <P>In 2026, <a className={LINK} href="https://www.jointdrs.org/full-text/1851">Ozancan Biçer and colleagues</a> studied Achilles tendon repair in 32 rats. Four tendons per group went into the mechanical test. Only the group given a product labeled TB-500 differed significantly from controls in the load required to break a tendon. The methods give no sequence confirmation for that product. The authors reported no financial support.</P>
              <P>At one clinic, <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/34324435/">E. Lee and B. Padgett</a> reached 16 patients by phone for their 2021 knee pain report. Four had received BPC-157 with a product called TB4. There was no TB4-only group. A phone interview tells you how a knee feels. It leaves the contents of the syringe unidentified.</P>
              <P>A search for TB-500 also finds <a className={LINK} href="https://clinicaltrials.gov/study/NCT07487363">Hudson Biotech’s cardiovascular registration</a>. It names residues 17–23 without specifying acetylation. Its description calls the entry a “public example.” It posts no results and gives no evidence of tendon healing.</P>
            </Section>
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/12581423/">Philp D, Badamchian M, Scheremeta B, Nguyen M, Goldstein AL, Kleinman HK · Wound Repair Regen 2003</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/22962027/">Esposito S, Deventer K, Goeman J, Van der Eycken J, Van Eenoo P · Drug Test Anal 2012</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/15565145/">Bock-Marquette I, Saxena A, White MD, Dimaio JM, Srivastava D · Nature 2004</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/38382158/">Rahaman KA, Muresan AR, Min H, Son J, Han HS, Kang MJ, Kwon OS · J Chromatogr B Analyt Technol Biomed Life Sci 2024</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/23084823/">Ho EN, Kwok WH, Lau MY, Wong AS, Wan TS, Lam KK, Schiff PJ, Stewart BD · J Chromatogr A 2012</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/34324435/">Lee E, Padgett B · Altern Ther Health Med 2021</a></li>
                <li><a className={LINK} href="https://www.jointdrs.org/full-text/1851">Biçer O, Adanir O, Güleryüz Y, Balci EC, Dinçel YM, Yenigün MY, Aydin C, Bayrak BY · Joint Diseases and Related Surgery 2026</a></li>
              </ul>
            </details>
            {/* Visible Q&A — mirrors the FAQPage JSON-LD */}
            <Section title="Questions readers actually ask">
              <dl className="space-y-6">
                {FAQS.map(({ q, a }) => (
                  <div key={q}>
                    <dt className="font-display text-lg font-semibold">{q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/75">{a}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <Section title="A wound measured in days">
              <P><strong>Settled.</strong> The aged mice received LKKTETQ. The product Esposito analyzed contained Ac-LKKTETQ.</P>
              <P><strong>Open.</strong> Would sequence-verified Ac-LKKTETQ shorten healing in people? Compare it with placebo alongside identical wound care, with assessors unaware of treatment assignment. Record the day the last patch of exposed tissue closes.</P>
            </Section>
            {/* Cross-links */}
            <AlsoOn essay="the-active-site-sold-as-the-whole" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/thymosin-beta-4" label="Thymosin β4 — the 43-residue parent" />
                <CrossLink href="/hormones/tb-500" label="TB-500 — the fragment, in the catalog" />
                <CrossLink href="/insights/keep-one-clause" label="Keep one clause — the fragment design playbook" />
                <CrossLink href="/insights/the-half-that-did-nothing" label="The half that did nothing — AOD-9604's empty clause" />
                <CrossLink href="/insights/the-trial-that-hasnt-reported" label="The trial that hasn't reported — BPC-157's human record" />
                <CrossLink href="/insights/the-complexity-ladder" label="Where trust starts to mean something" />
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

/* ── Keep the active site, drop the rest of the chain ── */
function FragmentFigure({ n }: { n: string }) {
  return (
    <EssayPlate n={n} family={insight.family} caption={<>The highlighted stretch starts at leucine 17. The TB-500 sample carries an acetyl group on that leucine.</>}>
      <EssayDiagram plated
        viewBox="0 0 600 232"
        className="w-full"
        role="img"
        aria-label="Thymosin β4 contains LKKTETQ at positions 17–23. The mouse experiment used LKKTETQ. The analyzed TB-500 contained Ac-LKKTETQ."
      >
        {/* parent label */}
        <text x="300" y="30" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="11.5" fontFamily="var(--font-space-grotesk), sans-serif">Thymosin β4 — 43 residues</text>

        {/* full-length chain */}
        <rect x="56" y="42" width="488" height="26" rx="8" fill="var(--color-ink)" fillOpacity="0.06" stroke="var(--color-ink)" strokeOpacity="0.15" strokeWidth="1" />
        {/* highlighted active site 17-23 */}
        <rect x="238" y="42" width="80" height="26" rx="6" fill="var(--accent-rose)" fillOpacity="0.2" stroke="var(--accent-rose)" strokeOpacity="0.6" strokeWidth="1.5" />
        <text x="62" y="59" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-geist-mono), monospace">1</text>
        <text x="536" y="59" textAnchor="end" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-geist-mono), monospace">43</text>
        <text x="277" y="86" textAnchor="middle" fill="var(--accent-rose)" fontSize="10.5" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">17–23 · actin-binding site</text>

        {/* cut-away arrow */}
        <line x1="277" y1="92" x2="277" y2="118" stroke="var(--accent-rose)" strokeWidth="2.5" />
        <polygon points="277,126 270,113 284,113" fill="var(--accent-rose)" />

        {/* fragment */}
        <rect x="225" y="128" width="104" height="24" rx="8" fill="var(--accent-rose)" fillOpacity="0.16" stroke="var(--accent-rose)" strokeOpacity="0.55" strokeWidth="1.5" />
        <text x="277" y="145" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.8" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">TB-500</text>
        <text x="345" y="144" fill="var(--color-ink)" fillOpacity="0.75" fontSize="13" fontFamily="var(--font-geist-mono), monospace">Ac-LKKTETQ</text>

        {/* outcomes */}
        <text x="300" y="188" textAnchor="middle" fill="var(--accent-teal)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Aged mice · LKKTETQ improved repair</text>
        <text x="300" y="210" textAnchor="middle" fill="var(--accent-amber)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Cells · only Ac-LKKTE differed significantly from control</text>
      </EssayDiagram>
    </EssayPlate>
  );
}
