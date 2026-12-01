import { LINK } from "@/components/insight";

export function ThymosinSepsisFigure() {
  return (
    <figure className="rounded-lg border border-ink/10 bg-panel/40 p-5">
      <figcaption className="font-semibold">28-day all-cause mortality in TESTS</figcaption>
      <dl className="mt-3 grid grid-cols-2 gap-4 text-sm">
        <div><dt>Thymosin α1</dt><dd className="mt-1 text-2xl font-semibold">23.4%</dd><dd>127 of 542</dd></div>
        <div><dt>Placebo</dt><dd className="mt-1 text-2xl font-semibold">24.1%</dd><dd>132 of 547</dd></div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-secondary">
        Corrected hazard ratio 0.97 (95% confidence interval 0.76–1.24). The
        interval includes the possibility of lower or higher mortality with thymosin α1.
      </p>
      <p className="mt-2 text-sm">
        <a href="https://www.bmj.com/content/388/bmj-2024-082583" className={LINK}>Published trial</a>{" · "}
        <a href="https://www.bmj.com/content/389/bmj.r1098" className={LINK}>BMJ correction</a>
      </p>
    </figure>
  );
}

export function ThymosinClinicalEvidence() {
  return (
    <section className="mt-12 space-y-5" aria-labelledby="thymosin-trials">
      <h2 id="thymosin-trials" className="font-display text-2xl font-semibold">What did human studies find?</h2>
      <h3 className="font-display text-lg font-semibold">Sepsis</h3>
      <p className="text-sm leading-7 text-secondary">
        The randomized, double-blind phase 3 TESTS trial compared thymosin α1 with placebo in
        adults with sepsis. The analysis included 1,089 participants. The trial detected no
        statistically significant difference in 28-day all-cause mortality.
      </p>
      <ThymosinSepsisFigure />
      <h3 className="font-display text-lg font-semibold">Chronic hepatitis B</h3>
      <p className="text-sm leading-7 text-secondary">
        An older <a href="https://pubmed.ncbi.nlm.nih.gov/9581695/" className={LINK}>randomized trial</a>{" "}
        found a higher virologic response at 18 months in one treatment group than in the control
        group. That endpoint was based on viral markers. Longer-term outcomes, such as cirrhosis
        or survival, require separate evidence.
      </p>
      <h3 className="font-display text-lg font-semibold">Approval and compounding</h3>
      <p className="text-sm leading-7 text-secondary">
        The <a href="https://www.fda.gov/media/183820/download" className={LINK}>FDA’s 2024 review</a>{" "}
        describes Zadaxin authorization in Italy as an adjunct to influenza vaccination for
        immunocompromised people and registration in Indonesia for selected adults with chronic
        hepatitis B. The review reports no FDA-approved U.S. product containing thymosin α1.
      </p>
      <p className="text-sm leading-7 text-secondary">
        In a separate <a href="https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks" className={LINK}>compounding safety listing</a>,
        FDA flags potential immunogenicity and concerns about impurities and characterization
        of the active ingredient.
      </p>
    </section>
  );
}
