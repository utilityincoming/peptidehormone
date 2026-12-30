import Link from "next/link";
import { LINK } from "@/components/insight";
import { TrialOutcomes } from "./ThymosinFigures";

const studies = [
  {
    year: 1989,
    title: "Does TA-1 rise during a cold?",
    source: "Rhinovirus challenge",
    url: "https://pubmed.ncbi.nlm.nih.gov/2572736/",
    finding: "Two groups of healthy volunteers, 18 in the first and 20 in the second, had higher serum TA-1 on day five. Researchers measured the peptide their bodies produced. They did not test whether giving TA-1 shortened a cold.",
  },
  {
    year: 1999,
    title: "Does the formulation change exposure?",
    source: "Formulation crossover",
    url: "https://pubmed.ncbi.nlm.nih.gov/10027483/",
    finding: "Nine volunteers each received three formulations. Average time to peak was between one and two hours for all three, yet peak concentrations differed. The study followed blood levels. It could not tell patients how soon they would feel better.",
  },
  {
    year: 2013,
    title: "Did fewer patients die with severe sepsis?",
    source: "ETASS",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4056079/",
    finding: "Among 361 patients, the observed difference was nine percentage points at day 28. The comparison of proportions gave P = 0.062. A separate analysis that accounted for when deaths occurred gave P = 0.049. The result depended on the analysis.",
  },
  {
    year: 2025,
    title: "Did the larger sepsis trial confirm a benefit?",
    source: "TESTS",
    url: "https://www.bmj.com/content/388/bmj-2024-082583",
    finding: "Of 1,106 adults enrolled, 1,089 entered the primary analysis. The double-blind trial found no clear survival benefit. The corrected hazard ratio was 0.97 (95% confidence interval 0.76 to 1.24). That range includes 1, the value for equal hazards.",
  },
];

export function ThymosinExplorer() {
  return (
    <section id="ta1-evidence" aria-labelledby="ta1-heading" tabIndex={-1} className="profile-section scroll-mt-24 min-w-0">
      <h2 id="ta1-heading" className="font-display text-2xl font-semibold">TA-1 Evidence Explorer</h2>
      <p className="mt-3 leading-7">What changes in the blood? What changes for the patient? Open any two studies to compare what researchers measured.</p>
      <ol className="my-6 divide-y divide-ink/15 border-y border-ink/15">
        {studies.map(study => (
          <li key={study.year}>
            <details className="group">
              <summary className="cursor-pointer py-4 leading-6 marker:text-accent">
                <span className="mr-3 font-mono text-sm text-accent">{study.year}</span>
                <span className="font-semibold">{study.title}</span>
              </summary>
              <div className="mb-5 border-l-2 border-accent pl-4 text-sm leading-6">
                <p>{study.finding}</p>
                <p className="mt-2">
                  <a href={study.url} className={LINK}>{study.source} paper</a>
                  {study.source === "TESTS" && <> · <a className={LINK} href="https://www.bmj.com/content/389/bmj.r1098">BMJ correction</a></>}
                </p>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <figure className="space-y-5 bg-panel/40 p-4 sm:p-6">
        <figcaption className="font-display text-xl">Sepsis trials · Deaths by day 28</figcaption>
        <TrialOutcomes sideBySide />
        <p className="leading-6">The gap between groups narrowed from 9.0 percentage points in ETASS to 0.7 in TESTS. Neither trial measured recovery from a cold.</p>
      </figure>
      <nav aria-label="Read the TA-1 essays" className="mt-5 grid gap-3 text-sm">
        <Link className={LINK} href="/insights/thymosin-alpha-1-during-a-cold">The immune system was already making it</Link>
        <Link className={LINK} href="/insights/thymosin-alpha-1-formulations-and-exposure">The same peptide, a different exposure</Link>
        <Link className={LINK} href="/insights/thymosin-alpha-1-dosing-whole-vial-protocols">How much is a whole vial?</Link>
      </nav>
    </section>
  );
}
