import { FigurePlate } from "@/components/figure/FigurePlate";
import { LINK } from "@/components/insight";
import { inkPairForFamily } from "@/lib/figure-palette";

const pair = inkPairForFamily("repair");

export function VialAmount({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="vial-amount" label="Label arithmetic" reference="10 mg" pair={pair}
      caption="The last four percent of the vial."
      credit={<>Calculated from the <a className={LINK} href="https://www.ndf.gov.sg/about-drugs/product-information/sin07483p/">Singapore Zadaxin label</a> and a hypothetical 10 mg label.</>}
      textVersion={<p>Each of six sections represents 1.6 mg, or 16% of 10 mg. Together they account for 9.6 mg. The remaining 0.4 mg is 4% of the labeled total. These are quantities on paper.</p>}>
      <div className="space-y-3">
        <div className="flex flex-wrap justify-between gap-2 font-mono text-sm">
          <span>6 × 1.6 mg</span><span>0.4 mg</span>
        </div>
        <div aria-hidden="true" className="flex h-9 overflow-hidden">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="w-[16%] border-r-2 border-surface bg-[var(--plate-receptor)]" />
          ))}
          <span className="w-[4%] border-2 border-dashed border-ink" />
        </div>
        <p className="text-sm leading-6 text-secondary">The dashed section is the remainder. The label cannot tell us how much solution is recoverable or how long it stays sterile.</p>
      </div>
    </FigurePlate>
  );
}

const trials = [
  { name: "ETASS", year: 2013, comparator: "Control", deaths: [47, 63], totals: [181, 180] },
  { name: "TESTS", year: 2025, comparator: "Placebo", deaths: [127, 132], totals: [542, 547] },
];

function TrialOutcomes({ sideBySide = false }: { sideBySide?: boolean }) {
  return (
    <>
      <div className={sideBySide ? "grid gap-6 sm:grid-cols-2" : "divide-y divide-ink/15"}>
        {trials.map(trial => (
          <div key={trial.name} className={sideBySide ? "min-w-0 space-y-3" : "space-y-3 py-4 first:pt-0"}>
            <h3 className="font-display text-xl">{trial.name} · {trial.year}</h3>
            {trial.deaths.map((count, i) => {
              const total = trial.totals[i];
              const rate = 100 * count / total;
              return (
                <div key={i}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm tabular-nums">
                    <span>{i === 0 ? "TA-1" : trial.comparator}</span>
                    <span>{count} of {total} · <strong>{rate.toFixed(1)}%</strong></span>
                  </div>
                  <svg aria-hidden="true" className="mt-1 h-3 w-full" viewBox="0 0 40 1" preserveAspectRatio="none">
                    <rect width="40" height="1" fill="currentColor" opacity="0.08" />
                    <rect width={rate} height="1" fill={i === 0 ? "var(--plate-receptor)" : "var(--plate-ligand)"} />
                  </svg>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <p className="text-sm leading-6 text-secondary">All bars run from 0% to 40%. Compare the two groups within each trial. The trials enrolled different patients and used different schedules.</p>

    </>
  );
}

export function SepsisComparison({ n, sideBySide = false }: { n: string; sideBySide?: boolean }) {
  return (
    <FigurePlate n={n} id="trial-outcomes" label="Sepsis trials" reference="Day 28" pair={pair}
      caption="Deaths from any cause within 28 days."
      credit={<>
        <a className="underline underline-offset-2" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4056079/">ETASS</a>
        {" · "}<a className="underline underline-offset-2" href="https://www.bmj.com/content/388/bmj-2024-082583">TESTS</a>
        {" · "}<a className="underline underline-offset-2" href="https://www.bmj.com/content/389/bmj.r1098">BMJ correction</a>
      </>}
      textVersion={<p>In ETASS, 47 of 181 patients receiving TA-1 died (26.0%) versus 63 of 180 controls (35.0%). In TESTS, 127 of 542 died with TA-1 (23.4%) versus 132 of 547 with placebo (24.1%). Compare arms within each trial.</p>}>
      <TrialOutcomes sideBySide={sideBySide} />
    </FigurePlate>
  );
}

const measurements = [
  {
    label: "Time to peak", symbol: "Tmax", range: "1–2 hours",
    finding: "The mean time to peak fell within this window for all three formulations. Each preparation could reach its peak at a similar time and still reach a different height.",
  },
  {
    label: "Peak concentration", symbol: "Cmax", range: "30–80 µg/L",
    finding: "Zadaxin and Tα1-HLR had similar peaks. Timosina reached a higher peak. The abstract gives the range across the study without matching the endpoints to particular products.",
  },
  {
    label: "Total exposure", symbol: "AUC", range: "95–267 µg·h/L",
    finding: "The area under the concentration curve was similar for Zadaxin and Tα1-HLR and larger for Timosina. The investigators estimated the area from time zero to infinity.",
  },
  {
    label: "Elimination half-life", symbol: "t½", range: "Under 3 hours",
    finding: "The authors reported a short half-life and no apparent accumulation over the study period. They did not measure how long an effect on the immune system might persist.",
  },
];

export function ExposureComparison({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="exposure-comparison" label="Pharmacokinetics" reference="9 volunteers" pair={pair}
      caption="Three formulations, four measurements."
      credit={<a className={LINK} href="https://pubmed.ncbi.nlm.nih.gov/10027483/">Rost et al. · 1999 · PMID 10027483</a>}
      textVersion={<p>{measurements.map(m => m.label + " (" + m.symbol + ") " + m.range + ". " + m.finding).join(" ")}</p>}>
      <p className="pb-3 text-sm leading-6 text-secondary">
        Open a measurement to compare Zadaxin, Tα1-HLR and Timosina. Values summarize the study as a whole.
      </p>
      {measurements.map(m => (
        <details key={m.symbol} className="border-t border-ink/15 open:pb-4">
          <summary className="cursor-pointer py-4 text-accent underline decoration-accent/40 underline-offset-4">
            {m.label} ({m.symbol}) <strong className="inline-block font-mono text-sm text-ink">{m.range}</strong>
          </summary>
          <p className="text-sm leading-6">{m.finding}</p>
        </details>
      ))}
    </FigurePlate>
  );
}
