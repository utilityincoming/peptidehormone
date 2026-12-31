import { readoutReason } from "@/lib/pipeline";
import type { ReactNode } from "react";
import Link from "next/link";
import { getHormone } from "@/lib/hormones";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "@/lib/evidence-live";

interface Outlook {
  phase?: 1 | 2 | 3;
  record: ReactNode;
  neighbor: string;
  distinction: string;
  question?: string;
  noTrial?: boolean;
  readout?: ReactNode;
  year?: number;
}

function Trial({ id, children }: { id: `NCT${number}`; children: string }) {
  return <a href={`https://clinicaltrials.gov/study/${id}`} className="text-accent underline">{children}</a>;
}

export const outlooks: Record<string, Outlook> = {
  retatrutide: {
    phase: 3,
    record: <>Phase 3 <Trial id="NCT05929066">TRIUMPH-1</Trial> and <Trial id="NCT05929079">TRIUMPH-2</Trial> reported obesity and diabetes outcomes. The head-to-head against semaglutide (<Trial id="NCT06260722">TRANSCEND-T2D-2</Trial>) reported sponsor topline results in October 2026. The head-to-head against tirzepatide (<Trial id="NCT06662383">TRIUMPH-5</Trial>) reported sponsor topline results in December 2026.</>,
    neighbor: "tirzepatide",
    distinction: "Retatrutide adds glucagon receptor activity to tirzepatide’s GIP and GLP-1 targets.",
    question: "TRIUMPH-5 compared two whole drugs. How much the third receptor contributes to that difference remains open.",
  },
  survodutide: {
    phase: 3,
    record: <>The registry lists the phase 3 cardiovascular safety study <Trial id="NCT06077864">SYNCHRONIZE-CVOT</Trial> as completed.</>,
    neighbor: "semaglutide",
    distinction: "Survodutide adds glucagon receptor activity to the GLP-1 activity of semaglutide.",
    question: "It remains unclear how much the added glucagon activity contributes to liver outcomes independently of weight change.",
  },
  brenipatide: {
    phase: 3,
    record: <>Phase 3 trials cover alcohol use disorder (<Trial id="NCT07219966">RENEW-ALC-1</Trial> and <Trial id="NCT07219953">RENEW-ALC-2</Trial>) and adjunctive treatment for depression (<Trial id="NCT07412756">RENEW-MDD-1</Trial> and <Trial id="NCT07775300">RENEW-MDD-2</Trial>).</>,
    neighbor: "tirzepatide",
    distinction: "Brenipatide’s psychiatric trials target relapse and alcohol use beyond tirzepatide’s metabolic indications.",
    question: "A reduction in relapse would establish a psychiatric outcome beyond the metabolic effects known for this drug class.",
    year: 2028,
    readout: <>Estimated primary completion in 2028 across the four RENEW trials. See the <Link className="text-accent underline" href="/insights/read-by-the-brain">catalog review</Link>.</>,
  },
  cagrilintide: {
    phase: 3,
    record: <>Phase 3 <Trial id="NCT05567796">REDEFINE 1</Trial> studied the combination with semaglutide in adults with overweight or obesity.</>,
    readout: <>The <a className="text-accent underline" href="https://pubmed.ncbi.nlm.nih.gov/40544433/">REDEFINE 1 report</a> covers the combination with semaglutide.</>,
    neighbor: "pramlintide",
    distinction: "Cagrilintide is designed for weekly exposure rather than pramlintide’s mealtime dosing.",
    question: "The contribution of each component to long-term maintenance matters once initial weight loss has occurred.",
  },
  eloralintide: {
    phase: 3,
    record: <>Phase 3 obesity trials test eloralintide alone (<Trial id="NCT07321886">ENLIGHTEN-1</Trial>) and co-formulated with tirzepatide (<Trial id="NCT07881432">AMPLIFY-1</Trial>).</>,
    year: 2028,
    readout: <>Estimated primary completion in March 2028 for ENLIGHTEN-1 and October 2029 for AMPLIFY-1.</>,
    neighbor: "cagrilintide",
    distinction: "Eloralintide was designed to spare the calcitonin receptor activated by cagrilintide.",
    question: "Whether greater receptor selectivity improves tolerability at comparable weight loss remains open.",
  },
  amycretin: {
    phase: 3,
    record: <>The phase 3 zenagamtide program includes an injectable comparison with semaglutide (<Trial id="NCT07668414">AMAZE 7</Trial>) and an oral obesity trial (<Trial id="NCT07720271">AMAZE 9</Trial>).</>,
    year: 2028,
    readout: <>Estimated primary completion in June 2028 for AMAZE 9 and October 2028 for AMAZE 7.</>,
    neighbor: "amylin",
    distinction: "Amycretin adds GLP-1 activity to the satiety pathway engaged by native amylin.",
    question: "Sustained effects with the tablet would show whether the dual agonist can work long term without injections.",
  },
  "maridebart-cafraglutide": {
    phase: 3,
    record: <>Phase 3 <Trial id="NCT06858839">MARITIME-1</Trial> studies weight management in adults without type 2 diabetes.</>,
    year: 2027,
    readout: <>MARITIME-1 estimates primary completion in January 2027.</>,
    neighbor: "tirzepatide",
    distinction: "Maridebart blocks the GIP receptor that tirzepatide activates.",
    question: "A weight difference on the whole conjugate would still leave the contribution of GIP blockade unresolved.",
  },
  kisspeptin: {
    record: "The catalog’s registry snapshot includes phase 3 among the records for kisspeptin.",
    neighbor: "gnrh",
    distinction: "Kisspeptin triggers the release of GnRH one step upstream of the pituitary.",
    question: "Whether an endocrine response translates into a reproductive outcome depends on the population studied.",
  },
  "ara-290": {
    phase: 2,
    record: <>The <Trial id="NCT02039687">phase 2 sarcoidosis study</Trial> tested cibinetide in people with neuropathic symptoms.</>,
    readout: <><a className="text-accent underline" href="https://clinicaltrials.gov/study/NCT02039687?tab=results">Results posted</a> for the phase 2 sarcoidosis trial.</>,
    neighbor: "thymosin-alpha-1",
    distinction: "Cibinetide targets tissue protection in neuropathy, a distinct research aim from thymosin α1’s immune modulation.",
    question: "Whether a change in nerve fibers predicts lasting relief for patients remains open.",
  },
  "bpc-157": {
    phase: 2,
    record: <>The <Trial id="NCT07437547">BPC-HAMSTR trial</Trial> targets 120 participants with acute hamstring strain.</>,
    year: 2027,
    readout: <>February 2027 is estimated primary completion. The <Link className="text-accent underline" href="/insights/the-trial-that-hasnt-reported">catalog review</Link> lists no public results date.</>,
    neighbor: "tb-500",
    distinction: "TB-500 is a thymosin fragment, whereas BPC-157 has no established parent mechanism.",
    question: "A placebo comparison can separate a treatment effect from recovery that occurs as an injury heals.",
  },
  ipamorelin: {
    phase: 2,
    record: <>The <Trial id="NCT00672074">phase 2 postoperative ileus study</Trial> tested bowel recovery before development was discontinued.</>,
    neighbor: "ghrelin",
    distinction: "Raun’s group described ipamorelin in 1998. Kojima’s group isolated ghrelin, the natural signal at the same receptor, in 1999.",
  },
  mgf: {
    noTrial: true, record: "The catalog documents no registered human intervention trial of the isolated MGF peptide.",
    neighbor: "igf-1",
    distinction: "MGF derives from an alternatively spliced transcript rather than the mature IGF-1 hormone.",
    question: "An intervention with a defined peptide could test whether it has a measurable effect independent of mature IGF-1.",
  },
  "igf-1-lr3": {
    noTrial: true, record: "The catalog documents no registered human intervention trial of this laboratory reagent.",
    neighbor: "igf-1",
    distinction: "LR3 binds circulating binding proteins less readily than native IGF-1.",
    question: "Human exposure data would be needed to connect the binding difference to the duration of a response.",
  },
  "tb-500": {
    noTrial: true, record: "The catalog identifies no verified human repair trial of the defined TB-500 fragment.",
    neighbor: "thymosin-beta-4",
    distinction: "The analyzed TB-500 contained Ac-LKKTETQ. The parent peptide has 43 residues.",
    question: "A controlled study that verifies the fragment’s identity could test whether repair outcomes differ from placebo.",
  },
  "mots-c": {
    noTrial: true, record: "The catalog identifies no verified therapeutic trial administering native MOTS-c. Registry matches can also concern measurements or analogs.",
    neighbor: "humanin",
    distinction: "The human MOTS-c study sampled men after cycling. The humanin study compared blood levels across ages.",
    question: "Controlled administration of native MOTS-c could distinguish an effect of the peptide from an association with exercise.",
  },
  humanin: {
    noTrial: true, record: "The catalog documents no human therapeutic trial administering humanin itself.",
    neighbor: "mots-c",
    distinction: "Both peptides have metabolic findings in rodents. The human exercise experiment measured MOTS-c.",
  },
  kpv: {
    noTrial: true, record: "The catalog documents no registered human intervention trial of KPV.",
    neighbor: "alpha-msh",
    distinction: "KPV lacks an established direct receptor despite its origin in α-MSH.",
  },
};

export default function ResearchOutlook({ slug }: { slug: string }) {
  const outlook = outlooks[slug];
  const snapshot = LIVE_EVIDENCE[slug];
  if (!outlook) {
    return (
      <section aria-labelledby="research-outlook" className="mt-12">
        <h2 id="research-outlook" className="font-display text-2xl font-semibold">Where this is going</h2>
        <p className="mt-3 text-secondary">
          {snapshot ? <><a className="text-accent underline" href={snapshot.urls.trials}>Registry search</a> · {snapshot.trials.total} interventional search matches in the {LIVE_EVIDENCE_RETRIEVED} snapshot. Matches may include related molecules.</> : "Registry snapshot unavailable."}
        </p>
        <p className="mt-2 text-secondary">Results and timing · {readoutReason(slug)}</p>
      </section>
    );
  }
  const neighbor = getHormone(outlook.neighbor)!;
  const source = LIVE_EVIDENCE[slug].urls.trials;

  return (
    <section aria-labelledby="research-outlook" className="mt-12">
      <h2 id="research-outlook" className="font-display text-2xl font-semibold">Where this is going</h2>
      <dl className="mt-5 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/30 px-5 text-[15px] leading-7">
        <div className="py-4">
          <dt className="font-semibold">{outlook.noTrial ? "No verified intervention trial" : "Trial record"}</dt>
          <dd className="text-secondary">{outlook.record} <a className="text-accent underline" href={source}>Registry search</a> <span className="text-xs">(catalog snapshot {LIVE_EVIDENCE_RETRIEVED})</span></dd>
        </div>
        <div className="py-4">
          <dt className="font-semibold">Results and timing</dt>
          <dd className="text-secondary">{outlook.readout ?? readoutReason(slug)}</dd>
        </div>
        <div className="py-4">
          <dt className="font-semibold">Catalog neighbor · <Link className="text-accent underline" href={`/hormones/${neighbor.slug}`}>{neighbor.name}</Link></dt>
          <dd className="text-secondary">{outlook.distinction}</dd>
        </div>
        {outlook.question && (
          <div className="py-4">
            <dt className="font-semibold">What the evidence could settle</dt>
            <dd className="text-secondary">{outlook.question}</dd>
          </div>
        )}
      </dl>
    </section>
  );
}
