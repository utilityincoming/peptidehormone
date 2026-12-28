import { AtlasDownloads } from "@/components/atlas/AtlasDownloads";
import { ATLAS_VERSION, atlasDataset } from "@/lib/atlas-export";
import { figureRegistry } from "@/lib/figure-registry";
import { readFileSync } from "node:fs";
import { fundingStatement } from "@/lib/trust";
import { pageMetadata } from "@/lib/meta";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { methodologyLd } from "@/lib/jsonld";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "@/lib/evidence-live";
import { HORMONES } from "@/lib/hormones";
import { FAMILIES } from "@/lib/families";
import { REFERENCES } from "@/lib/references";
import { TierBadge, EvidenceFloor } from "@/components/evidence";
import { TIERS as TIER_META, TIER_ORDER, type Claim, type Tier } from "@/lib/evidence/types";
import { COMPOUND_TIERS, type CompoundTier } from "@/lib/evidence/compound";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { NEUTRAL_PAIR } from "@/lib/figure-palette";

// Publish the same six devices and prohibited-language inventory used by editors.
const voice = readFileSync("VOICE.md", "utf8");
const devices = Array.from(voice.split("## Six devices")[1].split("##")[0].matchAll(/^\d+\. (.+)$/gm), match => match[1]);
const prohibited = voice.split("## Prohibited language")[1].trim().split(" Use “free”")[0];
if (devices.length !== 6 || !prohibited) throw new Error("Check the public style note against VOICE.md");
const MOLECULES = HORMONES.length;
const FAMILY_COUNT = FAMILIES.length;
const REFERENCE_COUNT = Object.values(REFERENCES).reduce((n, list) => n + list.length, 0);


export const metadata: Metadata = pageMetadata({
  path: "/methodology",
  title: "Methodology & standards",
  description: "How Peptide Hormone checks sources, grades evidence, classifies molecules and publishes corrections.",
});

/* What each rung of the compound ladder means. Keyed by CompoundTier and
   rendered in COMPOUND_TIERS order, so the page cannot drift out of sync with
   the ladder: a renamed rung fails the build, and a new one fails to compile
   until it is described here. */
const TIER_BODY: Record<CompoundTier, string> = {
  Established:
    "Mechanism and core effects are settled across the peer-reviewed literature — typically endogenous hormones or approved drugs with decades of study behind them.",
  Clinical:
    "Supported by human clinical trials, but still maturing, narrower in scope, or newer than the settled canon.",
  Investigational:
    "Under active human investigation. The signal is promising, but the picture is not yet settled.",
  Preclinical:
    "Evidence is largely animal or in-vitro. Human data is thin or absent — read the mechanism as a hypothesis, not a conclusion.",
  Limited:
    "Sparse, older, or mostly community-reported evidence. These carry the loudest claims and the least data — treat them with the most caution.",
};

const TIERS = COMPOUND_TIERS.map((name) => ({ name, body: TIER_BODY[name] }));

const TYPES: [string, string][] = [
  ["Endogenous", "a signal the body produces itself — the native biology the rest of the catalog is measured against"],
  ["Analog", "an engineered molecule built on an endogenous hormone, tuned for potency, half-life, or receptor selectivity"],
  ["Research", 'a community "research peptide" that sits outside the approved-drug system — where the evidence is often thinnest and the claims loudest'],
];

export default function Methodology() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={methodologyLd(atlasDataset)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Methodology &amp; standards
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">
              Open a monograph and pick a number. Follow the citation to see who measured
              it, in which species and under what conditions. Those details determine
              how far the claim travels.
            </p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {MOLECULES} molecules · {FAMILY_COUNT} signaling families · {REFERENCE_COUNT} peer-reviewed references
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section kicker="Scope" title="What this is">
              <P>
                There are no supplier links, referral codes or sponsored placements. We publish
                corrections on the page where the claim appeared. To check a grade, open the
                cited record and compare the molecule, population and outcome with the claim.
              </P>
            </Section>

            <Section title="Sourcing">
              <P>
                Every monograph&rsquo;s reference list was pulled live from{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/"
                  className={LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PubMed
                </a>{" "}
                through the NCBI E-utilities API, then vetted by hand for topical
                relevance. We lead with review articles and consensus statements rather
                than single primary studies — the goal is the settled center of a
                literature, not the most exciting outlier in it. Titles, journals, and
                years are carried through as PubMed returns them, and every citation
                exposes its <Em>PMID</Em>, which resolves at pubmed.ncbi.nlm.nih.gov. A
                claim you can&rsquo;t click through to isn&rsquo;t a claim we make.
              </P>
              <P>
                The {LIVE_EVIDENCE_RETRIEVED} snapshot covers {HORMONES.filter(h => LIVE_EVIDENCE[h.slug]).length} of {MOLECULES} molecules.
                Each monograph’s <Em>In the literature</Em> section links to separate <a href="https://clinicaltrials.gov/" className={LINK}>ClinicalTrials.gov</a>{" "}
                searches for interventional trials, observational studies and expanded access.
                Only interventional trials contribute to the pipeline counts, phase bars and recruiting figures.
                A combined phase 2/3 trial counts once in the total and once in each phase. Some trials list no numbered phase.
                The live results change as records change.
                A missing snapshot leaves coverage unresolved. A zero means the search returned no matches.
                Matches may include related compounds. We check individual records before assigning a trial
                phase and keep search counts out of evidence grades. The counts contain no results dates.
              </P>
              <P>
                The <Link href="/pipeline#q4-2026" className={LINK}>Q4 2026 registry snapshot</Link>{" "}
                groups trials by their registered phase. Its two combined phase 2/3 trials each
                appear once in a separate bar, so the phase counts add up to 60 distinct trials.
              </P>
              <P>
                PubMed searches use the Title/Abstract field, which also covers author keywords.
                The same initials sometimes name unrelated things. CCK appears in papers about cholecystokinin
                and in papers that used a cell counting kit. We search the full hormone name and require
                supporting terms for ambiguous initials. For overlapping names such as glucagon and
                glucagon-like peptide, we filter longer phrases and retain some mixed records through
                specific terms such as “glucagon receptor.” These rules miss some relevant papers and leave
                some unrelated matches. Open <Em>Exact PubMed search</Em> on affected monographs to check
                the query. The recent count adds a publication-year filter to the same search.
              </P>
              <P>
                One honest limit: monograph mechanisms <Em>summarize</Em> public
                literature, and summary means simplification. Active research is compressed
                into a few sentences; where a field is genuinely unsettled, we say so
                rather than manufacture a verdict.
              </P>
            </Section>

            <Section kicker="Evidence quality" title="The evidence ladder">
              <P>
                Not all &ldquo;peptide&rdquo; claims are backed by the same weight of data,
                so we don&rsquo;t present them as if they are. Every molecule carries an
                evidence tier — a filterable rigor badge — placing it on a five-rung ladder
                from settled science to sparse anecdote. The tier grades the{" "}
                <Em>strength of the evidence</Em>, not how interesting or promising the
                molecule is.
              </P>
              <EvidenceLadder n={nextFigure()} />
            </Section>

            <div id="receptor-binding" className="scroll-mt-24">
              <Section title="Half-life data">
                <p>The <a href="/tools/half-life#pk" className="text-accent underline">half-life explorer and CSV</a> keep the original wording alongside durations in minutes. Check the species, route and form before comparing two records. A contextual study may measure a different interval.</p>
              </Section>
              <Section title="Receptor binding data">
                <P>
                  Each row pairs one molecule with one atlas target. The measurements file preserves
                  the reported endpoint, bounds, units and assay conditions. Check the tested form
                  and species in the assay record before comparing values. Binding alone does not
                  establish activation.
                </P>
                <P>
                  The full file also includes receptor families, unavailable measurements and
                  negative assays. A blank value means no verified number here. Read the binding
                  note for the specific result, including whether an assay tested competition or
                  activation. The evidence and assay links may point to different studies.
                </P>
                <P>
                  Follow <code>atlas_entry_url</code> to the molecule’s evidence in the receptor atlas.
                  Use <code>monograph_entry_url</code> to find that receptor in the molecule’s monograph.
                </P>
                <P>
                  Cite as Peptide Hormone, <Em>Receptor atlas</Em>, version {ATLAS_VERSION}.
                  Include the file name and cite the linked source for each measurement you use.
                  The links below serve the current version. Save a copy to reproduce your analysis.
                </P>
                <AtlasDownloads showMethod={false} />
              </Section>
            </div>

            <Section title="Tiering the claim, not the compound">
              <P>
                The ladder above grades a whole molecule at a glance — useful, but coarse.
                A single entry mixes claims of very different weight: a molecular weight you
                can compute exactly, a half-life measured only in rats, a dose that lives in
                forum lore. Grading all three as one number would flatter the weakest of them.
              </P>
              <P>
                The catalog badge covers the molecule. The tier beside an individual claim describes{" "}
                <Em>where the number came from</Em> — its provenance — not how confident or
                promising it is. A well-replicated rodent study is still <Em>preclinical</Em>.
                Raising an evidence grade requires a source.
              </P>
              <ClaimTierStandard n={nextFigure()} />
            </Section>

            <Section kicker="Lot verification" title="Reading lab reports">
              <P>
                Our{" "}
                <Link href="/insights/how-to-read-a-peptide-coa" className="text-accent hover:underline">
                  guide to peptide certificates of analysis
                </Link>{" "}
                uses an annotated example to explain lot matching, identity, purity,
                peptide content, and contamination tests.
              </P>
            </Section>

            <Section title="How molecules are classified">
              <P>
                Alongside the evidence tier, each entry is tagged by what kind of molecule
                it actually is — because &ldquo;peptide&rdquo; spans everything from a
                hormone your gut secretes to a compound that has never seen a registered
                trial:
              </P>
              <ul className="space-y-3">
                {TYPES.map(([head, body]) => (
                  <li key={head} className="flex gap-3 text-[15px] leading-7 text-ink/75">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>
                      <strong className="font-semibold text-ink">{head}</strong> — {body}.
                    </span>
                  </li>
                ))}
              </ul>
              <P>
                Reading the two tags together is the point. An <Em>endogenous</Em> molecule
                graded <Em>Established</Em> and a <Em>research</Em> molecule graded{" "}
                <Em>Limited</Em> are both in the catalog — the labels tell you, at a glance,
                how far to trust what follows.
              </P>
            </Section>

            <Callout label="The standard, in one line">
              A page here earns its place by citation and by honest grading — not by
              confident tone. Where the evidence is thin, the badge says so; where the
              science is unsettled, the text says so. That is the whole difference between
              a reference and a sales page.
            </Callout>

            <Section title="Which product did the source describe?">
              <P>
                Check the jurisdiction and the formulation on the label. An approval covers
                the named drug product and indication. A research reagent with the same
                sequence has a separate regulatory status.
              </P>
            </Section>

            <Section title="How the reference is funded">
              <P>{fundingStatement()}</P>
              <P>
                The{" "}
                <Link href="/available" className={LINK}>research-use status index</Link>{" "}
                describes the evidence and regulatory standing of molecules that circulate
                as research-use material, and what a lot report would have to show. It names
                no supplier.
              </P>
              <P>
                The evidence for a claim determines its grade. Suppliers have no role in editorial decisions.
              </P>
              <P>
                Related site:{" "}
                <a href="https://www.bacteriostaticwater.com/" target="_blank" rel="noopener noreferrer" className={LINK}>BacteriostaticWater.com</a>,
                a reference on diluent labels, is built by a friend of Peptide Hormone. It sells no products and
                carries advertising. The link is unpaid, and the site has no role in our evidence grades.
              </P>
            </Section>

            <Section title="How we write a claim">
              <P>Write one checkable claim per sentence. Identify who measured what, in which
                population or model. Distinguish an investigator’s paper from a sponsor’s announcement
                and a trial registration from posted results.</P>
              <h3 className="font-display text-xl font-semibold">Six devices</h3>
              <P>Use each at most once per page. Repeated measurements and citations are exempt.</P>
              <ol className="list-decimal space-y-1 pl-6 leading-7">
                {devices.map(device => <li key={device}>{device}</li>)}
              </ol>
              <h3 className="font-display text-xl font-semibold">Language we exclude</h3>
              <P>{prohibited}</P>
              <P>Keep summaries within 22 words. Give the reader a concrete detail before a question.
                State what the record supports and name the uncertainty that remains.</P>
            </Section>

            <Section kicker="Feedback" title="Corrections &amp; contact">
              <P>
                If you find a stale citation, a misread mechanism or a grade the evidence no longer supports, send the record. We correct the entry or explain why the grade stands.
              </P>
              <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
                <p className="text-[15px] leading-7 text-ink/75">
                  Corrections and questions:{" "}
                  <a href="mailto:corrections@peptidehormone.com" className={LINK}>
                    corrections@peptidehormone.com
                  </a>
                </p>
                <p className="mt-2 text-sm leading-6 text-ink/50">
                  Include the molecule or page and, where you can, a PMID or link — it gets
                  the fix out faster.
                </p>
              </div>
            </Section>

            {/* Cross-links */}
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">See the standard at work</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/corrections" label="Dated corrections and supporting records" />
                <CrossLink href="/catalog" label="Browse the full catalog" />
                <CrossLink href="/hormones/glp-1" label="A monograph, with its references" />
                <CrossLink href="/insights" label="Insights — the longer arguments" />
                <CrossLink href="/tools" label="Tools & calculators" />
              </ul>
            </div>


          </article>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

/* ── Evidence ladder: five rungs, strongest at the top ── */
function EvidenceLadder({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="evidence-ladder" label="Evidence ladder" reference="Five tiers, strongest first" pair={NEUTRAL_PAIR}
      caption={<>The badge grades the weight of the evidence, not how promising the molecule is.</>}
      credit={<>This site&rsquo;s evidence standard, defined on this page.</>}
      requiredTerms={TIERS.map(t => t.name)}
      textVersion={<ol>{TIERS.map(t => <li key={t.name}>{t.name}: {t.body}</li>)}</ol>}>
      <ol className="divide-y divide-ink/[0.06]">
        {TIERS.map((tier, i) => (
          <li key={tier.name} className="flex gap-4 p-5">
            <div className="flex flex-col items-center pt-1">
              {/* The tier's own ramp swatch: cool for Established through warm for Limited. */}
              <i className="evidence-ramp" data-tier={tier.name} aria-hidden />
              {i < TIERS.length - 1 && (
                <span className="mt-1 w-px flex-1 bg-ink/10" aria-hidden />
              )}
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wide text-accent">
                {tier.name}
              </h3>
              <p className="mt-1.5 text-[15px] leading-7 text-ink/75">{tier.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </FigurePlate>
  );
}

/* ── The claim-level standard: six provenance tiers, rendered with the live badges ── */
const CLAIM_TIER_GLOSS: Record<Tier, string> = {
  reference:
    "Deterministic lookup or computation — molecular weight, sequence, a unit conversion. Not an empirical claim.",
  clinical: "Peer-reviewed human data, or a registered trial with posted results.",
  preclinical:
    "Peer-reviewed non-human or in-vitro data — rodent PK, receptor-binding assays, cell culture.",
  third_party: "An independent lab's measurement, methods disclosed, not peer reviewed.",
  vendor_reported:
    "A claim type, not a source: what a supplier states about its own product, such as a COA or spec sheet, reproduced as stated and not independently checked. It names no supplier and endorses none.",
  community:
    "Aggregated user-reported signal — protocol conventions, subjective effects, dosing folklore.",
};

function demoClaim(field: string, tier: Tier, kind: Claim["estimate_kind"]): Claim {
  return {
    field,
    value: "—",
    tier,
    freshness: "current",
    estimate_kind: kind,
    scope_note: "Illustrative record, for rendering the standard.",
    provenance: {
      source_type: "aggregate",
      source_name: "illustrative",
      retrieved_at: "2026-08-04T00:00:00Z",
      schema_version: "0.1.0",
    },
  };
}

// A make-believe page mixing a computed identity fact, a rodent assay, and forum
// lore — the floor lands on the weakest of them (community), exactly as intended.
const DEMO_CLAIMS: Claim[] = [
  demoClaim("molecular_weight", "reference", "identity"),
  demoClaim("receptor_affinity", "preclinical", "pharmacodynamic"),
  demoClaim("reported_dose_range", "community", "dose_convention"),
];

function ClaimTierStandard({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="claim-tier-standard" label="Claim-level standard" reference="Illustrative record" pair={NEUTRAL_PAIR}
      caption={<>Illustrative: a rendering of the standard, not claims about any one molecule. The floor is computed from
        the per-claim tiers, so a page is only as strong as its weakest load-bearing claim. The catalog&rsquo;s single
        badge is that floor, surfaced up front.</>}
      credit={<>This site&rsquo;s claim standard, defined on this page; the records shown are made up for the example.</>}
      requiredTerms={TIER_ORDER.map(t => TIER_META[t].label)}
      textVersion={<>
        <ol>{TIER_ORDER.map(t => <li key={t}>{TIER_META[t].label}: {CLAIM_TIER_GLOSS[t]}</li>)}</ol>
        <p>Freshness: {TIER_META.third_party.label}, current (2026-06-01) and stale (2024-01-01).</p>
        <p>Page-level rollup: {DEMO_CLAIMS.map(c => c.field + " · " + TIER_META[c.tier].label).join(", ")}.</p>
        <EvidenceFloor claims={DEMO_CLAIMS} />
      </>}>
      <div className="space-y-6">
      {/* Legend — the six provenance tiers, strongest first */}
      <ul className="space-y-3">
        {TIER_ORDER.map((tier) => (
          <li key={tier} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:flex-nowrap">
            <span className="inline-flex w-16 shrink-0 items-baseline">
              <TierBadge tier={tier} />
            </span>
            <span className="w-28 shrink-0 text-sm font-semibold text-ink">
              {TIER_META[tier].label}
            </span>
            <span className="basis-full text-[13px] leading-6 text-ink/55 sm:basis-0 sm:flex-1">
              {CLAIM_TIER_GLOSS[tier]}
            </span>
          </li>
        ))}
      </ul>

      {/* Freshness (orthogonal) + the computed page-level rollup */}
      <div className="flex flex-col gap-5 border-t border-ink/[0.06] pt-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-wide text-ink/40">Freshness is orthogonal</p>
          <div className="flex items-center gap-5">
            <TierBadge tier="third_party" freshness="current" retrievedAt="2026-06-01T00:00:00Z" showDate />
            <TierBadge tier="third_party" freshness="stale" retrievedAt="2024-01-01T00:00:00Z" showDate />
          </div>
          <p className="text-xs leading-5 text-ink/40">
            Same tier — the stale assay desaturates and its date turns amber.
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-wide text-ink/40">Page-level rollup</p>
          <EvidenceFloor claims={DEMO_CLAIMS} />
        </div>
      </div>

      </div>
    </FigurePlate>
  );
}
