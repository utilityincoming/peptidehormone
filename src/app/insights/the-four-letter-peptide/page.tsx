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

const insight = getInsight("the-four-letter-peptide")!;

export const metadata: Metadata = insightMetadata(insight, "What Is Epitalon? Ala-Glu-Asp-Gly, Melatonin and the Evidence");

// External primary sources — named inline so the evidence grade stays checkable.
const REF = {
  telomerase: "https://pubmed.ncbi.nlm.nih.gov/12937682/", // Khavinson et al. 2003, Bull Exp Biol Med — Epithalon induces telomerase activity and telomere elongation in human somatic cells
  hayflick: "https://pubmed.ncbi.nlm.nih.gov/15455129/", // Khavinson et al. 2004, Bull Exp Biol Med — peptide promotes overcoming of the division limit in human fibroblasts
  shrMice: "https://pubmed.ncbi.nlm.nih.gov/14501183/", // Anisimov et al. 2003, Biogerontology — Epitalon, biomarkers of aging, life span and tumors in female SHR mice
  melatonin: "https://pubmed.ncbi.nlm.nih.gov/15452611/", // Korkushko et al. 2004, Bull Exp Biol Med — epithalamin and the circadian melatonin rhythm in elderly people
  monkeys: "https://pubmed.ncbi.nlm.nih.gov/17969590/", // Korkushko et al. 2007, Adv Gerontol — pineal peptides normalize daily melatonin rhythm in old monkeys and elderly people
  human: "https://pubmed.ncbi.nlm.nih.gov/14523363/", // Khavinson & Morozov 2003, Neuro Endocrinol Lett — peptides of pineal gland and thymus prolong human life
  cancer: "https://pubmed.ncbi.nlm.nih.gov/7605428/", // Kim et al. 1994, Science — telomerase activity is specifically associated with immortal cells and cancer
} as const;

// FAQ — surfaced as FAQPage JSON-LD via insightLd().
const FAQS = [
  {
    q: "What is epitalon?",
    a: "Epitalon (also spelled epithalon or epithalone) is a synthetic tetrapeptide with the sequence Ala-Glu-Asp-Gly. It was designed in Russia as a defined, synthetic counterpart to epithalamin, a crude peptide extract of bovine pineal gland. It has no established receptor.",
  },
  {
    q: "Is epitalon the same as epithalamin?",
    a: "No. Epithalamin is a mixture — a polypeptide extract of calf pineal tissue whose exact composition is not defined. Epitalon is a single four-residue molecule that its developers proposed as the active principle of that extract, based on the extract's amino-acid composition. Much of the older human data was gathered with epithalamin, not epitalon, so results from one should not be read as results from the other.",
  },
  {
    q: "Does epitalon activate telomerase?",
    a: "A 2003 study from the Khavinson group reported that adding epitalon to cultured human fibroblasts induced telomerase activity and lengthened telomeres, and a follow-up reported the cells divided past their usual limit. These are small cell-culture reports from the developing group and have not been independently reproduced in a way that settles the question. There is no good human evidence that epitalon lengthens telomeres in the body or that doing so would be safe.",
  },
  {
    q: "Does epitalon affect melatonin?",
    a: "Korkushko and colleagues measured nighttime melatonin in older adults in 2004. The participants received the pineal extract epithalamin. The group’s 2007 report covers both the extract and Epitalon in research involving humans and monkeys. The extract result alone leaves the effect of synthetic AEDG in humans unresolved.",
  },
  {
    q: "Is epitalon proven to extend lifespan?",
    a: "No. In female SHR mice, maximum lifespan rose 12.3% while mean lifespan and overall spontaneous tumor incidence were unchanged. The group reported fewer cases of leukemia. A study with stratified randomization reported lower mortality in older people given pineal and thymus peptide preparations. Those preparations differ from synthetic Epitalon.",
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
            <Section title="The control cells stopped at passage 34">
              <P>At passage 44 the treated cells were still dividing. Both cultures had started with lung fibroblasts from a single 24-week fetus. Each time the researchers transferred cells into fresh culture vessels, they added one to the passage count.</P>
              <P>The <a className={LINK} href={REF.hayflick}>division experiment by Khavinson VKh, Bondarev IE, Butyugov AA, Smirnova TD · Bull Exp Biol Med 2004</a> followed a finding from the same developers a year earlier. In their <a className={LINK} href={REF.telomerase}>first report, Khavinson VKh, Bondarev IE, Butyugov AA · Bull Exp Biol Med 2003</a>, they detected activity of telomerase, the enzyme that extends the ends of chromosomes. Those ends, the telomeres, grew longer.</P>
              <P>In the second paper the researchers had a yardstick for “longer.” They compared telomeres in aging cells exposed to Epitalon with telomeres from early in the culture’s life, at passage 10. The lengths were similar.</P>
              <Callout label="A longer-lived cell leaves a safety question">An independent <a href={REF.cancer} className={LINK}>assay paper by @7605428</a> found telomerase activity in 90 of 101 tumor biopsies. That study never tested Epitalon. It explains why a rise in enzyme activity alone tells you so little about long-term health.</Callout>
            </Section>
            <Section title="Four letters separate two preparations">
              <P>Look for the name beside the treatment group. Epithalamin is a mixture extracted from the pineal gland. Epitalon, also spelled Epithalon, is a synthetic chain of four amino acids, Ala-Glu-Asp-Gly.</P>
              <SequenceDiagram n={nextFigure()} />
              <P>In the <a className={LINK} href={REF.melatonin}>human before-and-after study by Korkushko OV, Khavinson VKh, Shatilo VB, Magdich LV · Bull Exp Biol Med 2004</a>, nighttime melatonin rose in older people whose initial pineal activity was low. They received epithalamin. The developing group’s <a className={LINK} href={REF.monkeys}>later account by Korkushko OV, Lapin BA, Goncharova ND, Khavinson VKh, Shatilo VB, Vengerin AA, Antoniuk-Shcheglova IA, Magdich LV · Adv Gerontol 2007</a> discusses both preparations and both monkeys and people. Read the earlier paper first and you know which bottle stood behind that human result.</P>
            </Section>
            <Section title="In one mouse strain, the longest life changed">
              <P>The developers and collaborators followed female Swiss-derived SHR mice from three months of age until death, 54 per group. Their <a href={REF.shrMice} className={LINK}>single-strain study by Anisimov VN, Khavinson VKh, Popovich IG, Zabezhinski MA, Alimova IN, Rosenfeld SV, Zavarzina NY, Semenchenko AV, Yashin AI · Biogerontology 2003</a> gives two answers to the lifespan question.</P>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm leading-6">
                  <caption className="pb-3 text-left font-semibold">Epitalon against saline in female SHR mice</caption>
                  <thead><tr><th scope="col" className="p-2">Measure</th><th scope="col" className="p-2">Reported difference</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Mean lifespan</th><td className="p-2">No detectable change.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Maximum lifespan</th><td className="p-2">12.3% longer.</td></tr>
                    <tr className="border-t border-ink/10"><th scope="row" className="p-2 align-top">Spontaneous tumors</th><td className="p-2">No change in total spontaneous tumor incidence. Leukemia was less frequent.</td></tr>
                  </tbody>
                </table>
              </div>
              <P>In people, the <a href={REF.human} className={LINK}>mortality paper by Khavinson VKh, Morozov VG · Neuro Endocrinol Lett 2003</a> came from the developing group. The <a href="https://khavinson.info/assets/files/skan/2003-khavinson_morozov1.pdf" className={LINK}>full report</a> describes stratified randomization and placebo controls. The active arms received pineal or thymic extracts. Even perfect randomization would leave the four-residue molecule untested in that comparison.</P>
            </Section>
            <FaqSection faqs={FAQS} />

            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              The mice started at three months. Leukemia fell while overall spontaneous tumor incidence was unchanged. The human extract study describes stratified randomization.
            </p>
            <Section title="The cells left a question measured in years">
              <P><strong>Settled.</strong> The developers measured ten extra passages in a human cell culture. Their mouse study found no increase in mean lifespan.</P>
              <P><strong>Open.</strong> Would synthetic AEDG alone change survival in older adults? An independent randomized trial would have to compare the verified tetrapeptide with placebo and follow both groups for deaths and incident cancers. The unit on that survival curve would be years.</P>
            </Section>

            <AlsoOn essay="the-four-letter-peptide" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/epitalon" label="Epitalon reference (the catalog entry)" />
                <CrossLink href="/insights/mechanism-is-not-proof" label="Mechanism is not proof — why a plausible pathway isn't evidence" />
                <CrossLink href="/insights/the-body-keeps-time" label="The body keeps time — why rhythm is a signal" />
                <CrossLink href="/insights/a-switch-not-a-supply" label="A switch, not a supply — repair signaling, honestly graded" />
                <CrossLink href="/families/repair" label="The repair & regenerative family" />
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

/* ── Four residues, the extract they were inferred from, and the claims hung on them ── */
function SequenceDiagram({ n }: { n: string }) {
  const W = 700;
  const H = 260;
  const seq: [string, string][] = [
    ["Ala", "A"],
    ["Glu", "E"],
    ["Asp", "D"],
    ["Gly", "G"],
  ];
  const cw = 92;
  const x0 = (W - seq.length * cw) / 2;
  const rose = "var(--accent-rose)";

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Ala-Glu-Asp-Gly is shorter than its own name. The claims hung on it are not.</>}>
      <EssayDiagram plated smallestLabel={9.5}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto w-full max-w-2xl"
        role="img"
        aria-label="Epitalon shown as four residue chips: alanine, glutamate, aspartate, glycine. Above, a note that it was designed from epithalamin, a calf pineal extract. Below, the two proposed mechanisms — telomerase induction in cultured cells and restoration of the nightly melatonin rhythm — both marked as reported by one research network and not independently replicated."
      >
        <text x={W / 2} y={22} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.55} fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Four residues, two proposed mechanisms
        </text>
        <text x={W / 2} y={46} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.45} fontSize="10" fontFamily="var(--font-space-grotesk), sans-serif">
          designed from epithalamin (calf pineal extract) ↓
        </text>

        {seq.map(([three, one], i) => {
          const x = x0 + i * cw;
          return (
            <g key={three} fontFamily="var(--font-space-grotesk), sans-serif">
              <rect x={x + 6} y={62} width={cw - 12} height={52} rx={8}
                fill={`color-mix(in srgb, ${rose} 18%, transparent)`} stroke={rose} strokeOpacity={0.75} strokeWidth={1.5} />
              <text x={x + cw / 2} y={86} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.9} fontSize="14" fontWeight="700">{three}</text>
              <text x={x + cw / 2} y={104} textAnchor="middle" fill={rose} fillOpacity={0.9} fontSize="10" fontWeight="600">{one} · {i + 1}</text>
            </g>
          );
        })}
        <text x={W / 2} y={134} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.45} fontSize="9.5" fontFamily="var(--font-space-grotesk), sans-serif">
          MW ≈ 390 · no established receptor
        </text>

        <line x1={120} y1={150} x2={580} y2={150} stroke="var(--color-ink)" strokeOpacity={0.1} strokeWidth={1} />

        <g fontFamily="var(--font-space-grotesk), sans-serif">
          <text x={140} y={178} fill={rose} fillOpacity={0.95} fontSize="10.5" fontWeight="700">→ telomerase</text>
          <text x={140} y={196} fill="var(--color-ink)" fillOpacity={0.6} fontSize="10">hTERT · telomere length</text>
          <text x={140} y={212} fill="var(--color-ink)" fillOpacity={0.45} fontSize="9.5">cultured fibroblasts</text>

          <text x={390} y={178} fill={rose} fillOpacity={0.95} fontSize="10.5" fontWeight="700">→ pineal rhythm</text>
          <text x={390} y={196} fill="var(--color-ink)" fillOpacity={0.6} fontSize="10">nightly melatonin peak</text>
          <text x={390} y={212} fill="var(--color-ink)" fillOpacity={0.45} fontSize="9.5">small, mostly extract studies</text>

          <text x={W / 2} y={244} textAnchor="middle" fill="var(--color-ink)" fillOpacity={0.5} fontSize="9.5" fontStyle="italic">
            both reported by one research network · not independently replicated
          </text>
        </g>
      </EssayDiagram>
    </EssayPlate>
  );
}
