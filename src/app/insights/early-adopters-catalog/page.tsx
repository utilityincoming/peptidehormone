import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Callout, Bullets, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("early-adopters-catalog")!;

export const metadata: Metadata = insightMetadata(insight, "Reading Peptide Community Protocols Alongside Trials");

// Randomized comparison for tirzepatide.
const REF = {
  surmount1: "https://doi.org/10.1056/NEJMoa2206038", // Jastreboff et al. 2022, NEJM — SURMOUNT-1 tirzepatide obesity RCT
} as const;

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
              <Link href="/families/growth-repair" className="text-accent-blue hover:text-ink">
                Growth &amp; repair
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
            <Section title="What a catalog records">
              <P>
                A growth hormone secretagogue and an incretin often appear under the same heading in a peptide catalog. The heading tells you how the seller groups them. It leaves out who first proposed the use and what happened when someone tested it.
              </P>
            </Section>

            <Section title="What travels with a name">
              <P>
                Follow a name from a discussion thread into a catalog and then a trial registry. The molecule might stay the same while the formulation, population and question change.
              </P>
              <Bullets
                items={[
                  ["In a discussion", "One person describes what changed after adding a compound."],
                  ["In a catalog", "A listing gives the product a name and a stated quantity."],
                  ["In a trial", "The protocol specifies who enters, what they receive and which outcome counts."],
                ]}
              />
              <P>
                The <Link href="/families/growth-repair" className={LINK}>growth and repair catalog</Link> groups molecules by biology. It supplies no chronology of adoption.
              </P>
            </Section>

            <Section title="What else changed?">
              <P>
                A stack is a combination. If the person describing it also changed their sleep, training or other medication, each change complicates the comparison.
              </P>
              <StackDiagram n={nextFigure()} />
              <P>
                Suppose someone reports a change in glucose after adding a peptide while adjusting <Link href="/hormones/insulin" className={LINK}>insulin</Link>. Which change accounts for the reading? A list of ingredients leaves that question open.
              </P>
            </Section>

            <Section title="What a comparator adds">
              <P>
                One of the <Link href="/families/incretins-metabolic" className={LINK}>incretin trials</Link> compared <Link href="/hormones/tirzepatide" className={LINK}>tirzepatide</Link> with placebo over 72 weeks (
                <a href={REF.surmount1} target="_blank" rel="noopener noreferrer" className={LINK}>
                  SURMOUNT-1; Jastreboff et&nbsp;al., NEJM, 2022
                </a>
                ). Both groups received lifestyle counseling. The design lets you compare changes in weight under the same background intervention.
              </P>
              <P>
                A different question arises when investigators combine GLP-1
                drugs with{" "}
                <Link href="/hormones/myostatin" className={LINK}>myostatin</Link>{" "}
                inhibition to{" "}
                <Link href="/insights/glp-1-muscle-preservation" className={LINK}>preserve
                muscle through weight loss</Link>{" "}
                in a trial. What does the antibody add to the background drug alone?
              </P>
            </Section>

            <Section title="What would count as a result?">
              <P>
                A forum post records what one person noticed. To test the same observation in a trial, researchers first have to decide what to measure and when.
              </P>
              <Callout label="Check the comparison group">
                Take a claim from a forum to the <Link href="/catalog" className={LINK}>catalog</Link>. Open the cited trial and look for what happened to people who received the comparator.
              </Callout>
            </Section>

            {/* Cross-links */}
            <AlsoOn essay="early-adopters-catalog" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/insulin-to-the-peptide-boom" label="From insulin to the peptide boom (the century-long arc)" />
                <CrossLink href="/insights/glp-1-muscle-preservation" label="Muscle loss on GLP-1 in combination trials" />
                <CrossLink href="/families/growth-repair" label="The growth & repair family" />
                <CrossLink href="/insights/what-you-can-actually-get" label="Cataloged vs. reachable — what you can source" />
                <CrossLink href="/catalog" label="See the evidence-graded catalog" />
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

/* ── Exposure, measurement and comparison ── */
function StackDiagram({ n }: { n: string }) {
  // Ordered top → bottom; the base (last) is the highlighted foundation.
  const layers: { label: string; sub: string; color: string; highlight?: boolean }[] = [
    { label: "Comparison", sub: "What changed in the control arm?", color: "var(--accent-blue)" },
    { label: "Measurement", sub: "Which outcome and when?", color: "var(--accent-teal)" },
    { label: "Exposure", sub: "What else changed at the same time?", color: "var(--accent-amber)", highlight: true },
  ];
  const W = 520, layerH = 66, gap = 12, x = 92, w = 360, padTop = 14;
  const H = layers.length * layerH + (layers.length - 1) * gap + padTop * 2;
  const yAt = (i: number) => padTop + i * (layerH + gap);

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Record the exposure, outcome and comparison separately. A report of one person’s experience often stops after the first two.</>}>
      <EssayDiagram plated viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-md" role="img" aria-label="Three questions about exposure, measurement and comparison">
        {/* build-order arrow: base upward */}
        <g>
          <line x1={46} y1={yAt(layers.length - 1) + layerH - 6} x2={46} y2={yAt(0) + 10} stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="2" />
          <path d={`M ${46 - 5} ${yAt(0) + 12} L ${46} ${yAt(0) + 3} L ${46 + 5} ${yAt(0) + 12}`} fill="none" stroke="var(--color-ink)" strokeOpacity="0.35" strokeWidth="2" />
          <text x={46} y={yAt(layers.length - 1) + layerH + 8} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.4" fontSize="10" fontFamily="var(--font-geist-mono), monospace">
            read up
          </text>
        </g>
        {layers.map((n, i) => (
          <g key={n.label}>
            <rect
              x={x}
              y={yAt(i)}
              width={w}
              height={layerH}
              rx={14}
              fill={n.highlight ? "color-mix(in srgb, var(--accent-amber) 12%, transparent)" : "var(--panel)"}
              stroke={n.color}
              strokeOpacity={n.highlight ? 0.7 : 0.35}
              strokeWidth={n.highlight ? 2 : 1}
            />
            <text x={W / 2 + 46} y={yAt(i) + 28} textAnchor="middle" fill="var(--color-ink)" fontSize="16" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
              {n.label}
            </text>
            <text x={W / 2 + 46} y={yAt(i) + 48} textAnchor="middle" fill="var(--color-ink)" fillOpacity="0.5" fontSize="11.5">
              {n.sub}
            </text>
          </g>
        ))}
      </EssayDiagram>
    </EssayPlate>
  );
}
