import { figureRegistry } from "@/lib/figure-registry";
import { insightMetadata } from "@/lib/meta";
import { EssayAnchor, EssayClose } from "@/components/EssayAnchor";
import { EssayDiagram } from "@/components/EssayDiagram";
import { EssayPlate } from "@/components/figure/EssayPlate";
import type { Metadata } from "next";
import Link from "next/link";
import { Container, SiteHeader, SiteFooter } from "@/components/site";
import { LINK, Section, P, Em, Callout, CrossLink, AlsoOn } from "@/components/insight";
import { JsonLd } from "@/components/JsonLd";
import { insightLd } from "@/lib/jsonld";
import { getInsight } from "@/lib/insights";
import { getFamily } from "@/lib/families";

const insight = getInsight("the-complexity-ladder")!;

// Visible FAQ === FAQPage schema (same text), for long-tail query capture.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Are research peptides reliable?",
    a: "Reliability depends on the batch, the sample and the tests performed. An intact mass measurement and a chromatogram leave questions about sequence, sterility, potency and custody. A result on one sample does not certify every vial.",
  },
  {
    q: "Can you buy a myostatin inhibitor?",
    a: "Myostatin and activin inhibitors include large antibodies. Their activity depends on folding and assembly. A mass measurement alone leaves those properties unresolved.",
  },
  {
    q: "Is apitegromab FDA-approved?",
    a: "Yes, since September 2026, for spinal muscular atrophy, under the brand name Isembyld. Scholar Rock attributed the 2025 FDA response to a manufacturing issue at a third-party facility.",
  },
  {
    q: "Is any myostatin- or activin-pathway drug FDA-approved?",
    a: "Yes. Sotatercept (Merck's Winrevair), an ActRII ligand trap that dampens activin signaling, was approved in 2024 for pulmonary arterial hypertension; an earlier ActRIIB ligand trap, luspatercept, was approved for beta-thalassemia anemia in 2019. Apitegromab (Scholar Rock's Isembyld) followed in September 2026 for spinal muscular atrophy. Garetosmab (Regeneron's Pasatru, filed for fibrodysplasia ossificans progressiva) now carries a US label too. Still investigational: trevogrumab (Regeneron, in Phase 2 as a lean-mass-preserving add-on to GLP-1 agonists) and bimagrumab (a Lilly obesity asset). All are complex recombinant biologics, not synthetic peptides.",
  },
  {
    q: "What is the difference between a peptide and a peptide-hormone antibody?",
    a: "A short peptide has a defined sequence. An antibody also depends on chain assembly and folding. The laboratory needs methods suited to the particular identity, purity and activity claims for either product.",
  },
];

export const metadata: Metadata = insightMetadata(insight, "Research Peptide Quality: What HPLC and Mass Tests Measure");

export default function Article() {
  const nextFigure = figureRegistry();
  return (
    <>
      <JsonLd data={insightLd(insight, getFamily(insight.family), FAQS)} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* ── Header ── */}
        <section className="relative overflow-hidden border-b border-ink/[0.06]">
          <Container className="relative max-w-3xl py-16 md:py-20">
            <nav aria-label="Breadcrumb" className="crumbs flex flex-wrap items-center gap-2 text-sm text-ink/45">
              <Link href="/insights" className="hover:text-ink">Insights</Link>
              <span aria-hidden>/</span>
              <Link href="/families/muscle-tgfb" className="text-accent hover:text-ink">
                Muscle &amp; TGF-β signaling
              </Link>
            </nav>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {insight.title}
            </h1>
            <EssayAnchor post={insight} />
            <p className="mt-5 text-lg leading-8 text-ink/70">{insight.dek}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">
              {insight.readingMinutes} min read
            </p>
          </Container>
        </section>

        <Container className="max-w-3xl py-14 md:py-18">
          <article className="space-y-12">
            <Section title="What did the laboratory measure?">
              <P>
                The <Link href="/available" className={LINK}>research-use status index</Link> includes{" "}
                <Link href="/hormones/bpc-157" className={LINK}>BPC-157</Link>,{" "}
                <Link href="/hormones/ghk-cu" className={LINK}>GHK-Cu</Link>,{" "}
                <Link href="/hormones/mots-c" className={LINK}>MOTS-c</Link>,{" "}
                <Link href="/hormones/selank" className={LINK}>Selank</Link>,{" "}
                <Link href="/hormones/epitalon" className={LINK}>Epitalon</Link>, tesamorelin,
                and semaglutide. A listing records availability. It tells you nothing about the quality of a particular batch.
              </P>
              <P>
                Antibodies that bind <Link href="/hormones/myostatin" className={LINK}>myostatin</Link>{" "}
                introduce another question. Even if all the expected chains are present, have they assembled correctly?
              </P>
            </Section>

            <Section title="Two tests, two readings">
              <P>
                Solid-phase peptide synthesis builds a chain one residue at a time on a resin bead.
                A missed coupling sometimes leaves a chain one residue short. The longer the
                chain, the more opportunities for an error. The sequence matters too.
              </P>
              <P>
                A chromatogram separates components under specified conditions. Two compounds
                that travel together might appear as one peak. An intact mass measurement adds
                a second observation, but different sequences sometimes share a mass.
                The <Link href="/insights/how-to-read-a-peptide-coa" className={LINK}>certificate of analysis</Link>
                {" "}should identify the sample and methods behind both readings.
              </P>
            </Section>

            <Section title="Short is not a synonym for pure">
              <P>
                Even a short chain sometimes aggregates on the resin. That makes the next
                coupling harder. A matching intact mass alone leaves sequence order,
                stereochemistry and disulfide connectivity unresolved.
              </P>
              <P>
                Neither reading establishes sterility or excludes endotoxin. To connect a result
                to a particular lot, you also need the <Link href="/insights/where-the-powder-comes-from" className={LINK}>batch history</Link>.
              </P>
            </Section>

            <Section title="The frontier case: when the process becomes the product">
              <P>
                An IgG antibody has two heavy chains and two light chains. A change in which
                cysteines pair up might leave the mass unchanged while altering the fold.
                The cell line used to produce the antibody also influences the sugars attached to it.
              </P>
              <P>
                In section 2.1.2 of <a href="https://www.fda.gov/media/71510/download" className={LINK}>ICH Q6B</a>,
                the guidance distinguishes biological activity from protein quantity.
                For a binding assay, ask which target the laboratory supplied. A result for binding
                alone leaves open what happened to signaling in a cell.
              </P>
            </Section>

            <Section title="The real axis is folding, not length">
              <P>
                The number of residues is a rough guide to complexity. Consider{" "}
                <Link href="/hormones/insulin" className={LINK}>insulin</Link> — about fifty-one
                residues across two chains, small by any count, yet historically hard precisely
                because it needs three correct disulfide bonds and correct chain pairing, and is made
                recombinantly rather than by cheap synthesis. A &ldquo;small&rdquo; molecule that
                lives on the hard side because its function depends on folding.
              </P>
              <ComplexityLadder n={nextFigure()} />
              <P>
                The same distinction applies to <Link href="/hormones/follistatin" className={LINK}>follistatin</Link> and{" "}
                <Link href="/hormones/activin-a" className={LINK}>activin A</Link>. Their disulfide bonds matter to their structure.
                The mass of an intact molecule does not tell you which cysteines are linked.
              </P>
            </Section>

            <Section title="The myostatin frontier, made concrete">
              <P>
                The binding target determines what a functional assay needs to test.
                Consider <Em>anti-myostatin monoclonal antibodies</Em> such as trevogrumab (Regeneron, a
                fully human IgG4 that neutralizes mature GDF-8, in Phase 2 as a lean-mass-preserving
                add-on to GLP-1 agonists) and apitegromab (Scholar Rock, which binds the pro- and
                latent forms). <Em>Anti-activin and receptor-blocking antibodies</Em>: garetosmab
                (Regeneron, anti-activin-A, filed in 2026 for fibrodysplasia
                ossificans progressiva and now labelled in the US as Pasatru) and bimagrumab (a Lilly obesity asset that blocks the ActRII
                receptor itself — mechanistically distinct from the ligand-neutralizers, inhibiting
                myostatin and activin signaling at once). <Em>Fc-fusion ligand traps</Em>: sotatercept
                (Winrevair, Merck) was <a href="https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=761363" className={LINK}>approved in 2024 for pulmonary arterial hypertension</a>.
                Another ligand trap, <a href="https://www.accessdata.fda.gov/drugsatfda_docs/label/2020/761136orig2lbl.pdf" className={LINK}>luspatercept</a>,
                had received approval for beta-thalassemia anemia in 2019. Every antibody here is a roughly 150 kDa,
                multi-chain, disulfide-linked, glycosylated recombinant protein — categorically
                dependent on folding and functional testing.
              </P>
              <P>
                In 2025, Scholar Rock attributed the FDA response on apitegromab to
                a third-party filling facility. The sponsor{" "}
                <a href="https://investors.scholarrock.com/news-releases/news-release-details/scholar-rock-announces-fda-approval-isembyldtm-apitegromab-mstn" className={LINK}>announced approval</a>{" "}
                for spinal muscular atrophy in September 2026. The indication matters.
                For why this axis matters at all, see{" "}
                <Link href="/insights/glp-1-muscle-preservation" className={LINK}>
                  GLP-1 and muscle preservation
                </Link>{" "}
                and the{" "}
                <Link href="/families/muscle-tgfb" className={LINK}>muscle &amp; TGF-β family</Link>.
              </P>
            </Section>

            <Callout label="What the mass misses">
                A misfolded antibody might weigh exactly what the specification says. The cell assay asks whether it still works.
              </Callout>

            {/* Cross-links */}
            <p className="border-t border-ink/10 pt-4 text-sm leading-6 text-secondary">
              <strong>Correction · <time dateTime="2026-12-13">13 December 2026</time>.</strong>{" "}
              We withdrew the claim that two analytical tests establish the reliability of a batch.
            </p>

            <AlsoOn essay="the-complexity-ladder" />
            <div className="rounded-2xl border border-ink/10 bg-panel/40 p-6">
              <h3 className="font-display text-base font-semibold">Keep going</h3>
              <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <CrossLink href="/insights/what-you-can-actually-get" label="Cataloged vs. reachable" />
                <CrossLink href="/available" label="Research-use status of catalog peptides" />
                <CrossLink href="/insights/glp-1-muscle-preservation" label="Muscle loss on GLP-1: keeping muscle while losing weight" />
                <CrossLink href="/hormones/myostatin" label="Myostatin — the brake itself" />
              </ul>
            </div>

            {/* Selected sources — external, authoritative, for E-E-A-T */}
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Selected sources</h2>
              <p className="mt-3 text-sm leading-6 text-ink/55">
                The manufacturing, verification, and drug-status claims above, traced to primary and
                industry sources.
              </p>
              <ol className="mt-5 space-y-2.5 text-sm leading-6">
                {SOURCES.map((s, i) => (
                  <li key={s.url} className="flex gap-3 text-ink/75">
                    <span className="mt-0.5 shrink-0 font-mono text-xs text-ink/35">{i + 1}.</span>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink transition-colors hover:text-accent"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            {/* FAQ — mirrors the FAQPage schema for long-tail query capture */}
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-[1.7rem]">Common questions</h2>
              <div className="mt-5 space-y-4">
                {FAQS.map((f) => (
                  <div key={f.q} className="rounded-2xl border border-ink/10 bg-panel/30 p-5">
                    <h3 className="font-display text-base font-semibold text-ink">{f.q}</h3>
                    <p className="mt-2 text-[15px] leading-7 text-ink/70">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>
          <EssayClose post={insight} />
        </Container>
      </main>
      <SiteFooter agent={false} />
    </>
  );
}

const SOURCES: { label: string; url: string }[] = [
  { label: "Bachem — Solid-Phase Peptide Synthesis: principles and practical limits", url: "https://www.bachem.com/knowledge-center/solid-phase-peptide-synthesis/" },
  { label: "Nature Communications — combined GDF-8 and activin A blockade with fully human IgG4 antibodies", url: "https://www.nature.com/articles/s41467-025-59485-9" },
  { label: "Scholar Rock — FDA issues Complete Response Letter for apitegromab (fill-finish only)", url: "https://investors.scholarrock.com/news-releases/news-release-details/fda-issues-complete-response-letter-crl-apitegromab-treatment" },
  { label: "Regeneron — garetosmab BLA accepted for FDA Priority Review (anti-activin A, FOP)", url: "https://investor.regeneron.com/news-releases/news-release-details/garetosmab-biologics-license-application-accepted-fda-priority" },
  { label: "Merck — FDA approves Winrevair (sotatercept), first-in-class activin-signaling inhibitor for PAH", url: "https://www.merck.com/news/fda-approves-mercks-winrevair-sotatercept-csrk-a-first-in-class-treatment-for-adults-with-pulmonary-arterial-hypertension-pah-who-group-1/" },
  { label: "PMC — controlling therapeutic antibody glycosylation in mAb manufacturing", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9310845/" },
];

function ComplexityLadder({ n }: { n: string }) {
  const W = 720;
  const H = 470;
  const waterY = 250;
  const teal = "var(--accent-teal)";
  const amber = "var(--accent-amber)";

  const rungs = [
    { y: 425, color: teal, name: "TRH", note: "3 aa", glyph: "chain3" },
    { y: 360, color: teal, name: "BPC-157", note: "15 aa", glyph: "chain6" },
    { y: 300, color: teal, name: "Tesamorelin", note: "≈44 aa", glyph: "chain9" },
    { y: 200, color: amber, name: "Insulin", note: "51 aa · 3 disulfides, folded", glyph: "insulin" },
    { y: 135, color: amber, name: "Follistatin", note: "folded, glycosylated protein", glyph: "blob" },
    { y: 66, color: amber, name: "Myostatin antibody", note: "≈150 kDa · 4 chains", glyph: "antibody" },
  ];

  const gx = 150; // glyph centre x
  const lx = 210; // label start x

  return (
    <EssayPlate n={n} family={insight.family} caption={<>Length is one clue. A functional assay asks whether the assembled molecule performs its expected job.</>}>
      <EssayDiagram plated smallestLabel={11} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
        aria-label="Examples of short peptides and folded proteins. Measuring mass and testing biological activity answer different questions.">
        {/* complexity axis */}
        <text x="26" y="30" fill="var(--color-ink)" fillOpacity="0.4" fontSize="11" fontFamily="var(--font-geist-mono), monospace" style={{ textTransform: "uppercase", letterSpacing: "0.08em" }}>Molecular complexity ↑</text>

        {/* waterline */}
        <line x1="30" y1={waterY} x2={W - 30} y2={waterY} stroke="var(--color-ink)" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 5" />
        <rect x="196" y={waterY - 15} width="328" height="30" rx="15" fill="var(--surface)" stroke="var(--color-ink)" strokeOpacity="0.18" />
        <text x="360" y={waterY} textAnchor="middle" dominantBaseline="central" fill="var(--color-ink)" fillOpacity="0.7" fontSize="12.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">
          Which chains are joined, and where?
        </text>

        {/* side annotations */}
        <text x={W - 30} y="118" textAnchor="end" fill={amber} fontSize="11.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">activity: functional assay</text>
        <text x={W - 30} y="134" textAnchor="end" fill="var(--color-ink)" fillOpacity="0.45" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">check folding and assembly</text>
        <text x={W - 30} y="352" textAnchor="end" fill={teal} fontSize="11.5" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">measure: peaks and mass</text>
        <text x={W - 30} y="368" textAnchor="end" fill="var(--color-ink)" fillOpacity="0.45" fontSize="11" fontFamily="var(--font-space-grotesk), sans-serif">limits: custody and sterility</text>

        {rungs.map((r) => (
          <g key={r.name}>
            <Glyph kind={r.glyph} cx={gx} cy={r.y} color={r.color} />
            <text x={lx} y={r.y - 3} fill="var(--color-ink)" fillOpacity="0.85" fontSize="14" fontWeight="600" fontFamily="var(--font-space-grotesk), sans-serif">{r.name}</text>
            <text x={lx} y={r.y + 14} fill="var(--color-ink)" fillOpacity="0.5" fontSize="11.5" fontFamily="var(--font-geist-mono), monospace">{r.note}</text>
          </g>
        ))}
      </EssayDiagram>
    </EssayPlate>
  );
}

function Glyph({ kind, cx, cy, color }: { kind: string; cx: number; cy: number; color: string }) {
  const dot = (x: number, y: number, r = 3.2) => <circle cx={x} cy={y} r={r} fill={color} />;
  if (kind === "chain3" || kind === "chain6" || kind === "chain9") {
    const n = kind === "chain3" ? 3 : kind === "chain6" ? 6 : 9;
    const step = 9;
    const x0 = cx - ((n - 1) * step) / 2;
    return (
      <g>
        <line x1={x0} y1={cy} x2={x0 + (n - 1) * step} y2={cy} stroke={color} strokeOpacity="0.5" strokeWidth="1.6" />
        {Array.from({ length: n }, (_, i) => <circle key={i} cx={x0 + i * step} cy={cy} r="3" fill={color} />)}
      </g>
    );
  }
  if (kind === "insulin") {
    // two short chains with cross-bridges (disulfides)
    return (
      <g>
        <line x1={cx - 22} y1={cy - 6} x2={cx + 22} y2={cy - 6} stroke={color} strokeOpacity="0.55" strokeWidth="1.6" />
        <line x1={cx - 16} y1={cy + 7} x2={cx + 18} y2={cy + 7} stroke={color} strokeOpacity="0.55" strokeWidth="1.6" />
        {dot(cx - 22, cy - 6)}{dot(cx + 22, cy - 6)}{dot(cx - 16, cy + 7)}{dot(cx + 18, cy + 7)}
        <line x1={cx - 10} y1={cy - 6} x2={cx - 6} y2={cy + 7} stroke={color} strokeWidth="1.3" />
        <line x1={cx + 8} y1={cy - 6} x2={cx + 12} y2={cy + 7} stroke={color} strokeWidth="1.3" />
      </g>
    );
  }
  if (kind === "blob") {
    return <path d={`M ${cx - 20} ${cy} q 2 -14 14 -13 q 8 -8 16 0 q 12 -1 12 12 q 6 8 -2 14 q -2 12 -14 9 q -8 6 -16 -1 q -12 2 -12 -12 q -4 -8 2 -13 z`} fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.4" />;
  }
  if (kind === "antibody") {
    // Y-shaped IgG
    return (
      <g stroke={color} strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d={`M ${cx} ${cy + 12} L ${cx} ${cy - 2}`} />
        <path d={`M ${cx} ${cy - 2} L ${cx - 14} ${cy - 16}`} />
        <path d={`M ${cx} ${cy - 2} L ${cx + 14} ${cy - 16}`} />
        <circle cx={cx - 14} cy={cy - 16} r="2.6" fill={color} stroke="none" />
        <circle cx={cx + 14} cy={cy - 16} r="2.6" fill={color} stroke="none" />
      </g>
    );
  }
  return null;
}
