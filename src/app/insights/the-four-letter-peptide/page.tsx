import { EssayAnchor } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-four-letter-peptide")!;

export const metadata: Metadata = {
  // Editorial H1 lives in `insight.title`; the browser/SERP title carries the
  // descriptive, keyword-first phrasing per the site's headline convention.
  title:
    "Epitalon (Epithalon): Ala-Glu-Asp-Gly, Telomerase, Melatonin and the Evidence — Reference Guide",
  description: insight.dek,
  alternates: { canonical: `/insights/${insight.slug}` },
  openGraph: {
    title:
      "The Four-Letter Peptide: Epitalon, the Pineal Extract Reduced to Ala-Glu-Asp-Gly · Peptide Hormone",
    description: insight.dek,
  },
};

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
    a: "Epitalon (also spelled epithalon or epithalone) is a synthetic tetrapeptide with the sequence Ala-Glu-Asp-Gly. It was designed in Russia as a defined, synthetic counterpart to epithalamin, a crude peptide extract of bovine pineal gland. It has no established receptor and is not an approved medicine in the US, EU or UK; it is sold as a research chemical.",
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
    a: "Studies from the same research network reported that epithalamin, and later epitalon, restored a more youthful night-time melatonin peak in elderly people and in old rhesus monkeys. The studies are small, mostly unblinded or poorly described, and largely used the extract rather than the tetrapeptide. The melatonin effect is the most physiologically coherent claim, but it remains unconfirmed by independent controlled trials.",
  },
  {
    q: "Is epitalon proven to extend lifespan?",
    a: "No. Rodent studies from the developing group reported modest lifespan and tumor-incidence effects in particular mouse strains, and an observational human cohort reported lower mortality in older people given pineal and thymus peptide preparations. None of this amounts to a randomized, independently replicated human trial. Epitalon has no regulatory approval for any indication.",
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
            <EssayAnchor post={insight} />
            <p className="mt-5 text-lg leading-8 text-ink/70">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {insight.readingMinutes} min read · reviewed {insight.reviewed}
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="Four letters">
              <P>
                Most of the molecules on this site are long enough to have a shape.{" "}
                <Link href="/hormones/semaglutide" className={LINK}>Semaglutide</Link> is 31
                residues on a fatty-acid tether;{" "}
                <Link href="/hormones/vasopressin" className={LINK}>vasopressin</Link> is a
                nine-residue ring. <Link href="/hormones/epitalon" className={LINK}>Epitalon</Link>{" "}
                is four: alanine, glutamate, aspartate, glycine. Ala-Glu-Asp-Gly, AEDG in
                one-letter code, a molecular weight of about 390. Written out it is shorter than
                its own name.
              </P>
              <P>
                That brevity is the first interesting fact about it, and also the first reason
                for care. Epitalon is sold on one of the largest claims in the research-peptide
                catalog — that it switches on telomerase, restores the ageing pineal gland and
                slows ageing itself. A claim that size, attached to a molecule that small, is
                worth taking apart slowly. The short version: the chemistry is genuinely
                curious, the proposed mechanisms are each plausible enough to test, and the
                evidence base is almost entirely one research network&rsquo;s older work, small
                and not independently replicated.
              </P>
              <SequenceDiagram />
            </Section>

            <Section title="From a gland extract to a tetrapeptide">
              <P>
                Epitalon&rsquo;s parent is not a hormone but a preparation. In the 1970s and
                1980s, Vladimir Khavinson and colleagues at what became the St Petersburg
                Institute of Bioregulation and Gerontology began extracting short peptide
                fractions from animal tissues — thymus, prostate, retina, and pineal gland —
                and studying them as what they called <Em>bioregulators</Em>. The pineal
                fraction, from calf brains, was named <Em>epithalamin</Em>. It was a mixture:
                a polypeptide extract with no single defined structure.
              </P>
              <P>
                Mixtures are hard to standardize and harder to explain, so the group did what
                peptide chemists usually do with an active extract — they tried to find its
                minimal active unit. Working from the extract&rsquo;s amino-acid composition,
                they designed and synthesized a tetrapeptide they proposed as its active
                principle and named it epitalon. That step matters for reading the literature.
                The tetrapeptide was <Em>inferred</Em> from the extract&rsquo;s composition, not
                isolated from it as a purified natural hormone, and a large share of the human
                data that gets quoted for epitalon was in fact collected with epithalamin. The
                two names are often used interchangeably online. They are not the same object.
              </P>
              <Callout label="The naming trap">
                Epithalamin is a pineal extract; epitalon is a four-residue synthetic designed
                from it. A study of one is not a study of the other. When a seller page cites
                &ldquo;decades of research,&rdquo; check which molecule the cited paper actually
                gave.
              </Callout>
            </Section>

            <Section title="Why so short a peptide is interesting">
              <P>
                A four-residue peptide is close to the floor of what can carry information. It
                is too short to fold, too short to present the extended binding surface a
                classical G-protein-coupled receptor usually reads, and very short-lived in
                blood, where peptidases trim small peptides within minutes. By the standards of
                the endocrine system — where even the{" "}
                <Link href="/insights/distilled-to-three-letters" className={LINK}>
                  three-residue
                </Link>{" "}
                cases tend to be fragments of something larger — a free-standing tetrapeptide
                hormone would be unusual.
              </P>
              <P>
                But short peptides are not inert. Tripeptides and tetrapeptides can bind
                transporters, chelate metals, inhibit enzymes and, in principle, interact with
                nucleic acids. The Khavinson group&rsquo;s own explanation leans on that last
                possibility: they have proposed that short peptides like AEDG enter the cell and
                nucleus and bind specific DNA sequences in promoter regions, nudging chromatin
                toward expression of particular genes. It is an unconventional model — a peptide
                acting less like a key in a receptor lock than like a small transcriptional
                cofactor — and it would explain how a molecule with no known receptor could have
                specific effects.
              </P>
              <P>
                It is also, so far, a model rather than a mechanism. The supporting work is
                mostly molecular-modeling and in-vitro binding studies from the same network,
                and there is no independently confirmed target, no structural picture of AEDG
                bound to anything, and no pharmacology showing which cells take it up at what
                concentration. That is the right frame for everything that follows: an
                interesting hypothesis about how a very small peptide <Em>could</Em> act, with
                the downstream claims hanging from it.
              </P>
            </Section>

            <Section title="The telomerase claim">
              <P>
                The claim that made epitalon famous is about telomeres — the repetitive caps at
                chromosome ends that shorten with each division in most human cells. When they
                get short enough, cells stop dividing: the Hayflick limit. Telomerase, the
                enzyme that rebuilds them, is largely silent in adult somatic cells. Switching it
                back on is one of longevity biology&rsquo;s oldest daydreams.
              </P>
              <P>
                In 2003 the Khavinson group reported that adding epitalon to cultured human
                fetal lung fibroblasts induced expression of the telomerase catalytic subunit,
                detectable telomerase activity, and telomere elongation (
                <a href={REF.telomerase} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Khavinson et&nbsp;al., Bull Exp Biol Med, 2003
                </a>
                ). A follow-up reported that treated cells went on dividing past the passage at
                which untreated cultures stopped (
                <a href={REF.hayflick} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Khavinson et&nbsp;al., Bull Exp Biol Med, 2004
                </a>
                ).
              </P>
              <P>
                Read carefully, these are short cell-culture reports, in one cell type, from the
                laboratory that developed the molecule, published in a journal with light
                methodological reporting. They are a reason to run the experiment again, not a
                result. And two decades on, the field has not produced the independent,
                well-powered replications — different labs, standard telomere assays, multiple
                cell types — that would turn a striking claim into an accepted one. There is no
                good evidence that epitalon lengthens telomeres in a living human.
              </P>
              <Callout label="Why telomerase cuts both ways">
                Telomerase is not a pure good. Reactivating it is how roughly nine in ten human
                cancers escape the division limit (
                <a href={REF.cancer} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Kim et&nbsp;al., Science, 1994
                </a>
                ). The Hayflick limit is partly a tumor-suppressor mechanism. A compound that
                genuinely switched on telomerase in somatic tissue would need to show it does
                not also lower that barrier — which is exactly the kind of long-term safety
                question no epitalon study has been designed to answer.
              </Callout>
            </Section>

            <Section title="The pineal and the night">
              <P>
                The second claim is older, and physiologically more coherent. The pineal gland
                makes melatonin at night, and the size of that nocturnal peak falls with age.
                Melatonin is a rhythm signal, and — as this site has argued about{" "}
                <Link href="/insights/the-body-keeps-time" className={LINK}>
                  hormonal timing
                </Link>{" "}
                generally — a flattened rhythm can matter as much as a lowered level.
              </P>
              <P>
                The Khavinson network&rsquo;s clinical collaborators in Kyiv reported that
                courses of epithalamin restored a more pronounced night-time melatonin
                excretion pattern in elderly people (
                <a href={REF.melatonin} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Korkushko et&nbsp;al., Bull Exp Biol Med, 2004
                </a>
                ), and later that pineal peptides, including the synthetic, normalized the daily
                melatonin rhythm in old rhesus monkeys as well as older people (
                <a href={REF.monkeys} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Korkushko et&nbsp;al., Adv Gerontol, 2007
                </a>
                ). If true, this is the most plausible route by which a pineal-derived peptide
                could matter: not by rebuilding chromosomes but by restoring an ageing
                gland&rsquo;s signal.
              </P>
              <P>
                The limits are the same ones. The groups were small, the blinding and
                randomization are thinly described or absent, the outcomes are surrogate
                (urinary melatonin metabolites, not sleep, cognition or survival), most of the
                human work used the extract, and the studies come from inside the developing
                network. No independent group has run a placebo-controlled trial of the
                tetrapeptide on melatonin rhythm. The idea is testable and has not been tested
                properly.
              </P>
            </Section>

            <Section title="Mice, and one human cohort">
              <P>
                The lifespan evidence follows the same pattern. In female SHR mice given
                epitalon from middle age, Anisimov and colleagues reported slowed age-related
                changes in some biomarkers, a modest increase in lifespan in the last survivors,
                and fewer spontaneous tumors (
                <a href={REF.shrMice} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Anisimov et&nbsp;al., Biogerontology, 2003
                </a>
                ). Related studies in other strains, including tumor-prone transgenic mice,
                reported mixed effects. Mouse lifespan work is notoriously sensitive to strain,
                husbandry and control-group survival, which is why the field now leans on
                multi-site programs like the NIA Interventions Testing Program before taking a
                lifespan effect seriously. Epitalon has not passed through anything like it.
              </P>
              <P>
                The human claim most often quoted comes from an observational follow-up of
                older people in St Petersburg given courses of thymus and pineal peptide
                preparations, reported to show lower mortality over several years than
                comparison patients (
                <a href={REF.human} target="_blank" rel="noopener noreferrer" className={LINK}>
                  Khavinson &amp; Morozov, Neuro Endocrinol Lett, 2003
                </a>
                ). It is the kind of evidence that generates hypotheses and cannot confirm
                them: non-randomized, small, assessed by the developers, using extracts rather
                than epitalon, and open to every confounder that separates patients who receive
                an extra treatment from those who don&rsquo;t.
              </P>
            </Section>

            <Section title="What the evidence actually is">
              <P>
                Put the record together and its shape is consistent. Nearly every study
                comes from one research network — the St Petersburg institute and its close
                collaborators in Kyiv and elsewhere — much of it published between the 1980s and
                the late 2000s, a substantial part in Russian-language or low-visibility
                journals. The studies are small. Many used epithalamin, not epitalon. The
                outcomes are surrogates. And the decisive step in science — another lab, with no
                stake in the result, getting the same answer — is largely missing.
              </P>
              <P>
                None of that proves the claims false. It means they are unresolved. This is
                the gap this site keeps returning to: a{" "}
                <Link href="/insights/mechanism-is-not-proof" className={LINK}>
                  mechanism is not proof
                </Link>
                , and a mechanism reported only by its developers is not yet even a confirmed
                mechanism. Epitalon carries a{" "}
                <Link href="/methodology" className={LINK}>Limited</Link> evidence grade here
                for exactly these reasons.
              </P>
              <P>
                Its regulatory status is equally plain. Epitalon is not an approved medicine
                with the FDA, the EMA or the MHRA, and it is not a compounding-eligible bulk
                substance in the US. What is sold online is a research chemical — labeled not
                for human use, of whatever purity the vendor&rsquo;s{" "}
                <Link href="/insights/how-to-read-a-peptide-coa" className={LINK}>
                  certificate of analysis
                </Link>{" "}
                happens to show, with no clinical dosing established by any regulator. Doses on
                forums are inherited from the Russian protocols, not from dose-finding trials.
              </P>
            </Section>

            <Section title="A short sentence, a long claim">
              <P>
                Epitalon is worth knowing about for honest reasons. It is a genuine
                curiosity: a four-residue peptide proposed to act without a receptor, inside the
                nucleus, on two of ageing biology&rsquo;s central threads — telomere maintenance
                and the fading pineal rhythm. Either claim, properly replicated, would be
                important. Neither has been. The interesting experiment is still waiting for an
                independent lab to run it; until then, the molecule is a hypothesis in a vial.
              </P>
              <Bullets
                items={[
                  ["Four residues, Ala-Glu-Asp-Gly", "A synthetic tetrapeptide, MW ~390, designed from the amino-acid composition of epithalamin — a crude calf-pineal extract. The two are different objects, and much of the human data used the extract."],
                  ["Too short for a classical receptor", "No established target. The developers propose direct DNA/chromatin binding; it remains a modeling-and-in-vitro hypothesis from one network."],
                  ["Telomerase: one lab, cultured cells", "2003–2004 fibroblast reports of telomerase induction and extended division, never robustly replicated — and telomerase reactivation is also how most cancers become immortal."],
                  ["Melatonin: the most coherent claim", "Small studies reported a restored nocturnal melatonin rhythm in old people and monkeys, mostly with the extract, without independent placebo-controlled trials."],
                  ["Lifespan and status", "Strain-specific mouse effects and an observational human cohort from the developers. No approval anywhere; sold as a research chemical."],
                ]}
              />
            </Section>

            {/* Cross-links */}
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/hormones/epitalon" label="Epitalon reference (the catalog entry)" />
                <CrossLink href="/insights/mechanism-is-not-proof" label="Mechanism is not proof — why a plausible pathway isn't evidence" />
                <CrossLink href="/insights/the-body-keeps-time" label="The body keeps time — why rhythm is a signal" />
                <CrossLink href="/insights/a-switch-not-a-supply" label="A switch, not a supply — repair signaling, honestly graded" />
                <CrossLink href="/families/repair" label="The repair & regenerative family" />
                <CrossLink href="/research?q=What%20is%20the%20independent%20evidence%20that%20epitalon%20%28Ala-Glu-Asp-Gly%29%20activates%20telomerase%20or%20restores%20melatonin%20rhythm%20in%20humans%3F" label="Ask the research agent about epitalon's evidence" />
              </ul>
            </div>

            <p className="rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              Educational reference on mechanism, summarized from public scientific
              literature and clinical-trial disclosures and simplified in places. Not individualized medical advice or a prescription. Where a dose or regimen appears it is reported from its source as research literacy — so you can read the evidence yourself — not an instruction to dose.
              Specific compounds and trials are named to explain the science; verify any
              claim against the linked primary sources.
            </p>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

/* ── Four residues, the extract they were inferred from, and the claims hung on them ── */
function SequenceDiagram() {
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
    <figure className="my-2 overflow-hidden reference-card bg-surface p-4">
      <EssayDiagram smallestLabel={9.5}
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
      <figcaption className="figure-caption">
        Ala-Glu-Asp-Gly is shorter than its own name. The claims hung on it are not.
      </figcaption>
    </figure>
  );
}
