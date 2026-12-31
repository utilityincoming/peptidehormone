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
  "cagrilintide-vs-liraglutide": {
    intro: "Cagrilintide activates amylin and calcitonin receptors. Liraglutide activates GLP-1 receptors. A phase 2 trial compared the two directly in adults without diabetes.",
    heading: "Weight change at 26 weeks",
    trials: [{
      name: "Cagrilintide dose-finding trial",
      sourceType: "ScholarlyArticle",
      publication: "Lau et al., The Lancet, 2021",
      url: "https://pubmed.ncbi.nlm.nih.gov/34798060/",
      registration: { id: "NCT03856047", url: "https://clinicaltrials.gov/study/NCT03856047" },
      design: "Investigators randomized 706 adults with overweight or obesity to five weekly cagrilintide doses, daily liraglutide or placebo. Participants knew which drug regimen they were assigned to. They did not know whether their injections contained active drug or placebo.",
      outcome: "Assuming participants stayed on treatment, estimated mean weight loss was 10.8% with cagrilintide 4.5 mg and 9.0% with liraglutide 3 mg. The difference was 1.8 percentage points.",
    }],
    context: "The comparison depends on the dose. Across the five cagrilintide groups, mean weight loss ranged from 6.0% to 10.8%. Only the highest dose supplied the 10.8% figure.",
  },
  "insulin-vs-semaglutide": {
    intro: "SUSTAIN 4 compared weekly semaglutide with daily insulin glargine, a long-acting basal insulin. Participants had type 2 diabetes and had never used insulin.",
    heading: "A1C fell from a mean of 8.17%",
    trials: [{
      name: "SUSTAIN 4",
      sourceType: "ScholarlyArticle",
      publication: "Aroda et al., The Lancet Diabetes & Endocrinology, 2017",
      url: "https://pubmed.ncbi.nlm.nih.gov/28344112/",
      registration: { id: "NCT02128932", url: "https://clinicaltrials.gov/study/NCT02128932" },
      design: "Investigators randomly assigned 1,089 adults to two semaglutide doses or insulin glargine. Participants continued metformin, with or without a sulfonylurea.",
      outcome: "At week 30, mean A1C fell by 1.21 percentage points with semaglutide 0.5 mg, 1.64 points with semaglutide 1 mg and 0.83 points with insulin glargine.",
    }],
    context: "Glargine supplies background insulin between meals. This trial did not test replacing mealtime insulin or withdrawing insulin from people already taking it.",
  },
  "insulin-vs-tirzepatide": {
    intro: "SURPASS-4 compared tirzepatide with insulin glargine in adults with type 2 diabetes and elevated cardiovascular risk. The primary comparison measured blood sugar control over a year.",
    heading: "A1C at 52 weeks in SURPASS-4",
    trials: [{
      name: "SURPASS-4",
      sourceType: "ScholarlyArticle",
      publication: "Del Prato et al., The Lancet, 2021",
      url: "https://pubmed.ncbi.nlm.nih.gov/34672967/",
      registration: { id: "NCT03730662", url: "https://clinicaltrials.gov/study/NCT03730662" },
      design: "Investigators randomized 2,002 adults taking oral diabetes medication to weekly tirzepatide or daily insulin glargine. The primary analysis compared the two higher tirzepatide doses with glargine.",
      outcome: "Mean A1C fell by 2.43 percentage points with tirzepatide 10 mg, 2.58 points with 15 mg and 1.44 points with insulin glargine. Gastrointestinal symptoms, including nausea and diarrhea, were more frequent with tirzepatide.",
    }],
    context: "Cardiovascular risk helped determine who entered the trial. The A1C differences alone do not establish a reduction in heart attacks or strokes.",
  },
  "octreotide-vs-pasireotide": {
    intro: "In adults with acromegaly, more participants reached both hormone targets with long-acting pasireotide than with long-acting octreotide. High blood sugar was also more frequent with pasireotide.",
    heading: "Two hormone targets and a glucose tradeoff",
    trials: [{
      name: "Long-acting pasireotide versus octreotide",
      sourceType: "ScholarlyArticle",
      publication: "Colao et al., Journal of Clinical Endocrinology & Metabolism, 2014",
      url: "https://pubmed.ncbi.nlm.nih.gov/24423324/",
      registration: { id: "NCT00600886", url: "https://clinicaltrials.gov/study/NCT00600886" },
      design: "The double-blind trial randomized 358 people who had received no prior drug treatment for acromegaly. At month 12, biochemical control required both growth hormone below 2.5 μg/L and IGF-1 in the normal range.",
      outcome: "Both targets were met by 31.3% of participants on pasireotide and 19.2% on octreotide. Investigators recorded hyperglycemia-related adverse events in 57.3% and 21.7%, respectively.",
    }],
    context: "The two hormone measurements define the trial’s endpoint. They leave open how much each person’s symptoms improved.",
  },
  "semaglutide-vs-survodutide": {
    intro: "Both drugs activate GLP-1 receptors. Survodutide also activates glucagon receptors. A 16-week trial measured how blood sugar and weight changed in adults with type 2 diabetes.",
    heading: "Semaglutide served as an open-label comparator",
    trials: [{
      name: "Survodutide phase 2 dose-response trial",
      sourceType: "ScholarlyArticle",
      publication: "Blüher et al., Diabetologia, 2024",
      url: "https://pubmed.ncbi.nlm.nih.gov/38095657/",
      registration: { id: "NCT04153929", url: "https://clinicaltrials.gov/study/NCT04153929" },
      design: "Investigators randomized 413 adults taking metformin to six survodutide regimens, placebo or weekly semaglutide up to 1 mg. The semaglutide arm was open-label. Change in A1C was the primary endpoint.",
      outcome: "At week 16, mean A1C fell by 1.46 percentage points with weekly survodutide up to 0.9 mg and 1.47 points with semaglutide. For weight, a secondary endpoint, the largest mean reduction was 8.7% in a different survodutide group (up to 1.8 mg twice weekly). Mean weight loss with semaglutide was 5.3%.",
    }],
    context: "The similar A1C estimates for those two groups do not establish equivalence. The study followed participants for 16 weeks and did not test semaglutide 2.4 mg for obesity.",
  },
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
    intro: "In adults with obesity, Lilly reported larger mean weight loss with retatrutide than with tirzepatide at 80 weeks. Those figures come from the sponsor’s efficacy estimand.",
    heading: "Weight change at 80 weeks in TRIUMPH-5",
    trials: [
      {
        name: "TRIUMPH-5",
        sourceType: "WebPage",
        publication: "Eli Lilly sponsor disclosure, December 7, 2026",
        url: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs",
        registration: { id: "NCT06662383", url: "https://clinicaltrials.gov/study/NCT06662383" },
        design: "This randomized, double-blind phase 3 trial enrolled 863 adults with class 2 or 3 obesity, with or without type 2 diabetes. Participants received a maximum tolerated dose of retatrutide, up to 12 mg, or tirzepatide, up to 15 mg. The primary endpoint was percentage change in body weight at week 80.",
        outcome: "Lilly reported mean weight loss of 25.7% with retatrutide and 20.3% with tirzepatide. Among participants without type 2 diabetes, the estimates were 28.9% and 23.5%. Among participants with type 2 diabetes, they were 22.8% and 17.3%. Discontinuation for adverse events was 7.9% with retatrutide and 3.9% with tirzepatide. Dysesthesia was 9.1% with retatrutide and 2.6% with tirzepatide.",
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
    context: "These TRIUMPH-5 figures come from Lilly’s announcement. The efficacy estimand assumes participants stayed on treatment, allowing dose changes and interruptions. A peer-reviewed report would allow closer scrutiny of the analysis. On December 31, 2026, ClinicalTrials.gov still listed the trial as active, with recruitment closed and no results posted. TRIUMPH-1 and SURMOUNT-1 remain published placebo comparisons. Subtracting 20.9% from 25.0% still mixes differences in eligibility and eight extra weeks of follow-up with any difference between the drugs.",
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
