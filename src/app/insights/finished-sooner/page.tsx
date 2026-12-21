import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, CrossLink, StatusNote, Term, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { EssayPlate } from "@/components/figure/EssayPlate";

const insight = getInsight("finished-sooner")!;

export const metadata: Metadata = insightMetadata(insight, "Cagrilintide: What Amylin Feels Like, and What It Is Not");

const REF = {
  phase2: "https://pubmed.ncbi.nlm.nih.gov/34798060/",
  redefine: "https://pubmed.ncbi.nlm.nih.gov/40544433/",
  phase2Registry: "https://clinicaltrials.gov/study/NCT03856047",
  redefineRegistry: "https://clinicaltrials.gov/study/NCT05567796",
} as const;

const FAQS = [
  {
    q: "Does cagrilintide feel like a GLP-1?",
    a: "In both trials people reported nausea. The weight measurements do not distinguish less hunger before a meal from feeling full after fewer bites.",
  },
  {
    q: "How much weight did cagrilintide lose on its own?",
    a: "Lau and colleagues reported a mean loss of 6.0% to 10.8% across the cagrilintide groups at week 26, compared with 3.0% on placebo. The upper figure came from the 4.5 mg group under the trial-product analysis.",
  },
  {
    q: "How often did participants report nausea?",
    a: "In the 26-week trial, 20% to 47% of participants in the cagrilintide groups reported nausea, compared with 18% on placebo. The larger 79.6% figure counts several gastrointestinal symptoms in a different trial of the combination.",
  },
  {
    q: "Is cagrilintide approved?",
    a: "The December 10, 2026 Drugs@FDA product file lists neither cagrilintide alone nor CagriSema. Novo Nordisk submitted the combination with semaglutide in December 2025.",
  },
];

export default function Article() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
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
              {insight.readingMinutes} min read
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="The smaller arm held 302 people">
              <P>In REDEFINE 1, 2,108 people were assigned to receive cagrilintide with semaglutide. Only 302 were assigned to <Link href="/hormones/cagrilintide" className={LINK}>cagrilintide</Link> alone. The other assignments were semaglutide alone for 302 and placebo for 705.</P>
              <P>Find the 20.4% weight loss in <a className={LINK} href={REF.redefine}>W. Timothy Garvey and colleagues’ 2025 paper</a>. It belongs to the largest group. Now look for the moment someone put down a fork. Even with 3,417 people in the trial, the primary outcome leaves that moment unobserved.</P>
              <Callout label="Two meals, the same weight on the scale">You sit down to dinner already less hungry. Or you arrive as hungry as usual and feel full halfway through. Weighing the leftovers gives you the same answer in both cases. To tell the stories apart, ask about hunger before the first bite.</Callout>
              <p className="text-sm leading-6 text-secondary"><StatusNote of={["cagrilintide", "cagrisema", "pramlintide", "semaglutide"]} /></p>
            </Section>

            <Section title="An older diabetes treatment supplied the clue">
              <P>Pancreatic beta cells release <Link href="/hormones/amylin" className={LINK}>amylin</Link> with insulin. In 2005 FDA approved the amylin analog <Link href="/hormones/pramlintide" className={LINK}>pramlintide</Link> as an adjunct to mealtime insulin. Its timing follows the meal. <Grade g="reference" /></P>
              <P>In 2021, Lone Enebo and colleagues measured how long cagrilintide persisted in blood when given alongside semaglutide. The <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33894838/">phase 1b pharmacokinetic study</a> reported half-lives of 159 to 195 hours. A signal that normally accompanies a meal now had a weekly formulation. How would you tell which part of eating it changed?</P>
            </Section>

            <Section title="Researchers followed the signal into the hindbrain">
              <P>One stop is the <Term slug="area-postrema">area postrema</Term>, where neurons respond to signals in blood. In <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/40204768/">Jianjun Cao’s 2025 structural study</a>, cagrilintide bound both the calcitonin receptor and amylin receptors formed when accessory proteins pair with that receptor.</P>
              <P>In 2026, <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/42260119/">Mette Ludwig and colleagues</a> mapped more than 530,000 cells from rat, mouse and macaque brainstems. Cagrilintide changed gene expression in one group of area postrema neurons. Yet activating those neurons in rats failed to change long-term food intake or body weight. <Grade g="preclinical" /></P>
              <P>A neighboring region, the nucleus of the solitary tract, showed a different response during prolonged treatment. The findings narrow the search for a circuit in rats. They leave the experience of a person sitting down to dinner unresolved.</P>
            </Section>

            <Section title="Both placebo groups lost 3.0%">
              <P>David Lau and colleagues <a className={LINK} href={REF.phase2}>randomized 706 adults in 2019</a>. For 26 weeks they compared five cagrilintide doses with placebo and an active comparator, liraglutide. The 2021 Lancet report estimated what would happen if participants stayed on the assigned treatment through week 26. Mean loss reached 10.8% in the highest cagrilintide group. <Grade g="clinical" /></P>
              <P>Four years after that publication, the REDEFINE 1 report put 20.4% beside a familiar placebo figure. Its 68-week comparison followed assignment even if treatment stopped. Novo Nordisk funded both trials.</P>
              <Figure n={nextFigure()} />
              <P>Subtracting 10.8 from 20.4 would credit semaglutide with every difference between the studies, including 42 extra weeks of follow-up. For the effect of adding a drug, start with the randomized arms inside <a className={LINK} href={REF.redefineRegistry}>REDEFINE 1</a>.</P>
            </Section>

            <Section title="A symptom count has no clock">
              <P>In the earlier trial, 73 participants permanently stopped treatment and 29 withdrew from the trial. Someone who stops taking a drug still has the option of returning for a weigh-in.</P>
              <P>In REDEFINE 1, 79.6% of the combination group reported a gastrointestinal event. That category includes nausea, vomiting, diarrhea, constipation and abdominal pain. A single episode and repeated symptoms both put a person in the count. Look for onset and duration before drawing conclusions about an ordinary week.</P>
              <P>Novo Nordisk’s December 2025 US submission concerned <Link href="/insights/the-molecule-that-is-both-halves" className={LINK}>CagriSema</Link>, the combination. Neither it nor cagrilintide alone appears in the <a className={LINK} href="https://www.fda.gov/media/89850/download">December 10, 2026 Drugs@FDA product file (ZIP)</a>.</P>
            </Section>
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Common questions</h2>
              <dl className="mt-6 space-y-5">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/40 p-5">
                    <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <details className="text-sm leading-6 text-secondary">
              <summary className="cursor-pointer font-semibold">Investigators and publications</summary>
              <ul className="mt-3 space-y-3">
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/33894838/">Enebo LB, Berthelsen KK, Kankam M, Lund MT, Rubino DM, Satylganova A, Lau DCW · Lancet 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/34798060/">Lau DCW, Erichsen L, Francisco AM, Satylganova A, le Roux CW, McGowan B, Pedersen SD, Pietiläinen KH, Rubino D, Batterham RL · Lancet 2021</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/40204768/">Cao J, Belousoff MJ, Johnson RM, Keov P, Mariam Z, Deganutti G, Christopoulos G, Hick CA, Reedtz-Runge S, Glendorf T, Ballarín-González B, Raun K, Bayly-Jones C, Wootten D, Sexton PM · Nat Commun 2025</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/40544433/">Garvey WT, Blüher M, Osorto Contreras CK, Davies MJ, Winning Lehmann E, Pietiläinen KH, Rubino D, Sbraccia P, Wadden T, Zeuthen N, Wilding JPH, REDEFINE 1 Study Group · N Engl J Med 2025</a></li>
                <li><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/42260119/">Ludwig MQ, Coester B, Gordian D, Hassan S, Tomlinson AJ, Toure MH, Christensen OP, Lommi G, Moltke-Prehn A, Brown JM, Belmont-Rausch DM, Bau S, Bodur C, Gowda A, Wu I, Kernodle S, Dong V, Ayensu-Mensah M, Sabatini PV, Shin JH, Kirigiti M, Egerod KL, Le Foll C, Lundh S, Gerstenberg MK, Lutz TA, Kievit P, Secher A, Raun K, Myers MG, Pers TH · Nat Metab 2026</a></li>
              </ul>
            </details>
            <Section title="The next measurement belongs at the table">
              <P><strong>Settled.</strong> The 26-week trial measured weight loss with cagrilintide alone. The 20.4% estimate belongs to the combination at 68 weeks.</P>
              <P><strong>Open.</strong> Does cagrilintide bring a meal to an earlier end than semaglutide at comparable starting hunger? Randomize participants to each drug, serve the same meal and record hunger, fullness and nausea separately. Time the interval between the first bite and the last.</P>
            </Section>
            <AlsoOn essay="finished-sooner" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/the-week-is-not-flat" label="The week is not flat — how to read one week of it" />
                <CrossLink href="/hormones/cagrilintide" label="Cagrilintide — the catalog entry" />
                <CrossLink href="/hormones/amylin" label="Amylin — the hormone being mimicked" />
                <CrossLink href="/insights/insulins-forgotten-twin" label="Insulin’s forgotten twin" />
                <CrossLink href="/insights/the-molecule-that-is-both-halves" label="CagriSema and amycretin — two drugs or one" />
                <CrossLink href="/insights/the-note-without-the-incretin" label="Eloralintide — amylin without the GLP-1" />
                <CrossLink href="/insights/two-numbers-one-trial" label="Why one trial reports two percentages" />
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

function Figure({ n }: { n: string }) {
  const rows = [
    ["Cagrilintide alone, 0.3–4.5 mg", "Phase 2, 26 weeks", "−6.0% to −10.8%", "GI events 41–63%; nausea 20–47%"],
    ["Liraglutide 3.0 mg", "Same trial", "−9.0%", "Active comparator"],
    ["Placebo", "Same trial", "−3.0%", "GI events 32%; nausea 18%"],
    ["Cagrilintide 2.4 + semaglutide 2.4", "REDEFINE-1, 68 weeks", "−20.4%", "GI events 79.6%"],
    ["Placebo", "REDEFINE-1", "−3.0%", "GI events 39.9%"],
  ];
  return (
    <EssayPlate n={n} family={insight.family} setInText caption={<>Phase 2 weight figures are the trial-product estimand (Lau et al., Lancet 2021);
        the treatment-policy estimand was similar. REDEFINE-1 weight figures are the
        treatment-policy estimand (Garvey et al., NEJM 2025). The combination row is not a
        forecast for cagrilintide alone. Registries:{" "}
        <a href={REF.phase2Registry} className="underline decoration-ink/20 underline-offset-2">NCT03856047</a>
        {", "}
        <a href={REF.redefineRegistry} className="underline decoration-ink/20 underline-offset-2">NCT05567796</a>.</>}>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Weight outcomes by trial arm">
      <table className="w-full min-w-[540px] text-left text-[14px]">
        <thead>
          <tr className="border-b border-ink/10 text-ink/50">
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">What was given</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">Trial</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">Mean weight change</th>
            <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-wide">Reported events or comparator</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0] + r[1]} className="border-b border-ink/[0.06] last:border-0">
              {r.map((cell) => (
                <td key={cell} className="px-4 py-3 text-ink/80">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </EssayPlate>
  );
}

const GRADES = {
  reference: {
    label: "Reference",
    hue: "text-accent-teal bg-accent-teal/10 border-accent-teal/30",
    note: "A label, a registry, or the hormone’s established physiology.",
  },
  clinical: {
    label: "Clinical",
    hue: "text-accent-blue bg-accent-blue/10 border-accent-blue/30",
    note: "Human trial data, randomized and placebo-controlled unless stated.",
  },
  preclinical: {
    label: "Preclinical",
    hue: "text-accent-amber bg-accent-amber/10 border-accent-amber/30",
    note: "Animal or cell data; no human head-to-head of the same comparison.",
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
