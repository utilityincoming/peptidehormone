const fields = {
  "trials.csv": {
    nct: "Unique ClinicalTrials.gov study identifier. Each trial appears once.",
    title: "Brief study title supplied by the registry.",
    interventions: "Drug or biological intervention names that matched the catalog, including comparators.",
    families: "Distinct catalog families for the matched interventions. A trial may belong to several.",
    phase: "Registered phase. A slash joins phases in a combined study. NA means not applicable.",
    status: "Overall study status at the December 14 snapshot.",
    first_posted: "Date the registry first published the study record.",
    results_posted: "Date the registry first posted results. Blank if none were posted.",
    last_update: "Most recent public update at the snapshot. A status change may have occurred earlier.",
    countries: "Countries and territories with listed study sites, counted once per trial. Blank if none were listed.",
    source: "Link to the live registry record, which may have changed since the snapshot.",
  },
  "terms.csv": {
    catalog_slug: "Identifier at the end of the molecule’s monograph URL.",
    family: "Catalog family assigned to that molecule.",
    intervention_names: "Whole names used to match registry interventions, ignoring case.",
  },
};

export function Dictionary() {
  return (
    <details className="mt-3 rounded-xl border border-ink/15 px-4 text-sm leading-6">
      <summary className="cursor-pointer py-3 font-semibold">CSV data dictionary</summary>
      <p>Dates use YYYY-MM-DD. A vertical bar (|) separates multiple values within a field.</p>
      {Object.entries(fields).map(([file, columns]) => (
        <div key={file} className="my-4">
          <h4 className="mb-1 font-semibold">{file}</h4>
          <dl>
            {Object.entries(columns).map(([name, description]) => (
              <div key={name} className="grid gap-x-4 border-t border-ink/10 py-2 sm:grid-cols-[12rem_1fr]">
                <dt className="font-mono text-xs leading-6">{name}</dt>
                <dd className="text-secondary">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </details>
  );
}
