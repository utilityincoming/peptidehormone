import { sequenceFor } from "@/lib/sequences";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import AnalogComparer from "@/components/tools/AnalogComparer";
import { JsonLd } from "@/components/JsonLd";
import { toolLd } from "@/lib/jsonld";
import { getHormone } from "@/lib/hormones";
import { comparePairPath } from "@/lib/compare";

const FEATURED: [string, string][] = [
  ["semaglutide", "tirzepatide"],
  ["glp-1", "semaglutide"],
  ["semaglutide", "liraglutide"],
  ["tirzepatide", "retatrutide"],
  ["cjc-1295", "ipamorelin"],
  ["bpc-157", "tb-500"],
];

const DESCRIPTION =
  "Compare peptide hormones and their engineered analogs side by side — type, evidence tier, receptor, molecular weight, and half-life on one log-scaled axis. See how an analog's half-life jumps from minutes to days versus its native hormone. Educational only.";

export const metadata: Metadata = {
  title: "Analog comparison tool",
  alternates: { canonical: "/tools/compare" },
  description: DESCRIPTION,
  openGraph: {
    title: "Analog comparison tool · Peptide Hormone",
    description: DESCRIPTION,
    url: "/tools/compare",
    type: "website",
    siteName: "Peptide Hormone",
    images: ["/opengraph-image"],
  },
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string }>;
}) {
  const { ids } = await searchParams;
  const initialSlugs = ids ? ids.split(",").map((s) => s.trim()).filter(Boolean) : undefined;

  return (
    <>
      <JsonLd
        data={toolLd({
          path: "/tools/compare",
          name: "Analog comparison",
          description:
            "Compare peptide hormones and their engineered analogs side by side — type, evidence tier, receptor, molecular weight, and half-life on one log-scaled axis.",
        })}
      />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-12 md:py-16">
          <nav className="flex items-center gap-2 text-sm text-ink/45">
            <Link href="/tools" className="hover:text-ink">Tools</Link>
            <span aria-hidden>/</span>
            <span className="text-ink/70">Analog comparison</span>
          </nav>
          <header className="compare-hero">
            <div>
              <h1>Analog comparison</h1>
              <p>Compare receptor actions, sequence changes and half-lives across native peptides and engineered analogs.</p>
            </div>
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
          </header>

          <div className="mt-5">
            <AnalogComparer key={initialSlugs?.join(",") ?? "default"} initialSlugs={initialSlugs} />
          </div>

          <section className="mt-16 max-w-3xl" aria-labelledby="comparison-example">
            <div className="flex items-center gap-4">
              <Image src="/artwork/compare-chains.webp" alt="" width={64} height={64} className="rounded-sm" />
              <h2 id="comparison-example" className="font-display text-2xl font-semibold">What changed, and how do we know?</h2>
            </div>
            <figure className="mt-5 rounded-lg border border-ink/10 bg-panel/40 p-5">
              <figcaption className="font-semibold">Oxytocin and vasopressin have distinct roles</figcaption>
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
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium text-accent">
                <Link href="/tools/compare?ids=oxytocin,vasopressin" className="underline">Compare these hormones</Link>
                <Link href="/insights/two-residues-apart" className="underline">Read Two Residues Apart</Link>
              </div>
            </figure>
          </section>

          <section className="mt-16 max-w-2xl">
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
              substantially. Educational only — not medical advice, dosing guidance,
              or a recommendation to use any substance.
            </p>
          </section>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-semibold">Indexable comparisons</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/55">
              Static pages for the pairs people search — same table, no JavaScript required
              to read. Full list on{" "}
              <Link href="/compare" className="text-accent hover:underline">
                /compare
              </Link>
              .
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {FEATURED.map(([a, b]) => {
                const ha = getHormone(a);
                const hb = getHormone(b);
                if (!ha || !hb) return null;
                return (
                  <li key={`${a}-${b}`}>
                    <Link
                      href={`/compare/${comparePairPath(a, b)}`}
                      className="inline-flex rounded-full border border-ink/12 bg-panel/40 px-3 py-1.5 text-xs text-ink/70 hover:border-accent/50 hover:text-ink"
                    >
                      {ha.abbr ?? ha.name} vs {hb.abbr ?? hb.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
