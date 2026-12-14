import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-trial-that-hasnt-reported")!;

export const metadata: Metadata = insightMetadata(insight, "BPC-157 Human Evidence: Three Pilots, a Trial, an FDA Vote");

// External primary sources — named inline so each evidence grade stays checkable.
const REF = {
  // Three reports with separate enrollment counts.
  knee: "https://pubmed.ncbi.nlm.nih.gov/34324435/",
  cystitis: "https://pubmed.ncbi.nlm.nih.gov/39325560/",
  infusion: "https://pubmed.ncbi.nlm.nih.gov/40131143/",
  // The registered trials.
  hamstring: "https://clinicaltrials.gov/study/NCT07437547",
  rotator: "https://clinicaltrials.gov/study/NCT07803250",
  phase1: "https://clinicaltrials.gov/study/NCT02637284",
  // Reviews: the September 2026 critical review of the rodent record, the Utah
  // musculoskeletal scoping review, the Sports Medicine review.
  critical: "https://pubmed.ncbi.nlm.nih.gov/42794771/",
  utah: "https://pubmed.ncbi.nlm.nih.gov/40789979/",
  sportsmed: "https://pubmed.ncbi.nlm.nih.gov/41966639/",
  // FDA briefing document for the July 2026 Pharmacy Compounding Advisory Committee.
  fdaBrief: "https://www.fda.gov/media/193343/download",
  // WADA Prohibited List (S0), current edition.
  wada: "https://www.wada-ama.org/en/prohibited-list",
} as const;

// FAQ — surfaced as FAQPage JSON-LD and mirrored in the visible Q&A block.
const FAQS = [
  {
    q: "Was the first human study of BPC-157 published in September 2026?",
    a: "No. As of early October 2026 PubMed indexes no new human study of BPC-157 from August or September 2026 — only reviews, and one critical review of the rodent ischemia-reperfusion literature (19 September 2026). The three published human reports date from 2021, 2024 and 2025; the first randomized, placebo-controlled trial (NCT07437547, acute hamstring strain, n=120) is still recruiting, with primary completion estimated for February 2027. If you have seen a 'first human trial' headline, check what it links to: the registry lists planned measurements and the July vote concerns compounding.",
  },
  {
    q: "What human evidence for BPC-157 actually exists?",
    a: "The knee series counted 16 patients, the bladder pilot 12 women and the infusion report two adults. The three reports lack placebo controls. Adding their samples gives 30 enrollments. The reports do not establish whether any participants overlapped.",
  },
  {
    q: "What did the FDA advisory committee decide in July 2026?",
    a: "On 23 July 2026 the Pharmacy Compounding Advisory Committee voted 8–6, with one abstention, to recommend adding BPC-157 to the 503A bulk-substances list — against the recommendation of FDA review staff, who cited the absence of controlled human data, unresolved questions about what the compounded substance actually is, and inadequate safety information. The vote is advisory. BPC-157 left Category 2 of the FDA's interim policy in April 2026, when its nomination was withdrawn, but withdrawal did not add it to the 503A list.",
  },
  {
    q: "Is BPC-157 allowed in sport?",
    a: "No. WADA has listed BPC-157 under S0 (non-approved substances) since 2022. S0 covers any pharmacological substance with no current approval by a governmental regulatory health authority for human therapeutic use, and it applies at all times, in and out of competition.",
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
            <p className="text-sm text-ink/65">
              <Link href="/hormones/bpc-157#human-evidence" className={LINK}>
                BPC-157 catalog entry and human evidence summary
              </Link>
            </p>
            <Section title="Sixteen people answered the phone">
              <P>The clinic reached 16 of 17 patients by phone. Four of the 16 who answered had received a second peptide. That leaves twelve people in Orlando who spoke to the researchers about knee pain after BPC-157 alone.</P>
              <P>Eleven of those twelve reported significant improvement. In their <a href={REF.knee} className={LINK}>single-clinic chart review, Lee E, Padgett B · Altern Ther Health Med 2021</a>, the authors say they used no specific instrument to measure function. The paper gives no walking time or stair count. <Grade g="clinical" /></P>
              <GradeLegend />
            </Section>
            <Section title="Three reports share a first author">
              <P>E. Lee appears first on all three papers. Follow the question from one paper to the next and the outcome changes twice.</P>
              <HumanRecordFigure />
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">What the three uncontrolled reports measured</caption>
                  <thead><tr><th scope="col" className="p-2">Report</th><th scope="col" className="p-2">Observation</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Knee pain, 2021</th><td className="p-2">11 of 12 reported improvement with BPC-157 alone and 3 of 4 with added thymosin β4.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Bladder symptoms, 2024</th><td className="p-2">All 12 women gave the highest global response score. Ten reported complete relief.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Infusion, 2025</th><td className="p-2">Two previously exposed adults reported no side effects during three days of observation.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>The <a href={REF.cystitis} className={LINK}>bladder pilot by Lee E, Walker C, Ayadi B · Altern Ther Health Med 2024</a> enrolled women whose symptoms had persisted despite pentosan polysulfate. In the <a href={REF.infusion} className={LINK}>infusion pilot by Lee E, Burgess K · Altern Ther Health Med 2025</a>, the investigators also checked routine blood markers. Neither paper included a placebo arm.</P>
              <Callout label="Who was missing from the infusion study?">Both volunteers had received intravenous BPC-157 before. The study had no first-time recipient to observe.</Callout>
              <P>The independent <a href={REF.utah} className={LINK}>scoping review by McGuire FP, Martinez R, Lenz A, Skinner L, Cushman DM · Curr Rev Musculoskelet Med 2025</a> counted the same three reports. The <a href={REF.sportsmed} className={LINK}>sports medicine review by Mendias CL, Awan TM · Sports Med 2026</a> adds an assessment of the literature. Neither adds a patient.</P>
            </Section>
            <Section title="The hamstring trial counts days lost">
              <P>Hudson Biotech’s <a href={REF.hamstring} className={LINK}>BPC-HAMSTR registration, NCT07437547</a>, sets a target of 120 participants with acute hamstring strains. Both groups follow the same rehabilitation program. Random allocation determines who receives BPC-157 and who receives placebo. <Grade g="reference" /></P>
              <P>Look at the two measurements side by side. A radiologist reads the change in injury volume on MRI at day 14. A blinded clinician clears the athlete for unrestricted sport, and the athlete has to finish a functional test without pain stopping the effort. A smaller injury on a scan and an earlier return to the field need separate answers.</P>
              <P>The University of Arkansas <a href={REF.rotator} className={LINK}>rotator cuff trial</a> measures shoulder strength after surgery. The older <a href={REF.phase1} className={LINK}>PCO-02 safety registration</a> names Rufino Menchaca as principal investigator. Neither record posts results. The hamstring and shoulder registrations list sponsors without naming a principal investigator in the study officials field.</P>
            </Section>
            <Section title="September brought a review of animal work">
              <P>The <a href={REF.critical} className={LINK}>critical review by Demirtaş H · Int J Mol Sci 2026</a> examines experiments in which blood flow to tissue was interrupted and restored. It asks what the rodent studies establish about injury after blood returns. The date belongs to the review. No athlete returned to sport in that paper. <Grade g="preclinical" /></P>
            </Section>
            <Section title="An advisory vote left the decision with FDA">
              <P>FDA staff recommended against listing BPC-157 in their <a className={LINK} href={REF.fdaBrief}>July 2026 briefing</a>. They questioned the identity of the nominated substances and the adequacy of the human safety data. On <a className={LINK} href="https://youtube.com/live/DhDC0DAYdBI">July 23 the advisory committee</a> voted 8–6 in favor of listing, with one abstention. That recommendation did not amend the 503A bulk-substances list. <Grade g="reference" /></P>
              <P>For athletes a separate rule applies. <a className={LINK} href={REF.wada}>WADA’s prohibited list</a> names BPC-157 under S0, in and out of competition.</P>
            </Section>
            {/* FAQ */}
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">
                Common questions
              </h2>
              <dl className="mt-6 space-y-5">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/40 p-5">
                    <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <Section title="Settled and open">
              <P><strong>Settled.</strong> Eleven of twelve patients reported less knee pain after BPC-157 alone. The clinic had no placebo group to call.</P>
              <P><strong>Open.</strong> Does BPC-157 shorten recovery when both groups get the same rehabilitation? BPC-HAMSTR has yet to post the comparison. Look for the difference between the two groups in days to unrestricted sport.</P>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="the-trial-that-hasnt-reported" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/bpc-157" label="BPC-157 reference (the compound itself)" />
                <CrossLink href="/compare/bpc-157-vs-tb-500" label="BPC-157 vs TB-500 — the sourced comparison" />
                <CrossLink href="/hormones/tb-500" label="TB-500 — the fragment sold under its parent's name" />
                <CrossLink href="/insights/the-complexity-ladder" label="The complexity ladder — why identity is the first question" />
                <CrossLink href="/insights/what-you-can-actually-get" label="What you can actually get — the regulatory map" />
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

/* ── Evidence-grade badges ──────────────────────────────────────────────────
   A lightweight, article-local grade tag. Distinct from lib/evidence's
   claim-level TierBadge (which is bound to per-value provenance records and is,
   by its own design note, never used as a legend key). Here the four grades sit
   at prose altitude, so this renders the human-readable label in the site's
   accent tokens, strongest → weakest by hue.                                   */
const GRADES = {
  reference: {
    label: "Reference",
    hue: "text-accent-teal bg-accent-teal/10 border-accent-teal/30",
    note: "Established regulatory fact or a primary registry record.",
  },
  clinical: {
    label: "Clinical",
    hue: "text-accent-blue bg-accent-blue/10 border-accent-blue/30",
    note: "Data from human participants — here, uncontrolled pilots unless stated.",
  },
  preclinical: {
    label: "Preclinical",
    hue: "text-accent-amber bg-accent-amber/10 border-accent-amber/30",
    note: "Animal or cell-culture data; no human equivalent published.",
  },
  community: {
    label: "Community",
    hue: "text-ink/70 bg-ink/[0.06] border-ink/25",
    note: "Forum-reported and anecdotal — signal, not evidence.",
  },
} as const;

function Grade({ g }: { g: keyof typeof GRADES }) {
  const meta = GRADES[g];
  return (
    <span
      title={meta.note}
      className={`inline-flex items-center rounded-full border px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide ${meta.hue}`}
    >
      {meta.label}
    </span>
  );
}

function GradeLegend() {
  const order: (keyof typeof GRADES)[] = ["reference", "clinical", "preclinical", "community"];
  return (
    <dl className="grid gap-3 rounded-2xl border border-ink/10 bg-panel/40 p-5 sm:grid-cols-2">
      {order.map((g) => (
        <div key={g} className="flex items-baseline gap-2.5">
          <dt className="shrink-0">
            <Grade g={g} />
          </dt>
          <dd className="text-[13px] leading-5 text-ink/60">{GRADES[g].note}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ── The human record, to scale ────────────────────────────────────────────
   Every person who has received BPC-157 in a published report, drawn as one
   square each, beside the 120 the first controlled trial will enrol. The point
   of the figure is the proportion, and the absence of any placebo square in
   the published set.                                                           */
function HumanRecordFigure() {
  const cell = 11, gap = 3, step = cell + gap;
  const rows = (n: number, cols: number) => Math.ceil(n / cols);
  const grid = (n: number, cols: number, x: number, y: number, fill: string, stroke: string, dashed = false) =>
    Array.from({ length: n }, (_, i) => (
      <rect
        key={`${x}-${y}-${i}`}
        x={x + (i % cols) * step}
        y={y + Math.floor(i / cols) * step}
        width={cell}
        height={cell}
        rx={2}
        fill={fill}
        stroke={stroke}
        strokeOpacity="0.7"
        strokeDasharray={dashed ? "2 2" : undefined}
      />
    ));
  const col1 = 60, col2 = 260;
  const y0 = 46;
  const trialRows = rows(60, 10);
  const trialH = trialRows * step;
  return (
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram
        viewBox={`0 0 560 ${y0 + Math.max(rows(16, 8) * step + 24 + rows(12, 8) * step + 24 + step, trialH * 2 + 40) + 30}`}
        className="mx-auto w-full max-w-lg"
        role="img"
        aria-label="Thirty squares on the left count enrollments in the three published BPC-157 reports: sixteen knee-pain patients, twelve interstitial-cystitis patients, and two infusion volunteers, none with a placebo comparator. On the right, 120 squares represent the recruiting hamstring-strain trial, sixty on BPC-157 and sixty on placebo, blinded, with results not expected before 2027."
      >
        <text x={col1} y={22} fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Published, 2021–2025</text>
        <text x={col1} y={36} fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">30 enrollments · no control arm</text>

        {/* knee 16 */}
        {grid(16, 8, col1, y0, "color-mix(in srgb, var(--accent-blue) 18%, transparent)", "var(--accent-blue)")}
        <text x={col1 + 8 * step + 6} y={y0 + 10} fill="var(--color-ink)" fillOpacity="0.6" fontSize="10" fontFamily="var(--font-mono, monospace)">knee · 16</text>
        {/* cystitis 12 */}
        {grid(12, 8, col1, y0 + rows(16, 8) * step + 12, "color-mix(in srgb, var(--accent-blue) 18%, transparent)", "var(--accent-blue)")}
        <text x={col1 + 8 * step + 6} y={y0 + rows(16, 8) * step + 22} fill="var(--color-ink)" fillOpacity="0.6" fontSize="10" fontFamily="var(--font-mono, monospace)">cystitis · 12</text>
        {/* infusion 2 */}
        {grid(2, 8, col1, y0 + rows(16, 8) * step + 12 + rows(12, 8) * step + 12, "color-mix(in srgb, var(--accent-blue) 18%, transparent)", "var(--accent-blue)")}
        <text x={col1 + 8 * step + 6} y={y0 + rows(16, 8) * step + 12 + rows(12, 8) * step + 22} fill="var(--color-ink)" fillOpacity="0.6" fontSize="10" fontFamily="var(--font-mono, monospace)">infusion · 2</text>

        <text x={col2} y={22} fill="var(--color-ink)" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Recruiting, NCT07437547</text>
        <text x={col2} y={36} fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">120 planned · randomized · blinded · 2027</text>
        {/* active 60 */}
        {grid(60, 10, col2, y0, "color-mix(in srgb, var(--accent-rose) 18%, transparent)", "var(--accent-rose)")}
        <text x={col2 + 10 * step + 6} y={y0 + 10} fill="var(--color-ink)" fillOpacity="0.6" fontSize="10" fontFamily="var(--font-mono, monospace)">BPC-157 · 60</text>
        {/* placebo 60 */}
        {grid(60, 10, col2, y0 + trialH + 12, "transparent", "var(--color-ink)", true)}
        <text x={col2 + 10 * step + 6} y={y0 + trialH + 22} fill="var(--color-ink)" fillOpacity="0.6" fontSize="10" fontFamily="var(--font-mono, monospace)">placebo · 60</text>
      </EssayDiagram>
      <figcaption className="mt-3 text-center text-xs leading-5 text-ink/50">
        Each square on the left represents one enrollment across three reports. The right shows planned enrollment in the hamstring trial.
      </figcaption>
    </figure>
  );
}
