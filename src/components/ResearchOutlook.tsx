import Link from "next/link";
import { getHormone } from "@/lib/hormones";
import { LIVE_EVIDENCE, LIVE_EVIDENCE_RETRIEVED } from "@/lib/evidence-live";

interface Outlook {
  record: string;
  neighbor: string;
  distinction: string;
  question: string;
  noTrial?: boolean;
  study?: string;
}

const outlooks: Record<string, Outlook> = {
  retatrutide: {
    record: "Phase 3 TRIUMPH-1 and TRIUMPH-2 have reported obesity and diabetes outcomes.",
    neighbor: "tirzepatide",
    distinction: "Both activate GIP and GLP-1 receptors. Retatrutide also activates the glucagon receptor.",
    question: "A direct comparison could measure the difference between the drugs. A placebo comparison alone cannot isolate the glucagon contribution.",
  },
  survodutide: {
    record: "The phase 3 SYNCHRONIZE program reported cardiovascular safety findings in November 2026.",
    neighbor: "semaglutide",
    distinction: "Semaglutide targets GLP-1 receptors. Survodutide adds glucagon receptor activity.",
    question: "Comparative outcomes could show how weight and blood glucose change together with the dual agonist.",
  },
  brenipatide: {
    record: "The phase 3 RENEW program covers alcohol use disorder and major depressive disorder.",
    neighbor: "tirzepatide",
    distinction: "Both target GIP and GLP-1 receptors. Tirzepatide’s metabolic results do not establish a psychiatric effect.",
    question: "The trials can test whether the psychiatric outcomes improve relative to their controls.",
  },
  cagrilintide: {
    record: "The phase 3 REDEFINE program studied CagriSema, the combination of cagrilintide and semaglutide.",
    neighbor: "pramlintide",
    distinction: "Pramlintide is used at meals. Cagrilintide was engineered for weekly dosing.",
    question: "Comparison with each component helps distinguish the contribution of the weekly amylin analog to weight change.",
  },
  eloralintide: {
    record: "Phase 3 obesity studies include eloralintide alone and in combination with tirzepatide.",
    neighbor: "cagrilintide",
    distinction: "Both are long-acting amylin analogs. Eloralintide was designed for greater selectivity over the calcitonin receptor.",
    question: "Weight outcomes and discontinuations can show how much change participants sustain and how often they stop treatment.",
  },
  amycretin: {
    record: "The phase 3 AMAZE program follows earlier studies of this dual agonist.",
    neighbor: "amylin",
    distinction: "Amycretin combines amylin and GLP-1 receptor activity in a single molecule.",
    question: "Larger trials can show whether the weight changes observed in early studies persist.",
  },
  "maridebart-cafraglutide": {
    record: "The phase 3 MARITIME program is studying this antibody–peptide conjugate.",
    neighbor: "tirzepatide",
    distinction: "Both activate the GLP-1 receptor. Maridebart blocks the GIP receptor, while tirzepatide activates it.",
    question: "The trials can measure weight change with the whole conjugate. They cannot attribute it to GIP blockade alone.",
  },
  kisspeptin: {
    record: "The catalog’s registry snapshot includes phase 3 among the records for kisspeptin. A readout date for a specific reproductive trial is not documented here.",
    neighbor: "gnrh",
    distinction: "Kisspeptin signals upstream of GnRH release in the reproductive axis.",
    question: "A reproductive outcome would establish more than a measured rise in downstream hormone levels.",
  },
  "ara-290": {
    record: "Cibinetide completed phase 2 studies in sarcoidosis-associated small-fiber neuropathy.",
    neighbor: "thymosin-alpha-1",
    distinction: "The catalog also covers human studies of thymosin α1 in immune disease. Cibinetide’s neuropathy studies assess tissue protection through a different pathway.",
    question: "A larger controlled study could test whether changes in nerve measures correspond to sustained pain relief.",
  },
  "bpc-157": {
    record: "The registered hamstring-strain study targets 120 participants, with a readout expected in 2027.",
    study: "https://clinicaltrials.gov/study/NCT07437547",
    neighbor: "tb-500",
    distinction: "TB-500 is another peptide marketed for repair. The registered hamstring study concerns BPC-157 specifically.",
    question: "Return to sport and MRI injury volume can show whether recovery differs from placebo.",
  },
  ipamorelin: {
    record: "Human development for postoperative ileus reached phase 2 and was discontinued.",
    neighbor: "ghrelin",
    distinction: "Ipamorelin acts at the receptor for ghrelin, the endogenous hormone.",
    question: "Recovery of bowel function is the clinical endpoint. Growth hormone release alone cannot establish that outcome.",
  },
  mgf: {
    noTrial: true, record: "The catalog documents no registered human intervention trial of the isolated MGF peptide.",
    neighbor: "igf-1",
    distinction: "MGF is associated with an IGF-1 splice variant. Evidence for mature IGF-1 does not establish the activity of an isolated E-domain peptide.",
    question: "An intervention with a defined peptide could test whether it has a measurable effect independent of mature IGF-1.",
  },
  "igf-1-lr3": {
    noTrial: true, record: "The catalog documents no registered human intervention trial of this laboratory reagent.",
    neighbor: "igf-1",
    distinction: "LR3 binds IGF-binding proteins less readily than native IGF-1.",
    question: "Human exposure data would be needed to connect the binding difference to the duration of a response.",
  },
  "tb-500": {
    noTrial: true, record: "The catalog identifies no verified human repair trial of the defined TB-500 fragment.",
    neighbor: "thymosin-beta-4",
    distinction: "Full-length thymosin β4 and its short fragment are distinct study materials.",
    question: "A controlled study that verifies the fragment’s identity could test whether repair outcomes differ from placebo.",
  },
  "mots-c": {
    noTrial: true, record: "The catalog identifies no verified therapeutic trial administering native MOTS-c. Registry matches can also concern measurements or analogs.",
    neighbor: "humanin",
    distinction: "Both originate in mitochondrial DNA. The MOTS-c record centers on metabolic stress, while humanin studies examine cell survival.",
    question: "Controlled administration of native MOTS-c could distinguish an effect of the peptide from an association with exercise.",
  },
  humanin: {
    noTrial: true, record: "The catalog documents no human therapeutic trial administering humanin itself.",
    neighbor: "mots-c",
    distinction: "Humanin’s cell-survival studies address a different question from the metabolic-stress work on MOTS-c.",
    question: "A human intervention would be needed to test whether protection observed in cells translates to a clinical outcome.",
  },
  kpv: {
    noTrial: true, record: "The catalog documents no registered human intervention trial of KPV.",
    neighbor: "alpha-msh",
    distinction: "KPV is the terminal fragment of α-MSH. Its direct receptor is unknown.",
    question: "A controlled human study could test whether the intestinal inflammation findings extend beyond experimental models.",
  },
};

export default function ResearchOutlook({ slug }: { slug: string }) {
  const outlook = outlooks[slug];
  if (!outlook) return null;
  const neighbor = getHormone(outlook.neighbor)!;
  const source = outlook.study ?? LIVE_EVIDENCE[slug].urls.trials;

  return (
    <section aria-labelledby="research-outlook" className="mt-12">
      <h2 id="research-outlook" className="font-display text-2xl font-semibold">Where this is going</h2>
      <dl className="mt-5 divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-panel/30 px-5 text-[15px] leading-7">
        <div className="py-4">
          <dt className="font-semibold">{outlook.noTrial ? "No verified intervention trial" : "Trial record"}</dt>
          <dd className="text-secondary">{outlook.record} <a className="text-accent underline" href={source}>{outlook.study ? "Study record" : "Registry search"}</a> <span className="text-xs">(catalog snapshot {LIVE_EVIDENCE_RETRIEVED})</span></dd>
        </div>
        <div className="py-4">
          <dt className="font-semibold">Catalog neighbor · <Link className="text-accent underline" href={`/hormones/${neighbor.slug}`}>{neighbor.name}</Link></dt>
          <dd className="text-secondary">{outlook.distinction}</dd>
        </div>
        <div className="py-4">
          <dt className="font-semibold">What the evidence could settle</dt>
          <dd className="text-secondary">{outlook.question}</dd>
        </div>
      </dl>
    </section>
  );
}
