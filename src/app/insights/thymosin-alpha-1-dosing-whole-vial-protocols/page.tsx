import type { Metadata } from "next";
import Link from "next/link";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { AlsoOn, CrossLink, LINK, P, Section } from "@/components/insight";
import { SepsisComparison, VialAmount } from "@/components/insights/ThymosinFigures";
import { JsonLd } from "@/components/JsonLd";
import { Container, SiteFooter, SiteHeader } from "@/components/site";
import { getFamily } from "@/lib/families";
import { figureRegistry } from "@/lib/figure-registry";
import { getInsight } from "@/lib/insights";
import { insightLd } from "@/lib/jsonld";
import { insightMetadata } from "@/lib/meta";

const insight = getInsight("thymosin-alpha-1-dosing-whole-vial-protocols")!;
const companion = getInsight("thymosin-alpha-1-formulations-and-exposure")!;

export const metadata: Metadata = insightMetadata(insight, "Thymosin Alpha-1 Dosing and the 10 mg Vial");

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
              TA-1 evidence · 1 of 3 · {insight.readingMinutes} min read
            </p>
          </Container>
        </section>
        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <div className="space-y-4">
              <P>
                Five days after researchers exposed 18 volunteers to rhinovirus in a <a href="https://pubmed.ncbi.nlm.nih.gov/2572736/" className={LINK}>1989 experiment</a>, blood tests showed a rise in thymosin alpha-1. A second group of 20 volunteers showed the same rise.
              </P>
              <P>
                The experiment is easy to misread. The researchers measured a peptide the volunteers’ bodies made during a cold. They never tested whether injecting it would shorten the illness.
              </P>
              <P>
                To answer that question, a trial could follow people from the first sneeze and count how many days they felt sick. The studies behind the familiar 1.6 mg figure for thymosin alpha-1 (TA-1) asked different questions. They offer no basis for taking a whole 10 mg vial at the first sign of a cold.
              </P>
            </div>
            <Section id="label" title="Where the 1.6 mg comes from">
              <P>
                Thymalfasin is the synthetic form of TA-1, a peptide made of <a href="https://www.fda.gov/media/183820/download" className={LINK}>28 amino acids</a>. In Singapore, the prescription drug Zadaxin comes in a vial containing 1.6 mg. For many adults with chronic hepatitis B, that happens to be the amount in one prescribed injection.
              </P>
              <P>
                <a href="https://www.ndf.gov.sg/about-drugs/product-information/sin07483p/" className={LINK}>Singapore’s product information</a> gives the rest of the instructions. It specifies twice-weekly injections under the skin for six to twelve months, with a weight-based dose below 40 kg. For chronic hepatitis C, it specifies treatment alongside interferon. In the US, <a href="https://www.fda.gov/media/185640/download#page=61" className={LINK}>FDA staff reported in December 2024</a> that the agency had approved no drug containing TA-1.
              </P>
              <P>
                Researchers have also studied larger amounts. In a <a href="https://pubmed.ncbi.nlm.nih.gov/20194853/" className={LINK}>metastatic melanoma trial</a>, one group received 6.4 mg alongside two cancer drugs. That tells us how much those patients received. It leaves open the question of what a 10 mg injection would do for someone with a cold.
              </P>
            </Section>
            <Section id="arithmetic" title="The arithmetic stops at 0.4 mg">
              <P>
                A vial marked 10 mg lists 6.25 times the amount in a Zadaxin vial. Six portions of 1.6 mg would account for 9.6 mg, leaving 0.4 mg on paper. How did that calculation become a claim that one vial lasts three weeks?
              </P>
              <VialAmount n={nextFigure()} />
              <P>
                It takes two assumptions to get to three weeks. The first borrows the twice-weekly schedule from hepatitis care for someone seeking general immune support. The second assumes the mixed solution will remain stable and sterile through repeated use. Neither follows from the number on the vial.
              </P>
              <P>
                Reconstitution means dissolving a powder in liquid. Divide the total milligrams by the final volume in milliliters to get the concentration. Double that volume and the concentration falls by half. The amount of peptide stays the same.
              </P>
              <P>
                The Zadaxin instructions call for the supplied diluent immediately before use. They say nothing about keeping a different product for weeks. The <a href="https://www.cdc.gov/injection-safety/hcp/clinical-safety/" className={LINK}>CDC advises discarding any liquid left in a single-dose vial</a>, even when the next injection would be for the same person.
              </P>
            </Section>
            <Section id="sepsis" title="The same number in intensive care">
              <P>
                In 2013, the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4056079/" className={LINK}>ETASS investigators</a> studied 361 patients with severe sepsis. Alongside hospital care, the treatment group received 1.6 mg twice daily for five days and once daily for two more. The first result looked promising. At 28 days, the death rate was nine percentage points lower in the TA-1 group.
              </P>
              <P>
                The estimate was imprecise. The relative risk of death was 0.74, with a 95% confidence interval of 0.54 to 1.02. That range included 1, the point at which both groups have the same risk.
              </P>
              <P>
                The larger, double-blind <a href="https://www.bmj.com/content/388/bmj-2024-082583" className={LINK}>TESTS trial</a> enrolled 1,106 adults with sepsis. It compared 1.6 mg every 12 hours for up to seven days with placebo. The primary analysis included 1,089 people who received at least one dose.
              </P>
              <SepsisComparison n={nextFigure()} />
              <P>
                The larger trial found no clear reduction in deaths. Its <a href="https://www.bmj.com/content/389/bmj.r1098" className={LINK}>corrected hazard ratio</a> was 0.97, with a 95% confidence interval of 0.76 to 1.24. Neither study tested a three-day course at home for a cold or influenza.
              </P>
            </Section>
            <Section id="half-life" title="What the clock measures">
              <P>
                One more number often enters the discussion. In <a href="https://pubmed.ncbi.nlm.nih.gov/10027483/" className={LINK}>nine healthy volunteers</a>, the elimination half-life of TA-1 was less than three hours. Researchers measured how quickly the level in blood fell. They didn’t measure how long an immune effect lasted or how soon anyone felt better.
              </P>
              <P>
                That brings us back to the volunteers with colds. Their blood tests showed a change on day five. What a person getting sick today wants to know is whether an injection could get them back to work by Thursday. None of these studies answers that question.
              </P>
            </Section>
            <Section id="safety" title="What to do if the label doesn’t match">
              <P>
                Do not inject a research-use-only product. For compounded TA-1, the <a href="https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks" className={LINK}>FDA flags possible unwanted immune reactions and peptide impurities</a>. The agency says the available safety information is insufficient to fully assess the risks.
              </P>
              <P>
                If the vial strength differs from your prescription, ask the dispensing pharmacist to confirm the product, dose and handling instructions before mixing or injecting anything. Never increase a dose or shorten the time between doses to finish a vial.
              </P>
            </Section>
            <p className="text-sm leading-6 text-secondary">For education only. Discuss treatment decisions with a clinician who knows your medical history.</p>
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
