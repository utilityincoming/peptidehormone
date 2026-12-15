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
  intro?: string;
  heading: string;
  trials: Trial[];
  context: string;
};

const evidence: Partial<Record<string, TrialEvidence>> = {
  "retatrutide-vs-semaglutide": {
    intro: "In adults with type 2 diabetes, Lilly reported larger reductions in A1C and body weight with retatrutide than with semaglutide 2 mg. The trial leaves the comparison in people without diabetes open.",
    heading: "A1C was the primary endpoint at 80 weeks",
    trials: [{
      name: "TRANSCEND-T2D-2",
      sourceType: "WebPage",
      publication: "Eli Lilly sponsor disclosure, October 28, 2026",
      url: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-delivered-greater-a1c-reduction-and-more",
      registration: { id: "NCT06260722", url: "https://clinicaltrials.gov/study/NCT06260722" },
      design: "This randomized, open-label phase 3 trial enrolled adults with type 2 diabetes whose blood sugar remained above target on metformin with or without an SGLT2 inhibitor. The primary question was whether retatrutide 12 mg lowered A1C at least as much as semaglutide 2 mg within a prespecified margin.",
      outcome: "From a mean baseline of 8.3%, A1C fell by 2.2 percentage points in both retatrutide groups (9 mg and 12 mg) and by 1.8 points with semaglutide 2 mg. Mean weight loss, a secondary endpoint, was 19.5% with retatrutide 9 mg, 20.9% with 12 mg and 9.4% with semaglutide 2 mg.",
    }],
    context: "These figures come from Lilly’s announcement. A peer-reviewed trial report would allow closer scrutiny of the analysis. Lilly estimated outcomes assuming participants stayed on treatment for 80 weeks, allowing dose changes and interruptions, without adding another glucose-lowering drug for more than 14 days.",
  },
  "retatrutide-vs-tirzepatide": {
    intro: "Retatrutide adds glucagon receptor activity to the GIP and GLP-1 targets it shares with tirzepatide. Which drug produces greater weight loss? The direct comparison, TRIUMPH-5, has no posted results.",
    heading: "One head-to-head trial and two placebo comparisons",
    trials: [
      {
        name: "TRIUMPH-5",
        sourceType: "WebPage",
        publication: "ClinicalTrials.gov · NCT06662383",
        url: "https://clinicaltrials.gov/study/NCT06662383",
        design: "Lilly’s randomized, double-blind phase 3 trial compares retatrutide with tirzepatide in adults with obesity. The primary endpoint is percentage change in body weight from baseline to week 80.",
        outcome: "On December 15, 2026, the registry listed the trial as active, with recruitment closed and no results posted.",
      },
      {
        name: "TRIUMPH-1",
        sourceType: "ScholarlyArticle",
        publication: "Jastreboff et al., NEJM, 2026",
        url: "https://pubmed.ncbi.nlm.nih.gov/42814954/",
        registration: { id: "NCT05929066", url: "https://clinicaltrials.gov/study/NCT05929066" },
        design: "Investigators randomly assigned 2,339 adults with obesity and without diabetes to one of three retatrutide doses or placebo.",
        outcome: "At week 80, mean weight loss was 25.0% with retatrutide 12 mg and 3.9% with placebo.",
      },
      {
        name: "SURMOUNT-1",
        sourceType: "ScholarlyArticle",
        publication: "Jastreboff et al., NEJM, 2022",
        url: "https://pubmed.ncbi.nlm.nih.gov/35658024/",
        registration: { id: "NCT04184622", url: "https://clinicaltrials.gov/study/NCT04184622" },
        design: "Investigators randomly assigned 2,539 adults without diabetes to one of three tirzepatide doses or placebo. Eligibility included obesity or overweight with a weight-related complication.",
        outcome: "At week 72, mean weight loss was 20.9% with tirzepatide 15 mg and 3.1% with placebo.",
      },
    ],
    context: "Both published estimates include participants who stopped treatment. Each trial randomized participants within its own population. Subtracting 20.9% from 25.0% mixes differences in eligibility and eight extra weeks of follow-up with any difference between the drugs.",
  },
  "cagrilintide-vs-eloralintide": {
    intro: "Both peptides activate amylin receptors. The cagrilintide trial measured weight change at 26 weeks. The eloralintide trial ran for 48 weeks. Neither tested the drugs head to head.",
    heading: "Weight change in separate phase 2 trials",
    trials: [
      {
        name: "Cagrilintide at 26 weeks",
        sourceType: "ScholarlyArticle",
        publication: "Lau et al., The Lancet, 2021",
        url: "https://pubmed.ncbi.nlm.nih.gov/34798060/",
        registration: { id: "NCT03856047", url: "https://clinicaltrials.gov/study/NCT03856047" },
        design: "In a trial funded by Novo Nordisk, 706 adults with overweight or obesity and without diabetes were randomly assigned to one of five cagrilintide doses, liraglutide or placebo.",
        outcome: "Assuming participants stayed on treatment, estimated mean weight loss ranged from 6.0% to 10.8% across the cagrilintide groups versus 3.0% with placebo. The trial also compared cagrilintide 4.5 mg directly with liraglutide 3 mg. Mean weight loss was 10.8% and 9.0%, respectively.",
      },
      {
        name: "Eloralintide at 48 weeks",
        sourceType: "ScholarlyArticle",
        publication: "Billings et al., The Lancet, 2025",
        url: "https://pubmed.ncbi.nlm.nih.gov/41207310/",
        registration: { id: "NCT06230523", url: "https://clinicaltrials.gov/study/NCT06230523" },
        design: "In a trial funded by Eli Lilly, 263 adults with overweight or obesity and without type 2 diabetes were randomly assigned to one of six eloralintide regimens or placebo.",
        outcome: "The trial’s efficacy analysis estimated mean weight loss of 20% in the 9 mg group (54 participants) and 0.4% with placebo (53 participants). No group received tirzepatide.",
      },
    ],
    context: "Check the placebo groups first. Even those estimates differ, at 3.0% and 0.4%. Subtracting the two active treatment results would mix the drug effect with differences in participants, study design and 22 extra weeks of follow-up.",
  },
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
