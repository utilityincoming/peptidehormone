import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, Bullets, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";
import { EssayPlate } from "@/components/figure/EssayPlate";

const insight = getInsight("where-the-powder-comes-from")!;

export const metadata: Metadata = insightMetadata(insight, "Where Do Research Peptides Come From? The China Supply Chain — Reference Guide");

export default function Article() {
  const nextFigure = figureRegistry();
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
            <EssayPlate n={nextFigure()} family={insight.family} setInText caption={<>Studio illustration of lyophilized material in a sample vial.</>}>
              <Image
                src="/editorial/lab-sample-vials.webp"
                alt="Amber and clear glass sample vials in a stainless-steel rack, with a white powder cake visible in the clear vial."
                width={1400}
                height={933}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full rounded-2xl border border-ink/10"
              />
            </EssayPlate>
            <Section title="Which step happened where?">
              <P>
                A vial might carry the address of a distributor. Its batch record might name a
                different facility for filling, another for testing and a third for synthesis.
                Each address describes a particular step. The label alone rarely gives you
                that history.
              </P>
              <P>
                Take <Link href="/hormones/semaglutide" className={LINK}>semaglutide</Link>.
                The identity of the molecule tells you its sequence. To establish where a
                particular batch came from, start with the lot identifier and follow its
                records back through each transfer.
              </P>
            </Section>

            <Section title="What 2026 changed">
              <P>
                Morgan Lewis describes the changes that took effect in China on <Em>May 15, 2026</Em>{" "}
                in its legal analysis of the revised{" "}
                <a
                  href="https://www.morganlewis.com/pubs/2026/02/navigating-chinas-new-2026-implementing-regulations-of-the-drug-administration-law"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Implementing Regulations of the Drug Administration Law
                </a>. Three of the provisions discussed there concern the chain of responsibility.
              </P>
              <Bullets
                items={[
                  [
                    "Segmented production",
                    "For eligible drugs, separate licensed facilities may carry out different stages of manufacture.",
                  ],
                  [
                    "Quality oversight",
                    "Authorization holders must maintain independent quality units and name the people responsible.",
                  ],
                  [
                    "Joint liability",
                    "A foreign authorization holder must appoint an entity in China that shares legal responsibility for product quality and safety.",
                  ],
                ]}
              />
              <P>
                The analysis describes who has to keep records and who bears responsibility.
                It gives no estimate of China’s share of global production of finished peptide vials.
              </P>
            </Section>

            <Section title="A hand-off leaves a record">
              <P>
                Imagine a manufacturer ships a bulk lot to a filling facility. That facility
                assigns a new lot number to the finished vials. The useful document is the
                one connecting those two numbers. Without it, a test on the bulk material
                leaves the identity of the finished batch unresolved.
              </P>
              <P>
                A second question concerns what happened in transit. A direct shipment
                with a missing temperature log leaves a gap. A longer route with documented
                storage conditions gives you more information. Neither itinerary measures
                the purity of the material that arrived.
              </P>
              <Callout label="What did the laboratory receive?">
                Read the <Link href="/insights/how-to-read-a-peptide-coa" className={LINK}>certificate of analysis</Link>
                {" "}beside the batch record. If the laboratory sampled the bulk lot before filling,
                the result belongs to that sample. Look for a separate record of the finished lot.
              </Callout>
            </Section>

            {/* Cross-links */}
            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              We removed an unsupported estimate of manufacturing concentration and the claim that fewer transfers guarantee higher purity.
            </p>

            <AlsoOn essay="where-the-powder-comes-from" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/early-adopters-catalog" label="From a forum post to a trial" />
                <CrossLink href="/families/incretins-metabolic" label="The incretins & metabolic family" />
                <CrossLink href="/hormones/semaglutide" label="Semaglutide — the volume driver" />
                <CrossLink href="/insights/insulin-to-the-peptide-boom" label="From insulin to the peptide boom" />
                <CrossLink href="/insights/what-you-can-actually-get" label="What's actually reachable" />
                <CrossLink href="/insights/how-to-read-a-peptide-coa" label="How to read a peptide COA — the document at the end of the chain" />
                <CrossLink href="/insights/the-complexity-ladder" label="Why complexity governs availability" />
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
