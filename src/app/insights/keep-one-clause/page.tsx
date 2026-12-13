import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink, FaqSection, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("keep-one-clause")!;

export const metadata: Metadata = insightMetadata(insight, "Peptide Fragment Engineering: Cutting a Hormone to One Job");

// External primary sources (reused anchors) — named inline so the grade stays checkable.
const REF = {
  neer: "https://pubmed.ncbi.nlm.nih.gov/11346808/", // Neer et al. 2001, NEJM — teriparatide, PTH(1-34), a fragment that became a drug
  brines: "https://pubmed.ncbi.nlm.nih.gov/18676614/", // Brines et al. 2008, PNAS — the 11-mer helix-B peptide (ARA-290), a clean split
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What is peptide fragment engineering?",
    a: "It is a drug-design strategy: take a hormone that does several things at once, and cut it down to the short fragment that carries just the one activity you want — then armor that fragment against the enzymes that would destroy it. The goal is a molecule that does one of the parent hormone's jobs without the others. It works because a receptor often reads only a small patch of a hormone's surface, so a fragment can engage one receptor while losing affinity for the rest.",
  },
  {
    q: "Does cutting a hormone to one fragment actually give you just one effect?",
    a: "A sequence comparison shows which residues were removed. To establish loss of a biological effect you need an assay for that effect, a comparator and an observation period.",
  },
  {
    q: "Which real drugs are hormone fragments?",
    a: "Several. Teriparatide is PTH(1-34), the active N-terminal fragment of parathyroid hormone, and it became the first bone-building osteoporosis drug. Tesamorelin and sermorelin are fragments of growth-hormone-releasing hormone. Cosyntropin, used in the ACTH stimulation test, is ACTH(1-24). Fragment engineering is behind approved medicine, not just research peptides.",
  },
  {
    q: "Why do some fragment peptides fail?",
    a: "The mouse findings for AOD-9604 did not translate into sufficient weight loss in the human obesity program.",
  },
  {
    q: "How should I read a claim that a peptide has 'none of the side effects'?",
    a: "Ask which adverse events investigators tracked, in whom and for how long. A change in sequence alone establishes neither safety nor benefit.",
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
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="Hormones say several things at once">
              <P>
                A hormone is rarely a single instruction. Growth hormone grows tissue,
                raises IGF-1, pushes glucose up, and mobilizes fat. α-MSH colors the skin,
                curbs the appetite, and calms inflammation. Erythropoietin builds red cells
                and protects injured tissue. ACTH drives cortisol and is, separately,
                neuroactive. One molecule, several clauses — and most of the time you only
                want one of them. The side effects of a hormone drug are usually just its
                other clauses, firing when you didn&rsquo;t ask.
              </P>
              <P>
                One way to separate the effects is to test a shorter fragment. Removing residues is straightforward. Finding out what the shorter sequence still does takes another experiment.
              </P>
            </Section>

            <Section title="Why a fragment can work">
              <P>
                The design rests on a fact about receptors: they often read only a small
                patch of a hormone&rsquo;s surface, not the whole molecule. The active face
                that triggers one receptor can be a handful of residues, and the parts that
                engage the hormone&rsquo;s <Em>other</Em> receptors can sit elsewhere on the
                chain. Cut out the active patch and you have a fragment that still speaks to
                one receptor while having lost its grip on the others — one clause, kept.
              </P>
              <P>
                There is a second, mechanical step. A naked fragment is usually destroyed in
                minutes, so the practical version of the trick adds a protecting group — a
                cap, a resistant residue, a tail the body&rsquo;s peptidases cannot cleave.
                The engineered result is a short, durable peptide that does one of the
                parent&rsquo;s jobs. That is the whole recipe: find the clause, cut it out,
                armor it. The interesting question is always what happens next.
              </P>
            </Section>

            <Section title="Fragments that became drugs">
              <P>
                Done well, the playbook produces real medicine. The clearest case is{" "}
                <Link href="/insights/teriparatide-backwards" className={LINK}>teriparatide</Link>,
                which is simply PTH(1-34) — the active N-terminal fragment of parathyroid
                hormone, the part that fires the receptor — and which became the first drug
                that <Em>builds</Em> bone rather than merely slowing its loss (
                <a href={REF.neer} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Neer et&nbsp;al., NEJM, 2001
                </a>
                ). The{" "}
                <Link href="/insights/two-ways-to-ask-for-growth" className={LINK}>
                  growth-hormone-releasing hormone
                </Link>{" "}
                drugs tesamorelin and sermorelin are fragments of GRF, kept to its first 29
                residues. And cosyntropin, the synthetic ACTH(1-24) used in the{" "}
                <Link href="/insights/the-chain-of-command" className={LINK}>
                  adrenal stimulation test
                </Link>
                , is a fragment repurposed as a diagnostic.
              </P>
              <P>
                These are not research-peptide curiosities; they are approved, routine tools
                of endocrinology. The lesson they carry is that fragment engineering is a
                legitimate and productive strategy — when the kept clause is both real and
                clinically useful, cutting the hormone down to it is exactly the right thing
                to do.
              </P>
            </Section>

            <Section title="When the clause is real but unproven — or empty">
              <P>
                The same design, applied to the research-peptide frontier, fans out into very
                different verdicts, and reading which is which is the whole skill.{" "}
                <Link href="/insights/the-last-three-words" className={LINK}>KPV</Link>, the
                last three residues of α-MSH, keeps the hormone&rsquo;s anti-inflammatory
                clause and drops its pigment and appetite ones — a genuine, if still
                lightly-evidenced, retained activity.{" "}
                <Link href="/insights/epo-without-the-blood" className={LINK}>ARA-290</Link>,
                an 11-residue peptide derived from erythropoietin, was studied for tissue protection (
                <a href={REF.brines} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Brines et&nbsp;al., PNAS, 2008
                </a>
                ).{" "}
                <Link href="/insights/written-for-the-brain" className={LINK}>Semax</Link>
                {" "}derives from ACTH(4–10). The rat experiment measured proteins in the hippocampus.
              </P>
              <P>
                And then the cautionary one.{" "}
                <Link href="/insights/the-half-that-did-nothing" className={LINK}>AOD-9604</Link>,
                a fragment derived from growth hormone, altered fat metabolism in <a href="https://pubmed.ncbi.nlm.nih.gov/11713213/" className={LINK}>mice</a>. A <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/" className={LINK}>review of the obesity program</a> reports insufficient efficacy after 24 weeks in people.
              </P>
              <OutcomeSpectrum />
            </Section>

            <Section title="The split’s guarantees, and its limits">
              <P>
                Ask which measurement would detect a retained effect. For an EPO derivative, a hematocrit measurement concerns red cells. It tells you little about nerve function. For a growth hormone fragment, body weight and circulating IGF-1 answer separate questions.
              </P>
              <P>
                A claim of zero side effects needs an observation window and a list of events investigators looked for. A missing measurement gives you no event rate.
              </P>
              <Callout label="The rule of the fragment">
                A fragment drug is only as good as its kept clause tested in people. The design
                reliably removes what you don&rsquo;t want; it does not promise that what you
                kept works. Judge these molecules on the retained effect&rsquo;s evidence, never
                on the elegance of the subtraction — teriparatide and AOD-9604 are the same
                move with opposite endings.
              </Callout>
            </Section>

            <Section title="The endpoint follows the fragment">
              <P>
                For teriparatide the clinical question included fractures. For AOD-9604 it was weight loss over months. Each outcome required its own comparison.
              </P>
              <Bullets
                items={[
                  ["Hormones are pleiotropic; side effects are the other clauses", "GH, α-MSH, EPO and ACTH each do several things. Fragment engineering cuts the molecule to the one activity you want and discards the rest."],
                  ["Receptors read short motifs, so fragments work", "The active face is often a small patch; a fragment can engage one receptor while losing the others. Add a peptidase-resistant cap and you have a candidate."],
                  ["The playbook produces real drugs", "Teriparatide is PTH(1-34); tesamorelin and sermorelin are GRF fragments; cosyntropin is ACTH(1-24). Approved medicine, not just research peptides."],
                  ["AOD-9604", "The mouse experiment and the human weight trial measured different effects."],
                  ["What was measured?", "Check the marker, the species and how long the investigators followed it."],
                ]}
              />
            </Section>

            {/* Cross-links */}
            <FaqSection faqs={FAQS} />

            <AlsoOn essay="keep-one-clause" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/the-last-three-words" label="The last three words — KPV, α-MSH's anti-inflammatory clause" />
                <CrossLink href="/insights/epo-without-the-blood" label="EPO without the blood — ARA-290, a clean split" />
                <CrossLink href="/insights/the-half-that-did-nothing" label="The half that did nothing — AOD-9604, the empty clause" />
                <CrossLink href="/insights/written-for-the-brain" label="Written for the brain — semax, ACTH's neuroactive fragment" />
                <CrossLink href="/insights/teriparatide-backwards" label="Teriparatide, backwards — PTH(1-34), a fragment that became a drug" />
                <CrossLink href="/families/melanocortins" label="The melanocortins family (POMC's many clauses)" />
                <CrossLink href="/insights/the-active-site-sold-as-the-whole" label="The active site, sold as the whole — TB-500 vs thymosin β4" />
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

/* ── One design, a spectrum of verdicts: did the kept clause deliver in humans? ── */
function OutcomeSpectrum() {
  const W = 700;
  const H = 230;
  const X0 = 70;
  const X1 = 630;
  const axisY = 150;

  // position 0 (empty) → 1 (approved drug)
  const items: { t: number; name: string; sub: string; tone: "good" | "mid" | "bad" }[] = [
    { t: 0.06, name: "AOD-9604", sub: "insufficient weight loss", tone: "bad" },
    { t: 0.42, name: "ARA-290", sub: "pilot data", tone: "mid" },
    { t: 0.58, name: "semax", sub: "registered abroad, thin", tone: "mid" },
    { t: 0.74, name: "KPV", sub: "real but lightly evidenced", tone: "mid" },
    { t: 0.97, name: "teriparatide", sub: "approved drug", tone: "good" },
  ];
  const px = (t: number) => X0 + t * (X1 - X0);
  const color = (tone: string) =>
    tone === "good" ? "var(--accent-amber)" : tone === "bad" ? "var(--color-ink)" : "var(--accent-amber)";

  return (
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram smallestLabel={8.5}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-2xl"
        role="img"
        aria-label="A spectrum line for fragment peptides, from 'kept clause is empty in humans' on the left to 'approved drug' on the right. AOD-9604 sits at the far left (insufficient weight loss); ARA-290, semax and KPV sit in the middle (mechanism real, clinical evidence thin or unproven); teriparatide sits at the far right as an approved drug. All used the same fragment-engineering design."
      >
        <text x={W / 2} y={24} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.55} fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          One design, a spectrum of verdicts
        </text>
        <text x={W / 2} y={42} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.4} fontSize="10.5">
          does the kept clause deliver in humans?
        </text>

        {/* axis */}
        <line x1={X0} y1={axisY} x2={X1} y2={axisY} stroke="var(--color-ink)" strokeOpacity={0.2} strokeWidth={2} />
        <text x={X0} y={axisY + 40} textAnchor="start" fill="var(--color-ink)" fillOpacity={0.45} fontSize="9.5">empty clause</text>
        <text x={X1} y={axisY + 40} textAnchor="end" fill="var(--accent-amber)" fillOpacity={0.9} fontSize="9.5" fontWeight="600">approved drug</text>

        {items.map((it, i) => {
          const up = i % 2 === 0;
          const ly = up ? axisY - 20 : axisY + 20;
          const ty = up ? axisY - 40 : axisY + 54;
          return (
            <g key={it.name}>
              <line x1={px(it.t)} y1={axisY} x2={px(it.t)} y2={ly} stroke="var(--color-ink)" strokeOpacity={0.22} strokeWidth={1} />
              <circle cx={px(it.t)} cy={axisY} r={5.5} fill={color(it.tone)} fillOpacity={it.tone === "bad" ? 0.4 : 0.85} stroke={color(it.tone)} strokeOpacity={0.8} strokeWidth={1.2} />
              <text x={px(it.t)} y={ty - 11} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.85} fontSize="11" fontWeight="700" fontFamily="var(--font-space-grotesk), sans-serif">{it.name}</text>
              <text x={px(it.t)} y={ty + 1} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.5} fontSize="8.5">{it.sub}</text>
            </g>
          );
        })}
      </EssayDiagram>
      <figcaption className="figure-caption">
        The same &ldquo;keep one clause&rdquo; cut spans from teriparatide, an approved drug, to
        AOD-9604, whose obesity program stopped after insufficient efficacy.
      </figcaption>
    </figure>
  );
}
