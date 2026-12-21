import { figureRegistry } from "@/lib/figure-registry";
import { LandscapeEngagement } from "./LandscapeEngagement";
import { Citation } from "./Citation";
import { Dictionary } from "./Dictionary";
import { QuarterlyProfiles } from "@/components/QuarterlyTrials";
import { Container } from "@/components/site";
import data from "./q4-2026.json";
import styles from "./pipeline.module.css";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { NEUTRAL_PAIR } from "@/lib/figure-palette";

const base = "/landscape/2026-q4";
const permalink = "https://peptidehormone.com/pipeline#q4-2026";
const study = "https://clinicaltrials.gov/study/";
const application = "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=";

function Figure({ n, kind, title, note }: {
  n: string;
  kind: "phases" | "locations";
  title: string;
  note: string;
}) {
  const rows = data[kind];
  const max = Math.max(...rows.map(([, count]) => Number(count)));
  return (
    <FigurePlate n={n} id={`landscape-${kind}`} label={title} reference="ClinicalTrials.gov, Q4 2026" pair={NEUTRAL_PAIR}
      className={styles.chart}
      caption={<>{note}</>}
      credit={<>Counted from a ClinicalTrials.gov registry sample of trials naming a catalog drug, October 1 – December 14, 2026.</>}
      requiredTerms={rows.map(([name]) => String(name))}
      textVersion={<p>{title}: {rows.map(([name, count]) => name + " · " + count).join(", ")}.</p>}>
      <dl className="my-5 space-y-3">
        {rows.map(([name, count]) => (
          <div className={styles.bar} key={name}>
            <dt>{name}</dt>
            <dd>
              <span aria-hidden="true"><i style={{ width: `${100 * Number(count) / max}%` }} /></span>
              {count}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap gap-x-5">
        {["svg", "png"].map(format => (
          <a key={format} href={`${base}/${kind}.${format}`} download>
            Download {kind === "phases" ? "phase" : "location"} figure ({format.toUpperCase()})
          </a>
        ))}
      </div>
    </FigurePlate>
  );
}

export function Landscape() {
  const nextFigure = figureRegistry();
  const leading = data.families["Incretins & metabolic"];
  return (
    <Container className="pb-16">
      <LandscapeEngagement className={styles.landscape}>
        <header className={styles.cover}>
          <p className="font-mono text-xs uppercase tracking-widest">Quarter to date · October 1 – December 14, 2026</p>
          <h2 id="landscape-title" className="mt-5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Q4 2026 Peptide Development Landscape
          </h2>
          <p className="mt-4 max-w-2xl leading-7">
            {leading} of {data.total} trials in this ClinicalTrials.gov sample listed an intervention in
            the Incretins &amp; metabolic family. A trial counts once even when two catalog drugs appear together.
          </p>
          <dl className={styles.stats}>
            {[[data.new, "New registrations"], [data.results, "First results posted"], [data.stopped, "Updates to stopped trials"]].map(([n, label]) => (
              <div key={label}><dt>{label}</dt><dd>{n}</dd></div>
            ))}
          </dl>
        </header>
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Figure n={nextFigure()} kind="phases" title="Trials by registered phase"
            note="Each bar counts distinct trials. A combined Phase 2/3 study occupies its own category. The ladder above tracks molecules." />
          <Figure n={nextFigure()} kind="locations" title="Most frequent study locations"
            note={`${data.located} trials listed sites across ${data.places} countries and territories. Each trial counts once per location, even with multiple sites there.`} />
        </div>
        <div className={styles.notes}>
          <div>
            <h3>What changed in the registry</h3>
            <p>
              The <a href={study + "NCT05931367?tab=results"}>retatrutide study</a> first posted results on December 9.
              The <a href={study + "NCT04775082?tab=results"}>SCALE KIDS liraglutide study</a> posted results on November 16
              while its status still read active, no longer recruiting.
            </p>
            <p>
              Three terminated and two withdrawn trials had updates. One oxytocin study cited{" "}
              <a href={study + "NCT07119398"}>poor accrual</a>, another cited{" "}
              <a href={study + "NCT05568745"}>futility</a>. The update date alone establishes neither the stop date
              nor the end of a development program.
            </p>
          </div>
          <div>
            <h3>US regulatory record</h3>
            <p>
              The FDA approved generic applications for <a href={application + "214412"}>teriparatide</a> on October 23
              and <a href={application + "216476"}>liraglutide</a> on November 16.
              Both decisions concerned existing active ingredients.
            </p>
            <p>
              On December 2, the FDA recorded two approvals under <a href={application + "213051"}>oral semaglutide NDA 213051</a>.
              Supplement 32 concerned efficacy and supplement 35 concerned labeling.
              These selected actions come from the December 11 <a href="https://www.fda.gov/media/89850/download?attachment">Drugs@FDA files (ZIP)</a>.
            </p>
          </div>
        </div>
        <QuarterlyProfiles />
        <div className="border-t border-ink/15 pt-6 text-sm leading-6 text-secondary">
          <h3>How to check the figures</h3>
          <p className="mt-3 max-w-4xl">
            The December 14 registry snapshot covers interventional trials first posted, first reporting results,
            or updated with terminated or withdrawn status during the period. We matched whole drug or biological
            intervention names against terms for 80 catalog entries, ignoring case. This misses dose-qualified names,
            unlisted aliases and some combinations. A match includes comparator arms.
            The figures describe this sample only. Ladder filters leave this edition unchanged.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <a href={base + "/trials.csv"} download>Download {data.total} trial records (CSV)</a>
            <a href={base + "/terms.csv"} download>Download matching terms (CSV)</a>
            <a href="#phase-ladder">Back to trials by phase ↑</a>
          </div>
          <Dictionary />
        </div>
        <section aria-labelledby="cite-q4-2026" className="mt-5 border-t border-ink/15 pt-6">
          <h3 id="cite-q4-2026">Cite this report</h3>
          <Citation permalink={permalink} />
          <div className="flex flex-wrap gap-x-6">
            <a href={base + "/peptide-landscape-2026-q4.bib"} download>Download citation (BibTeX)</a>
            <a href={base + "/peptide-landscape-2026-q4.ris"} download>Download citation (RIS)</a>
          </div>
        </section>
      </LandscapeEngagement>
    </Container>
  );
}
