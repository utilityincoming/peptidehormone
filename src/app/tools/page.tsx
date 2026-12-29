import { atlasUrl } from "@/lib/sequence-atlas";
import { HORMONES } from "@/lib/hormones";
import { Kicker } from "@/components/Kicker";
import { pageMetadata } from "@/lib/meta";
import CatalogHalfLife from "@/components/tools/CatalogHalfLife";
import ConcentrationCalculator from "@/components/tools/ConcentrationCalculator";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { SignalToolArtwork, ToolPreview } from "@/components/home";
import { collectionLd } from "@/lib/jsonld";
import { TOOLS } from "@/lib/tools";

const TITLE = "Peptide calculators for reconstitution and half-life";
const DESCRIPTION =
  "Calculate mg/mL from mass and final volume after reconstitution. Convert mg to µg, check molarity and serial dilutions, or model peptide half-life.";

export const metadata: Metadata = pageMetadata({
  path: "/tools",
  title: TITLE,
  description: DESCRIPTION,
});

// Questions a reader (or an answer engine) asks before opening a tool. Rendered
// visibly below the grid AND emitted as FAQPage structured data from the same
// source, so the two never drift — the house rule for FAQ markup on this site.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Do I need an account, and is anything stored?",
    a: "No account, no sign-up. Every tool runs entirely in your browser; the calculator settings appear in the URL so you can share or reopen a model.",
  },
  {
    q: "Which volume goes into the reconstitution calculator?",
    a: "Use the final solution volume in mL. The amount of diluent added may differ from the final volume. Divide the mass in mg by the final volume in mL to get mg/mL. For a mass in µg, divide by 1,000 first.",
  },
  {
    q: "What does the half-life calculator actually model?",
    a: "First-order elimination from a half-life and a dose interval, including how repeated doses accumulate. It estimates concentration over time — not how long an effect lasts, which depends on receptor biology a single number cannot capture.",
  },
  {
    q: "Where do the receptor, half-life, and evidence-tier values come from?",
    a: "The monographs and tools share one catalog. The half-life explorer separates product labels, human studies, sponsor reports and estimates. A study cited for context may cover a different form, species or interval.",
  },
];

export default async function ToolsIndex({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <>
      <JsonLd
        data={collectionLd({
          path: "/tools",
          name: TITLE,
          description: DESCRIPTION,
          items: TOOLS.map((tool) => ({ name: tool.name, path: tool.href })),
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
          ],
          faqs: FAQS,
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <section className="border-b border-ink/10 bg-panel/55" aria-labelledby="tools-title">
          <Container className="flex flex-col gap-5 py-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <h1 id="tools-title" className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Bench calculators and research tools
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-secondary sm:text-lg">
                Calculate concentration after reconstitution and convert between mg and µg.
                Use “Copy shareable link” to reopen the calculation with your inputs. Model half-life,
                compare analogs or explore research timelines.
              </p>
            </div>
            <nav aria-label="Jump to a tool" className="flex flex-wrap gap-2 text-sm">
              <a className="reference-card bg-surface px-3 py-2 text-accent" href="#half-life">Half-life model</a>
              <a className="reference-card bg-surface px-3 py-2 text-accent" href="#concentration">Reconstitution &amp; units</a>
              <a className="reference-card bg-surface px-3 py-2 text-accent" href="#research-tools">All research tools</a>
            </nav>
          </Container>
        </section>

        <Container className="py-8 sm:py-10 lg:py-14">
          <section className="mb-12 scroll-mt-20" id="half-life">
            <Kicker>Half-life model</Kicker>
            <h2 className="mb-5 font-display text-3xl font-semibold">Accumulation &amp; washout</h2>
            <CatalogHalfLife searchParams={searchParams} />
            <Link className="mt-3 inline-block text-accent underline" href="/insights/peptide-half-life-engineering">How peptide half-lives are engineered</Link>
          </section>
          <ConcentrationCalculator query={await searchParams}
            weights={HORMONES.map(({ slug, name, mw, mwApprox }) => ({ slug, name, mw, approx: mwApprox }))
              .sort((a,b) => a.name.localeCompare(b.name))} />
          <ul id="research-tools" className="grid scroll-mt-20 gap-4 sm:grid-cols-2 lg:gap-5">
            {TOOLS.map((tool) => (
              <li key={tool.href} className="min-w-0">
                <Link
                  href={tool.href.replace(/^\/tools#/, "#")}
                  className="group grid h-full min-w-0 gap-4 reference-card bg-surface p-4 transition-colors hover:border-accent/45 hover:bg-panel/40 sm:p-5 lg:flex lg:flex-col lg:items-stretch lg:gap-5"
                >
                  <div className="min-w-0 lg:flex-1">
                    <div className="mb-4">
                      <SignalToolArtwork kind={tool.preview} />
                    </div>
                    <h2 className="mt-1.5 font-display text-xl font-semibold leading-snug">
                      {tool.name}
                    </h2>
                    <p className="mt-2 max-w-prose text-sm leading-6 text-secondary">{tool.blurb}</p>
                  </div>
                  <div className="min-w-0">
                    <ToolPreview kind={tool.preview} />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-3 text-sm font-semibold text-accent sm:col-span-2">
                    <span>{tool.action}</span>
                    <span aria-hidden className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-prose text-sm leading-6 text-secondary">
            Every receptor, half-life, and evidence tier these tools draw on is explained in the{" "}
            <Link href="/methodology" className="font-medium text-accent hover:underline">
              methodology
            </Link>
            . To look a molecule up directly, start from the{" "}
            <Link href="/catalog" className="font-medium text-accent hover:underline">
              hormone catalog
            </Link>{" "}
            or the{" "}
            <Link href="/compare" className="font-medium text-accent hover:underline">
              analog comparisons
            </Link>
            .
          </p>
        </Container>

        <section className="border-t border-ink/10 bg-panel/40" aria-labelledby="tools-faq-title">
          <Container className="py-10 sm:py-14">
            <Kicker>Using the tools</Kicker>
            <h2 id="tools-faq-title" className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Before you start
            </h2>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {FAQS.map((faq) => (
                <div key={faq.q} className="min-w-0">
                  <dt className="font-display text-base font-semibold leading-snug">{faq.q}</dt>
                  <dd className="mt-2 max-w-prose text-sm leading-6 text-secondary">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
        <Container className="py-8">
          <Link href={atlasUrl} className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">Explore the molecular sequence atlas</Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
