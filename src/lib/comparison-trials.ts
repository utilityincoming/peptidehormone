// Keyed by canonical pair. These trials supplement existing comparisons without
// changing which pairs are generated or linked as standalone editorials.
type Trial = {
  name: string;
  publication: string;
  sourceType: "ScholarlyArticle" | "WebPage";
  registration?: { id: string; url: string };
  url: string;
  design: string;
  outcome: string;
};

type TrialEvidence = {
  heading: string;
  trials: Trial[];
  context: string;
};

const evidence: Partial<Record<string, TrialEvidence>> = {
  "liraglutide-vs-semaglutide": {
    heading: "Weight change at 68 weeks",
    trials: [{
      name: "STEP 8",
      sourceType: "ScholarlyArticle",
      publication: "Rubino et al., JAMA, 2022",
      url: "https://pubmed.ncbi.nlm.nih.gov/35015037/",
      design: "At 19 US sites, investigators randomized 338 adults with overweight or obesity and without diabetes. The open-label comparison included 126 assigned to weekly semaglutide (target 2.4 mg) and 127 to daily liraglutide (target 3.0 mg). The other 85 received matching placebo.",
      outcome: "At week 68, mean body weight fell by 15.8% with semaglutide and 6.4% with liraglutide. The estimated difference in weight loss was 9.4 percentage points in favor of semaglutide (95% CI, 6.8 to 12.0).",
    }],
    context: "Both groups received counseling on diet and physical activity. The protocol allowed a lower maintenance dose for participants who could not tolerate the semaglutide target. Those unable to tolerate the liraglutide target had to stop treatment but could restart dose escalation.",
  },
  "exenatide-vs-semaglutide": {
    heading: "HbA1c change at 56 weeks",
    trials: [{
      name: "SUSTAIN 3",
      sourceType: "ScholarlyArticle",
      publication: "Ahmann et al., Diabetes Care, 2018",
      url: "https://pubmed.ncbi.nlm.nih.gov/29246950/",
      design: "In this open-label trial, investigators randomized 813 people with type 2 diabetes taking oral glucose-lowering drugs to weekly semaglutide (1.0 mg) or weekly extended-release exenatide (2.0 mg).",
      outcome: "The primary outcome was change in glycated hemoglobin (HbA1c). At week 56, mean HbA1c fell by 1.5 percentage points with semaglutide and 0.9 with exenatide. The estimated difference in reduction was 0.62 percentage points in favor of semaglutide (95% CI, 0.44 to 0.80).",
    }],
    context: "The 2.4-hour half-life in the chart below describes immediate-release exenatide. SUSTAIN 3 used the extended-release formulation.",
  },
  "exenatide-vs-liraglutide": {
    heading: "Two exenatide formulations in 26-week trials",
    trials: [
      {
        name: "LEAD-6",
        sourceType: "ScholarlyArticle",
        publication: "Buse et al., The Lancet, 2009",
        url: "https://pubmed.ncbi.nlm.nih.gov/19515413/",
        design: "Investigators randomized 464 adults with type 2 diabetes taking metformin, a sulfonylurea or both to daily liraglutide (1.8 mg) or twice-daily immediate-release exenatide (10 micrograms).",
        outcome: "At week 26, mean glycated hemoglobin (HbA1c) fell by 1.12 percentage points with liraglutide and 0.79 with exenatide. The estimated difference in reduction was 0.33 percentage points in favor of liraglutide (95% CI, 0.18 to 0.47).",
      },
      {
        name: "DURATION-6",
        sourceType: "ScholarlyArticle",
        publication: "Buse et al., The Lancet, 2013",
        url: "https://pubmed.ncbi.nlm.nih.gov/23141817/",
        design: "This trial randomized 912 adults with type 2 diabetes taking oral glucose-lowering drugs to daily liraglutide (1.8 mg) or weekly extended-release exenatide (2 mg).",
        outcome: "At week 26, mean HbA1c fell by 1.48 percentage points with liraglutide and 1.28 with exenatide. The estimated difference in reduction favored liraglutide by 0.21 percentage points (95% CI, 0.08 to 0.33). The upper limit exceeded the prespecified 0.25-point margin, so the trial did not establish noninferiority of weekly exenatide.",
      },
    ],
    context: "Both open-label trials compared exenatide with liraglutide. Neither directly compared the two exenatide formulations. The half-life chart below applies to the immediate-release form used in LEAD-6.",
  },
  "cagrilintide-vs-semaglutide": {
    heading: "CagriSema and its two ingredients",
    trials: [{
      name: "REDEFINE 1",
      sourceType: "ScholarlyArticle",
      publication: "Garvey et al., New England Journal of Medicine, 2025",
      url: "https://pubmed.ncbi.nlm.nih.gov/40544433/",
      registration: { id: "NCT05567796", url: "https://clinicaltrials.gov/study/NCT05567796" },
      design: "In this Novo Nordisk–funded phase 3a trial, investigators randomized 3,417 adults without diabetes who had obesity or overweight with a related complication. Four groups received CagriSema (2.4 mg of each drug), cagrilintide alone (2.4 mg), semaglutide alone (2.4 mg) or placebo. All four received lifestyle support.",
      outcome: "At week 68, estimated mean weight loss was 20.4% with CagriSema and 3.0% with placebo. The analysis included participants regardless of whether they continued treatment.",
    }],
    context: "Both primary endpoints compared the combination with placebo. To isolate the effect of adding cagrilintide, compare the combination arm with the semaglutide-only arm.",
  },
  "eloralintide-vs-tirzepatide": {
    heading: "EloraTZP and the single-drug arms",
    trials: [{
      name: "EloraTZP phase 2b",
      sourceType: "WebPage",
      publication: "Eli Lilly sponsor disclosure, September 30, 2026",
      url: "https://investor.lilly.com/news-releases/news-release-details/lillys-eloratzp-combination-eloralintide-and-tirzepatide",
      registration: { id: "NCT06603571", url: "https://clinicaltrials.gov/study/NCT06603571" },
      design: "Investigators randomized 367 adults with type 2 diabetes and overweight or obesity to ten groups testing eloralintide alone, tirzepatide alone, combinations of the two (EloraTZP) or placebo. The primary comparison was EloraTZP versus placebo at 48 weeks.",
      outcome: "Lilly reported mean weight loss of 23.3% with eloralintide 9 mg plus tirzepatide 15 mg, 11.1% with eloralintide 9 mg alone, 14.8% with tirzepatide 15 mg alone and 3.0% with placebo.",
    }],
    context: "These four estimates assume participants stayed on treatment for 48 weeks, allowing dose changes and interruptions. The 23.3% figure applies only to the highest-dose combination.",
  },
};

export function comparisonTrials(canonicalPair: string) {
  return evidence[canonicalPair];
}
