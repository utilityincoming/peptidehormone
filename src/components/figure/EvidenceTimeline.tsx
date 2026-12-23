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

export function EvidenceTimeline({ slug, n, pair }: {
  slug: "bpc-157" | "aod-9604"; n: string; pair: InkPair;
}) {
  const human = slug === "bpc-157";
  const studies = human ? bpc : aod;
  return (
    <FigurePlate n={n} pair={pair} id={slug + "-timeline"} label="Study timeline"
      reference={human ? "BPC-157" : "AOD-9604"}
      caption={human ? "Three small reports and a trial registration." : "From mouse studies to a human trial."}
      credit={studies.map((s, i) => <span key={s.href}>{i > 0 && " · "}<a href={s.href}>{s.when}</a></span>)}
      textVersion={<ol>{studies.map(s => <li key={s.href} className="mb-3">
        <a href={s.href}>{s.label}</a> · {s.summary}
      </li>)}</ol>}>
      <StudyExplorer studies={studies} />
    </FigurePlate>
  );
}
