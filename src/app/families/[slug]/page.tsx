import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FAMILIES, getFamily } from "@/lib/families";
import { getHormone, hormonesByFamily, type Hormone } from "@/lib/hormones";
import { comparePairPath, uniqueComparePairs } from "@/lib/compare";
import { insightsForFamily } from "@/lib/insights";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FamilyGlyph } from "@/components/FamilyGlyph";
import { JsonLd } from "@/components/JsonLd";
import { familyLd } from "@/lib/jsonld";
import { composeMetaDescription, pageMetadata } from "@/lib/meta";
import { GlanceTable } from "@/components/GlanceTable";
import { compoundTierClasses } from "@/components/evidence";

// Resolve a family signal label to its hormone detail page, if one exists.
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function hormoneSlugFor(signalName: string, fam: Hormone[]): string | undefined {
  const n = norm(signalName);
  if (n.length < 2) return undefined;
  // Exact match on abbreviation or name wins first, so a signal like "Glucagon"
  // does not get captured by "Glucagon-like peptide-1" via the prefix fallback.
  const exact = fam.find((h) => (h.abbr && norm(h.abbr) === n) || norm(h.name) === n);
  if (exact) return exact.slug;
  if (n.length >= 4) {
    const prefix = fam.find((h) => norm(h.name).startsWith(n));
    if (prefix) return prefix.slug;
  }
  return undefined;
}

export function generateStaticParams() {
  return FAMILIES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const family = getFamily(slug);
  if (!family) return { title: "Not found" };
  // Hero shows `family.tagline`; the meta description leads with it and, when
  // short, borrows the first sentence of the family overview to fill out length.
  const description = composeMetaDescription(family.tagline, family.overview?.[0]);
  const path = `/families/${family.slug}`;
  return pageMetadata({ path, title: family.name, description, image: `${path}/opengraph-image` });
}

export default async function FamilyHub({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const family = getFamily(slug);
  if (!family) notFound();

  const others = FAMILIES.filter((f) => f.slug !== family.slug);
  const famHormones = hormonesByFamily(family.slug);
  const comparisons = uniqueComparePairs().filter((pair) => pair.some((slug) => getHormone(slug)?.family === family.slug));
  const familyPair = comparisons.find(pair => pair.every(slug => getHormone(slug)?.family === family.slug));
  // The /compare index groups by the first molecule's family; only link the anchor when it exists.
  const hasCompareSection = comparisons.some((pair) => getHormone(pair[0])?.family === family.slug);
  const matchupGroups = new Map<string, typeof comparisons>();
  for (const pair of comparisons) {
    const subject = getHormone(pair[0])?.family === family.slug ? pair[0] : pair[1];
    const entries = matchupGroups.get(subject);
    if (entries) entries.push(pair);
    else matchupGroups.set(subject, [pair]);
  }
  const analogs = famHormones.filter((x) => x.type === "analog");
  const deepDives = insightsForFamily(family.slug);
  const readingGroups = new Map<string, typeof deepDives>();
  for (const essay of deepDives) {
    const key = essay.hormones?.find(slug => getHormone(slug)?.family === family.slug) ?? "";
    const entries = readingGroups.get(key);
    if (entries) entries.push(essay);
    else readingGroups.set(key, [essay]);
  }

  return (
    <>
      <JsonLd data={familyLd(family, famHormones)} />
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Hub hero ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex items-center gap-2 text-sm text-ink/45">
              <Link href="/#families" className="hover:text-ink">Families</Link>
              <span aria-hidden>/</span>
              <span className={family.accent}>{family.name}</span>
            </nav>
            <span
              className={`mt-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${family.accent}`}
              style={{
                backgroundColor: "color-mix(in oklab, currentColor 12%, transparent)",
              }}
            >
              <FamilyGlyph slug={family.slug} className="h-8 w-8" />
            </span>
            <h1 className={`mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl ${family.accent}`}>
              {family.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
              {family.tagline}
            </p>
            <p className="mt-5 font-mono text-xs uppercase tracking-wide text-ink/40">
              {family.examples}
            </p>
          </Container>
        </section>

        <Container className="grid gap-16 py-16 md:grid-cols-[1.6fr_1fr] md:py-20">
          {/* ── Main column ── */}
          <div className="min-w-0">
            <section>
              <h2 className="font-display text-2xl font-semibold">Overview</h2>
              <div className="mt-5 space-y-4">
                {family.overview.map((p, i) => (
                  <p key={i} className="text-[15px] leading-7 text-ink/70">{p}</p>
                ))}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl font-semibold">At a glance</h2>
              <p className="mt-3 mb-5 text-sm leading-6 text-ink/55">
                Sort the family by name, evidence, mass, or half-life. The table stays on this page.
              </p>
              <GlanceTable
                rows={famHormones.map((h) => ({
                  slug: h.slug,
                  name: h.name,
                  abbr: h.abbr,
                  receptor: h.receptor,
                  evidence: h.evidence ?? "Established",
                  evidenceClass: compoundTierClasses(h.evidence ?? "Established"),
                  mw: h.mw,
                  mwApprox: h.mwApprox,
                  halfLife: h.halfLife,
                  halfLifeMin: h.halfLifeMin,
                }))}
              />
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Key signals</h2>
              <div className="mt-5 overflow-hidden reference-card">
                {family.signals.map((s, i) => {
                  const slug = hormoneSlugFor(s.name, famHormones);
                  return (
                    <div
                      key={s.name}
                      className={`flex flex-col gap-1 p-5 sm:flex-row sm:gap-6 ${
                        i > 0 ? "border-t border-ink/[0.06]" : ""
                      }`}
                    >
                      <div className={`shrink-0 font-mono text-sm font-medium sm:w-44 ${family.accent}`}>
                        {slug ? (
                          <Link href={`/hormones/${slug}`} className="tap underline decoration-current/30 underline-offset-4 hover:decoration-current">
                            {s.name}
                          </Link>
                        ) : (
                          s.name
                        )}
                      </div>
                      <p className="text-sm leading-6 text-ink/65">{s.role}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="mt-12">
              <h2 className="font-display text-2xl font-semibold">Reference notes</h2>
              <ul className="mt-5 divide-y divide-ink/10">
                {family.notes.map((n, i) => (
                  <li key={i} className="py-3 text-sm leading-6 text-secondary">
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </section>

            {deepDives.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-semibold">Deep-dives in this family</h2>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  Long-form articles on how these molecules actually work — mechanism,
                  evidence, and the state of the science.
                </p>
                <div className="mt-6 grid items-start gap-3">
                  {Array.from(readingGroups, ([subject, entries], index) => {
                    const molecule = getHormone(subject);
                    return (
                      <details key={subject} open={index === 0} className="reference-card bg-surface">
                        <summary className="cursor-pointer px-4 py-3 font-display font-semibold">
                          {molecule?.name ?? "Family overview"}
                          <span className="ml-2 text-xs font-normal text-muted">{entries.length} {entries.length === 1 ? "essay" : "essays"}</span>
                          {molecule && (
                            <span className="mt-2 block w-fit rounded-sm bg-panel px-2 py-1 font-sans text-xs font-normal text-secondary">
                              {molecule.receptor}
                            </span>
                          )}
                        </summary>
                        <ul className="divide-y divide-ink/10 border-t border-ink/10">
                          {entries.map((essay) => (
                            <li key={essay.slug}>
                              <Link href={`/insights/${essay.slug}`} className="group grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
                                <span className="font-medium group-hover:text-accent">{essay.title}</span>
                                <span className="text-xs leading-6 tabular-nums text-muted">{essay.readingMinutes} min read</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    );
                  })}
                </div>
              </section>
            )}

            {family.seeAlso && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-semibold">Across the network</h2>
                <p className="mt-3 text-[15px] leading-7 text-ink/70">{family.seeAlso.note}</p>
                <a
                  href={family.seeAlso.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform hover:translate-x-0.5"
                >
                  Visit {family.seeAlso.label} <span aria-hidden>→</span>
                </a>
              </section>
            )}

            {analogs.length > 0 && (
              <section className="mt-12">
                <h2 className="font-display text-2xl font-semibold">Analogs &amp; therapeutics</h2>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  Engineered molecules built on this family&rsquo;s biology — same
                  receptors, re-tuned for stability and duration.
                </p>
                <div className="mt-5 grid gap-px overflow-hidden reference-card bg-ink/10 grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))]">
                  {analogs.map((a) => (
                    <Link key={a.slug} href={`/hormones/${a.slug}`} className="group bg-surface p-5 transition-colors hover:bg-panel">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold">{a.name}</span>
                        <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium ${compoundTierClasses(a.evidence ?? "Established")}`}>{a.evidence ?? "Established"}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-ink/60">{a.summary}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="min-w-0 space-y-8">
            <section className="reference-card border-t-[3px] border-t-[var(--accent-teal)] bg-panel p-5">
              <h2 className="font-display text-lg font-semibold">Comparisons &amp; tools</h2>
              <ul className="mt-3 grid gap-2 text-sm">
                {familyPair && (
                  <li>
                    <SidebarAction href={`/compare/${comparePairPath(...familyPair)}`} kicker="Featured comparison">
                      {getHormone(familyPair[0])?.name} <span className="font-normal text-muted">vs</span> {getHormone(familyPair[1])?.name}
                    </SidebarAction>
                  </li>
                )}
                {hasCompareSection && (
                  <li>
                    <SidebarAction href={`/compare#${family.slug}`} kicker="Browse">
                      All {family.name.toLowerCase()} comparisons
                    </SidebarAction>
                  </li>
                )}
                <li>
                  <SidebarAction href="/tools/compare" kicker="Interactive">
                    Build a custom lineup
                  </SidebarAction>
                </li>
              </ul>
              <details className="tap-details mt-5 border-t border-ink/10 pt-3 text-sm">
                <summary className="cursor-pointer font-medium">Model a family member’s half-life</summary>
                {famHormones.map(h => <Link key={h.slug} href={`/tools?molecule=${h.slug}#half-life`} className="block py-2 text-accent hover:underline">{h.name} · {h.halfLifeMin == null ? "Unknown" : h.halfLife}</Link>)}
              </details>
              {comparisons.length > 0 && (
                <details className="tap-details mt-4 border-t border-ink/10 pt-3 text-sm">
                  <summary className="cursor-pointer font-medium">Family comparisons ({comparisons.length})</summary>
                  {Array.from(matchupGroups, ([subject, pairs]) => (
                    <div key={subject} className="mt-4">
                      <h3 className="font-semibold">{getHormone(subject)?.name}</h3>
                      <ul className="mt-1 divide-y divide-ink/10">
                        {pairs.map(([a, b]) => (
                          <li key={comparePairPath(a, b)}>
                            <Link href={`/compare/${comparePairPath(a, b)}`} className="block py-2 text-accent hover:underline">
                              {getHormone(a)?.name} vs {getHormone(b)?.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </details>
              )}
            </section>
            <div className="reference-card bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Ask the research agent</h3>
              <p className="mt-2 text-sm leading-6 text-ink/55">
                Grounded answers with citations from PubChem, UniProt,
                ClinicalTrials.gov, and PubMed.
              </p>
              <ul className="mt-4 space-y-2">
                {family.questions.map((q) => (
                  <li key={q}>
                    <Link
                      href={`/research?q=${encodeURIComponent(q)}`}
                      className="group flex items-start gap-2 text-sm leading-6 text-ink/75 transition-colors hover:text-accent"
                    >
                      <span className="mt-0.5 text-ink/30 transition-colors group-hover:text-accent" aria-hidden>→</span>
                      <span>{q}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="reference-card p-6">
              <h3 className="font-display text-base font-semibold">Other families</h3>
              <ul className="tap-list mt-4 space-y-2.5 text-sm">
                {others.map((f) => (
                  <li key={f.slug}>
                    <Link
                      href={`/families/${f.slug}`}
                      className={`transition-colors hover:text-ink ${f.accent}`}
                    >
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <p className="rounded-2xl border border-ink/[0.06] bg-surface-deep p-5 text-xs leading-5 text-ink/40">
              Educational reference only. Not medical advice, diagnosis, or
              treatment. Mechanisms are summarized from public scientific
              literature and may simplify active areas of research.
            </p>
          </aside>
        </Container>
      </main>

      <SiteFooter />
    </>
  );
}

function SidebarAction({ href, kicker, children }: { href: string; kicker: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-[var(--card-radius)] border border-[var(--card-rule)] bg-surface px-3 py-2.5 transition-colors hover:border-accent"
    >
      <span className="grid min-w-0 flex-1">
        <span className="font-mono text-[11px] uppercase tracking-wide text-muted">{kicker}</span>
        <span className="font-semibold leading-5 text-ink group-hover:text-accent">{children}</span>
      </span>
      <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">→</span>
    </Link>
  );
}
