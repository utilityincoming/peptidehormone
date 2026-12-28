import { referenceDates } from "@/lib/reference-dates";
import { CitePage } from "@/components/CitePage";
import { SITE_URL } from "@/lib/jsonld";
import { Inline } from "@/components/Inline";
import { AskResearch } from "@/components/AskResearch";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { aliasesFor } from "@/lib/aliases";
import { referencesFor } from "@/lib/references";
import { notFound, permanentRedirect } from "next/navigation";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { CompareTable } from "@/components/tools/CompareTable";
import { regulatoryFor } from "@/lib/regulatory";
import PairPicker from "@/components/tools/PairPicker";
import { HORMONES, getHormone } from "@/lib/hormones";
import { insightsForHormone } from "@/lib/insights";
import {
  uniqueComparePairs,
  comparePairPath,
  compareHref,
  canonicalComparePair,
  parseComparePair,
  staticComparePairs,
  compareFaq,
  comparisonFacts,
  comparisonSummary,
  compareMetaTitle,
  compareMetaDescription,
} from "@/lib/compare";
import { compareLd } from "@/lib/jsonld";
import { comparisonTrials } from "@/lib/comparison-trials";
import { comparisonEditorial } from "@/lib/compare-editorials";
import { BpcTbComparison } from "@/components/compare-bpc-tb";
import { SemaTirzComparison } from "@/components/compare-sema-tirz";

export function generateStaticParams() {
  return staticComparePairs().map(([a, b]) => ({ pair: comparePairPath(a, b) }));
}

// Only the enumerated pairs exist. Without this, any two catalog slugs joined by
// "-vs-" would render on demand — an unbounded crawl surface of thin pages that
// shows up in Search Console as "Crawled – currently not indexed".
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>;
}): Promise<Metadata> {
  const { pair } = await params;
  const parsed = parseComparePair(pair);
  if (!parsed) return { title: "Not found" };
  const a = getHormone(parsed[0]);
  const b = getHormone(parsed[1]);
  if (!a || !b) return { title: "Not found" };
  const title = compareMetaTitle(a, b);
  const description = compareMetaDescription(a, b);
  // The reverse order of a pair is the same page; both directions declare the
  // canonical direction so Google consolidates them instead of flagging a duplicate.
  const [ca, cb] = canonicalComparePair(a.slug, b.slug);
  const canonical = `/compare/${comparePairPath(ca, cb)}`;
  return pageMetadata({ path: canonical, title, description, image: `${canonical}/opengraph-image` });
}

export default async function ComparePairPage({
  params,
}: {
  params: Promise<{ pair: string }>;
}) {
  const { pair } = await params;
  const parsed = parseComparePair(pair);
  if (!parsed) notFound();
  const a = getHormone(parsed[0]);
  const b = getHormone(parsed[1]);
  if (!a || !b) notFound();

  if (a.slug > b.slug) permanentRedirect("/compare/" + comparePairPath(b.slug, a.slug));
  const faqs = compareFaq(a, b);
  const editorial = comparisonEditorial(a.slug, b.slug);
  const pairs = uniqueComparePairs();
  const relatedEditorials = editorial ? [] : pairs.filter(([left, right]) =>
    (parsed.includes(left) || parsed.includes(right)) && comparisonEditorial(left, right)
  );
  const timelines = [a, b].flatMap(h => {
    const row = regulatoryFor(h.slug);
    if (!row) return [];
    const records = row.approvalRecords ?? (
      row.status === "approved" && row.source && new URL(row.source.url).hostname.endsWith(".fda.gov")
        ? [row.source] : []
    );
    return records.length ? [{ hormone: h, basis: row.basis, records }] : [];
  });

  // Deep-dives that treat either molecule — closes the compare ↔ insights loop.
  // Molecule a's pieces first, then b's, deduped; primary-subject order preserved.
  const deepDives = Array.from(
    new Map(
      [...insightsForHormone(a.slug), ...insightsForHormone(b.slug)].map((i) => [i.slug, i]),
    ).values(),
  ).slice(0, 6);
  // Structured data carries the canonical URL so both directions describe one entity.
  const canonicalPair = comparePairPath(...canonicalComparePair(a.slug, b.slug));
  const dates = referenceDates("/compare/" + canonicalPair);
  const evidence = comparisonTrials(canonicalPair);

  return (
    <>
      <JsonLd data={compareLd(a, b, canonicalPair, faqs)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
            <Link href="/compare" className="hover:text-ink">
              Comparisons
            </Link>
            <span aria-hidden>/</span>
            <span className="text-ink/70">
              {a.abbr ?? a.name} vs {b.abbr ?? b.name}
            </span>
          </nav>
          <h1 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
            {a.name} vs {b.name}
          </h1>
          {!editorial && <div className="compare-origin">
            <span>{evidence ? "Comparison with trial evidence" : "Auto-generated comparison"}</span>
            {relatedEditorials.map(([left, right]) => <Link key={left + right} href={compareHref(left, right)}>
              Related editorial · {getHormone(left)!.name} vs {getHormone(right)!.name}
            </Link>)}
          </div>}
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/65">
            {editorial?.intro ?? evidence?.intro ?? `${comparisonSummary(a)} ${comparisonSummary(b)}`}
          </p>

          {dates.updated && <p className="mt-3 text-sm text-secondary">Comparison updated · <time>{dates.updated}</time>
            {evidence && <> · <a className="text-accent underline" href="#trial-evidence">Trial evidence</a></>}
          </p>}
          <CitePage {...dates} title={a.name + " vs " + b.name} url={SITE_URL + "/compare/" + canonicalPair} canonical={SITE_URL + "/compare/" + canonicalPair} />
          <PairPicker currentPair={pair} key={pair} options={HORMONES.map(({slug,name}) => ({slug,name}))} pairs={pairs} initial={[a.slug,b.slug]} />
          {evidence && (
            <section aria-labelledby="trial-evidence" className="reference-card mt-6 max-w-3xl p-5 sm:p-6">
              <h2 id="trial-evidence" className="font-display text-2xl font-semibold">{evidence.heading}</h2>
              {evidence.trials.map(trial => (
                <article key={trial.url} className="mt-5 space-y-2 leading-7">
                  <h3 className="flex flex-wrap items-baseline gap-x-3">
                    <a href={trial.url} className="font-semibold text-accent underline">{trial.name}</a>
                    <span className="text-sm text-secondary">{trial.publication}</span>
                  </h3>
                  {trial.registration && (
                    <a className="text-sm text-accent underline" href={trial.registration.url}>
                      Trial registration · {trial.registration.id}
                    </a>
                  )}
                  <p>{trial.design}</p>
                  <p>{trial.outcome}</p>
                </article>
              ))}
              <p className="mt-4 border-t border-ink/10 pt-3 text-sm leading-6 text-secondary">{evidence.context}</p>
            </section>
          )}
          <div className="mt-6">
            <CompareTable hormones={[a, b]} />
          </div>

          <p className="mt-4 text-xs leading-5 text-ink/40">
            {[a, b].some((h) => h.halfLifeMin != null) && "Half-life bars are on a logarithmic scale across the molecules shown. "}
            Reference values for the native or representative form.
          </p>

          <AskResearch source="comparison" topic={`${a.name} vs ${b.name}`}
            question={`What human trial evidence compares ${a.name} with ${b.name}? Separate direct comparisons from indirect evidence and cite the studies.`} />

          {timelines.length > 0 && (
            <details className="reference-card mt-6 max-w-3xl p-4">
              <summary className="cursor-pointer font-medium">FDA approval history</summary>
              {timelines.map(({ hormone, basis, records }) => (
                <section key={hormone.slug} className="mt-4">
                  <h2 className="font-semibold">{hormone.name}</h2>
                  <p className="mt-1 text-sm leading-6">{basis}</p>
                  <ul className="tap-list mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {records.map(record => (
                      <li key={record.url}><a className="text-accent underline" href={record.url}>{record.label}</a></li>
                    ))}
                  </ul>
                </section>
              ))}
            </details>
          )}

          {canonicalPair === "sermorelin-vs-tesamorelin" && (
            <section className="mt-8 max-w-prose" aria-labelledby="ghrh-evidence">
              <h2 id="ghrh-evidence" className="font-display text-2xl font-semibold">Sermorelin and tesamorelin in human studies</h2>
              <p className="mt-4">
                Sermorelin reproduces the first 29 amino acids of GHRH. Tesamorelin preserves all 44 and modifies
                the N-terminus. Both stimulate growth hormone release, but the clinical questions differed.
              </p>
              <p className="mt-4">
                <a className="text-accent underline" href="https://pubmed.ncbi.nlm.nih.gov/18031173/">The pediatric sermorelin review</a>{" "}
                describes testing pituitary reserve and treating growth hormone deficiency in children.
                The Geref approvals ended in 2009.
              </p>
              <p className="mt-4">
                In the <a className="text-accent underline" href="https://pubmed.ncbi.nlm.nih.gov/18057338/">26-week tesamorelin trial</a>,
                CT scans showed a 15.2% fall in visceral fat in the tesamorelin group and a 5.0% rise with placebo
                in adults with HIV and excess abdominal fat. The trial had no sermorelin arm, so it cannot establish
                which peptide would reduce visceral fat more.
              </p>
            </section>
          )}

          {editorial?.id === "bpc-tb" && <BpcTbComparison />}
          {editorial?.id === "sema-tirz" && <SemaTirzComparison />}

          {faqs.length > 0 && (
            <section className="mt-14 max-w-2xl">
              <h2 className="font-display text-2xl font-semibold">Common questions</h2>
              <dl className="mt-5 space-y-3">
                {faqs.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                    <dt className="font-display text-base font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {deepDives.length > 0 && (
            <section className="mt-14">
              <h2 className="font-display text-2xl font-semibold">Deep-dives on these molecules</h2>
              <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
                {deepDives.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/insights/${d.slug}`}
                    className="group bg-surface p-5 transition-colors hover:bg-panel"
                  >
                    <span className="font-display text-base font-semibold leading-snug transition-colors group-hover:text-accent">
                      {d.title}
                    </span>{" "}
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wide text-ink/40">
                      {d.readingMinutes} min read
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="mt-12">
            <h2 className="font-display text-2xl font-semibold">Mechanisms and sources</h2>
            <p className="mt-2 text-sm text-secondary">These references cover each molecule separately. A side-by-side comparison cannot establish relative efficacy.</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {[a, b].map(h => <article key={h.slug} className="reference-card p-5">
                <h3 className="font-display text-xl font-semibold"><Link href={`/hormones/${h.slug}`}>{h.name}</Link></h3>
                {aliasesFor(h.slug).length > 0 && (
                  <p className="mt-1 text-sm text-secondary">
                    {h.slug === "retatrutide" ? "Media nickname" : "Also known as"} {aliasesFor(h.slug).join(", ")}
                  </p>
                )}
                <p className="mt-3 leading-7">{h.mechanism}</p>
                <ul className="mt-4 space-y-3 text-sm text-accent">
                  {comparisonFacts(h).map(({ text, sources }) => (
                    <li key={text} className="text-ink/75">
                      {text}
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                        <Inline>{sources.map(source => (
                          <a className="text-accent underline" key={source.url} href={source.url}>{source.label}</a>
                        ))}</Inline>
                      </div>
                    </li>
                  ))}
                  {referencesFor(h.slug).map(r => <li key={r.pmid}>
                    <a className="underline" href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`}>{r.title}</a> ({r.year})
                  </li>)}
                </ul>
              </article>)}
            </div>
          </section>
          <p className="mt-10 text-sm text-ink/50">
            Open the{" "}
            <Link
              href={`/tools/compare?ids=${a.slug},${b.slug}`}
              className="text-accent hover:underline"
            >
              interactive comparison tool
            </Link>{" "}
            to add more molecules.{" "}
            <Link href={`/tools/half-life?picks=${a.slug},${b.slug}#pk`} className="text-accent underline">
              Compare half-life evidence for this pair
            </Link>
          </p>
        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}
