import { FamilyHero, FamilyStructures } from "@/components/atlas/FamilyAtlas";
import { hasFamilyMap } from "@/lib/family-maps";
import styles from "@/components/atlas/atlas.module.css";
import { Inline } from "@/components/Inline";
import { figureRegistry } from "@/lib/figure-registry";
import { AskResearch } from "@/components/AskResearch";
import { Kicker } from "@/components/Kicker";
import type { Metadata } from "next";
import Link from "next/link";
import { LINK } from "@/components/insight";
import { notFound } from "next/navigation";
import { FAMILIES, getFamily } from "@/lib/families";
import { getHormone, hormonesByFamily, type Hormone } from "@/lib/hormones";
import { compareHref, comparePairPath, uniqueComparePairs } from "@/lib/compare";
import { insightsForFamily } from "@/lib/insights";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FAMILY_SYMMETRY, FamilyEmblem } from "@/components/FamilyEmblem";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";
import { CardArt } from "@/components/CardArt";
import { TierPill } from "@/components/TierPill";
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
  const description = family.metaDescription ?? composeMetaDescription(family.tagline, family.overview?.[0]);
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

  const illustrated = hasFamilyMap(slug);
  const others = FAMILIES.filter((f) => f.slug !== family.slug);
  const nextFigure = figureRegistry();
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

  const emblem = (
    <div id="family-emblem" data-kind="mark" className={`mt-6 max-w-xs ${family.accent}`}>
      <div className="instrument-header">Family emblem</div>
      <FamilyEmblem slug={family.slug} size={96} title={`${family.name} emblem`} />
      <p className="figure-caption-serif">{FAMILY_SYMMETRY[family.slug]}</p>
      <p className="figure-credit">Peptide Hormone family index · geometric mark, not a deposited structure</p>
      <details className="figure-text"><summary>Full text version</summary>
        <p>{family.name}. {FAMILY_SYMMETRY[family.slug]} Drawn as a single-color tile. It does not encode sequence, structure, or evidence.</p>
      </details>
    </div>
  );
  const hero = illustrated && <FamilyHero slug={slug} n={nextFigure()} count={famHormones.length} />;
  const structures = illustrated && (
    <section id="family-structures" className={styles.structures}>
      <Kicker>Structural views</Kicker>
      <h2>Receptor structures</h2>
      <FamilyStructures slug={slug} n={nextFigure()} />
    </section>
  );
  const overview = (
    <section>
      <Kicker>Family profile</Kicker>
      <h2 className="font-display text-2xl font-semibold">Overview</h2>
      <div className="mt-5 space-y-4">
        {family.overview.map((p, i) => (
          <p key={i} className="text-[15px] leading-7 text-ink/70">{p}</p>
        ))}
        {family.slug === "incretins-metabolic" && (
          <p className="text-[15px] leading-7 text-ink/70">
            In the <Link href="/pipeline#q4-2026" className={LINK}>Q4 2026 trial sample</Link>,
            51 of 60 studies listed at least one member of this family. The trial comparing
            MariTide with semaglutide counts once even though both drugs belong here.
          </p>
        )}
        {family.slug === "neuropeptides" && (
          <p className="text-[15px] leading-7 text-ink/70">
            All five neuropeptide studies in the{" "}
            <Link href="/pipeline#q4-2026" className={LINK}>Q4 2026 registry sample</Link>{" "}
            listed oxytocin. Two were new registrations and three were updates to
            trials marked terminated.
          </p>
        )}
      </div>
    </section>
  );
  const glance = (
    <section className="mt-12">
      <Kicker>Catalog data</Kicker>
      <h2 className="font-display text-2xl font-semibold">At a glance</h2>
      <p className="mt-3 mb-5 text-sm leading-6 text-ink/55">
        Sort the family by name, evidence, mass, or half-life. The table stays on this page.
      </p>
      <FigurePlate n={nextFigure()} id="family-glance" label={family.name} pair={inkPairForFamily(family.slug)}
        caption="At a glance" credit="Peptide Hormone catalog"
        requiredTerms={["receptor", "Evidence", "MW", "Half-life", ...famHormones.map(h => h.name)]}
        textVersion={<ul>{famHormones.map(h => <li key={h.slug}>{h.name}: receptor {h.receptor}. Evidence: {h.evidence ?? "Established"}. MW: {h.mw ? `${h.mwApprox ? "≈" : "~"}${h.mw} Da` : "—"}. Half-life: {h.halfLife ?? "—"}.</li>)}</ul>}>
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
      </FigurePlate>
    </section>
  );

  return (
    <>
      <JsonLd data={familyLd(family, famHormones)} />
      <SiteHeader />

      <main id="main" tabIndex={-1} className={illustrated ? styles.family : "flex-1 outline-none"}>
        {illustrated ? (
          <>
            {hero}
            <Container className={styles.orientation}>
              {overview}
              {structures}
              {glance}
            </Container>
          </>
        ) : (
          <section className="relative overflow-hidden border-b border-ink/[0.06]">
            <Container className="relative py-16 md:py-20">
              <nav aria-label="Breadcrumb" className="crumbs flex items-center gap-2 text-sm text-ink/45">
                <Link href="/families" className="hover:text-ink">Families</Link>
                <span aria-hidden>/</span>
                <span className={family.accent}>{family.name}</span>
              </nav>
              {emblem}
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
        )}

        <Container className="grid gap-16 py-16 md:grid-cols-[1.6fr_1fr] md:py-20">
          {/* ── Main column ── */}
          <div className="min-w-0">
            {!illustrated && <>{overview}{glance}</>}
            <section id="signals" className="mt-12">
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
                {analogs.length === 0 && <Kicker>Reading room</Kicker>}
                <h2 className="font-display text-2xl font-semibold">Deep-dives in this family</h2>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  Long-form articles on how these molecules actually work — mechanism,
                  evidence, and the state of the science.
                </p>
                <div className="mt-6 grid items-start gap-3">
                  {Array.from(readingGroups).sort(([a], [b]) => (a === "" ? -1 : b === "" ? 1 : 0)).map(([subject, entries], index) => {
                    const molecule = getHormone(subject);
                    return (
                      <details key={subject} open={index === 0} className="reference-card bg-surface">
                        <summary className="cursor-pointer px-4 py-3 font-display font-semibold">
                          <Inline>{molecule?.name ?? "Family overview"}
                          <span className="ml-2 text-xs font-normal text-muted">{entries.length} {entries.length === 1 ? "essay" : "essays"}</span>
                          {molecule && (
                            <span className="mt-2 block w-fit rounded-sm bg-panel px-2 py-1 font-sans text-xs font-normal text-secondary">
                              {molecule.receptor}
                            </span>
                          )}</Inline>
                        </summary>
                        <ul className="divide-y divide-ink/10 border-t border-ink/10">
                          {entries.map((essay) => (
                            <li key={essay.slug}>
                              <Link href={`/insights/${essay.slug}`} className="group grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
                                <span className="font-medium group-hover:text-accent">{essay.title}</span>{" "}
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

            {analogs.length > 0 && (
              <section className="mt-12">
                <Kicker>Drug development</Kicker>
                <h2 className="font-display text-2xl font-semibold">Analogs &amp; therapeutics</h2>
                <p className="mt-3 text-sm leading-6 text-ink/55">
                  Engineered molecules built on this family&rsquo;s biology — same
                  receptors, re-tuned for stability and duration.
                </p>
                <div className="mt-5 grid gap-px overflow-hidden reference-card bg-ink/10 grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))]">
                  {analogs.map((a) => (
                    <Link key={a.slug} href={`/hormones/${a.slug}`} className="group flex flex-col gap-2 bg-raised p-4">
                      <CardArt slug={a.slug} family={family.slug} clause={a.card || a.summary} />
                      <span className="catalog-name">{a.name}</span>
                      <p className="catalog-desc text-ink/60">{a.summary}</p>
                      <TierPill tier={a.evidence ?? "Established"} familyAccent={family.accent} />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="min-w-0 space-y-8">
            <section className="reference-card border-t-[3px] border-t-[var(--accent-teal)] bg-panel p-5">
              <Kicker>Research tools</Kicker>
              <h2 className="font-display text-lg font-semibold">Comparisons &amp; tools</h2>
              <ul className="mt-3 grid gap-2 text-sm">
                {familyPair && (
                  <li>
                    <SidebarAction href={compareHref(...familyPair)}>
                      {getHormone(familyPair[0])?.name} <span className="font-normal text-muted">vs</span> {getHormone(familyPair[1])?.name}
                    </SidebarAction>
                  </li>
                )}
                {hasCompareSection && (
                  <li>
                    <SidebarAction href={`/compare#${family.slug}`}>
                      All {family.name.toLowerCase()} comparisons
                    </SidebarAction>
                  </li>
                )}
                <li>
                  <SidebarAction href="/tools/compare">
                    Build a custom lineup
                  </SidebarAction>
                </li>
              </ul>
              <details className="tap-details mt-5 border-t border-ink/10 pt-3 text-sm">
                <summary className="cursor-pointer font-medium">Model a family member’s half-life</summary>
                {famHormones.map(h => <Link key={h.slug} href={`/tools?molecule=${h.slug}#half-life`} className="block py-2 text-accent hover:underline">{h.name} · {h.halfLife ?? "No single estimate"}</Link>)}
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
                            <Link href={compareHref(a, b)} className="block py-2 text-accent hover:underline">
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

            <div className="reference-card p-6">
              <h3 className="font-display text-base font-semibold">Other families</h3>
              <ul className="tap-list mt-4 space-y-2.5 text-sm">
                {others.map((f) => (
                  <li key={f.slug}>
                    <Link
                      href={`/families/${f.slug}`}
                      className={`inline-flex items-center gap-2 transition-colors hover:text-ink ${f.accent}`}
                    >
                      <FamilyEmblem slug={f.slug} size={16} />
                      {f.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {illustrated && emblem}
          </aside>
        </Container>
        <Container className="border-t border-ink/10 pb-8">
          <AskResearch source="family" topic={family.name} question={family.questions[0]} />
        </Container>
      </main>

      <SiteFooter agent={false} />
    </>
  );
}

function SidebarAction({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-[var(--card-radius)] border border-[var(--card-rule)] bg-surface px-3 py-2.5 hover:border-accent"
    >
      <span className="grid min-w-0 flex-1">
        <span className="font-semibold leading-5 text-ink group-hover:text-accent">{children}</span>
      </span>
      <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">→</span>
    </Link>
  );
}
