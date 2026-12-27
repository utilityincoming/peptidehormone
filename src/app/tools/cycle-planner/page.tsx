import { pageMetadata } from "@/lib/meta";
import { TOOLS } from "@/lib/tools";
import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Mono } from "next/font/google";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { JsonLd } from "@/components/JsonLd";
import { getHormone } from "@/lib/hormones";
import { toolLd } from "@/lib/jsonld";
import CyclePlanner, { type PlannerInit } from "@/components/tools/CyclePlanner";
import {
  GOALS,
  PEPTIDES,
  LEVELS,
  WEEKS_DEFAULT,
  WEEKS_MIN,
  WEEKS_MAX,
  MAX_PEPTIDES,
  decodePlan,
  type Level,
} from "@/lib/cycle-planner";

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
});

const tool = TOOLS.find(t => t.href === "/tools/cycle-planner")!;

export const metadata: Metadata = pageMetadata({
  path: tool.href,
  title: tool.name,
  description: tool.blurb,
  image: "/tools/cycle-planner/opengraph-image",
});

// Seed planner state from the query string (g,w,l,p) so a shared link renders
// the right plan server-side — crawlable, no client round-trip to populate.
function seedFromParams(sp: Record<string, string | string[] | undefined>): PlannerInit {
  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const g = str(sp.g);
  const gValid = g && (g === "custom" || GOALS.some((x) => x.id === g)) ? g : null;

  const wRaw = Number(str(sp.w) ?? NaN);
  const weeks = Number.isFinite(wRaw) ? Math.min(WEEKS_MAX, Math.max(WEEKS_MIN, Math.round(wRaw))) : WEEKS_DEFAULT;

  const l = str(sp.l);
  const level: Level = (LEVELS as readonly string[]).includes(l ?? "") ? (l as Level) : "beginner";

  // An explicit peptide list (p) is a hand-edited stack: it claims no named goal
  // unless the link also carried a valid g, so a ?p=-only link doesn't light up
  // the default goal pill. Without p, seed the chosen goal's stack (default injury).
  const pRaw = str(sp.p);
  let goal: string;
  let active: string[];
  if (pRaw != null) {
    active = pRaw.split(",").map((s) => s.trim()).filter((id) => PEPTIDES[id]);
    goal = gValid ?? "custom";
  } else {
    goal = gValid ?? (g === "immune" ? "custom" : "injury");
    active = goal === "custom" ? [] : GOALS.find((x) => x.id === goal)?.stack ?? [];
  }
  active = Array.from(new Set(active)).slice(0, MAX_PEPTIDES);

  return { goal, weeks, level, active, correctedWeeks: sp.w !== undefined && weeks !== wRaw };
}

export default async function CyclePlannerPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const init = seedFromParams(sp);
  const compareInit = decodePlan(Array.isArray(sp.c) ? sp.c[0] : sp.c);

  return (
    <div className={plexMono.variable}>
      <JsonLd
        data={toolLd({ path: tool.href, name: tool.name, description: tool.blurb })}
      />
      <a
        href="#planner"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-panel focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:ring-2 focus:ring-[var(--accent-amber)]"
      >
        Skip to planner
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Container className="py-12 md:py-16">
          <nav className="cp-no-print flex items-center gap-2 text-sm text-ink/45">
            <Link href="/tools" className="hover:text-ink">Tools</Link>
            <span aria-hidden>/</span>
            <span className="text-ink/70">Cycle planner</span>
          </nav>
          <h1 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
            Peptide cycle planner
          </h1>
          <p className="cp-no-print mt-4 max-w-2xl text-lg leading-8 text-ink/65">
            These are the lists a catalog groups by the job you want. Open one and read the
            clock under it: two names on one receptor are one signal, a weekly drug is still
            present on day six, and a morning label with no published human half-life is
            convention. Where a label or trial protocol raises the dose in steps, the timeline
            shows each one. The URL holds the list. Educational only — most of these compounds are
            research-use, not approved for human use.
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-secondary">
            The planner can show an unapproved compound alongside a medicine. A calculated timeline cannot establish a safe schedule or combination. Check the <Link className="underline" href="/methodology">evidence tiers</Link> to see which claims have human data.
          </p>
          <p className="cp-no-print mt-5 text-sm text-secondary">
            Looking for the thymosin α1 research?{" "}
            <Link href="/insights/two-ways-to-bottle-a-gland#thymosin-alpha-1-evidence" className="text-accent underline underline-offset-2">
              Read the clinical evidence
            </Link>.
          </p>

          <div id="planner" className="mt-10 scroll-mt-20">
            <CyclePlanner init={init} compareInit={compareInit} catalogHalfLives={Object.fromEntries(
              Object.keys(PEPTIDES).map(id => {
                const hormone = getHormone(id);
                return [id, hormone?.halfLifeMin != null ? hormone.halfLife ?? "Unknown" : "Unknown"];
              }),
            )} />
          </div>

          <section className="cp-no-print mt-16 max-w-2xl">
            <h2 className="font-display text-2xl font-semibold">How to read this</h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-ink/70">
              <p>
                A <strong className="text-ink">goal list</strong> is how a seller page is
                organized, not a finding that the names belong together. The line under each
                button says what the pharmacokinetics actually are: a shared receptor, mismatched
                half-lives, or a clock nobody has measured. The{" "}
                <Link href="/insights/the-clock-under-the-list" className="text-[var(--accent-amber)] underline decoration-[var(--accent-amber)]/40 underline-offset-2 hover:decoration-[var(--accent-amber)]">
                  essay on reading a list by its clock
                </Link>{" "}
                is the argument; this page is the same test with the names filled in.
              </p>
              <p>
                Cells marked <strong className="text-ink">timing</strong> are the hours catalogs
                repeat — morning, pre-sleep, post-workout. They are not a measured time to peak.
                Where a human half-life exists you can put it in the{" "}
                <Link href="/tools/half-life" className="text-[var(--accent-amber)] underline decoration-[var(--accent-amber)]/40 underline-offset-2 hover:decoration-[var(--accent-amber)]">
                  half-life calculator
                </Link>{" "}
                and see whether the interval makes a pulse or a plateau. Where it does not, the
                word on the calendar cannot invent one.
              </p>
              <p>
                A <strong className="text-ink">stepped dose</strong> is copied from the Wegovy or
                Zepbound label, or from a phase 2 protocol for retatrutide, cagrilintide, survodutide
                or eloralintide. The Zepbound intervals are minimums. The trials let investigators
                hold or lower a dose for side effects, so a printed week is the earliest one, not a
                deadline. If a plan is too short for its target, the planner says which week the
                source reaches it.
              </p>
              <p>
                The <strong className="text-ink">reference range position</strong> selects a modeled value
                within the range shown for each compound. For a stepped compound it picks
                the nearest dose the source studied. It does not promote a dose,
                and it does not make two compounds on the same receptor into two effects.
                Monographs, where we have them, sit on the{" "}
                <Link href="/catalog" className="text-[var(--accent-amber)] underline decoration-[var(--accent-amber)]/40 underline-offset-2 hover:decoration-[var(--accent-amber)]">
                  catalog
                </Link>
                .
              </p>
            </div>
          </section>

        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
