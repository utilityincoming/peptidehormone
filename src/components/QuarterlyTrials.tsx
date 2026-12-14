import Link from "next/link";

// Selected records from public/landscape/2026-q4/trials.csv, frozen December 14.
const trials = [
  {
    slug: "eloralintide", name: "Eloralintide", count: 3, id: "NCT07900633",
    question: "Type 2 diabetes and cardiovascular risk",
    note: "On October 28, ClinicalTrials.gov posted a phase 3 trial of eloralintide in people with overweight or obesity, type 2 diabetes and elevated cardiovascular risk. The registry listed it as recruiting on December 14.",
  },
  {
    slug: "semaglutide", name: "Semaglutide", count: 16, id: "NCT07879612",
    question: "Cannabis use disorder",
    note: "A phase 2 study first posted on October 19 asks whether semaglutide helps people with cannabis use disorder. Recruitment had yet to begin in the December 14 record.",
  },
  {
    slug: "tirzepatide", name: "Tirzepatide", count: 16, id: "NCT07979920",
    question: "Switching to brenipatide",
    note: "A phase 2 study first posted on December 8 examines a switch from tirzepatide to brenipatide in adults with overweight or obesity. Tirzepatide appears in the registry as the starting treatment.",
  },
  {
    slug: "maridebart-cafraglutide", name: "MariTide", count: 6, id: "NCT07866066",
    question: "Comparison with semaglutide",
    note: "On October 8, ClinicalTrials.gov posted a phase 3 comparison of maridebart cafraglutide and semaglutide in people with type 2 diabetes. The December 14 snapshot listed sites in Canada and the United States.",
  },
  {
    slug: "oxytocin", name: "Oxytocin", count: 5, id: "NCT07853924",
    question: "Headache after a dural puncture",
    note: "A phase 4 trial first posted on October 2 asks whether intravenous oxytocin affects headache after cesarean delivery in patients who had a dural puncture. The December 14 record still listed the trial as awaiting recruitment.",
  },
];

export function QuarterlyTrial({ slug }: { slug: string }) {
  const trial = trials.find(row => row.slug === slug);
  if (!trial) return null;
  return (
    <aside aria-label="Q4 2026 trial registration" className="my-6 border-l-2 border-accent pl-4 text-sm leading-6 text-secondary">
      <p>
        <a className="font-semibold text-accent underline underline-offset-4" href={`https://clinicaltrials.gov/study/${trial.id}`}>{trial.id}</a>
        {" · "}{trial.note}
      </p>
      <Link className="mt-2 inline-block font-semibold text-accent underline underline-offset-4" href="/pipeline#q4-2026">
        {trial.name} in the Q4 2026 trial landscape →
      </Link>
    </aside>
  );
}

export function QuarterlyProfiles() {
  return (
    <section aria-labelledby="quarterly-profiles" className="mb-8 border-t border-ink/15 pt-6">
      <h3 id="quarterly-profiles">Five molecules in the registry</h3>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-secondary">
        Each monograph highlights one new registration. Counts include every matching trial in the sample.
        The MariTide comparison with semaglutide counts toward both molecules.
      </p>
      <ul className="mt-4 divide-y divide-ink/10 text-sm">
        {trials.map(row => (
          <li key={row.slug} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 py-3 sm:grid-cols-[10rem_1fr_auto]">
            <Link href={`/hormones/${row.slug}`}>{row.name}</Link>
            <span className="col-span-2 row-start-2 text-secondary sm:col-span-1 sm:row-start-auto">{row.question}</span>
            <span className="text-right tabular-nums">{row.count} trials</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
