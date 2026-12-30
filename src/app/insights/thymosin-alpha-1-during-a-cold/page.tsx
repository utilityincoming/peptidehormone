import type { Metadata } from "next";
import Link from "next/link";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { AlsoOn, CrossLink, LINK, P, Section } from "@/components/insight";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";
import { JsonLd } from "@/components/JsonLd";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { getFamily } from "@/lib/families";
import { figureRegistry } from "@/lib/figure-registry";
import { getInsight } from "@/lib/insights";
import { insightLd } from "@/lib/jsonld";
import { insightMetadata } from "@/lib/meta";

const insight = getInsight("thymosin-alpha-1-during-a-cold")!;
const companion = getInsight("thymosin-alpha-1-dosing-whole-vial-protocols")!;

export const metadata: Metadata = insightMetadata(insight, "Thymosin Alpha-1 During a Cold: The Day Five Finding");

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
              TA-1 evidence · 3 of 3 · {insight.readingMinutes} min read
            </p>
          </Container>
        </section>
        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <div className="space-y-4">
              <P>
                If you had seen only the group averages, you might have drawn an arrow from one hormone to the other. Five days into a cold experiment, thymosin alpha-1 and cortisol were both up. Surely the volunteers with the biggest rise in one had the biggest rise in the other?
              </P>
              <P>
                The researchers checked. When they paired each volunteer’s two results, they found no direct relationship between the changes.
              </P>
              <P>
                That detail sits halfway through the <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/2572736/">1989 report by Hsia and colleagues</a>. It changes how much weight the rest of the findings will bear.
              </P>
            </div>
            <Section id="day-five" title="The day five finding">
              <P>
                The investigators exposed 18 volunteers to rhinovirus, a cause of the common cold. On the fifth day, blood tests showed a rise in thymosin alpha-1 (TA-1). A second group of 20 volunteers encountered the same strain. This time the researchers saw a small rise on day three and a statistically significant rise on day five.
              </P>
              <P>
                The volunteers supplied their own TA-1. In this experiment the investigators introduced a virus and watched how the body responded. Several things changed at once.
              </P>
              <FigurePlate n={nextFigure()} id="cold-observations" label="Rhinovirus" reference="1989" pair={inkPairForFamily("repair")}
                caption="What changed by day five?"
                credit={<a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/2572736/">Hsia et al. · PMID 2572736</a>}
                textVersion={<p>Serum TA-1 rose on day five in both groups. The second group had a small rise on day three. Total lymphocyte counts rose significantly on day five, with no significant rise on day three. Cortisol changes did not track individual TA-1 changes.</p>}>
                <dl className="divide-y divide-ink/15 text-sm leading-6">
                  <div className="pb-3">
                    <dt className="font-mono text-xs uppercase tracking-wide text-secondary">Day 3</dt>
                    <dd className="mt-1">A slight rise in TA-1 in the second group. No statistically significant increase in total lymphocyte count.</dd>
                  </div>
                  <div className="py-3">
                    <dt className="font-mono text-xs uppercase tracking-wide text-secondary">Day 5</dt>
                    <dd className="mt-1">TA-1 rose in both groups. The team also observed higher thymosin beta-4, cortisol and total lymphocyte counts.</dd>
                  </div>
                  <div className="pt-3">
                    <dt className="font-mono text-xs uppercase tracking-wide text-secondary">Person by person</dt>
                    <dd className="mt-1">The size of a volunteer’s cortisol change gave no clear indication of how much their TA-1 level changed.</dd>
                  </div>
                </dl>
              </FigurePlate>
              <P>
                Lymphocytes are white blood cells. The team traced the higher count in part to increases in T cells and natural killer cells. A blood sample taken on day five captured several parts of the response to a respiratory infection. It left the order of events unresolved.
              </P>
            </Section>
            <Section id="averages" title="Two ways to read the same samples">
              <P>
                Imagine writing each volunteer’s name on a card. On the left, record the change in TA-1. On the right, record the change in cortisol. Average each column separately and both averages might be positive.
              </P>
              <P>
                Now sort the cards from the smallest TA-1 increase to the largest. Does the right column climb as you read down the stack? That question requires keeping each person’s results together. Two rising averages alone tell you nothing about the order of those cards.
              </P>
              <P>
                The researchers found no clear pattern in those paired changes. That leaves room for the two signals to share some biology. It gives us little reason to use one as a stand-in for the other.
              </P>
            </Section>
            <Section id="baseline" title="What was there before the cold?">
              <P>
                A separate <a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/1566283/">study of 681 healthy adults</a> detected a TA-1 signal in serum across a wide age range. The authors called the material “immunoreactive” because their test used antibodies to recognize it.
              </P>
              <P>
                That study gives us a useful starting point. People who were well already had a measurable signal. A rise during illness tells us the concentration changed. The blood test alone cannot identify which cells supplied the peptide, how quickly the body cleared it or whether a higher level helped.
              </P>
            </Section>
            <Section id="outcome" title="The question for day six">
              <P>
                By day six, you might care most about whether you slept through the night or felt well enough to go to work. To find out whether giving extra TA-1 shortens a cold, a trial would need to compare recovery in people randomly assigned to receive it or a placebo.
              </P>
              <P>
                The striking result of the cold experiment was how much the researchers could see in blood after a virus reached the upper airway. The missing result is the one a person with a cold wants most. How much sooner would I feel better?
              </P>
            </Section>
            <Link href="/hormones/thymosin-alpha-1#ta1-evidence" className="block py-2 text-accent underline underline-offset-4">
              TA-1 Evidence Explorer · Compare four studies
            </Link>
            <nav aria-label="Thymosin alpha-1 evidence series" className="border-y border-ink/15 py-6">
              <p className="font-mono text-xs uppercase tracking-wide text-secondary">First in the series</p>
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
