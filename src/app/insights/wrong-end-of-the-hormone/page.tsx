import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { GlossaryTip as Term } from "@/components/GlossaryTip";
import { AlsoOn, normalizeProse } from "@/components/insight";

const insight = getInsight("wrong-end-of-the-hormone")!;

export const metadata: Metadata = insightMetadata(insight, "Does KPV Help Libido? The Melanocortin Mix-Up Explained — Reference Guide");

const RECONNECT = "https://doi.org/10.1097/AOG.0000000000003500";
const LABEL = "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/210557s000lbl.pdf";

export default function Article() {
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
              <Link href="/families/melanocortins" className="text-accent-amber hover:text-ink">
                Melanocortins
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
            <Section title="The claim, stated fairly">
              <P>
                A question about KPV and sexual desire often starts with another drug’s label. Follow the name on the label back to the molecule the trial participants received.
              </P>
              <P>
                Step one: <Em>hypoactive sexual desire disorder</Em> &ndash; persistent, distressing
                loss of sexual desire not explained by another condition, a relationship, or a drug
                &ndash; has exactly one approved on-demand treatment, and it is a peptide.{" "}
                <Link href="/hormones/pt-141" className={LINK}>Bremelanotide</Link>, sold as
                Vyleesi, was approved in June 2019 for premenopausal women with acquired,
                generalised HSDD. Step two: bremelanotide is a <Term slug="melanocortin"><Em>melanocortin</Em></Term>, an analog of
                the pigment hormone{" "}
                <Link href="/hormones/alpha-msh" className={LINK}>&alpha;-MSH</Link>. Step three:{" "}
                <Link href="/hormones/kpv" className={LINK}>KPV</Link> is also a melanocortin, also
                derived from &alpha;-MSH, and its own catalog page will tell you so. Step four,
                unstated: molecules in the same family, from the same parent, do the same sort of
                thing.
              </P>
              <P>
                Step four transfers a clinical finding between molecules. Compare their sequences before you carry the result across.
              </P>
            </Section>

            <Section title="Thirteen residues, two messages">
              <P>
                α-MSH has thirteen residues. His-Phe-Arg-Trp occupies positions six through nine.
              </P>
              <P>
                The second message sits at the far end. Residues eleven to thirteen,
                Lys-Pro-Val, form KPV. You can check the sequence directly. None of the four central residues appears in that fragment. Sequence alone supplies neither a binding measurement nor an outcome in people.
              </P>
              <SequenceMap />
              <P>
                The <Link href="/insights/the-last-three-words" className={LINK}>KPV experiments</Link> ask about inflammation. The clinical trials below tested a different molecule.
              </P>
            </Section>

            <Section title="Where the desire story actually came from">
              <P>
                To see why the pharmacophore matters so much, follow the other fragment&rsquo;s
                history, because the HSDD drug was an accident. In the late 1980s Victor Hruby and
                Mac Hadley at the University of Arizona were trying to build a longer-lasting
                &alpha;-MSH for a sensible purpose: a tan without the sun, for people at risk of
                skin cancer. They kept the His-Phe-Arg-Trp core, swapped one residue for its mirror
                image to resist enzymes, and locked the middle of the peptide into a ring so it
                would hold its shape. The result, melanotan II, is essentially the pharmacophore
                and its scaffolding with everything else trimmed away &ndash; seven residues
                instead of thirteen, and the tail with KPV in it is gone entirely.
              </P>
              <P>
                Bremelanotide retains a modified central motif. The <a href={LABEL} className={LINK}>FDA label</a> describes activity at several melanocortin receptors. How that activity improves desire remains unknown.
              </P>
              <Callout label="The lineage in one sentence">
                Bremelanotide and melanotan II differ at the C-terminus. KPV is a separate three-residue fragment of α-MSH.
              </Callout>
            </Section>

            <Section title="The approved drug, bremelanotide">
              <P>
                The approval rests on two phase 3 trials,{" "}
                <a href={RECONNECT} className={LINK} target="_blank" rel="noopener noreferrer">
                  RECONNECT
                </a>
                , which together randomised about 1,250 premenopausal women with HSDD to
                bremelanotide 1.75&nbsp;mg or placebo, self-injected on demand at least 45 minutes
                before anticipated sex, for 24 weeks.
              </P>
              <Numbers />
              <P>
                Both co-primary endpoints were met, and both are small. On the desire domain of the
                Female Sexual Function Index, which runs from 1.2 to 6, the drug arm improved by
                roughly a third of a point more than placebo. On the distress item &ndash; how
                bothered you are by your low desire, scored 0 to 4 &ndash; the gap was about the
                same. The trials&rsquo; key secondary endpoint, the one the earlier HSDD drug
                flibanserin had been judged on, was the number of <Em>satisfying sexual
                events</Em> per month. Bremelanotide did not separate from placebo on it. The FDA
                had, before the trial, agreed that events were a poor measure for an on-demand drug
                &ndash; a woman decides when to inject &ndash; and accepted the desire and distress
                scores instead. That is a defensible regulatory position. It is also why the label
                describes a modest change in how women felt rather than a change in what happened.
              </P>
              <P>
                The other side of the ledger is not modest. Four in ten women on bremelanotide had
                nausea, against about one in a hundred on placebo, and roughly one in eight needed
                an anti-emetic. One in five flushed. Blood pressure rose by around six points
                systolic for a few hours after each dose, which is why the{" "}
                <a href={LABEL} className={LINK} target="_blank" rel="noopener noreferrer">label</a>{" "}
                caps use at one dose a day and eight a month and contraindicates the drug in
                uncontrolled hypertension. And in about one per cent of participants the pigment
                receptor did what the pigment receptor does: focal darkening of the face, gums, or
                breasts, more likely in darker skin and with more than eight doses a month, and not
                always reversible. The tanning peptide never entirely left the molecule.
              </P>
            </Section>

            <Section title="The record on KPV">
              <P>
                The <a href="https://pubmed.ncbi.nlm.nih.gov/18061177/" className={LINK}>KPV experiments</a> measured inflammatory signaling in cells and colitis in mice. Neither experiment measured sexual function. A missing endpoint leaves the question unanswered.
              </P>
              <Ledger />
              <P>
                Family descriptions group pigmentation, appetite and sexual function together. To check any one of those claims, find the molecule in the methods section and the outcome in the results.
              </P>
            </Section>

            <Section title="What&rsquo;s settled, and what isn&rsquo;t">
              <P>
                RECONNECT measured desire and distress in women given bremelanotide or placebo. The investigators reported a small benefit on those scales and no significant between-group difference in satisfying sexual events.
              </P>
              <P>
                KPV was absent from both arms. To make a claim about KPV and desire, you would need a study that administered KPV and measured desire.
              </P>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="wrong-end-of-the-hormone" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/kpv" label="KPV reference" />
                <CrossLink href="/hormones/pt-141" label="Bremelanotide (PT-141) reference" />
                <CrossLink href="/insights/the-last-three-words" label="What KPV actually does, and how" />
                <CrossLink href="/families/melanocortins" label="One family, five receptors, split jobs" />
                <CrossLink href="/hormones/alpha-msh" label="The parent hormone" />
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

const LINK = "text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">{title}</h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[15px] leading-7 text-ink/75">{normalizeProse(children)}</p>;
}

function Em({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

function Callout({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-l-2 border-accent-amber bg-accent-amber/[0.08] p-5">
      <div className="mb-1 font-mono text-[11px] uppercase tracking-wide text-accent-amber">{label}</div>
      <p className="text-[15px] leading-7 text-ink/80">{children}</p>
    </div>
  );
}

function CrossLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="crosslink group flex items-start gap-2 py-3 text-ink/75 transition-colors hover:text-accent sm:py-0">
        <span className="mt-0.5 text-ink/30 transition-colors group-hover:text-accent" aria-hidden>→</span>
        <span>{label}</span>
      </Link>
    </li>
  );
}

/* ── α-MSH: the receptor message in the middle, the anti-inflammatory tail at the end ── */
const RESIDUES = ["Ser", "Tyr", "Ser", "Met", "Glu", "His", "Phe", "Arg", "Trp", "Gly", "Lys", "Pro", "Val"];

function SequenceMap() {
  const W = 620, H = 230;
  const boxW = 40, gap = 4, x0 = 26, y0 = 78, boxH = 44;
  const xAt = (i: number) => x0 + i * (boxW + gap);
  const isCore = (i: number) => i >= 5 && i <= 8;
  const isTail = (i: number) => i >= 10;
  return (
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram smallestLabel={9}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-xl"
        role="img"
        aria-label="Alpha-MSH contains His-Phe-Arg-Trp at positions 6 to 9 and Lys-Pro-Val at positions 11 to 13."
      >
        <text x={x0} y={30} fill="var(--color-ink)" fontSize="13" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          α-MSH · 13 residues
        </text>
        {/* bracket: receptor message */}
        <path d={`M ${xAt(5)} 62 v -8 h ${4 * boxW + 3 * gap} v 8`} fill="none" stroke="var(--accent-amber)" strokeWidth="1.5" />
        <text x={xAt(5) + (4 * boxW + 3 * gap) / 2} y={46} textAnchor="middle" fill="var(--accent-amber)" fontSize="11" fontWeight="600">
          central motif · modified in bremelanotide
        </text>
        {/* bracket: tail */}
        <path d={`M ${xAt(10)} ${y0 + boxH + 10} v 8 h ${3 * boxW + 2 * gap} v -8`} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        <text x={xAt(10) + (3 * boxW + 2 * gap) / 2} y={y0 + boxH + 34} textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="600">
          KPV · tail fragment
        </text>
        {RESIDUES.map((r, i) => {
          const core = isCore(i), tail = isTail(i);
          const fill = core ? "var(--accent-amber)" : tail ? "var(--accent)" : "var(--color-ink)";
          const op = core || tail ? 0.9 : 0.08;
          const txt = core || tail ? "var(--surface)" : "var(--color-ink)";
          return (
            <g key={i} transform={`translate(${xAt(i)} ${y0})`}>
              <rect width={boxW} height={boxH} rx={8} fill={fill} fillOpacity={op} />
              <text x={boxW / 2} y={boxH / 2 + 4} textAnchor="middle" fill={txt} fillOpacity={core || tail ? 1 : 0.8} fontSize="12" fontWeight="600" fontFamily="var(--font-geist-mono), monospace">
                {r}
              </text>
              <text x={boxW / 2} y={-6} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.4" fontSize="9">
                {i + 1}
              </text>
            </g>
          );
        })}
        <text x={x0} y={H - 42} fill="var(--color-ink)" fillOpacity="0.6" fontSize="11">
          The central His-Phe-Arg-Trp sequence lies outside KPV.
        </text>
        <text x={x0} y={H - 24} fill="var(--color-ink)" fillOpacity="0.6" fontSize="11">
          The KPV study measured PepT1 uptake in cells.
        </text>
      </EssayDiagram>
      <figcaption className="figure-caption">
        Two fragments of one hormone, cut from opposite ends. Bremelanotide is a cyclised,
        seven-residue version of the middle; KPV is the last three residues on the right.
      </figcaption>
    </figure>
  );
}

/* ── RECONNECT, pooled, as reported ── */
function Numbers() {
  const rows: { measure: string; drug: string; placebo: string; note: string }[] = [
    { measure: "FSFI desire domain (1.2–6), change", drug: "≈ +0.3 to +0.4", placebo: "≈ +0.1 to +0.2", note: "co-primary · met" },
    { measure: "Distress about low desire (0–4), change", drug: "≈ −0.7", placebo: "≈ −0.4", note: "co-primary · met" },
    { measure: "Satisfying sexual events / month", drug: "no separation", placebo: "—", note: "key secondary · not met" },
    { measure: "Nausea", drug: "≈ 40%", placebo: "≈ 1%", note: "≈ 13% needed an anti-emetic" },
    { measure: "Flushing", drug: "≈ 20%", placebo: "≈ 0.3%", note: "" },
    { measure: "Focal hyperpigmentation", drug: "≈ 1%", placebo: "0%", note: "more with > 8 doses/month; not always reversible" },
    { measure: "Discontinued for adverse events", drug: "≈ 18%", placebo: "≈ 2%", note: "" },
  ];
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-ink/10 bg-surface">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="RECONNECT trial outcomes">
        <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-ink/50">
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">RECONNECT, 24 weeks</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">Bremelanotide</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">Placebo</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide"><span className="sr-only">Note</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.measure} className="border-b border-ink/[0.06] last:border-0">
              <td className="px-4 py-3 text-ink/80">{r.measure}</td>
              <td className="px-4 py-3 font-mono text-ink/80">{r.drug}</td>
              <td className="px-4 py-3 font-mono text-ink/60">{r.placebo}</td>
              <td className="px-4 py-3 text-xs text-ink/45">{r.note}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
      <figcaption className="px-4 py-3 text-xs text-ink/40">
        Rounded from the pooled phase-3 publication and the FDA label; the two trials differed
        slightly and are given here as ranges. Every efficacy row is a questionnaire score.
      </figcaption>
    </figure>
  );
}

/* ── What an HSDD claim needs vs what each molecule has ── */
function Ledger() {
  const rows: { need: string; brem: string; kpv: string }[] = [
    { need: "Contains the melanocortin pharmacophore", brem: "Yes — cyclised His-D-Phe-Arg-Trp core", kpv: "No — residues 11–13 only" },
    { need: "Receptor data", brem: "Multiple melanocortin receptors in the label", kpv: "Outside the label" },
    { need: "Human sexual-function data", brem: "Two phase 3 trials", kpv: "Absent from RECONNECT" },
    { need: "Regulatory indication", brem: "Vyleesi, HSDD, premenopausal women, 2019", kpv: "None" },
    { need: "Measured outcomes", brem: "Desire and distress scores", kpv: "Inflammatory signals in cell and mouse studies" },
  ];
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-ink/10 bg-surface">
      <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label="Evidence comparison">
        <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-ink/10 text-ink/50">
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">An HSDD claim needs</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide text-accent-amber">Bremelanotide</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide text-accent">KPV</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.need} className="border-b border-ink/[0.06] last:border-0 align-top">
              <td className="px-4 py-3 text-ink/80">{r.need}</td>
              <td className="px-4 py-3 text-ink/60">{r.brem}</td>
              <td className="px-4 py-3 text-ink/60">{r.kpv}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
      <figcaption className="px-4 py-3 text-xs text-ink/40">
        Same parent hormone, opposite ends, no overlap on any row that matters for desire.
      </figcaption>
    </figure>
  );
}
