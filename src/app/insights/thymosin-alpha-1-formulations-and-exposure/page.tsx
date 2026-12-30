import type { Metadata } from "next";
import Link from "next/link";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { AlsoOn, CrossLink, LINK, P, Section } from "@/components/insight";
import { ExposureComparison } from "@/components/insights/ThymosinFigures";
import { JsonLd } from "@/components/JsonLd";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { getFamily } from "@/lib/families";
import { figureRegistry } from "@/lib/figure-registry";
import { getInsight } from "@/lib/insights";
import { insightLd } from "@/lib/jsonld";
import { insightMetadata } from "@/lib/meta";

const insight = getInsight("thymosin-alpha-1-formulations-and-exposure")!;
const companion = getInsight("thymosin-alpha-1-during-a-cold")!;

export const metadata: Metadata = insightMetadata(insight, "Thymosin Alpha-1 Formulations and Drug Exposure");

export default function Article() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family))} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="border-b border-ink/10">
          <Container className="max-w-3xl py-14 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-secondary">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/repair" className="text-accent-rose hover:text-ink">Repair &amp; regenerative</Link>
            </nav>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl">{insight.title}</h1>
            <EssayAnchor post={insight} />
            <p className="mt-5 text-lg leading-8 text-secondary">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-secondary">
              TA-1 evidence · 2 of 3 · {insight.readingMinutes} min read
            </p>
          </Container>
        </section>
        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <div className="space-y-4">
              <P>
                Read only the clock and the three products look much the same. In a <a href="https://pubmed.ncbi.nlm.nih.gov/10027483/" className={LINK}>1999 study by Rost and colleagues</a>, the average time to peak blood concentration fell between one and two hours for every formulation of thymosin alpha-1 (TA-1).
              </P>
              <P>
                Read the height of the peak and the picture changes. Two formulations, Zadaxin and Tα1-HLR, reached similar concentrations. The third, Timosina, reached a higher one. The difference persisted when the researchers counted exposure over time.
              </P>
            </div>
            <Section id="crossover" title="Nine people, three turns each">
              <P>
                Suppose you gave each product to a different group of three volunteers. A particularly high reading in one group could have a simple explanation. Someone in that group might absorb the peptide more readily.
              </P>
              <P>
                The investigators used a randomized crossover design. Each of the nine healthy volunteers received all three preparations in separate periods. That let the researchers compare a person’s response to one formulation with the same person’s response to another.
              </P>
              <P>
                They used the same rule each time. Each injection delivered 900 micrograms per square meter of body surface area under the skin. A larger volunteer could receive more micrograms than a smaller one. The important comparison was within each person.
              </P>
            </Section>
            <Section id="measurements" title="How high, how soon, how much">
              <P>
                Picture a series of blood samples laid out in the order they were taken. Find the sample with the highest measured concentration. Its value gives the peak, called Cmax. Its position on the clock gives the time to peak, called Tmax.
              </P>
              <P>
                Now put the other samples back. Plot concentration against time and measure the area under that curve, or AUC. A brief high peak and a lower concentration that persists can contribute the same area. That’s why <a className={LINK} href="https://www.fda.gov/media/88254/download#page=12">peak and total exposure</a> answer different questions.
              </P>
              <ExposureComparison n={nextFigure()} />
              <P>
                The units carry a clue. Peak concentration uses micrograms per liter. Total exposure adds hours to the unit because time matters. For Timosina, both measures were higher in this study.
              </P>
            </Section>
            <Section id="limits" title="Who owns the 80?">
              <P>
                The paper’s abstract gives a peak concentration range of 30 to 80 micrograms per liter. It’s tempting to put 80 beside Timosina and 30 beside Zadaxin, then divide one number by the other.
              </P>
              <P>
                The abstract never assigns those two values to that pair. It reports ranges across the study and describes the differences between formulations in words. A ratio made from the endpoints would give readers a precise number for a comparison the abstract never makes.
              </P>
              <P>
                The same care applies to the words “higher exposure.” The volunteers were healthy. The researchers measured peptide concentrations after a single dose and during five days of repeated dosing. They didn’t test which formulation helped a sick person recover sooner.
              </P>
            </Section>
            <Section id="timeline" title="What did each study count?">
              <ol className="divide-y divide-ink/15 border-y border-ink/15">
                <li className="grid gap-2 py-4 sm:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-sm text-secondary">1989</span>
                  <span><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/2572736/">Rhinovirus challenge</a> · Researchers measured the body’s own TA-1 during a cold.</span>
                </li>
                <li className="grid gap-2 py-4 sm:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-sm text-secondary">1999</span>
                  <span><a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10027483/">Formulation crossover</a> · Serial blood samples showed how much TA-1 circulated after injection.</span>
                </li>
                <li className="grid gap-2 py-4 sm:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-sm text-secondary">2013</span>
                  <span><a className={LINK} href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4056079/">ETASS</a> · Investigators counted deaths within 28 days in 361 patients with severe sepsis.</span>
                </li>
                <li className="grid gap-2 py-4 sm:grid-cols-[5rem_1fr]">
                  <span className="font-mono text-sm text-secondary">2025</span>
                  <span><a className={LINK} href="https://www.bmj.com/content/388/bmj-2024-082583">TESTS</a> · The larger sepsis trial found no clear reduction in deaths at 28 days.</span>
                </li>
              </ol>
              <P>
                A vial label gives a quantity. The crossover study needed a series of blood samples to learn what reached the circulation. To learn whether that exposure helped, a researcher would have to follow patients and measure an outcome that mattered to them.
              </P>
            </Section>
            <Link href="/hormones/thymosin-alpha-1#ta1-evidence" className="block py-2 text-accent underline underline-offset-4">
              TA-1 Evidence Explorer · Compare four studies
            </Link>
            <nav aria-label="Thymosin alpha-1 evidence series" className="border-y border-ink/15 py-6">
              <p className="font-mono text-xs uppercase tracking-wide text-secondary">Next in the series</p>
              <Link href={"/insights/" + companion.slug} className="mt-3 block font-display text-2xl text-accent underline underline-offset-4">
                {companion.title}
              </Link>
              <p className="mt-3 leading-7 text-secondary">{companion.dek}</p>
            </nav>
            <AlsoOn essay={insight.slug} />
            <div>
              <h2 className="font-display text-xl font-semibold">Further reading</h2>
              <ul className="mt-4 grid gap-2 text-sm">
                <CrossLink href="/hormones/thymosin-alpha-1" label="Thymosin α1" />
                <CrossLink href="/insights/two-ways-to-bottle-a-gland" label="Two ways to bottle a gland" />
                <CrossLink href="/insights/how-to-read-peptide-dosing" label="How to read a peptide dose" />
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
