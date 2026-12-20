import { LINK } from "@/components/insight";
import { FigurePlate } from "@/components/figure/FigurePlate";
import { inkPairForFamily } from "@/lib/figure-palette";

export function ThymosinVialGuide() {
  return (
    <section className="mt-6 max-w-2xl rounded-lg border border-ink/10 bg-panel/40 p-5" aria-labelledby="thymosin-vial">
      <h2 id="thymosin-vial" className="font-display text-xl font-semibold">Already have a vial?</h2>
      <p className="mt-2 text-sm leading-6 text-secondary">
        If the label says “TA‑1, 10 mg,” that is the amount the label claims is in the vial.
        The label alone cannot establish what it contains, whether it is sterile, or whether
        it is appropriate for you.
      </p>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
        <a href="#thymosin-trials" className={LINK}>Read the human evidence</a>
        <a href="#thymosin-pharmacist" className={LINK}>What to ask a pharmacist</a>
      </div>
    </section>
  );
}

export function ThymosinPharmacistQuestions() {
  return (
    <section className="mt-12 space-y-3" aria-labelledby="thymosin-pharmacist">
      <h2 id="thymosin-pharmacist" className="scroll-mt-24 font-display text-2xl font-semibold">
        What to ask a pharmacist
      </h2>
      <p className="text-sm leading-7 text-secondary">
        If a pharmacy dispensed the vial to you, contact that pharmacy before using it. If the
        source is unclear or the vial says “research use only,” leave it sealed and show the
        label and packaging to a pharmacist or clinician.
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm leading-7 text-secondary">
        <li>Can you verify the source and tell me whether this was dispensed for me?</li>
        <li>What does the evidence say about the reason I’m considering it?</li>
      </ul>
      <p className="text-sm leading-7 text-secondary">
        If you already injected an unverified product, contact{" "}
        <a href="https://www.poison.org/need-immediate-assistance" className={LINK}>Poison Control</a>{" "}
        in the U.S. at <a href="tel:18002221222" className={LINK}>1-800-222-1222</a> for guidance.
      </p>
    </section>
  );
}

export function ThymosinSepsisFigure({ n }: { n: string }) {
  return (
    <FigurePlate n={n} id="tests-mortality" label="Trial result" reference="TESTS · phase 3" pair={inkPairForFamily("repair")}
      caption={<>28-day all-cause mortality in TESTS, thymosin α1 against placebo in adults with sepsis: no statistically significant difference.</>}
      credit={<>
        <a href="https://www.bmj.com/content/388/bmj-2024-082583" className={LINK}>Published trial</a>{" · "}
        <a href="https://www.bmj.com/content/389/bmj.r1098" className={LINK}>BMJ correction</a>
      </>}
      textVersion={<p>Thymosin α1: 23.4% mortality at 28 days, 127 of 542 participants. Placebo: 24.1%, 132 of 547.
        Corrected hazard ratio 0.97, 95% confidence interval 0.76 to 1.24.</p>}>
      <dl className="grid grid-cols-2 gap-4 text-sm">
        <div><dt>Thymosin α1</dt><dd className="mt-1 text-2xl font-semibold">23.4%</dd><dd>127 of 542</dd></div>
        <div><dt>Placebo</dt><dd className="mt-1 text-2xl font-semibold">24.1%</dd><dd>132 of 547</dd></div>
      </dl>
      <p className="mt-4 text-sm leading-6 text-secondary">
        Corrected hazard ratio 0.97 (95% confidence interval 0.76–1.24). The
        interval includes the possibility of lower or higher mortality with thymosin α1.
      </p>
    </FigurePlate>
  );
}

export function ThymosinClinicalEvidence({ n }: { n: string }) {
  return (
    <section className="mt-12 space-y-5" aria-labelledby="thymosin-trials">
      <h2 id="thymosin-trials" className="scroll-mt-24 font-display text-2xl font-semibold">What did human studies find?</h2>
      <h3 className="font-display text-lg font-semibold">Sepsis</h3>
      <p className="text-sm leading-7 text-secondary">
        The randomized, double-blind phase 3 TESTS trial compared thymosin α1 with placebo in
        adults with sepsis. The analysis included 1,089 participants. The trial detected no
        statistically significant difference in 28-day all-cause mortality.
      </p>
      <ThymosinSepsisFigure n={n} />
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
