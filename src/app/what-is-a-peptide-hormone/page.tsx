import { CorrectionLink } from "@/components/CorrectionLink";
import { primerDates } from "@/lib/primer";
import { figureRegistry } from "@/lib/figure-registry";
import { AskResearch } from "@/components/AskResearch";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FamilyGlyph } from "@/components/FamilyGlyph";
import { LINK, Section, P, Em, CrossLink } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { primerLd } from "@/lib/jsonld";
import { HORMONES } from "@/lib/hormones";
import { FAMILIES, accentRGB } from "@/lib/families";

const MOLECULES = HORMONES.length;
const FAMILY_COUNT = FAMILIES.length;

// Lead doubles as the meta description and the snippet an answer engine lifts,
// so it opens with the plain definition before the house voice takes over.
const DESCRIPTION =
  "Peptide hormones are amino-acid chains released by cells to signal other cells. Learn their definition, synthesis from preprohormones, functions, and examples including insulin, GLP-1, and oxytocin.";

// The questions readers actually type, answered in the page body and emitted as
// FAQPage structured data. Answers are self-contained (snippet-ready) and stay
// inside textbook endocrinology — no claim here needs a frontier citation.
const FAQS: { q: string; a: string }[] = [
  {
    q: "What is a peptide hormone?",
    a: "Peptide hormones are amino-acid chains released by cells to signal other cells. Oxytocin has nine residues. The main form of human growth hormone has 191 and is usually called a protein hormone. They generally act through receptors at the cell surface rather than crossing the membrane; their functions span blood-sugar control, growth, reproduction, and fluid balance.",
  },
  {
    q: "How are peptide hormones synthesized?",
    a: "A gene is transcribed and translated into a larger inactive precursor called a preprohormone. Its signal peptide is removed in the endoplasmic reticulum to give a prohormone, which enzymes called convertases cut at specific sites to release the mature, active peptide. The products are packaged into secretory vesicles and released by exocytosis. One precursor can yield several hormones: proglucagon is cut into GLP-1, glucagon, and GLP-2.",
  },
  {
    q: "How do peptide hormones differ from steroid hormones?",
    a: "Peptide hormones usually bind receptors on the cell surface. Steroid hormones are made from cholesterol and often bind receptors inside the cell that regulate gene expression. Both groups also have effects on other time scales.",
  },
  {
    q: "What are some examples of peptide hormones?",
    a: "Examples include insulin and glucagon (blood-sugar control), GLP-1 and GIP (the incretins), growth hormone and IGF-1, oxytocin and vasopressin, the melanocortins, PTH and calcitonin, and the natriuretic peptides ANP and BNP. They are usually grouped by the signaling system they belong to.",
  },
];

export const metadata: Metadata = pageMetadata({
  path: "/what-is-a-peptide-hormone",
  title: "What Is a Peptide Hormone? Definition and Examples",
  // Snippet-length version of the visible lede, which stays as written.
  description: "Peptide hormones are amino-acid chains cells release to signal other cells. How they are made from preprohormones, what they do, and examples.",
  article: true,
  image: "/what-is-a-peptide-hormone/opengraph-image",
});

export default function WhatIsAPeptideHormone() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd
        data={primerLd({
          path: "/what-is-a-peptide-hormone",
          name: "What is a peptide hormone?",
          ...primerDates,
          description: DESCRIPTION,
          topic: {
            name: "Peptide hormone",
            sameAs: [
              "https://en.wikipedia.org/wiki/Peptide_hormone",
              "https://www.wikidata.org/wiki/Q416997",
            ],
          },
          faqs: FAQS,
        })}
      />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <p className="font-mono text-xs uppercase tracking-wide text-accent">The primer</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              What is a peptide hormone?
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">{DESCRIPTION}</p>
            <p className="mt-4 text-sm text-secondary">
              By <Link className={LINK} href="/methodology">Peptide Hormone</Link> · Published{" "}
              <time dateTime={primerDates.datePublished}>{primerDates.datePublished}</time> · Updated{" "}
              <time dateTime={primerDates.dateModified}>{primerDates.dateModified}</time>
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="The short version">
              <P>
                <Em>A peptide hormone is a chain of amino acids that one cell releases to signal another.</Em>{" "}
                <Link href="/hormones/oxytocin" className={LINK}>Oxytocin</Link> has nine residues. The main form of human{" "}
                <a className={LINK} href="https://www.uniprot.org/uniprotkb/P01241/entry#sequence">growth hormone</a>{" "}
                has 191. Longer chains are often called protein hormones. There is no single length cutoff
                for the group that includes insulin, glucagon and <Link href="/hormones/glp-1" className={LINK}>GLP-1</Link>.
              </P>
              <P>
                The order is the message. Change one residue and you can change the
                receptor it fits, how long it lasts, or whether it says anything at
                all. And because they are built from amino acids rather than fat,
                peptide hormones are water-soluble — which, as it turns out, decides
                almost everything about how they work.
              </P>
            </Section>

            <Section title="How peptide hormones are synthesized">
              <P>
                Many peptide hormones begin as a longer precursor called a{" "}
                <Link href="/glossary#preprohormone" className={LINK}>preprohormone</Link>.
                A leading <Em>signal peptide</Em> routes it into the endoplasmic
                reticulum and is then clipped off, leaving a <Link href="/glossary#prohormone" className={LINK}>prohormone</Link>.
                In <a className={LINK} href="https://www.uniprot.org/uniprotkb/P01308/entry#sequence">human preproinsulin</a>,
                removing the first 24 residues leaves proinsulin. Further processing releases{" "}
                <Link href="/hormones/insulin" className={LINK}>mature insulin</Link> and C-peptide.
                Enzymes called convertases cut the prohormone at specific sites to
                release the mature, active peptide, which is packaged into vesicles
                and released on demand by exocytosis.
              </P>
              <P>
                The clever part is that one precursor can carry several messages. The
                same proglucagon chain is cut one way in the pancreas to make{" "}
                <Link href="/hormones/glucagon" className={LINK}>glucagon</Link> and
                another way in the gut to make <Link href="/hormones/glp-1" className={LINK}>GLP-1</Link>
                {" "}— same source, different scissors, different hormone.
              </P>
              <BiosynthesisFigure n={nextFigure()} />
            </Section>

            <div id="signaling" className="scroll-mt-24">
              <Section title="How do peptide hormones work?">
                <P>
                  A peptide hormone usually binds to a receptor on the surface of a target cell.
                  The receptor relays the signal inside. For example, GLP-1 binds to a{" "}
                  <Link href="/glossary#gpcr" className={LINK}>G-protein-coupled receptor</Link>{" "}
                  on pancreatic beta cells. The resulting rise in cyclic AMP helps those cells release
                  insulin when blood glucose is elevated.
                </P>
                <P>
                  Insulin binds to a different kind of receptor, a receptor tyrosine kinase.
                  In muscle and fat cells, the signal moves glucose transporters to the cell surface
                  and increases glucose uptake. See{" "}
                  <Link className={LINK} href="/compare/glp-1-vs-insulin">GLP-1 vs insulin</Link>.
                </P>
                <P>
                  The <a className={LINK} href="https://www.uniprot.org/uniprotkb/P43220/entry">human GLP-1 receptor</a>{" "}
                  and <a className={LINK} href="https://www.uniprot.org/uniprotkb/P06213/entry">insulin receptor</a>{" "}
                  records in UniProt describe each signaling pathway and link to the underlying studies.
                </P>
              </Section>
            </div>

            <Section title="Peptide vs steroid hormones">
              <P>
                Peptide hormones are chains of amino acids. Steroid hormones such as cortisol
                are derived from cholesterol. They cross the cell membrane and often bind to
                intracellular receptors that regulate gene expression.
              </P>
              <P>
                The distinction matters when interpreting an experiment. A rapid response
                alone does not identify the hormone class. Steroids also have rapid effects,
                and peptide signals sometimes change gene expression. See the{" "}
                <a className={LINK} href="https://openstax.org/books/anatomy-and-physiology-2e/pages/17-2-hormones">OpenStax overview of hormone action</a>.
              </P>
              <P>
                A separate question is how long a hormone circulates. Read how scientists
                extended the half-life of GLP-1 analogs from{" "}
                <Link href="/insights/peptide-half-life-engineering" className={LINK}>two minutes to seven days</Link>.
              </P>
            </Section>

            <Section title="Peptide hormone examples and functions">
              <table className="w-full text-left text-base leading-6">
                <caption className="sr-only">Five peptide hormones and one function of each</caption>
                <thead><tr><th scope="col" className="pr-4 pb-2">Hormone</th><th scope="col" className="pb-2">Function</th></tr></thead>
                <tbody>
                  {[
                    ["insulin", "Insulin", "Increases glucose uptake in muscle and fat."],
                    ["glucagon", "Glucagon", "Stimulates glucose release from the liver."],
                    ["glp-1", "GLP-1", "Promotes insulin release when glucose rises."],
                    ["growth-hormone", "Growth hormone", "Stimulates production of IGF-1 in the liver."],
                    ["oxytocin", "Oxytocin", "Triggers milk ejection during breastfeeding."],
                  ].map(([slug, name, role]) => (
                    <tr key={slug} className="border-t border-ink/15">
                      <th scope="row" className="py-3 pr-4 font-medium"><Link className={LINK} href={`/hormones/${slug}`}>{name}</Link></th>
                      <td className="py-3">{role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>

            <Section title="Examples of peptide hormones, by family">
              <P>
                There are dozens, and they are easiest to hold in mind grouped by the
                signaling system they belong to. Across this reference that is{" "}
                {MOLECULES} molecules in {FAMILY_COUNT} families — here is the whole
                map, each opening onto the molecules that matter and the evidence
                behind them.
              </P>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
                {FAMILIES.map((f) => (
                  <li key={f.slug}>
                    <Link
                      href={`/families/${f.slug}`}
                      className="group flex h-full items-start gap-3.5 bg-surface p-5 transition-colors hover:bg-panel"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${f.accent}`}
                        style={{ backgroundColor: `rgba(${accentRGB(f.accent)}, 0.12)` }}
                      >
                        <FamilyGlyph slug={f.slug} className="h-5 w-5" />
                      </span>
                      <span className="min-w-0">
                        <span className={`font-display text-[15px] font-semibold ${f.accent}`}>
                          {f.name}
                        </span>
                        <span className="mt-1 block font-mono text-[11px] uppercase tracking-wide text-ink/40">
                          {f.examples}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 space-y-2.5 text-[15px] leading-7">
                <CrossLink href="/catalog" label="Browse the full catalog — every molecule, graded and cross-linked" />
                <CrossLink href="/glossary" label="Glossary — the vocabulary of peptide signaling, defined" />
                <CrossLink href="/why-peptides" label="Why peptides — the body's own signaling language, and the engineering rewriting it" />
              </ul>
            </Section>

            <Section title="Common questions">
              <dl className="space-y-3">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                    <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </Section>

            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <p className="font-display text-base font-semibold">How to check a grade</p>
              <p className="mt-2 text-sm leading-6 text-ink/60">
                For how
                this reference is sourced, graded, and bounded, see{" "}
                <Link href="/methodology" className="text-accent hover:underline">
                  methodology &amp; standards
                </Link>
                .
              </p>
            </div>
            <CorrectionLink path="/what-is-a-peptide-hormone" />
          </article>
        </Container>
        <Container className="max-w-3xl pb-10">
          <AskResearch source="primer" topic="peptide hormones" question="How do peptide hormones signal through receptors on a cell’s surface? Compare insulin and GLP-1." />
        </Container>
      </main>

      <SiteFooter agent={false} />
    </>
  );
}

/* ── Biosynthesis figure ─────────────────────────────────────────────────────
   The maturation a peptide hormone goes through before it can signal:
   preprohormone → (signal peptide removed) → prohormone → (convertases cut) →
   active peptides. Worked with proglucagon, the catalog's own example, so the
   fragments link back to real monographs. Pure inline SVG with theme CSS vars so
   it renders on the surrounding paper surface and honors the surrounding type scale. */
function BiosynthesisFigure({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="biosynthesis" label="Biosynthesis" reference="Proglucagon, schematic" pair="metabolic" className="mt-8"
      caption={<>
        One gene, one precursor, several hormones. Proglucagon is cut one way in the
        pancreatic alpha cell to release glucagon, and another in the intestinal
        L-cell to release GLP-1 and GLP-2 — which is why the same chain can both
        raise and lower the body&rsquo;s response to a meal.
      </>}
      credit={<>Drawn for this primer from the processing of proglucagon. A schematic, not to scale.</>}
      textVersion={<p>A preprohormone loses its signal peptide in the endoplasmic reticulum to become a prohormone, proglucagon. Prohormone convertases then cut it at paired basic residues into the active peptides: GLP-1, glucagon and GLP-2.</p>}>
      <svg viewBox="0 0 720 250" className="w-full" role="img" aria-label="How a peptide hormone matures: a preprohormone loses its signal peptide to become a prohormone, which convertases cut into the active peptides — shown with proglucagon yielding GLP-1, glucagon, and GLP-2.">
        <defs>
          <marker id="bioArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" fillOpacity="0.6" />
          </marker>
        </defs>

        {/* Stage 1 — preprohormone (signal peptide + prohormone chain) */}
        <text x="40" y="38" className="fill-current" style={{ fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }} fill="var(--ink)" fillOpacity="0.78">
          1 · PREPROHORMONE
        </text>
        <rect x="40" y="48" width="110" height="32" rx="6" fill="var(--accent-amber)" fillOpacity="0.22" stroke="var(--accent-amber)" strokeOpacity="0.5" />
        <text x="95" y="68" textAnchor="middle" style={{ fontSize: 11 }} fill="var(--ink)" fillOpacity="0.8">signal</text>
        <rect x="154" y="48" width="526" height="32" rx="6" fill="var(--ink)" fillOpacity="0.08" stroke="var(--ink)" strokeOpacity="0.14" />
        <text x="417" y="68" textAnchor="middle" style={{ fontSize: 12 }} fill="var(--ink)" fillOpacity="0.7">proglucagon chain</text>

        {/* Arrow 1 */}
        <line x1="360" y1="90" x2="360" y2="110" stroke="var(--ink)" strokeOpacity="0.6" strokeWidth="1.5" markerEnd="url(#bioArrow)" />
        <text x="372" y="104" style={{ fontSize: 11 }} fill="var(--ink)" fillOpacity="0.78">signal peptide removed (in the ER)</text>

        {/* Stage 2 — prohormone */}
        <text x="154" y="130" className="fill-current" style={{ fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }} fill="var(--ink)" fillOpacity="0.78">
          2 · PROHORMONE
        </text>
        <rect x="154" y="140" width="526" height="32" rx="6" fill="var(--ink)" fillOpacity="0.08" stroke="var(--ink)" strokeOpacity="0.14" />
        <text x="417" y="160" textAnchor="middle" style={{ fontSize: 12 }} fill="var(--ink)" fillOpacity="0.7">proglucagon</text>

        {/* Arrow 2 */}
        <line x1="417" y1="182" x2="417" y2="200" stroke="var(--ink)" strokeOpacity="0.6" strokeWidth="1.5" markerEnd="url(#bioArrow)" />
        <text x="429" y="196" style={{ fontSize: 11 }} fill="var(--ink)" fillOpacity="0.78">convertases cut at paired basic residues</text>

        {/* Stage 3 — active peptides */}
        <text x="40" y="222" className="fill-current" style={{ fontSize: 12, fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }} fill="var(--ink)" fillOpacity="0.78">
          3 · ACTIVE PEPTIDES
        </text>
        <g>
          <rect x="222" y="206" width="140" height="30" rx="6" fill="var(--accent-teal)" fillOpacity="0.22" stroke="var(--accent-teal)" strokeOpacity="0.6" />
          <text x="292" y="225" textAnchor="middle" style={{ fontSize: 12 }} fill="var(--ink)" fillOpacity="0.85">GLP-1</text>
          <rect x="372" y="206" width="140" height="30" rx="6" fill="var(--accent-amber)" fillOpacity="0.22" stroke="var(--accent-amber)" strokeOpacity="0.6" />
          <text x="442" y="225" textAnchor="middle" style={{ fontSize: 12 }} fill="var(--ink)" fillOpacity="0.85">glucagon</text>
          <rect x="522" y="206" width="140" height="30" rx="6" fill="var(--accent-blue)" fillOpacity="0.22" stroke="var(--accent-blue)" strokeOpacity="0.6" />
          <text x="592" y="225" textAnchor="middle" style={{ fontSize: 12 }} fill="var(--ink)" fillOpacity="0.85">GLP-2</text>
        </g>
      </svg>
    </FigurePlate>
  );
}
