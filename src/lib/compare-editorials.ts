// Pair-specific editorial copy. Both URL orders share the same evidence and FAQ.
export const BPC_TB_COMPARISON = {
  id: "bpc-tb",
  updated: "2026-12-13",
  description: "BPC-157 vs TB-500: human evidence, fragment identity, stacking claims, side effects, FDA concerns, and sport restrictions. Neither is proven for injury repair.",
  intro: "BPC-157 and TB-500 are different experimental peptides, not two proven recovery treatments. BPC-157 has a larger preclinical repair literature and a few small human reports. TB-500 has an additional identity problem: findings for full-length thymosin β4 are often presented as evidence for its much shorter fragment. The sources below do not establish a head-to-head winner for tendon, muscle, or joint recovery.",
  faqs: [
    {
      q: "Is BPC-157 or TB-500 better for tendon and muscle injuries?",
      a: "Neither has demonstrated superiority in a reliable human head-to-head trial identified in the sources reviewed here. BPC-157 has more direct preclinical repair research and small human reports, but these do not establish tendon healing, faster return to sport, or superiority over TB-500 or standard care.",
    },
    {
      q: "Is TB-500 the same as thymosin beta-4?",
      a: "No. Full-length thymosin β4 has 43 amino acids. FDA's 2026 evaluation describes TB-500 as the N-acetylated seven-amino-acid fragment Ac-LKKTETQ, corresponding to residues 17–23. Commercial naming is inconsistent. A trial of the full-length peptide does not establish that a TB-500 product has the same benefits or safety.",
    },
    {
      q: "Does taking BPC-157 and TB-500 together make the stack more effective?",
      a: "A beneficial interaction has not been established in controlled human recovery trials in the evidence reviewed here. A 2021 knee-pain report included only four people given BPC-157 plus a product described as TB4, with no randomized comparison or TB4-only arm. It cannot prove synergy, establish an optimal combination, or be assumed to test the defined TB-500 fragment.",
    },
    {
      q: "Which is safer, and what side effects are known?",
      a: "There is no dependable comparative safety estimate. FDA highlights potential immune reactions, peptide impurities, and inadequate safety information. A two-person BPC-157 infusion pilot reported no side effects over its short observation period, but cannot rule out uncommon or delayed harm. Neither long-term safety nor a safer winner is established.",
    },
    {
      q: "Do half-life claims establish a dose or injection schedule?",
      a: "No. Human pharmacokinetics are insufficiently characterized for a reliable comparison. Animal half-lives, a parent peptide's kinetics, and detection windows are not interchangeable with the human half-life of a particular product. None establishes an effective or safe injury-recovery regimen.",
    },
    {
      q: "Are BPC-157 and TB-500 FDA-approved or allowed in sport?",
      a: "Neither is an FDA-approved treatment for injury recovery. A compounding nomination or advisory discussion is not drug approval. The 2026 WADA List prohibits BPC-157 under S0 and thymosin β4 and its derivatives, including TB-500, under S2.3, both in and out of competition.",
    },
  ],
};

export const SEMA_TIRZ_COMPARISON = {
  id: "sema-tirz",
  updated: "2026-12-13",
  description:
    "Semaglutide vs tirzepatide in SURMOUNT-5. Compare weight loss at 72 weeks, reported side effects and what gastric emptying studies measured.",
  intro:
    "In SURMOUNT-5, adults with obesity and without type 2 diabetes lost an average of 20.2% of their starting weight with tirzepatide and 13.7% with semaglutide over 72 weeks. Both groups reported gastrointestinal symptoms. Separate experiments examined how quickly the stomach emptied.",
  faqs: [
    {
      q: "Do semaglutide and tirzepatide slow gastric emptying?",
      a: "Both drugs delayed gastric emptying in human studies. The effect varied with the timing of the measurement. In one semaglutide study, researchers found a delay during the first hour after a meal but no significant difference from placebo over five hours.",
    },
    {
      q: "Is tirzepatide easier on the stomach than semaglutide?",
      a: "The greater average weight loss with tirzepatide in SURMOUNT-5 does not tell us which drug an individual will tolerate better. Gastrointestinal events were the most common adverse events in both groups, especially as doses increased.",
    },
    {
      q: "Does the delay in gastric emptying disappear after two weeks?",
      a: "Urva and colleagues observed that timing in mice. In the human study, the delay diminished with repeated treatment in healthy participants. Some delay remained in participants with type 2 diabetes receiving escalating doses of tirzepatide. These measurements give no timetable for nausea to resolve.",
    },
    {
      q: "Do these drugs cause constipation or diarrhea?",
      a: "People taking either drug have reported both constipation and diarrhea. A test of how quickly a meal leaves the stomach cannot establish the cause of a change in bowel habits.",
    },
    {
      q: "Does activating the GIP receptor reduce nausea?",
      a: "Borner and colleagues found less illness behavior or vomiting in animal models. The human comparison tested whole drugs, so it could not isolate the contribution of GIP receptor activation to nausea.",
    },
    {
      q: "Is retatrutide a 'GLP-3'?",
      a: "GLP-3 is an informal nickname. Retatrutide activates the GIP, GLP-1 and glucagon receptors. Its obesity trials still reported gastrointestinal adverse events.",
    },
  ],
};

export function comparisonEditorial(a: string, b: string) {
  if ((a === "bpc-157" && b === "tb-500") || (a === "tb-500" && b === "bpc-157")) {
    return { ...BPC_TB_COMPARISON, sources: BPC_TB_SOURCES };
  }
  if (
    (a === "semaglutide" && b === "tirzepatide") ||
    (a === "tirzepatide" && b === "semaglutide")
  ) {
    return { ...SEMA_TIRZ_COMPARISON, sources: SEMA_TIRZ_SOURCES };
  }
  return undefined;
}

// External primary sources for the semaglutide/tirzepatide GI comparison.
export const SEMA_TIRZ_SOURCES = {
  surmount5: { type: "ScholarlyArticle", title: "Aronne et al. Tirzepatide as Compared with Semaglutide for the Treatment of Obesity (SURMOUNT-5). N Engl J Med, 2025.", url: "https://pubmed.ncbi.nlm.nih.gov/40353578/" },
  semaGe: { type: "ScholarlyArticle", title: "Hjerpsted et al. Semaglutide improves postprandial glucose and lipid metabolism, and delays first-hour gastric emptying. Diabetes Obes Metab, 2018.", url: "https://pubmed.ncbi.nlm.nih.gov/28941314/" },
  oralSemaGe: { type: "ScholarlyArticle", title: "Dahl et al. Oral semaglutide improves postprandial glucose and lipid metabolism, and delays gastric emptying, in subjects with type 2 diabetes. Diabetes Obes Metab, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/33710717/" },
  tirzGe: { type: "ScholarlyArticle", title: "Urva et al. The dual GIP and GLP-1 receptor agonist tirzepatide transiently delays gastric emptying similarly to selective GLP-1 receptor agonists. Diabetes Obes Metab, 2020.", url: "https://pubmed.ncbi.nlm.nih.gov/32519795/" },
  liraTachy: { type: "ScholarlyArticle", title: "Halawi et al. Effects of liraglutide on weight, satiation, and gastric functions in obesity. Lancet Gastroenterol Hepatol, 2017.", url: "https://pubmed.ncbi.nlm.nih.gov/28958851/" },
  clinical: { type: "ScholarlyArticle", title: "Jalleh et al. Clinical Consequences of Delayed Gastric Emptying With GLP-1 Receptor Agonists and Tirzepatide. J Clin Endocrinol Metab, 2024.", url: "https://pubmed.ncbi.nlm.nih.gov/39418085/" },
  giNausea: { type: "ScholarlyArticle", title: "Borner et al. GIP Receptor Agonism Attenuates GLP-1 Receptor Agonist-Induced Nausea and Emesis in Preclinical Models. Diabetes, 2021.", url: "https://pubmed.ncbi.nlm.nih.gov/34380697/" },
  reta2: { type: "ScholarlyArticle", title: "Jastreboff et al. Triple-Hormone-Receptor Agonist Retatrutide for Obesity — A Phase 2 Trial. N Engl J Med, 2023.", url: "https://pubmed.ncbi.nlm.nih.gov/37366315/" },
  reta3: { type: "ScholarlyArticle", title: "Jastreboff et al. Retatrutide, a Triple Hormone Receptor Agonist, for Treatment of Obesity (TRIUMPH-1). N Engl J Med, 2026.", url: "https://pubmed.ncbi.nlm.nih.gov/42814954/" },
} as const;

export const BPC_TB_SOURCES = {
  review: { type: "ScholarlyArticle", title: "Vasireddi et al. Emerging Use of BPC-157 in Orthopaedic Sports Medicine: A Systematic Review (2025; search through June 3, 2024).", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12313605/" },
  rat: { type: "ScholarlyArticle", title: "Biçer et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: A histopathological and biomechanical study (2026).", url: "https://www.jointdrs.org/full-text/1851" },
  hamstring: { type: "WebPage", trialId: "NCT07437547", title: "ClinicalTrials.gov. NCT07437547: BPC 157 for Acute Hamstring Muscle Strain Repair (registry record; no results posted when checked).", url: "https://clinicaltrials.gov/study/NCT07437547" },
  shoulder: { type: "WebPage", trialId: "NCT07803250", title: "ClinicalTrials.gov. NCT07803250: Impact of BPC-157 on Recovery Following Rotator Cuff Repair Surgery (registry record; no results posted when checked).", url: "https://clinicaltrials.gov/study/NCT07803250" },
  tbRegistry: { type: "DigitalDocument", trialId: "NCT07487363", title: "ClinicalTrials.gov API. NCT07487363: TB-500 cardiovascular study registration, updated November 12, 2026. No results posted as of December 13, 2026.", url: "https://clinicaltrials.gov/api/v2/studies/NCT07487363" },
  knee: { type: "ScholarlyArticle", title: "Lee & Padgett. Intra-Articular Injection of BPC 157 for Multiple Types of Knee Pain (2021).", url: "https://pubmed.ncbi.nlm.nih.gov/34324435/" },
  pilot: { type: "ScholarlyArticle", title: "Lee & Burgess. Safety of Intravenous Infusion of BPC157 in Humans: A Pilot Study (2025).", url: "https://pubmed.ncbi.nlm.nih.gov/40131143/" },
  fdaBpc: { type: "Report", title: "FDA. BPC-157-related bulk drug substances: briefing document for the July 2026 Pharmacy Compounding Advisory Committee.", url: "https://www.fda.gov/media/193343/download" },
  fdaTb: { type: "Report", title: "FDA. TB-500-related bulk drug substances: briefing document for the July 2026 Pharmacy Compounding Advisory Committee.", url: "https://www.fda.gov/media/193349/download" },
  fdaSafety: { type: "WebPage", title: "FDA. Certain bulk drug substances for use in compounding that may present significant safety risks.", url: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks" },
  wada: { type: "DigitalDocument", title: "WADA. 2026 Prohibited List, sections S0 and S2.3.", url: "https://www.wada-ama.org/sites/default/files/2025-09/2026list_en_final_clean_september_2025.pdf" },
} as const;
