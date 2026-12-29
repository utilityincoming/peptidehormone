import { SequenceAtlas } from "@/components/tools/SequenceAtlas";
import { atlasUrl } from "@/lib/sequence-atlas";
import { Kicker } from "@/components/Kicker";
import { pageMetadata } from "@/lib/meta";
import { TOOLS } from "@/lib/tools";
import { sequenceFor } from "@/lib/sequences";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import AnalogComparer, { OtherComparison } from "@/components/tools/AnalogComparer";
import { JsonLd } from "@/components/JsonLd";
import { toolLd } from "@/lib/jsonld";
import { getHormone } from "@/lib/hormones";
import { compareHref, uniqueComparePairs } from "@/lib/compare";

const FEATURED: [string, string][] = [
  ["semaglutide", "tirzepatide"],
  ["glp-1", "semaglutide"],
  ["semaglutide", "liraglutide"],
  ["tirzepatide", "retatrutide"],
  ["cjc-1295", "ipamorelin"],
  ["bpc-157", "tb-500"],
];

const tool = TOOLS.find(t => t.href === "/tools/compare")!;

type Params = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: Params }): Promise<Metadata> {
  if ((await searchParams).view === "sequences") return pageMetadata({
    path: atlasUrl,
    title: "Molecular sequence atlas",
    description: "Inspect documented peptide sequences, compare forms with shared numbering and download supported backbone FASTA files.",
  });
  return pageMetadata({
    path: tool.href,
    title: "Peptide Comparison Tool — Half-Lives & Receptor Actions",
    description: tool.blurb,
  });
}

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Params;
}) {
  const { ids, view, molecule, partner } = await searchParams;
  if (view === "sequences") {
    return <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <Container className="py-6 md:py-12">
          <SequenceAtlas slug={Array.isArray(molecule) ? "" : molecule} partner={Array.isArray(partner) ? undefined : partner} />
        </Container>
      </main>
      <SiteFooter />
    </>;
  }
  const initialSlugs = (Array.isArray(ids) ? ids : [ids ?? ""])
    .flatMap(value => value.split(","))
    .map(slug => slug.trim())
    .filter(Boolean);

  return (
    <>
      <JsonLd
        data={toolLd({ path: tool.href, name: tool.name, description: tool.blurb })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-6 md:py-12">
          <nav aria-label="Breadcrumb" className="crumbs flex items-center gap-2 text-sm text-ink/45">
            <Link href="/tools" className="hover:text-ink">Tools</Link>
            <span aria-hidden>/</span>
            <span className="text-ink/70">Analog comparison</span>
          </nav>
          <header className="mt-5 max-w-2xl">
            <h1 className="font-display text-4xl font-semibold">Analog comparison</h1>
            <p className="mt-2 leading-6 text-secondary">Compare half-lives, receptor actions and evidence for up to eight peptides.</p>
          </header>

          <AnalogComparer key={initialSlugs.join(",")} initialSlugs={initialSlugs} pairGuides={uniqueComparePairs()}>

          <section className="mt-16 max-w-3xl" aria-labelledby="comparison-example">
            <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto]">
              <Kicker>Worked example</Kicker>
              <h2 id="comparison-example" className="font-display text-2xl font-semibold">What changed, and how do we know?</h2>
              <Link className="sequence-example" href="/tools/compare?ids=oxytocin,vasopressin">
                <span>Oxytocin / vasopressin <span aria-hidden="true">↗</span></span>
                {["oxytocin", "vasopressin"].map(slug => {
                  const residues = sequenceFor(slug)?.residues ?? "";
                  const reference = sequenceFor(slug === "oxytocin" ? "vasopressin" : "oxytocin")?.residues;
                  return <span className="example-chain" key={slug} aria-label={`${slug}: ${residues}`}>
                    {Array.from(residues, (aa, i) => <span aria-hidden="true" key={i} data-diff={aa !== reference?.[i]}>{aa}</span>)}
                  </span>;
                })}
              </Link>
            </div>
            <div className="mt-5 rounded-lg border border-ink/10 bg-panel/40 p-5">
              <h3 className="font-semibold">Oxytocin and vasopressin have distinct roles</h3>
              <dl className="mt-4 grid gap-5 text-sm leading-6 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold">Oxytocin</dt>
                  <dd>Oxytocin receptor activity supports uterine contraction and milk ejection.</dd>
                  <dd><a href="https://www.uniprot.org/uniprotkb/P01178/entry" className="text-accent underline">UniProt oxytocin record</a></dd>
                </div>
                <div>
                  <dt className="font-semibold">Vasopressin</dt>
                  <dd>V2 receptor activity in the kidney supports water reabsorption.</dd>
                  <dd><a href="https://www.uniprot.org/uniprotkb/P01185/entry" className="text-accent underline">UniProt vasopressin record</a></dd>
                </div>
              </dl>
              <p className="mt-4 text-sm leading-6 text-secondary">
                When comparing half-life, check which form was measured and how it was given.
                A half-life describes persistence under those conditions, while an outcome study
                measures what happened to participants.
              </p>
              <div className="tap-row mt-4 flex flex-wrap gap-4 text-sm font-medium text-accent">
                <Link href="/insights/two-residues-apart" className="underline">Read Two Residues Apart</Link>
              </div>
            </div>
          </section>

          <section className="mt-16 max-w-2xl">
            <Kicker>Interpretation</Kicker>
            <h2 className="font-display text-2xl font-semibold">How to read a lineage</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink/70">
              <p>
                Start with the receptor to see where the molecules act. Then check which
                responses researchers measured. Molecules that share a receptor can still differ
                in signaling, persistence, and clinical outcomes.
              </p>
              <p>
                Molecular weight describes the size of the molecule. Half-life describes how
                quickly it is eliminated in a particular study. For clinical comparisons,
                look for studies that measured the outcome directly.
              </p>
              <p>
                Want the dosing consequences of those half-lives? Each molecule links
                straight into the{" "}
                <Link href="/tools/half-life" className="text-accent underline decoration-accent/40 underline-offset-2 hover:decoration-accent">
                  half-life &amp; dosing calculator
                </Link>
                .
              </p>
            </div>
            <p className="mt-6 rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              Reference-grade approximations for the native or representative form of
              each molecule. Engineered formulations (depots, extended-release) differ
              substantially.
            </p>
          </section>

          <section className="mt-14">
            <Kicker>Further reading</Kicker>
            <h2 className="font-display text-2xl font-semibold">More head-to-head comparisons</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/55">
              Explore receptor actions and evidence for another pair, or browse{" "}
              <Link href="/compare" className="text-accent hover:underline">
                all comparisons
              </Link>
              .
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {FEATURED.map(([a, b]) => {
                const ha = getHormone(a);
                const hb = getHormone(b);
                if (!ha || !hb) return null;
                return (
                  <OtherComparison key={`${a}-${b}`} href={compareHref(a, b)}>
                    <Link
                      href={compareHref(a, b)}
                      className="inline-flex rounded-full border border-ink/12 bg-panel/40 px-3 py-1.5 text-xs text-ink/70 hover:border-accent/50 hover:text-ink"
                    >
                      {ha.abbr ?? ha.name} vs {hb.abbr ?? hb.name}
                    </Link>
                  </OtherComparison>
                );
              })}
            </ul>
          </section>
          </AnalogComparer>
          <Link className="mt-8 inline-flex min-h-11 items-center text-accent underline" href={atlasUrl}>Explore the molecular sequence atlas</Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
