import { EssayAnchor } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink, Term } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("what-you-can-actually-get")!;

// Visible FAQ === FAQPage schema (same text), for long-tail query capture.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Why isn't every catalogued peptide actually available?",
    a: "A compound can be well characterised in the literature yet not synthesised at research grade, finished, or in stock anywhere. Being catalogued describes what is known about a molecule; availability describes whether you can obtain it right now, in a form you can trust — two different maps.",
  },
  {
    q: "What does research-grade availability mean here?",
    a: "That a molecule is currently stocked in finished, lyophilised form by a source meeting a fixed sourcing standard: a lot-specific certificate of analysis, primary literature cited on the page, and research-use-only framing. A listing is verified, never paid for.",
  },
  {
    q: "Did the FDA approve BPC-157, KPV, TB-500, MOTS-c, epitalon or semax for compounding in July 2026?",
    a: "No. On 23–24 July 2026 the Pharmacy Compounding Advisory Committee voted, by narrow margins and against the recommendation of FDA review staff, to recommend adding those six peptides to the 503A bulk-substances list; a seventh, emideltide, was rejected. The committee advises; the agency decides through notice-and-comment rulemaking, which has not begun to conclude. All six had been in Category 2 of the FDA's interim policy since 2023 and were removed in April 2026, when their nominations were withdrawn. Removal was not permission: none is on the 503A list, so none may be compounded until a rule says otherwise. Nothing on the availability layer changed because of the vote.",
  },
  {
    q: "How often does peptide availability change?",
    a: "Constantly. Unlike a sequence or a receptor, reachability moves — candidates cross from clinical trials into research-grade supply, and manufacturing consolidates. That is why availability is tracked as living data rather than stated once.",
  },
];

export const metadata: Metadata = {
  title: "Cataloged vs. reachable: which research peptides you can actually source",
  description:
    "Every catalogue lists what peptides exist. Here's what's actually reachable at research grade now, what the July 2026 FDA compounding vote did and didn't change, and why availability, not identity, is the real bottleneck.",
  alternates: { canonical: "/insights/what-you-can-actually-get" },
  openGraph: { title: `${insight.title} · Peptide Hormone`, description: insight.dek },
};

export default function Article() {
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-ink/45">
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
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="The field you can read, and the field you can reach">
              <P>
                A good reference is exhaustive about identity. It will give you a
                peptide&rsquo;s sequence, its receptor, the <Term slug="second-messenger">second messenger</Term> it trips, the
                half-life the native form is stuck with and the trick an analog uses to
                escape it. That is the field you can <Em>read</Em>. It is complete, it is
                stable, and — this is the quiet part — it is the same today as it was last
                quarter.
              </P>
              <P>
                The field you can <Em>reach</Em> is a different map, and almost nobody
                publishes it. Of everything in a catalog, only a fraction is actually
                obtainable at research grade right now, in a form you&rsquo;d trust, from a
                seller who can tell you where it came from. That fraction is the operative
                one — it&rsquo;s the difference between reading about a molecule and being
                able to work with it — and it&rsquo;s the one the neutral references leave
                blank.
              </P>
            </Section>

            <Section title="Availability is a filter, not a footnote">
              <P>
                Think of it as a funnel. Everything in the literature sits at the top. Each
                step down removes what you can&rsquo;t actually act on — until what&rsquo;s
                left is the short list you could hold in a vial this month.
              </P>
              <ReachableFunnel />
              <P>
                Nothing about that narrowing is a knock on the molecules that don&rsquo;t
                make it through. A compound can be brilliant on paper and simply not be
                synthesized at scale yet — that&rsquo;s the frontier working exactly as it
                should. The point is that the last tier is <Em>information</Em>, and it&rsquo;s
                information no spec sheet carries.
              </P>
            </Section>

            <Section title="And unlike a sequence, it moves">
              <P>
                A receptor doesn&rsquo;t change. Reachability does — constantly. A candidate
                that lived only in{" "}
                <a
                  href="https://clinicaltrials.gov/"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  clinical-trial data
                </a>{" "}
                crosses over into research-grade powder. A supply line consolidates and a form
                that was scarce becomes routine. This is the same consolidation the{" "}
                <Link href="/insights/where-the-powder-comes-from" className={LINK}>
                  supply chain
                </Link>{" "}
                is going through as it professionalizes under{" "}
                <a
                  href="https://www.morganlewis.com/pubs/2026/02/navigating-chinas-new-2026-implementing-regulations-of-the-drug-administration-law"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  China&rsquo;s 2026 drug-law reforms
                </a>{" "}
                — and the community running protocols
                has always{" "}
                <Link href="/insights/early-adopters-catalog" className={LINK}>
                  felt those shifts first
                </Link>
                .
              </P>
              <P>
                Which is why availability reads like a frontier dispatch rather than a price
                tag. Watching what&rsquo;s newly reachable tells you where the field&rsquo;s
                manufacturing edge actually is this month — which is often a step ahead of
                where the reviews have caught up to.
              </P>
            </Section>

            <Section title="What a vote moves, and what it doesn&rsquo;t">
              <P>
                Reachability usually moves quietly, one supplier at a time. In July 2026 it
                moved in public. Over two days the FDA&rsquo;s Pharmacy Compounding Advisory
                Committee considered seven nominated peptides for the 503A bulk-substances
                list &ndash; the list that would let a licensed pharmacy compound a molecule
                under prescription &ndash; and recommended six of them (
                <a
                  href="https://www.ajmc.com/view/fda-panel-backs-6-peptides-for-compounding"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  AJMC
                </a>
                ). All seven had spent 2023 to early 2026 in Category 2 of the agency&rsquo;s
                interim policy, the tier for substances it says may present significant
                safety risks. They left it in April 2026, when the nominations were
                withdrawn, and the agency brought them to the committee on its own
                initiative (
                <a
                  href="https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  FDA
                </a>
                ). Leaving Category 2 did not put any of them on the list. The
                agency&rsquo;s own reviewers opposed every one, on the same grounds each
                time: the studies were short, small, and could not establish safety or
                effectiveness.
              </P>
              <VoteTable />
              <P>
                Read the table from right to left and the point makes itself. Every row
                still carries the status it had the morning of the vote. A recommendation
                from an advisory committee starts a rulemaking; it does not finish one, and
                the agency is not bound by it. Until notice-and-comment rulemaking concludes
                &ndash; a process measured in a year or more &ndash; a substance that is
                not on the 503A list still may not lawfully be compounded, whatever
                category it used to sit in. For the one molecule with the most to gain, the
                human evidence in the room was{" "}
                <Link href="/insights/the-trial-that-hasnt-reported" className={LINK}>
                  thirty uncontrolled patients
                </Link>
                .
              </P>
              <Callout label="Why this belongs in an availability essay">
                A vote is exactly the kind of event that gets reported as a change in what
                you can get. It is not one. It is a change in what <Em>might</Em> be
                reachable through a different channel in 2027 or 2028, and the gap between
                those two sentences is the whole reason reachability has to be published as
                dated data rather than remembered as news.
              </Callout>
            </Section>

            <Section title="How a reference publishes this without becoming a store">
              <P>
                The obvious objection: the moment a reference tells you where to buy, hasn&rsquo;t
                it stopped being a reference? Only if the buying decides the writing. Keep those
                two apart and availability becomes just another honest data field. Three rules
                hold the line:
              </P>
              <Bullets
                items={[
                  [
                    "Listed is earned, not paid",
                    "a compound appears in the availability layer only when it clears a fixed sourcing standard — a lot-specific COA, primary literature cited on the page, sold research-use-only. Payment can buy a link; it can't buy a listing",
                  ],
                  [
                    "Absence claims nothing",
                    "not being listed means \"not currently stocked to the standard,\" never \"inferior.\" The layer only ever makes a positive statement, so it can't be used to bury a rival",
                  ],
                  [
                    "The wall is real",
                    "the commercial layer lives in its own module and the monographs can't import it. No mechanism, fact, or evidence grade can be bent by who's selling what",
                  ],
                ]}
              />
              <P>
                Do that, and the disclosure isn&rsquo;t a confession — it&rsquo;s the feature.
                Every link is marked, the one sourcing relationship is named on the{" "}
                <Link href="/methodology" className={LINK}>methodology page</Link>, and the
                reader gets the one fact the rest of the internet makes them go digging for.
              </P>
            </Section>

            <Callout label="The real insight">
              The highest-value fact on a reference page usually isn&rsquo;t another spec —
              it&rsquo;s whether you can act on the ones already there. Identity is settled and
              everywhere. <Em>Reachability</Em> is scarce, it moves, and serving it — verified,
              disclosed, walled off from the writing — is how a reference earns its place at the
              exact moment a reader has stopped reading and started deciding.
            </Callout>

            <div className="rounded-2xl border border-accent/25 bg-accent/[0.05] p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold">See what&rsquo;s reachable now</h3>
              <p className="mt-2 text-[15px] leading-7 text-ink/70">
                The current availability layer — every compound verified against the sourcing
                standard before it earns a listing.
              </p>
              <Link
                href="/available"
                className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/15"
              >
                Open the availability index <span aria-hidden>→</span>
              </Link>
            </div>

            {/* FAQ — mirrors the FAQPage schema for long-tail query capture */}
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Common questions</h2>
              <div className="mt-5 space-y-4">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                    <h3 className="font-display text-base font-semibold text-ink">{f.q}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Cross-links */}
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/how-peptide-compounding-rules-work" label="How the compounding rules work — the four gates" />
                <CrossLink href="/insights/the-trial-that-hasnt-reported" label="The trial that hasn&rsquo;t reported — BPC-157&rsquo;s human record" />
                <CrossLink href="/insights/the-complexity-ladder" label="Where trust starts to mean something" />
                <CrossLink href="/insights/where-the-powder-comes-from" label="Where the powder comes from" />
                <CrossLink href="/insights/early-adopters-catalog" label="The community found it first" />
                <CrossLink href="/insights/the-door-swings-both-ways" label="The door swings both ways — the 2026 availability shift" />
                <CrossLink href="/methodology" label="Methodology & standards" />
                <CrossLink href="/insights/the-clock-under-the-list" label="The clock under the list — reading seller-list timing claims" />
                <CrossLink href="/catalog" label="Browse the full catalog" />
              </ul>
            </div>

            <p className="rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              Educational and strategic reference on peptide availability and sourcing. The
              availability layer contains disclosed affiliate links to the network&rsquo;s
              research-use-only sources; it does not influence any monograph, mechanism, or evidence grade. Not
              medical advice and not an endorsement to obtain or use any compound — regulatory
              status varies by jurisdiction and by whether a compound is handled as an approved
              drug or a research reagent.
            </p>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

/* ── From the whole literature down to what you can hold this month ── */
function ReachableFunnel() {
  const tiers = [
    { label: "In the literature", w: 520, color: "var(--color-ink)", fillOp: 0.06, strokeOp: 0.18, textOp: 0.55 },
    { label: "Synthesized at research grade", w: 404, color: "var(--accent-blue)", fillOp: 0.12, strokeOp: 0.4, textOp: 0.85 },
    { label: "Finished & COA-verified", w: 288, color: "var(--accent)", fillOp: 0.14, strokeOp: 0.45, textOp: 0.9 },
    { label: "Reachable this month", w: 176, color: "var(--accent-teal)", fillOp: 0.18, strokeOp: 0.55, textOp: 1 },
  ];
  const W = 600;
  const cx = W / 2;
  const barH = 46;
  const gap = 11;
  const y0 = 14;

  return (
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram smallestLabel={14}
        viewBox={`0 0 ${W} ${y0 * 2 + tiers.length * barH + (tiers.length - 1) * gap}`}
        className="w-full"
        role="img"
        aria-label="A funnel narrowing from everything in the literature, to what's synthesized at research grade, to what's finished and COA-verified, down to the short list reachable this month"
      >
        {tiers.map((t, i) => {
          const y = y0 + i * (barH + gap);
          const x = cx - t.w / 2;
          return (
            <g key={t.label}>
              <rect
                x={x}
                y={y}
                width={t.w}
                height={barH}
                rx={10}
                fill={t.color}
                fillOpacity={t.fillOp}
                stroke={t.color}
                strokeOpacity={t.strokeOp}
                strokeWidth={1.5}
              />
              <text
                x={cx}
                y={y + barH / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fill={t.color}
                fillOpacity={t.textOp}
                fontSize="14"
                fontWeight="600"
                fontFamily="var(--font-space-grotesk), sans-serif"
              >
                {t.label}
              </text>
            </g>
          );
        })}
      </EssayDiagram>
      <figcaption className="figure-caption">
        Identity is the whole top of the funnel. Availability is only the bottom — and it&rsquo;s
        the tier you actually act on.
      </figcaption>
    </figure>
  );
}

/* ── July 2026 PCAC vote: status before, tally, status after ────────────────
   Six catalog molecules were recommended for the 503A list; the right-hand
   column is identical to the left because an advisory vote changes nothing
   until rulemaking completes. That sameness is the figure.                     */
const VOTES: { slug: string; name: string; before: string; tally: string }[] = [
  { slug: "bpc-157", name: "BPC-157", before: "Not on 503A list", tally: "8–6, 1 abstain" },
  { slug: "kpv", name: "KPV", before: "Not on 503A list", tally: "8–6, 1 abstain" },
  { slug: "tb-500", name: "TB-500", before: "Not on 503A list", tally: "8–6, 1 abstain" },
  { slug: "mots-c", name: "MOTS-c", before: "Not on 503A list", tally: "7–5, 2 abstain" },
  { slug: "epitalon", name: "Epitalon", before: "Not on 503A list", tally: "7–4, 1 abstain" },
  { slug: "semax", name: "Semax", before: "Not on 503A list", tally: "8–5, 1 abstain" },
];

function VoteTable() {
  return (
    <figure className="my-2 overflow-x-auto reference-card bg-surface p-4">
      <table className="w-full min-w-[32rem] text-left text-[14px] leading-6">
        <thead className="font-mono text-[11px] uppercase tracking-wide text-ink/45">
          <tr>
            <th scope="col" className="pb-3 pr-4 font-medium">Molecule</th>
            <th scope="col" className="pb-3 pr-4 font-medium">Status before</th>
            <th scope="col" className="pb-3 pr-4 font-medium">Committee vote</th>
            <th scope="col" className="pb-3 pr-4 font-medium">FDA staff</th>
            <th scope="col" className="pb-3 font-medium">Status today</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink/[0.06]">
          {VOTES.map((v) => (
            <tr key={v.slug}>
              <td className="py-2.5 pr-4 font-semibold text-ink">
                <Link href={`/hormones/${v.slug}`} className="hover:text-accent">{v.name}</Link>
              </td>
              <td className="py-2.5 pr-4 text-ink/70">{v.before}</td>
              <td className="py-2.5 pr-4 font-mono text-[13px] text-accent-teal">Recommend · {v.tally}</td>
              <td className="py-2.5 pr-4 text-accent-amber">Opposed</td>
              <td className="py-2.5 text-ink/70">{v.before}</td>
            </tr>
          ))}
          <tr>
            <td className="py-2.5 pr-4 font-semibold text-ink/50">Emideltide</td>
            <td className="py-2.5 pr-4 text-ink/50">Not on 503A list</td>
            <td className="py-2.5 pr-4 font-mono text-[13px] text-ink/50">Reject · 7–6, 1 abstain</td>
            <td className="py-2.5 pr-4 text-accent-amber">Opposed</td>
            <td className="py-2.5 text-ink/50">Not on 503A list</td>
          </tr>
        </tbody>
      </table>
      <figcaption className="mt-3 text-center text-xs text-ink/40">
        Pharmacy Compounding Advisory Committee, 23&ndash;24 July 2026; tallies from the
        webcast as recorded by{" "}
        <a
          href="https://www.mcdermottlaw.com/insights/bulk-list-bound-pcac-backs-majority-of-peptides-in-two-day-public-meeting/"
          className={LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          McDermott Will &amp; Emery
        </a>
        , as FDA had not posted summary minutes at review. The last column equals the
        second because the vote is advisory; it stays that way until rulemaking ends.
      </figcaption>
    </figure>
  );
}
