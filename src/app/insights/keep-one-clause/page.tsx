import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, FaqSection, AlsoOn } from "@/components/insight";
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
    a: "Researchers take a shorter stretch of a hormone and test which activities remain. For sermorelin the first 29 residues of GHRH still elicit growth hormone release. Other effects need their own tests.",
  },
  {
    q: "Does cutting a hormone to one fragment actually give you just one effect?",
    a: "A sequence comparison shows which residues were removed. To establish loss of a biological effect you need an assay for that effect, a comparator and an observation period.",
  },
  {
    q: "Which real drugs are hormone fragments?",
    a: "Sermorelin corresponds to GHRH(1–29), teriparatide to PTH(1–34) and cosyntropin to ACTH(1–24). Tesamorelin keeps all 44 GHRH residues and modifies the first one.",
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
            <Section title="The cut comes after arginine 29">
              <P>Count to the twenty-ninth amino acid in human growth hormone-releasing hormone. You reach arginine. Fifteen residues still lie ahead, but the chain ending here, with an amide at its tip, already carries enough of the message to make pituitary cells release growth hormone.</P>
              <P>That shorter chain is <Link href="/hormones/sermorelin" className={LINK}>sermorelin</Link>. In their <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/18031173/">1999 clinical review in BioDrugs</a>, A. Prakash and K. L. Goa described a rapid hormone response after intravenous administration. The evidence for sustained growth in children was more limited. The two observations belonged to different Geref products.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Two FDA approvals under the Geref name</caption>
                  <thead><tr><th scope="col" className="p-2">Approval</th><th scope="col" className="p-2">What clinicians assessed</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">December 28, 1990 · NDA 19-863</th><td className="p-2">Pituitary GH reserve after a diagnostic challenge.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">September 26, 1997 · NDA 20-443</th><td className="p-2">Growth in children with growth failure due to idiopathic GH deficiency.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>In July 2008, EMD Serono wrote to FDA about discontinuing the diagnostic ampule. In December it wrote about the treatment vials. Withdrawal of both approvals took effect June 18, 2009. The <a className={LINK} href="https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm">March 2013 Federal Register determination</a> answers a narrower question. Neither product left the market for reasons of safety or effectiveness.</P>
              <Callout label="Follow the chain past residue 29">With <Link href="/hormones/tesamorelin" className={LINK}>tesamorelin</Link> you reach leucine 44. The change is at the other end. The <a className={LINK} href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf">Egrifta WR label, section 11</a> describes a six-carbon group attached to the first residue. The <Link href="/insights/two-ways-to-ask-for-growth" className={LINK}>two GHRH designs</Link> act on the same receptor.</Callout>
            </Section>

            <Section title="An X-ray tested another fragment">
              <P>In 2001, Robert Neer and colleagues enrolled 1,637 postmenopausal women with prior vertebral fractures in a <a className={LINK} href={REF.neer}>randomized trial of PTH(1–34)</a>. They took spinal radiographs. Those pictures let the investigators count new vertebral fractures after treatment with <Link href="/insights/teriparatide-backwards" className={LINK}>teriparatide</Link>. Over a median of 21 months, new vertebral fractures appeared in 14% of women on placebo and 5% of those in the 20-microgram group.</P>
              <P>For cosyntropin, ACTH(1–24), provoking a response is precisely the point. The <Link href="/insights/the-chain-of-command" className={LINK}>adrenal stimulation test</Link> measures cortisol after the challenge.</P>
            </Section>
            <Section title="Shorter chains leave other effects untested">
              <P>Now make the cut from the other end. Keep the final three residues of the thirteen in <Link href="/hormones/alpha-msh" className={LINK}>α-MSH</Link> and you have <Link href="/insights/the-last-three-words" className={LINK}>KPV</Link>. An inflammatory assay tests one activity. You need separate measurements to learn what happened to pigmentation and appetite.</P>
              <P>In a separate preclinical program, researchers tested{" "}
                <Link href="/insights/epo-without-the-blood" className={LINK}>ARA-290</Link>,
                an 11-residue peptide derived from erythropoietin, for tissue protection (
                <a href={REF.brines} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Brines et&nbsp;al., PNAS, 2008
                </a>
                ).{" "}
                <Link href="/hormones/semax" className={LINK}>Semax</Link>
                {" "}derives from <Link href="/hormones/acth" className={LINK}>ACTH</Link>(4–10). The rat experiment measured proteins in the hippocampus.
              </P>
              <P>
                Consider a second tail fragment.{" "}
                <Link href="/insights/the-half-that-did-nothing" className={LINK}>AOD-9604</Link>,
                a fragment derived from growth hormone, altered fat metabolism in <a href="https://pubmed.ncbi.nlm.nih.gov/11713213/" className={LINK}>mice in Heffernan’s 2001 experiment</a>. A <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/" className={LINK}>2011 review by R. F. Witkamp</a> reports insufficient efficacy after 24 weeks in people.
              </P>
              <OutcomeSpectrum n={nextFigure()} />
            </Section>

            <Section title="Each lost effect needs its own test">
              <P>
                Ask which measurement would detect a retained effect. For an EPO derivative, a hematocrit measurement concerns red cells. It tells you little about nerve function. For a growth hormone fragment, body weight and circulating IGF-1 answer separate questions.
              </P>
              <P>
                A claim of zero side effects needs an observation window and a list of events investigators looked for. A missing measurement gives you no event rate.
              </P>
            </Section>

            <FaqSection faqs={FAQS} />
            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/18031173/">Prakash A, Goa KL · BioDrugs 1999</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11346808/">Neer RM, Arnaud CD, Zanchetta JR, Prince R, Gaich GA, Reginster JY, Hodsman AB, Eriksen EF, Ish-Shalom S, Genant HK, Wang O, Mitlak BH · N Engl J Med 2001</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/18676614/">Brines M, Patel NS, Villa P, Brines C, Mennini T, De Paola M, Erbayraktar Z, Erbayraktar S, Sepodes B, Thiemermann C, Ghezzi P, Yamin M, Hand CC, Xie QW, Coleman T, Cerami A · Proc Natl Acad Sci U S A 2008</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/11713213/">Heffernan M, Summers RJ, Thorburn A, Ogru E, Gianello R, Jiang WJ, Ng FM · Endocrinology 2001</a></li>
                <li><a className={LINK} href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/">Witkamp RF · Pharm Res 2011 · review</a></li>
              </ul>
            </details>
            <Section title="A short test leaves years of growth unmeasured">
              <P><strong>Settled.</strong> The first 29 residues retain enough activity to evoke a pituitary GH response.</P>
              <P><strong>Open.</strong> Does the size of that first response predict long-term growth? In a prospective pediatric study, record the initial GH peak and follow children with comparable baseline growth and treatment through final height. The last measurement belongs on a stadiometer.</P>
            </Section>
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
function OutcomeSpectrum({ n }: { n: string }) {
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
    <EssayPlate n={n} family={insight.family} caption={<>The same &ldquo;keep one clause&rdquo; cut spans from teriparatide, an approved drug, to
        AOD-9604, whose obesity program stopped after insufficient efficacy.</>}>
      <EssayDiagram plated smallestLabel={8.5}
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
    </EssayPlate>
  );
}
