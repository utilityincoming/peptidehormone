import { CitePage } from "@/components/CitePage";
import { SITE_URL } from "@/lib/jsonld";
import { PKExplorer } from "@/components/tools/PKExplorer";
import { pkDataset, pkRows, PK_VERSION } from "@/lib/pk-explorer";
import { AskResearch } from "@/components/AskResearch";
import { Kicker } from "@/components/Kicker";
import { pageMetadata } from "@/lib/meta";
import { TOOLS } from "@/lib/tools";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import CatalogHalfLife from "@/components/tools/CatalogHalfLife";
import { JsonLd } from "@/components/JsonLd";
import { pkDatasetLd, toolLd } from "@/lib/jsonld";


const tool = TOOLS.find(t => t.href === "/tools/half-life")!;

export const metadata: Metadata = pageMetadata({
  path: tool.href,
  title: tool.name,
  description: tool.blurb,
});

export default async function HalfLifePage({
  searchParams,
}: {
  searchParams: Promise<{ t12?: string; unit?: string; interval?: string; dose?: string; t12b?: string; scale?: string }>;
}) {
  return (
    <>
      <JsonLd
        data={toolLd({ path: tool.href, name: tool.name, description: tool.blurb })}
      />
      <JsonLd data={pkDatasetLd(pkDataset)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-12 md:py-16">
          <nav className="flex items-center gap-2 text-sm text-ink/45">
            <Link href="/tools" className="hover:text-ink">Tools</Link>
            <span aria-hidden>/</span>
            <span className="text-ink/70">Half-life &amp; dosing</span>
          </nav>
          <h1 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
            Half-life &amp; dosing calculator
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/65">
            Half-life describes how quickly the amount in the body falls. Repeated doses can accumulate when some of the previous dose remains. Enter a half-life and an interval to see how long a
            single dose persists, how much repeated dosing accumulates, and how the
            concentration rises and falls over a schedule.
          </p>

          <div className="mt-10">
          <a className="mb-4 inline-block text-accent underline" href="#pk">Explore catalog half-lives and download the evidence</a>
          <CatalogHalfLife searchParams={searchParams} />
          </div>

          <PKExplorer rows={pkRows} version={PK_VERSION} query={await searchParams} />
          <section className="mt-10 max-w-3xl" aria-labelledby="embed-widget">
            <h2 id="embed-widget" className="font-display text-xl font-semibold">Embeddable comparison</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              A compact two-molecule view of the same catalog half-lives. Missing values stay missing.
              Start on a pair with <code>?a=</code> and <code>?b=</code>, for example oxytocin and BPC-157.
              {" "}
              <Link href="/embed/half-life?a=oxytocin&b=bpc-157" className="text-accent underline">Open the embeddable widget</Link>
            </p>
            <p className="mt-3 text-sm leading-6 text-ink/70">
              The same catalog facts used for share cards are in the{" "}
              <a className="text-accent underline" href="/data/share-cards">share-card JSON</a>.
            </p>
            <pre tabIndex={0} aria-label="Embed snippet" className="mt-3 overflow-x-auto rounded-xl border border-ink/10 bg-panel/40 p-4 text-xs leading-5 text-ink/70"><code>{`<iframe src="https://peptidehormone.com/embed/half-life?a=oxytocin&b=bpc-157" title="Peptide Hormone half-life comparison" width="100%" height="420" loading="lazy"></iframe>`}</code></pre>
          </section>
          <section aria-label="Dataset documentation" className="mt-6 max-w-3xl space-y-3 text-sm leading-6">
            <h3 className="font-display text-xl">{pkDataset.name}</h3>
            <p>{pkDataset.description}</p>
            <p>Peptide Hormone. <cite>{pkDataset.name}</cite>. Dataset, version {PK_VERSION}. <a className="text-accent underline" href={pkDataset.path}>Half-life explorer</a>.</p>
            <CitePage title={pkDataset.name} version={PK_VERSION} published={PK_VERSION} url={SITE_URL + pkDataset.path} canonical={SITE_URL + pkDataset.path} />
            <details>
              <summary className="cursor-pointer py-2 text-accent">CSV fields and revision history</summary>
              <dl className="space-y-3">
                <div><dt className="font-mono">version · molecule · monograph</dt><dd>Release date, catalog name and reference URL. The full download ignores filters.</dd></div>
                <div><dt className="font-mono">catalog_half_life · lower_minutes · upper_minutes</dt><dd>Original wording and endpoints converted to minutes, using 60 per hour and 1,440 per day. A point repeats both endpoints. Blank endpoints indicate no comparable interval. No model presets enter the scale.</dd></div>
                <div><dt className="font-mono">basis · source_species · route</dt><dd>Evidence category and the population and route of the cited record where known. Unavailable means no catalog half-life.</dd></div>
                <div><dt className="font-mono">context · pk_sources</dt><dd>Interpretation limits and source URLs separated by vertical bars. A blank source field indicates no dedicated citation.</dd></div>
              </dl>
              <p className="mt-4"><time>{PK_VERSION}</time> · Initial explorer and CSV. The evidence review added sources for ten records in the first pass and 24 more in the second.</p>
              <Link href="/methodology" className="text-accent underline">Evidence grading method</Link>
            </details>
          </section>
          <section id="model-assumptions" className="mt-16 max-w-2xl scroll-mt-24">
            <Kicker>Model assumptions</Kicker>
            <h2 className="font-display text-2xl font-semibold">The pharmacokinetics</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink/70">
              <p>
                <strong className="text-ink">Half-life (t½)</strong> is the time for
                the amount in the body to fall by half. After one half-life 50%
                remains, after two 25%, and after about five half-lives roughly 97%
                is gone — the common rule of thumb for when a single dose is
                effectively cleared.
              </p>
              <p>
                The fraction remaining after time <em>t</em> is 2<sup>−t / t½</sup>, with
                time and half-life in the same units. For repeated doses, the curve adds
                the amount remaining from each preceding dose to the current dose at administration.
              </p>
              <p>
                <strong className="text-ink">Accumulation</strong> happens when the
                next dose arrives before the last is gone. The ratio of the dosing
                interval to the half-life sets everything: dose often relative to
                the half-life and levels climb to a high, stable plateau with little
                swing; dose rarely, so each dose largely clears before the next, and
                levels barely accumulate but fluctuate widely.
              </p>
              <p>
                <strong className="text-ink">Steady state</strong> — where input
                balances elimination — is reached after roughly four to five
                half-lives regardless of how often you dose. Dosing more frequently
                raises the plateau; it does not arrive sooner.
              </p>
              <AskResearch source="tool" topic="half-life evidence" />
            </div>
            <p className="mt-6 rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              A simplified one-compartment model for understanding pharmacokinetic
              behavior. Real compounds have absorption phases, multi-compartment
              distribution, and nonlinear clearance this does not capture.
            </p>
          </section>

          <div className="mt-12 rounded-2xl border border-ink/10 bg-panel/40 p-6">
            <h3 className="font-display text-base font-semibold">Put it in context</h3>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
              <li>
                <Link href="/catalog" className="text-ink/75 transition-colors hover:text-accent">
                  → Browse the catalog — every molecule profile lists its half-life
                </Link>
              </li>
              <li>
                <Link href="/insights/peptide-half-life-engineering" className="text-ink/75 transition-colors hover:text-accent">
                  → How a peptide&rsquo;s half-life is engineered
                </Link>
              </li>
              <li>
                <Link href="/insights/the-week-is-not-flat" className="text-ink/75 transition-colors hover:text-accent">
                  → Why a weekly drug isn&rsquo;t a flat week
                </Link>
              </li>
              <li>
                <Link href="/tools/cycle-planner" className="text-ink/75 transition-colors hover:text-accent">
                  → Cycle planner — accumulation over a schedule
                </Link>
              </li>
            </ul>
          </div>

        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
