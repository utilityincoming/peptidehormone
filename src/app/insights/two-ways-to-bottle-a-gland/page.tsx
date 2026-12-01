import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("two-ways-to-bottle-a-gland")!;

export const metadata: Metadata = {
  title: "Thymalin vs Thymosin Alpha-1: The Thymic Peptides Explained — Reference Guide",
  description: insight.dek,
  alternates: { canonical: `/insights/${insight.slug}` },
  openGraph: { title: `${insight.title} · Peptide Hormone`, description: insight.dek },
};

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  lab: "https://pubmed.ncbi.nlm.nih.gov/14982877/",
  sepsis: "https://www.bmj.com/content/388/bmj-2024-082583",
  sepsisCorrection: "https://www.bmj.com/content/389/bmj.r1098",
  hepatitisB: "https://pubmed.ncbi.nlm.nih.gov/9581695/",
  fdaReview: "https://www.fda.gov/media/183820/download",
  fdaCompounding: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks",
  longevity:
    "https://khavinson.info/assets/files/skan/2003-khavinson_morozov1.pdf", // Khavinson & Morozov, "Peptides of pineal gland and thymus prolong human life", 2003 — the 266-patient mortality figures
} as const;

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family))} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/repair" className="text-accent-rose hover:text-ink">
                Repair &amp; regenerative
              </Link>
            </nav>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {insight.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Callout label="What the phase 3 sepsis trial found">
              Thymosin α1 is a defined 28-amino-acid peptide. Its synthetic drug form is
              called thymalfasin. In the randomized phase 3 TESTS trial, 28-day mortality
              was similar in the thymosin α1 and placebo groups.{" "}
              <a href="#thymosin-alpha-1-evidence" className={LINK}>Read the results and their limits</a>.
            </Callout>

            <Section title="The gland that dissolves itself">
              <P>
                Start with the organ, because both of these compounds are really arguments
                about one organ. The <Em>thymus</Em> is a small gland behind the breastbone
                whose job is finishing school for T-cells: immature lymphocytes arrive from
                the marrow, and the thymic environment teaches them what counts as self,
                kills the ones that get it wrong, and licenses the rest. Its peculiarity is
                that it does this work early and then leaves. From about puberty the thymus{" "}
                <Em>involutes</Em> &mdash; its working tissue is steadily replaced by fat,
                so that output of fresh, naive T-cells falls decade by decade. Much of what
                we call immune ageing is that shutdown.
              </P>
              <P>
                So there is an obvious, decades-old idea: if the thymus is what winds down,
                give the body back whatever the thymus was making. Two research programmes
                took that idea and arrived at almost opposite objects. One kept the whole
                extract and never fully opened it. The other opened it all the way, to a
                single sequence. The gap between them is the real subject here &mdash; not
                which molecule is stronger, but what it means to know what a drug <Em>is</Em>.
              </P>
              <TwoRoutesDiagram />
            </Section>

            <Section title="Thymalin: the extract that stayed a black box">
              <P>
                <Em>Thymalin</Em> (Russian <Em>Timalin</Em>) is a polypeptide fraction
                boiled out of the thymus of calves, developed in Leningrad in the 1970s by
                Vladimir Khavinson and Vyacheslav Morozov &mdash; the same St. Petersburg
                school behind the cartilage tripeptide{" "}
                <Link href="/insights/distilled-to-three-letters" className={LINK}>Cartalax</Link>{" "}
                and the pineal peptide Epithalamin. It has been in clinical use across the
                former Soviet Union for roughly four decades as an immunomodulator, given by
                injection for infections, burns, and the immune depression of age. And it is,
                chemically, still a <Em>complex</Em>: a heterogeneous mixture of peptides
                rather than one named molecule with one structure and one dose you can put
                on a certificate of analysis.
              </P>
              <P>
                The school did not leave it entirely uncharacterised. Over the following
                decades its programme proposed that the interesting activity in these tissue
                extracts distils down to very short peptides &mdash; and for the thymus line
                it named a dipeptide, <Em>Glu&ndash;Trp</Em> (marketed separately as thymogen),
                as a candidate active. But it matters that thymalin the product is not that
                dipeptide: it is the parent extract, sold as the extract, and the mechanistic
                story attached to it is the same sweeping <Em>bioregulator</Em> hypothesis
                the group applies to all its preparations &mdash; that short peptides enter
                the cell nucleus and tune gene expression directly. That idea is genuinely
                interesting and{" "}
                <Link href="/insights/distilled-to-three-letters" className={LINK}>
                  covered in full elsewhere on this site
                </Link>
                ; what matters for thymalin specifically is that its clinical reputation rests
                on one headline number.
              </P>
              <Callout label="The claim that has to carry the reputation">
                In a report titled <Em>&ldquo;Peptides of pineal gland and thymus prolong
                human life,&rdquo;</Em> the group followed{" "}
                <a href={REF.longevity} target="_blank" rel="noopener noreferrer" className={LINK}>
                  266 older people over six to eight years
                </a>
                . Thymalin, given as short courses in the first two to three years, was
                reported to lower mortality roughly two-fold versus controls; a subgroup
                given thymalin plus the pineal peptide every year for six years showed a
                figure near four-fold. Taken at face value, that is one of the largest
                longevity effects ever claimed for anything. The design is where the reading
                has to slow down.
              </Callout>
              <P>
                Read the study the way you would any other. It is open, not double-blind;
                its results come overwhelmingly from a single institute and its collaborators;
                the endpoint that produced the headline is all-cause mortality in a modest
                cohort followed with the assignment known. None of that makes the number
                false. It makes it <Em>unaudited</Em> &mdash; a large effect from one group,
                on a product that is itself a mixture, never reproduced at that scale by an
                independent lab under blinded conditions. That is exactly the profile a
                careful field files under &ldquo;interesting, unconfirmed,&rdquo; not under
                &ldquo;established.&rdquo;
              </P>
            </Section>

            <Section title="Thymosin α1: the same tissue, run down to one sequence">
              <P>
                Now the other route. In the West the thymus was worked on reductively. In
                1977 Allan Goldstein&rsquo;s group took a crude thymic preparation &mdash;
                <Em>thymosin fraction 5</Em>, a soup not unlike thymalin in spirit &mdash;
                and kept purifying until a single peptide fell out: <Em>thymosin α1</Em>, a
                28-amino-acid, N-terminally acetylated sequence that turns out to be the
                front end of a larger precursor protein, prothymosin α. It is fully defined:
                one sequence, one mass near 3,108 daltons, made now by chemical synthesis
                rather than extracted from tissue. A defined sequence identifies the active ingredient. Product quality depends on manufacturing and testing.
              </P>
              <Callout label="A footnote worth keeping">
                The very same fraction 5 is where{" "}
                <Link href="/hormones/thymosin-beta-4" className={LINK}>thymosin β4</Link> was
                found &mdash; the actin-sequestering repair peptide whose fragment is sold as
                TB-500. The &ldquo;thymosins&rdquo; are a naming accident of that shared
                source, not a family with a shared mechanism: α1 talks to the immune system,
                β4 rearranges the cytoskeleton. Same extract, different jobs.
              </Callout>
              <P>
                Laboratory studies have implicated Toll-like receptor signaling in some of
                thymosin α1&rsquo;s observed effects. The{" "}
                <a href={REF.lab} className={LINK}>dendritic-cell and animal experiments</a>{" "}
                establish pathway involvement under the conditions studied. Direct binding
                to TLR9 was outside what those experiments established.
              </P>
            </Section>

            <div id="thymosin-alpha-1-evidence" className="scroll-mt-24">
              <Section title="What happened in the phase 3 sepsis trial?">
                <P>
                  In the randomized, double-blind TESTS trial, investigators compared
                  thymosin α1 with placebo in adults with sepsis. The primary outcome
                  was death from any cause within 28 days. Among 1,089 adults in the
                  modified intention-to-treat analysis, the trial found no statistically
                  significant difference on that outcome.
                </P>
                <figure className="rounded-lg border border-ink/10 bg-panel/40 p-5">
                  <figcaption className="font-semibold">28-day all-cause mortality in TESTS</figcaption>
                  <dl className="mt-3 grid grid-cols-2 gap-4 text-sm">
                    <div><dt>Thymosin α1</dt><dd className="mt-1 text-2xl font-semibold">23.4%</dd><dd>127 of 542</dd></div>
                    <div><dt>Placebo</dt><dd className="mt-1 text-2xl font-semibold">24.1%</dd><dd>132 of 547</dd></div>
                  </dl>
                  <p className="mt-4 text-sm leading-6 text-secondary">
                    Corrected hazard ratio 0.97 (95% confidence interval 0.76–1.24). The
                    interval includes the possibility of lower or higher mortality with thymosin α1.
                  </p>
                  <p className="mt-2 text-sm">
                    <a href={REF.sepsis} className={LINK}>Published trial</a>{" · "}
                    <a href={REF.sepsisCorrection} className={LINK}>BMJ correction</a>
                  </p>
                </figure>
              </Section>
            </div>

            <Section title="Hepatitis B and regulatory status">
              <P>
                An older <a href={REF.hepatitisB} className={LINK}>randomized chronic hepatitis B trial</a>{" "}
                reported a delayed virologic response in one treatment group compared with
                its control group. That endpoint measured viral markers. Clinical outcomes
                such as cirrhosis and survival require separate evidence.
              </P>
              <P>
                The <a href={REF.fdaReview} className={LINK}>FDA’s 2024 review</a> describes
                Zadaxin authorization in Italy as an adjunct to influenza vaccination for
                immunocompromised people and registration in Indonesia for selected adults
                with chronic hepatitis B. The review reports no FDA-approved U.S. product
                containing thymosin α1. In its separate{" "}
                <a href={REF.fdaCompounding} className={LINK}>compounding safety listing</a>,
                FDA flags potential immunogenicity and difficulties characterizing the
                active ingredient and peptide-related impurities.
              </P>
            </Section>

            <Section title="What a defined molecule lets us ask">
              <P>
                Thymalin is a mixture of peptides extracted from calf thymus. Thymosin α1 is
                one defined peptide. Knowing its identity lets investigators compare
                experiments and test specific clinical claims. The next step is to read
                each claim alongside its population, comparator, and measured outcome.
              </P>
            </Section>

            {/* Cross-links */}
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/mechanism-is-not-proof" label="Mechanism Is Not Proof — from lab findings to human outcomes" />
                <CrossLink href="/hormones/thymosin-beta-4" label="Thymosin β4 — the other peptide pulled from fraction 5" />
                <CrossLink href="/insights/distilled-to-three-letters" label="Cartalax — the same school's boldest 'short peptide tunes genes' claim, in full" />
                <CrossLink href="/families/repair" label="Repair & regenerative — where the biology meets the most-hyped corner of the field" />
                <CrossLink href="/insights/the-complexity-ladder" label="The complexity ladder — how far you can shrink a peptide and keep a function" />
                <CrossLink href="/research?q=What%20independent%2C%20non-Khavinson-group%20randomised%20evidence%20exists%20that%20thymalin%20%28thymus%20polypeptide%20extract%29%20reduces%20mortality%20or%20restores%20immune%20function%20in%20humans%3F" label="Ask the research agent what independent thymalin evidence exists" />
              </ul>
            </div>

            <p className="rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              Educational reference on mechanism, summarized from public scientific
              literature and simplified in places. Not individualized medical advice or a prescription. Where a dose or regimen appears it is reported from its source as research literacy — so you can read the evidence yourself — not an instruction to dose. Thymosin α1 (thymalfasin/Zadaxin) is an
              approved drug in some countries and unapproved in others; thymalin is a thymic
              polypeptide extract used mainly in the former USSR and not approved as a drug in
              the US or EU. The longevity figures described here come from open, largely
              single-institute studies. Verify any claim against the linked primary sources.
            </p>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

/* ── Two routes: one thymic extract, stopped at a mixture (thymalin) vs run down to one 28-aa sequence (thymosin α1) ── */
function TwoRoutesDiagram() {
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-ink/10 bg-surface p-4">
      <svg
        viewBox="0 0 560 320"
        className="mx-auto w-full max-w-lg"
        role="img"
        aria-label="A crude thymic extract forks two ways. One route keeps it as thymalin, an uncharacterised polypeptide mixture with a broad bioregulator hypothesis. The other purifies it all the way to thymosin alpha-1, a single defined 28-amino-acid sequence that can be identified and studied across experiments."
      >
        {/* source extract */}
        <rect x="18" y="120" width="132" height="80" rx="14" fill="var(--surface-deep)" stroke="var(--color-ink)" strokeOpacity="0.12" />
        <text x="84" y="108" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.55" fontSize="12" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Thymic extract</text>
        {[
          [34, 138, 24], [80, 132, 34], [50, 158, 18], [96, 160, 26], [40, 176, 30], [78, 182, 20],
        ].map(([cx, cy, w], i) => (
          <rect key={i} x={cx} y={cy} width={w} height="8" rx="4" fill="color-mix(in srgb, var(--color-ink) 14%, transparent)" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="0.75" />
        ))}
        <text x="84" y="215" textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-mono, monospace)">calf thymus</text>

        {/* fork */}
        <path d="M 152 150 C 178 150 180 78 206 78" fill="none" stroke="var(--color-ink)" strokeOpacity="0.3" strokeWidth="2" />
        <path d="M 200 73 L 206 78 L 200 83" fill="none" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="2" />
        <path d="M 152 170 C 178 170 180 244 206 244" fill="none" stroke="var(--accent-rose)" strokeOpacity="0.4" strokeWidth="2" />
        <path d="M 200 239 L 206 244 L 200 249" fill="none" stroke="var(--accent-rose)" strokeOpacity="0.6" strokeWidth="2" />

        {/* top route: thymalin (stays a mixture) */}
        <rect x="208" y="42" width="336" height="74" rx="14" fill="color-mix(in srgb, var(--color-ink) 5%, transparent)" stroke="var(--color-ink)" strokeOpacity="0.18" strokeDasharray="4 4" />
        <text x="228" y="66" fill="var(--color-ink)" fillOpacity="0.7" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Thymalin</text>
        <text x="228" y="84" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">kept as the mixture · no single structure</text>
        <text x="228" y="100" fill="var(--color-ink)" fillOpacity="0.5" fontSize="10.5">mechanism: broad bioregulator hypothesis</text>
        <text x="524" y="58" textAnchor="end" fill="var(--color-ink)" fillOpacity="0.45" fontSize="9.5" fontFamily="var(--font-mono, monospace)" letterSpacing="0.06em">BLACK BOX</text>

        {/* bottom route: thymosin alpha1 (fully resolved) */}
        <rect x="208" y="208" width="336" height="86" rx="14" fill="color-mix(in srgb, var(--accent-rose) 10%, transparent)" stroke="var(--accent-rose)" strokeWidth="2" />
        <text x="228" y="232" fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">Thymosin α1</text>
        {Array.from({ length: 28 }).map((_, i) => (
          <rect key={i} x={228 + i * 10} y="242" width="7" height="12" rx="3" fill="var(--surface)" stroke="var(--accent-rose)" strokeOpacity="0.7" strokeWidth="1" />
        ))}
        <text x="228" y="284" fill="var(--accent-rose)" fillOpacity="0.9" fontSize="10.5" fontFamily="var(--font-mono, monospace)">28 residues · defined peptide</text>
        <text x="524" y="224" textAnchor="end" fill="var(--accent-rose)" fontSize="9.5" fontFamily="var(--font-mono, monospace)" letterSpacing="0.06em">WHITE BOX</text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-ink/40">
        Two research approaches to the thymus: a peptide mixture and a single defined peptide.
      </figcaption>
    </figure>
  );
}
