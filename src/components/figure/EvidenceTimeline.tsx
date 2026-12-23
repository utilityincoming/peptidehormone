import type { InkPair } from "@/lib/figure-palette";
import { FigurePlate } from "./FigurePlate";
import { StudyExplorer } from "./StudyExplorer";

const bpc = [
  {
    when: "2021", label: "Knee pain (2021)",
    href: "https://pubmed.ncbi.nlm.nih.gov/34324435/",
    summary: "Retrospective series of 16 patients. Published outcomes relied on self-reported pain, with several participants also receiving thymosin β4.",
  },
  {
    when: "2024", label: "Interstitial cystitis (2024)",
    href: "https://pubmed.ncbi.nlm.nih.gov/39325560/",
    summary: "Open-label pilot in 12 women. Published symptom ratings had no control group for comparison.",
  },
  {
    when: "2025", label: "Short-term safety (2025)",
    href: "https://pubmed.ncbi.nlm.nih.gov/40131143/",
    summary: "Two previously exposed adults. The published report describes short-term lab measures and side effects, with too few participants to estimate uncommon harms.",
  },
  {
    when: "Registry", label: "Acute hamstring strain (NCT07437547)",
    href: "https://clinicaltrials.gov/study/NCT07437547",
    summary: "Registered randomized, placebo-controlled study targeting 120 participants. Planned outcomes include return to sport and MRI injury volume. Results were pending at the time of review.",
  },
];

const aod = [
  {
    when: "2001", label: "Fat oxidation in mice",
    href: "https://pubmed.ncbi.nlm.nih.gov/11673763/",
    summary: "Over 14 days, obese mice given AOD-9604 gained less weight and oxidized more fat than controls. Weight gain in mice and weight loss in adults are different outcomes.",
  },
  {
    when: "2007", label: "OPTIONS · randomized trial",
    href: "https://www.sec.gov/Archives/edgar/vprr/0702/07021963.pdf",
    summary: "The trial assigned 502 adults to oral AOD-9604 or placebo. Each dose group lost less than 1 kg more than placebo. The sponsor reported no significant difference at 12 or 24 weeks.",
  },
  {
    when: "2011", label: "Review of the obesity program",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/",
    summary: "The review reports that development for obesity ended in 2007. Its figure of 536 counts everyone enrolled. The sponsor reported that 502 of those participants entered randomization.",
  },
];

function report(when: string, source: string, label: string, summary: string) {
  const href = source.startsWith("https:") ? source : "https://pubmed.ncbi.nlm.nih.gov/" + source + "/";
  return { when, href, label, summary };
}

const timelines = {
  "bpc-157": { name: "BPC-157", caption: "Three small reports and a trial registration.", studies: bpc },
  "aod-9604": { name: "AOD-9604", caption: "From mouse studies to a human trial.", studies: aod },
  dsip: {
    name: "DSIP", caption: "Isolation, detection and sleep studies.",
    studies: [
      report("1977", "265572", "Isolation in rabbits",
        "Researchers described a nine-residue peptide isolated from rabbit cerebral venous blood. They studied electrical activity in the brain during sleep."),
      report("1981", "6895671", "Antibody assay in human plasma",
        "Most of the antibody signal came from material larger than the free peptide. The assay left the identity of the circulating material uncertain."),
      report("1987", "3583493", "Sleep recordings in chronic insomnia",
        "In a double-blind crossover study, some sleep measures differed between DSIP and placebo nights. Similar differences were already present at baseline. The authors judged the improvement to have little clinical significance."),
      report("2006", "16539679", "Review of DSIP biology",
        "The reviewers found weak support for a physiological role in sleep. They highlighted uncertainty about the naturally occurring molecule and its receptor."),
    ],
  },
  epitalon: {
    name: "Epitalon", caption: "Telomere measurements in cultured cells.",
    studies: [
      report("2003", "12937682", "Telomerase in human fibroblasts",
        "The investigators added synthetic Epitalon to cultured fibroblasts. They reported telomerase activity and longer telomeres in these cells."),
      report("2004", "15455129", "Cell division in culture",
        "The same research group followed cultures through repeated transfers. Treated cells continued dividing for at least ten additional passages. A passage counts transfers in the laboratory."),
      report("2025", "40141333", "Review of the tetrapeptide",
        "Epitalon is a defined four-residue molecule. Some reports concern Epithalamin, a pineal extract. The cell experiments leave the effect of synthetic Epitalon on human lifespan unknown."),
    ],
  },
  "ghk-cu": {
    name: "GHK-Cu", caption: "Separating copper and peptide effects.",
    studies: [
      report("2000", "11045606", "Fibroblast controls",
        "The researchers compared GHK-Cu, copper ions and GHK in cultured cells. Copper ions reproduced the rise in MMP-2. GHK alone did not."),
      report("2011", "21780203", "Copper coordination",
        "The investigators compared solid crystals with solution measurements. Three nitrogen atoms bind copper in the solution complex. The crystal also reveals a neighboring molecule at the fourth site."),
      report("2025", "39963574", "Topical formulation review",
        "Copper binding and attachment of a fatty acid produce different forms of GHK. Skin penetration depends on the formulation. It cannot establish the safety of systemic use."),
    ],
  },
  "ss-31": {
    name: "SS-31", caption: "From membrane studies to Barth syndrome.",
    studies: [
      report("2013", "23813215", "Cardiolipin experiments",
        "The investigators used a fluorescent analog to examine binding and studied kidney injury in rats. Those experiments asked how SS-31 interacts with mitochondrial membranes."),
      report("2021", "33077895", "Barth syndrome crossover trial",
        "In the randomized phase, 12 participants received both treatments in different periods. Neither the walk test nor the symptom scale met its primary endpoint. Ten participants continued into an open-label extension."),
      report("2025", "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/215244Orig1s000Approv.pdf", "FDA accelerated approval",
        "The FDA used knee extensor strength as an intermediate endpoint. The indication covers improvement in muscle strength in patients with Barth syndrome weighing at least 30 kg. Continued approval may depend on confirming clinical benefit."),
    ],
  },
  "ara-290": {
    name: "Cibinetide", caption: "From peptide design to clinical endpoints.",
    studies: [
      report("2008", "18676614", "Design from erythropoietin",
        "Researchers identified an 11-residue peptide that mimics the exposed face of helix B. In preclinical models it showed tissue-protective activity without stimulating red blood cell production."),
      report("2017", "28475703", "Nerve fibers and pain in sarcoidosis",
        "The trial randomized 64 people. One group showed increased corneal nerve fiber area relative to placebo at day 28. The pain comparison in the subgroup with moderate to severe pain remained inconclusive."),
      report("2020", "32345869", "Islet transplantation in mice",
        "This experiment assessed transplant function in mice. It cannot answer whether cibinetide relieves pain in people with sarcoidosis."),
    ],
  },
};

type TimelineSlug = keyof typeof timelines;
export function hasEvidenceTimeline(slug: string): slug is TimelineSlug {
  return Object.hasOwn(timelines, slug);
}

export function EvidenceTimeline({ slug, n, pair }: { slug: TimelineSlug; n: string; pair: InkPair }) {
  const { name, studies, caption } = timelines[slug];
  return (
    <FigurePlate n={n} pair={pair} id={slug + "-timeline"} label="Study timeline" reference={name} caption={caption}
      credit={studies.map((s, i) => <span key={s.href}>{i > 0 && " · "}<a href={s.href}>{s.when}</a></span>)}
      textVersion={<ol>{studies.map(s => <li key={s.href} className="mb-3">
        <strong>{s.when}</strong> · <a href={s.href}>{s.label}</a> · {s.summary}
      </li>)}</ol>}>
      <StudyExplorer studies={studies} />
    </FigurePlate>
  );
}
