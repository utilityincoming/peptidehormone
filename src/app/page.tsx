import { AskResearch } from "@/components/AskResearch";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import { Kicker } from "@/components/Kicker";
import { NO_AFFILIATE } from "@/lib/trust";
import { pageMetadata } from "@/lib/meta";
import { TOOLS } from "@/lib/tools";
import { referenceCounts } from "@/lib/reference-counts";
import Link from "next/link";
import Image from "next/image";
import { FAMILIES, getFamily } from "@/lib/families";
import { homeReading } from "@/lib/home-reading";
import styles from "./home.module.css";
import { getHormone } from "@/lib/hormones";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { FamilyGlyph } from "@/components/FamilyGlyph";
import { HomeReadingPlate } from "@/components/HomeReadingPlate";
import { SignalToolArtwork, shortHalfLife } from "@/components/home";
import HeroTimeline, { type TimelineSeries } from "@/components/HeroTimeline";
import { StructureHero } from "@/components/StructureHero";
import { SequenceSignalHero } from "@/components/SequenceSignalHero";
import { compoundTierClasses, regulatoryClasses } from "@/components/evidence";
import { regulatoryFor, regulatoryMeta, REGULATORY_AS_OF, formatAsOf } from "@/lib/regulatory";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "Peptide Hormone — the peptide hormone catalog, graded by evidence",
  description: "Explore how peptide hormones carry signals. Compare native hormones and their analogs, examine receptor structures, and read the studies behind each profile.",
});

// Short card copy; article introductions remain unchanged.
const HOME_SUMMARIES: Record<string, string> = {
  "two-residues-apart": "Oxytocin and vasopressin differ by just two amino acids. How small sequence changes separate reproductive signaling from water balance — and why their clinical evidence differs.",
  "the-fat-hormone-that-falls-as-fat-rises": "Adiponectin links fat tissue to metabolism. Why a strong disease association has not translated into a replacement medicine.",
  "the-neuron-behind-the-hot-flash": "Kisspeptin, neurokinin B, and dynorphin connect reproductive pulses to temperature regulation. Clinical studies have tested what happens when one of those signals is blocked.",
  "the-gene-the-parents-fight-over": "In most tissues, only the copy of IGF2 inherited from the father is active. What does that mean for fetal growth?",
  "glp-1-signaling": "How GLP-1 links a meal to insulin release: the receptor, the intracellular signal, and why glucose matters.",
  "the-note-without-the-incretin": "Eloralintide targets amylin receptors rather than GLP-1. What its molecular design and human trials show — and what tolerability claims still need to prove.",
  "glp-1-in-a-pill": "Two routes to an oral GLP-1 drug: help a peptide cross the gut barrier, or activate the receptor with a small molecule.",
  "the-triple-agonist": "Retatrutide activates three receptors. Read the trial results, the difference between headline estimates, and its investigational status.",
  "glp-1-muscle-preservation": "Why weight loss can include muscle, and what the evidence says about preserving it — from established measures to investigational combinations.",
};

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
    body: `${NO_AFFILIATE} The methodology sets out how the reference is funded.`,
  },
];

// At-a-glance coverage — counts driven from the data so they never drift.
// The page is a server component, so the large HORMONES array stays server-side.
const STATS: { n: string; label: string }[] = [
  { n: `${referenceCounts.molecules}`, label: "molecules" },
  { n: `${referenceCounts.families}`, label: "signaling families" },
  { n: `${referenceCounts.essays}`, label: "essays" },
  { n: `${referenceCounts.comparisons}`, label: "comparisons" },
  { n: `${referenceCounts.tools}`, label: "tools" },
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
}[] = [
  { slug: "glp-1", name: "Native GLP-1", receptors: ["GLP-1"], color: "var(--accent-amber)" },
  { slug: "semaglutide", name: "Semaglutide", receptors: ["GLP-1"], color: "var(--accent-blue)" },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    receptors: ["GIP", "GLP-1"],
    color: "var(--accent-teal)",
  },
  {
    slug: "retatrutide",
    name: "Retatrutide",
    receptors: ["GIP", "GLP-1", "glucagon"],
    color: "var(--accent)",
    lead: true,
  },
];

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
  const series = lineageSeries();
  const frontier = getHormone("retatrutide");
  const frontierReg = regulatoryFor("retatrutide");
  const [lead, ...rest] = homeReading();
  const leadFamily = lead ? getFamily(lead.family) : undefined;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbLd([{ name: "Home", path: "/" }]) }} />
      <SiteHeader />

      <main id="main" tabIndex={-1} className={`${styles.atlas} flex-1 outline-none`}>
        {/* ── Hero ── */}
        <section className={styles.hero} aria-labelledby="atlas-title">
          <Container className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="atlas-title" className={styles.title}>
                <strong>Peptide hormones</strong>{" "}
                <span>carry <strong>signals.</strong></span>
              </h1>
              <p className="mt-4 max-w-lg leading-7 text-secondary">
                Explore the hormones, the drugs built from them, and the evidence behind each molecule.
              </p>
            </div>
            <figure className={styles.heroPlate}>
              <picture>
                <source media="(max-width: 767px)" type="image/avif" srcSet="/artwork/oxytocin-pocket-520.avif" />
                <Image src="/artwork/oxytocin-pocket.webp" alt="Oxytocin nestled in its receptor’s binding pocket" width={960} height={640} loading="eager" fetchPriority="high" unoptimized />
              </picture>
              <figcaption>Oxytocin · PDB 7RYC</figcaption>
            </figure>
            <div className={styles.heroLookup}>
              <form action="/search" method="get" role="search" aria-label="Molecule lookup" className="max-w-lg">
                <label htmlFor="home-molecule-query" className="mb-2 block text-sm font-medium">
                  Find a molecule
                </label>
                <div className="lookup-bar">
                  <input
                    id="home-molecule-query"
                    name="q"
                    type="search"
                    required
                    placeholder="e.g. oxytocin"
                    className="h-12 min-w-0 flex-1 rounded border border-ink/20 bg-panel px-3 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
                  />
                  <button className="h-12 rounded bg-accent px-4 font-medium text-surface hover:bg-accent/90">
                    Search
                  </button>
                </div>
              </form>
            </div>

          </Container>
        </section>

        <section className="border-b border-ink/10">
          <Container className="py-8">
            <Kicker>Half-life model</Kicker>
            <h2 className="font-display text-xl font-semibold sm:text-2xl">Native GLP-1 lasts about two minutes; semaglutide lasts a week</h2>
            <p className="my-3 text-sm leading-6 text-secondary">Move the slider to see how much of each molecule remains in a simple model of one dose.</p>
            <HeroTimeline series={series} />
            <div className="mt-6">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-accent">
                <Link href="/catalog" className="hover:underline">Catalog <span aria-hidden>→</span></Link>
                <Link href="/pipeline" className="hover:underline">Trial pipeline →</Link>
                <a href="#families" className="hover:underline">Browse hormone families <span aria-hidden>↓</span></a>
                <Link href="/tools/compare" prefetch={false} className="underline underline-offset-2">Analog comparison</Link>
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
          <Container className="py-7 sm:py-9">
            <Kicker>Research question</Kicker>
            <h2 id="agent-example" className="max-w-2xl font-display text-2xl font-semibold">
              Why does semaglutide stay in the blood longer than GLP-1?
            </h2>
            <p className="mt-2 max-w-2xl text-secondary">Semaglutide binds to albumin and resists breakdown by DPP-4. The agent can show you the studies behind each finding.</p>
            <AskResearch source="home" topic="semaglutide" question="Why does semaglutide stay in the blood longer than GLP-1? Cite the evidence for albumin binding and resistance to DPP-4." />
          </Container>
        </section>

        {/* ── Families ── */}
        <section id="families" className={`${styles.families} border-b border-ink/[0.06] editorial-section`}>
          <Container>
            <div className="max-w-2xl">
              <Kicker>Catalog</Kicker>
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
                  className="group block bg-surface p-7 transition-colors hover:bg-panel"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-[4px] ${f.accent}`}
                      style={{
                        backgroundColor:
                          "color-mix(in oklab, currentColor 12%, transparent)",
                      }}
                    >
                      <FamilyGlyph slug={f.slug} className="h-[22px] w-[22px]" />
                    </span>
                    <span
                      className="text-ink/25 transition-all group-hover:translate-x-0.5 group-hover:text-ink/70"
                      aria-hidden
                    >
                      →
                    </span>
                  </div>
                  <h3 className={`mt-5 font-display text-lg font-semibold ${f.accent}`}>
                    {f.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-secondary">{f.blurb}</p>
                  <p className="mt-4 text-xs font-medium text-muted">
                    {f.examples}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <section aria-labelledby="oxytocin-title" className="border-b border-ink/[0.06] editorial-section">
          <Container>
            <div className={`${styles.specimen} mx-auto max-w-2xl`}>
              <Kicker>Structure study</Kicker>
              <h2 id="oxytocin-title" className="mb-4 font-display text-2xl font-medium">
                Oxytocin’s ring sits in its receptor’s binding pocket
              </h2>
              <p className="mb-4 leading-7 text-secondary">
                The hormone is nine amino acids long, and a bond between two cysteines closes part of it into that ring.
              </p>
              <figure className="structure-cover">
                <Image src="/artwork/oxytocin-oxtr.webp" alt="Amber oxytocin in the binding pocket of its teal receptor" width={1440} height={1080} sizes="(min-width: 1024px) 672px, 95vw" />
                <a href="#oxytocin-figure" className="block px-4 pt-2 text-sm underline">Explore the sequence and structure ↓</a>
                <figcaption><span>Oxytocin bound to its receptor</span><a href="https://www.rcsb.org/structure/7RYC">PDB 7RYC ↗</a></figcaption>
              </figure>
              <div id="oxytocin-figure" className="mt-4 scroll-mt-20"><SequenceSignalHero compactPayload /></div>
              <Link href="/hormones/oxytocin" className={styles.specimenLink}>
                Explore oxytocin <span aria-hidden>→</span>
              </Link>
            </div>
          </Container>
        </section>

        {/* ── At a glance ── */}
        <section className="border-y border-ink/15">
          <Container className="py-6">
            <Kicker>Reference coverage</Kicker>
            <h2 className="font-display text-2xl font-semibold">The catalog in numbers</h2>
            <ul className={styles.stats}>
              {STATS.map((s) => (
                <li key={s.label}>
                  <data value={s.n}>{s.n}</data>
                  <span>{s.label}</span>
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
              <Link
                href="/insights"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform hover:translate-x-0.5"
              >
                All insights
                <span aria-hidden>→</span>
              </Link>
            </div>

            {lead && (
              <Link
                href={`/insights/${lead.slug}`}
                className="group mt-8 grid overflow-hidden reference-card bg-surface transition-colors hover:bg-panel md:grid-cols-[1.1fr_1fr]"
              >
                <HomeReadingPlate slug={lead.slug} className="aspect-[16/9] md:aspect-auto md:min-h-72" />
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
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                    {lead.title}
                  </h3>
                  <p className="mt-3 leading-7 text-secondary">{HOME_SUMMARIES[lead.slug] ?? lead.dek}</p>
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
                    <HomeReadingPlate slug={post.slug} className="aspect-[16/9] sm:max-h-52" />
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
                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-secondary">
                        {HOME_SUMMARIES[post.slug] ?? post.dek}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>

        <section aria-label="Featured explainer" className="bg-panel/40 border-b border-ink/[0.06] editorial-section">
          <Container>
            {/* ── Lead figure: from a two-minute hormone to three receptors ── */}
            <figure>
              <figcaption className="max-w-3xl">
                <Kicker>Featured explainer</Kicker>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                  One peptide, three receptors
                </h2>
                <p className="mt-3 text-base leading-7 text-secondary">
                  Retatrutide activates the GLP-1, GIP, and glucagon receptors. Look for the same peptide in the binding pocket of each receptor below.
                </p>
              </figcaption>

              <div className="mx-auto mt-8 max-w-2xl">
                <div>
                  <p className="text-sm text-plate-gold">Retatrutide at three receptors</p>
                  <StructureHero compactPayload />
                </div>
              </div>

              {frontier && frontierReg && (
                <div className="mt-4 rounded-[4px] border border-plate-gold/40 bg-plate-gold/[0.06] p-4 text-sm leading-6 text-ink/75 sm:p-5">
                  <p>
                    <span className="font-medium text-plate-gold">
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
                {formatAsOf(REGULATORY_AS_OF)}.{" "}
                <Link
                  href="/methodology"
                  className="text-ink/85 underline decoration-ink/30 underline-offset-2 transition-colors hover:text-accent"
                >
                  How we grade evidence
                </Link>
              </p>
            </figure>
          </Container>
        </section>

        {/* ── Approach ── */}
        <section id="approach" className="editorial-section">
          <Container className="grid gap-12 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Kicker>Editorial standards</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                How we grade evidence
              </h2>
              <p className="mt-4 max-w-md text-lg leading-8 text-secondary">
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
            <div>
              <div className="space-y-px overflow-hidden reference-card bg-ink/10">
                {PRINCIPLES.map((p) => (
                  <div key={p.title} className="bg-surface p-7">
                    <PrincipleIcon name={p.icon} className="h-6 w-6 text-accent" />
                    <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-secondary">{p.body}</p>
                  </div>
                ))}
              </div>

            </div>
          </Container>
        </section>

        {/* ── Tools band ── */}
        <section id="tools" className="bg-panel/40 border-b border-ink/[0.06] editorial-section">
          <Container>
            <div className="max-w-2xl">
              <Kicker>Research tools</Kicker>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Explore a peptide’s half-life
              </h2>
              <p className="mt-4 text-lg leading-8 text-secondary">
                Choose a molecule and follow how its modeled concentration changes over time. The calculators use values from the linked profiles.
              </p>
              <Link
                href="/tools"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-transform hover:translate-x-0.5"
              >
                All tools &amp; calculators
                <span aria-hidden>→</span>
              </Link>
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
