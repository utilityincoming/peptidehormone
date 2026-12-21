import { figureRegistry } from "@/lib/figure-registry";
import pocket from "@/lib/structures/oxytocin-signal.json";
import { AskResearch } from "@/components/AskResearch";
import { JsonLd } from "@/components/JsonLd";
import { standalonePageLd } from "@/lib/jsonld";
import { Kicker } from "@/components/Kicker";
import { fundingStatement } from "@/lib/trust";
import { pageMetadata } from "@/lib/meta";
import { TOOLS } from "@/lib/tools";
import { referenceCounts } from "@/lib/reference-counts";
import Link from "next/link";
import { FigurePlate } from "@/components/figure/FigurePlate";
import Image from "next/image";
import pocketImages from "@/lib/structures/7RYC.assets";
import { FAMILIES, getFamily } from "@/lib/families";
import { homeReading } from "@/lib/home-reading";
import styles from "./home.module.css";
import { getHormone, HORMONES } from "@/lib/hormones";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FamilyEmblem } from "@/components/FamilyEmblem";
import { InsightCover } from "@/components/InsightCover";
import { SignalToolArtwork, shortHalfLife } from "@/components/home";
import HeroTimeline, { type TimelineSeries } from "@/components/HeroTimeline";
import { RetatrutidePropagation } from "@/components/figure/RetatrutidePropagation";
import { OxytocinPropagation } from "@/components/figure/OxytocinPropagation";
import { compoundTierClasses, regulatoryClasses } from "@/components/evidence";
import { regulatoryFor, regulatoryMeta, LAST_BROAD_REVIEW, formatAsOf } from "@/lib/regulatory";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Peptide Hormone — the peptide hormone catalog, graded by evidence",
  description: "Explore how peptide hormones carry signals. Compare native hormones and their analogs, examine receptor structures, and read the studies behind each profile.",
});

const PRINCIPLES: { icon: PrincipleName; title: string; body: string }[] = [
  {
    icon: "sourced",
    title: "Where the evidence comes from",
    body: "Monographs and explainers link to primary literature, structural data, and trial records so you can check the evidence and its limits.",
  },
  {
    icon: "research",
    title: "Using this reference",
    body: "These profiles explain the biology and summarize research findings. For advice about your own care, consult a clinician.",
  },
  {
    icon: "independent",
    title: "How this is funded",
    body: fundingStatement(),
  },
];

// Shortcuts under the hero lookup, straight to the most-read monographs. Names
// come from the catalog, and a slug that leaves the catalog drops out.
const HERO_CHIPS = ["semaglutide", "tirzepatide", "oxytocin", "bpc-157"].flatMap((slug) => {
  const h = getHormone(slug);
  return h ? [{ slug, name: h.name }] : [];
});

// At-a-glance coverage — counts driven from the data so they never drift.
// The page is a server component, so the large HORMONES array stays server-side.
// Each total links to the index it counts.
const STATS: { n: string; label: string; href: string }[] = [
  { n: `${referenceCounts.molecules}`, label: "molecules", href: "/catalog" },
  { n: `${referenceCounts.families}`, label: "signaling families", href: "/families" },
  { n: `${referenceCounts.essays}`, label: "essays", href: "/insights" },
  { n: `${referenceCounts.comparisons}`, label: "comparison pages", href: "/compare" },
  { n: `${referenceCounts.tools}`, label: "tools", href: "/tools" },
];

// The hero's lineage: native GLP-1 and the three molecules engineered from it,
// one receptor at a time. Only the presentation lives here — half-lives, the
// evidence tier and the regulatory standing are all read from the catalog, so
// the landing page cannot disagree with the monographs it links to.
const LINEAGE: {
  slug: string;
  name: string;
  receptors: string[];
  color: string;
  lead?: boolean;
  dash?: string;
}[] = [
  { slug: "glp-1", name: "Native GLP-1", receptors: ["GLP-1"], color: "var(--accent-amber)" },
  { slug: "semaglutide", name: "Semaglutide", receptors: ["GLP-1"], color: "var(--accent-blue)" },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    receptors: ["GIP", "GLP-1"],
    color: "var(--accent-teal)",
    // Shares teal with retatrutide, so it is told apart by dash.
    dash: "7 6",
  },
  {
    slug: "retatrutide",
    name: "Retatrutide",
    receptors: ["GIP", "GLP-1", "glucagon"],
    color: "var(--accent)",
    lead: true,
  },
];

function countByFamily(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const h of HORMONES) counts[h.family] = (counts[h.family] ?? 0) + 1;
  return counts;
}

function lineageSeries(): TimelineSeries[] {
  return LINEAGE.flatMap((l) => {
    const h = getHormone(l.slug);
    const reg = regulatoryFor(l.slug);
    if (!h?.halfLifeMin || !reg) return [];
    const meta = regulatoryMeta(reg.status);
    return [
      {
        ...l,
        halfLifeMin: h.halfLifeMin,
        halfLifeLabel: shortHalfLife(h.halfLifeMin),
        tier: h.evidence
          ? { label: `Evidence: ${h.evidence}`, classes: compoundTierClasses(h.evidence) }
          : undefined,
        regulatory: {
          // Spell the standing out where it matters most: a molecule in trials
          // is, in plain words, not an approved drug.
          label: reg.status === "investigational" ? "Not FDA-approved · in trials" : meta.label,
          classes: regulatoryClasses(reg.status === "investigational" ? "amber" : meta.hue),
        },
      },
    ];
  });
}

export default function Home() {
  const nextFigure = figureRegistry();
  const series = lineageSeries();
  const frontier = getHormone("retatrutide");
  const frontierReg = regulatoryFor("retatrutide");
  const [lead, ...rest] = homeReading();
  const leadFamily = lead ? getFamily(lead.family) : undefined;
  // Catalog molecules per family, counted from the catalog so the grid
  // cannot disagree with the family hubs.
  const familySize = countByFamily();
  return (
    <>
      <JsonLd data={standalonePageLd("/", "Peptide Hormone")} />
      <SiteHeader inlineSearch="home-molecule-query" />

      <main id="main" tabIndex={-1} className={`${styles.atlas} flex-1 outline-none`}>
        {/* ── Hero ── */}
        <section className={styles.hero} aria-labelledby="atlas-title">
          <Container className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="atlas-title" className={styles.title}>
                <strong>Nine amino acids</strong>{" "}
                <span>can make a <strong>uterus contract.</strong></span>
              </h1>
              <p className="mt-4 max-w-lg leading-7 text-secondary">
                Peptide hormones carry signals. Explore the hormones, the drugs built from them, and the evidence behind each molecule.
              </p>
            </div>
            <div className={styles.heroFigure}>
              <RetatrutidePropagation n={nextFigure()} />
            </div>
            <div className={styles.heroLookup}>
              <form action="/search" method="get" role="search" aria-label="Molecule lookup" className="max-w-lg">
                <label htmlFor="home-molecule-query" className="sr-only">
                  Find a molecule
                </label>
                <div className="lookup-bar">
                  <input
                    id="home-molecule-query"
                    name="q"
                    type="search"
                    required
                    placeholder="Find a molecule"
                    className="h-12 min-w-0 flex-1 rounded border border-ink/20 bg-panel px-3 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                  />
                  <button className="h-12 rounded bg-accent px-4 font-medium text-surface hover:bg-accent/90">
                    Search
                  </button>
                </div>
              </form>
              <nav aria-label="Popular molecules" className={styles.heroChips}>
                <span aria-hidden>Popular</span>
                {HERO_CHIPS.map((h) => (
                  <Link key={h.slug} href={`/hormones/${h.slug}`}>{h.name}</Link>
                ))}
              </nav>
            </div>

          </Container>
        </section>

        <section className="border-b border-ink/10" aria-labelledby="half-life-title">
          <Container className="py-10 sm:py-14">
            <Kicker>Half-life model</Kicker>
            <h2 id="half-life-title" className="max-w-3xl font-display text-2xl font-semibold sm:text-3xl">Native GLP-1 lasts about two minutes; semaglutide lasts a week</h2>
            <p className="mb-5 mt-3 max-w-2xl leading-7 text-secondary">How much of one dose is left over two weeks, in a simple model. Drag across the chart or use the slider.</p>
            <HeroTimeline series={series} />
            <div className="mt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-accent [&_a:hover]:underline [&_a]:underline-offset-4">
                <Link href="/tools/compare" prefetch={false}>Compare analogs <span aria-hidden>→</span></Link>
                <Link href="/pipeline">Trial pipeline <span aria-hidden>→</span></Link>
                <Link href="/catalog">Full catalog <span aria-hidden>→</span></Link>
                <a href="#families">Hormone families <span aria-hidden>↓</span></a>
              </div>
              <p className="mt-4 text-sm text-secondary">
                New to the subject?{" "}
                <Link href="/what-is-a-peptide-hormone" className="underline underline-offset-2 hover:text-accent">
                  How peptide hormones work
                </Link>
              </p>
            </div>
          </Container>
        </section>

        <section className="border-b border-ink/10 bg-panel/50" aria-labelledby="agent-example">
          <Container className="grid gap-6 py-10 sm:py-14 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12">
            <div>
              <Kicker>Research agent</Kicker>
              <h2 id="agent-example" className="max-w-xl font-display text-2xl font-semibold sm:text-3xl">
                Why does semaglutide stay in the blood longer than GLP-1?
              </h2>
            </div>
            <div className="border-l-2 border-plate-gold/60 pl-5">
              <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted">Short answer</p>
              <p className="mt-2 text-lg leading-8">It binds to albumin and resists breakdown by the enzyme DPP-4.</p>
              <p className="mt-2 leading-7 text-secondary">Ask the agent and it cites the studies behind each part of that answer.</p>
              <AskResearch variant="button" className="mt-5" source="home" topic="semaglutide" question="Why does semaglutide stay in the blood longer than GLP-1? Cite the evidence for albumin binding and resistance to DPP-4." />
            </div>
          </Container>
        </section>

        {/* ── Families ── */}
        <section id="families" className={`${styles.families} border-b border-ink/[0.06] editorial-section`}>
          <Container>
            <div className="max-w-2xl">
              <Kicker>Browse by role</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                {referenceCounts.families} signaling families
              </h2>
              <p className="mt-4 text-lg leading-8 text-secondary">
                Peptide hormones help the body respond to a meal, conserve water, and coordinate growth and reproduction. Browse the families to see which molecules share a role.
              </p>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden reference-card bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
              {FAMILIES.map((f) => (
                <Link
                  key={f.slug}
                  href={`/families/${f.slug}`}
                  className="group flex flex-col bg-surface p-6 transition-colors hover:bg-panel"
                >
                  {/* Glyph, name and arrow share one row, so the card spends
                      its height on what the family does. */}
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] ${f.accent}`}
                      style={{
                        backgroundColor:
                          "color-mix(in oklab, currentColor 12%, transparent)",
                      }}
                    >
                      <FamilyEmblem slug={f.slug} size={24} />
                    </span>
                    <h3 className={`min-w-0 flex-1 font-display text-lg font-semibold leading-snug ${f.accent}`}>
                      {f.name}
                    </h3>
                    <span
                      className="text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:text-ink/70"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-secondary">{f.blurb}</p>
                  <p className="mt-auto pt-3 text-xs font-medium text-muted">
                    <span className="font-mono text-ink/70">{familySize[f.slug] ?? 0} molecules</span>
                    {" · "}
                    {f.examples}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <section aria-labelledby="oxytocin-title" className="border-b border-ink/[0.06] editorial-section">
          <Container>
            {/* Wide screens set the intro beside the pocket close-up, then give
                the sequence-and-relay figure the full section width. */}
            <div className={`${styles.specimen} grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12`}>
              <div>
                <Kicker>Structure study</Kicker>
                <h2 id="oxytocin-title" className="font-display text-2xl font-semibold sm:text-3xl">
                  Oxytocin’s ring sits in its receptor’s binding pocket
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-secondary">
                  The hormone is nine amino acids long, and a bond between two cysteines closes part of it into that ring.
                </p>
                <Link href="/hormones/oxytocin" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline">
                  Explore oxytocin <span aria-hidden>→</span>
                </Link>
              </div>
                <FigurePlate n={nextFigure()} id="oxytocin-pocket" label="Binding pocket" reference="PDB 7RYC" pair="neuroendocrine" className="structure-cover"
                  caption={<>Oxytocin bound to its receptor: the hormone&rsquo;s disulfide ring sits in the pocket.</>}
                  credit={<>Rendered from the deposited cryo-EM structure, <a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC ↗</a>.</>}
                  textVersion={<p>A rendering of oxytocin nestled in its receptor&rsquo;s binding pocket, with the nine-residue hormone&rsquo;s ring facing into the receptor. PDB {pocket.pdb}, {pocket.resolution.toFixed(2)} Å. Only peptide chain {pocket.peptideChain} and receptor chain {pocket.receptorChain} are shown. This close-up has no distance scale. The sequence and the signal it starts are drawn in the next figure.</p>}>
                  <picture>
                    <source media="(prefers-color-scheme: dark)" srcSet={pocketImages.dark} sizes="(min-width: 1024px) 672px, 95vw" />
                    <source srcSet={pocketImages.light} sizes="(min-width: 1024px) 672px, 95vw" />
                    <Image unoptimized src={pocketImages.fallback} alt="Oxytocin nestled in its receptor’s binding pocket" />
                  </picture>
                </FigurePlate>
            </div>
            <div id="oxytocin-figure" className="mx-auto mt-10 max-w-3xl scroll-mt-20"><OxytocinPropagation n={nextFigure()} /></div>
          </Container>
        </section>

        {/* ── At a glance ── */}
        <section className="border-y border-ink/15">
          <Container className="py-8 sm:py-10">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">The catalog in numbers</h2>
            <ul className={styles.stats}>
              {STATS.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="group">
                    <data value={s.n}>{s.n}</data>
                    <span>
                      {s.label}{"\u00a0"}<span aria-hidden className={styles.statArrow}>→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* ── Insights rail ── */}
        <section id="insights" className="border-b border-ink/[0.06] editorial-section">
          <Container>
            <div className="max-w-2xl">
              <Kicker>Reading room</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Questions from the research
              </h2>
              <p className="mt-4 text-lg leading-8 text-secondary">
                Why do two similar hormones have different effects? What changes during a hot flash? Each essay follows a question through the studies that examined it.
              </p>
            </div>

            {lead && (
              <Link
                href={`/insights/${lead.slug}`}
                className="group mt-8 grid overflow-hidden reference-card bg-surface transition-colors hover:bg-panel md:grid-cols-[1.1fr_1fr]"
              >
                <h3 className="flex"><InsightCover post={lead} large /></h3>
                <div className="flex flex-col justify-center p-7 md:p-10">
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-xs font-medium ${leadFamily?.accent ?? "text-accent"}`}
                    >
                      {leadFamily?.name ?? "Peptide science"}
                    </span>
                    <span className="font-mono text-[11px] text-secondary">
                      {lead.readingMinutes} min
                    </span>
                  </div>
                  <p className="mt-3 leading-7 text-secondary">{lead.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform group-hover:translate-x-0.5">
                    Read the essay <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            )}

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {rest.map((post) => {
                const fam = getFamily(post.family);
                return (
                  <Link
                    key={post.slug}
                    href={`/insights/${post.slug}`}
                    className="group flex flex-col overflow-hidden reference-card bg-surface transition-colors hover:bg-panel"
                  >
                    <h3 className="flex"><InsightCover post={post} compact /></h3>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`text-xs font-medium ${fam?.accent ?? "text-accent"}`}
                        >
                          {fam?.name ?? "Peptide science"}
                        </span>
                        <span className="font-mono text-[11px] text-secondary">
                          {post.readingMinutes} min
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-secondary">
                        {post.summary}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
            {/* The index link follows the cards it extends. */}
            <Link
              href="/insights"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              All {referenceCounts.essays} essays <span aria-hidden>→</span>
            </Link>
          </Container>
        </section>

        <section aria-label="Featured explainer" className="bg-panel/40 border-b border-ink/[0.06] editorial-section">
          <Container>
            <div>
              <div className="max-w-3xl">
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  One peptide, three receptors
                </h2>
                <p className="mt-3 text-base leading-7 text-secondary">
                  Retatrutide activates the GLP-1, GIP, and glucagon receptors. <a href="#retatrutide-propagation" className="underline underline-offset-2 hover:text-accent">Figure 1</a> traces the same peptide in the pocket of each receptor, then follows the signal to cAMP.
                </p>
              </div>

              {frontier && frontierReg && (
                <div className="mt-4 rounded-[4px] border border-plate-gold/40 bg-plate-gold/[0.06] p-4 text-sm leading-6 text-ink/75 sm:p-5">
                  <p>
                    <span className="font-medium text-accent-amber">
                      U.S. regulatory status
                    </span>{" "}
                    {frontierReg.basis}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                    {[
                      { href: "/insights/the-triple-agonist", label: "Read the retatrutide research" },
                      { href: "/insights/is-there-a-glp-4", label: "There is no GLP-4" },
                      ...(frontier.halfLifeMin
                        ? [
                            {
                              href: `/tools/half-life?molecule=${frontier.slug}#catalog-result`,
                              label: "Model retatrutide’s half-life",
                            },
                          ]
                        : []),
                    ].map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        className="inline-flex items-center gap-1.5 font-medium text-ink/90 transition-colors hover:text-accent"
                      >
                        {l.label}
                        <span aria-hidden>→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <p className="figure-caption">
                Half-lives are the representative values on each linked monograph.
                Curves show first-order elimination of one dose — a simplification
                with no absorption phase or accumulation, and not dosing guidance.
                Regulatory status: United States, reviewed{" "}
                {formatAsOf(LAST_BROAD_REVIEW)}.{" "}
                <Link
                  href="/methodology"
                  className="text-ink/85 underline decoration-ink/30 underline-offset-2 transition-colors hover:text-accent"
                >
                  How we grade evidence
                </Link>
              </p>
            </div>
          </Container>
        </section>

        {/* ── Approach ── */}
        <section id="approach" className="editorial-section">
          <Container>
            <div className="max-w-2xl">
              <Kicker>Method</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                How we grade evidence
              </h2>
              <p className="mt-4 text-lg leading-8 text-secondary">
                A receptor study can show where a peptide binds. A clinical trial can test whether that finding matters to patients. Each profile identifies the evidence behind its claims and lists the molecule’s regulatory status separately.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link
                  href="/methodology"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform hover:translate-x-0.5"
                >
                  Read our methodology
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/why-peptides"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-secondary transition-colors hover:text-ink"
                >
                  Why this exists
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
            {/* Three principles in a row under the intro, so the section reads
                top to bottom instead of leaving a short column beside a tall one. */}
            <div className="mt-8 grid gap-px overflow-hidden reference-card bg-ink/10 md:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="bg-surface p-6">
                  <div className="flex items-center gap-3">
                    <PrincipleIcon name={p.icon} className="h-6 w-6 shrink-0 text-accent" />
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-secondary">{p.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ── Tools band ── */}
        <section id="tools" className="bg-panel/40 border-b border-ink/[0.06] editorial-section">
          <Container>
            <div className="max-w-2xl">
              <Kicker>Research tools</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Tools that read from the catalog
              </h2>
              <p className="mt-4 text-lg leading-8 text-secondary">
                Model a half-life, compare a hormone with its analogs, or lay out a research timeline. Each tool takes its values from the linked profiles, so its numbers match the monographs.
              </p>
            </div>

            <div className="mt-8 grid gap-px overflow-hidden reference-card bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="group block bg-surface p-7 transition-colors hover:bg-panel"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-medium ${t.accent}`}
                    >
                      {t.tag}
                    </span>
                    <span
                      className="text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:text-ink/70"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <div className="mt-4">
                    <SignalToolArtwork kind={t.preview} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold">{t.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-secondary">{t.blurb}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>


      </main>

      <SiteFooter agent={false} />
    </>
  );
}

/* ── Principle icons ──
   Three line-glyphs for the trust principles, in the same grammar as the family
   marks but a single restrained accent — a sourced document, a research flask,
   an independence balance. */
type PrincipleName = "sourced" | "research" | "independent";

function PrincipleIcon({
  name,
  className = "",
}: {
  name: PrincipleName;
  className?: string;
}) {
  const glyph = {
    // Sourced — a cited reference page.
    sourced: (
      <>
        <path d="M6.5 3 H13.5 L17.5 7 V21 H6.5 Z" />
        <path d="M13.5 3 V7 H17.5" />
        <path d="M9 12 H15 M9 15 H15 M9 18 H12.5" />
      </>
    ),
    // Research-grade — a lab flask.
    research: (
      <>
        <path d="M9 3 H15" />
        <path d="M10 3 V9.5 L5.8 18.2 Q5.2 20.5 7.6 20.5 H16.4 Q18.8 20.5 18.2 18.2 L14 9.5 V3" />
        <path d="M7.3 15 H16.7" />
      </>
    ),
    // Editorially independent — a level balance.
    independent: (
      <>
        <path d="M12 4.8 V19 M8.5 19 H15.5 M6 8 H18" />
        <path d="M6 8 L4.6 12 M6 8 L7.4 12 M4.3 12 A2.6 2.6 0 0 0 7.7 12" />
        <path d="M18 8 L16.6 12 M18 8 L19.4 12 M16.3 12 A2.6 2.6 0 0 0 19.7 12" />
        <circle cx="12" cy="4.6" r="1.05" fill="currentColor" stroke="none" />
      </>
    ),
  }[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {glyph}
    </svg>
  );
}
