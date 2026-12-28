import { RECEPTORS, type ReceptorProfile, type ReceptorId } from "./receptor-actions";

export interface BindingMeasurement {
  value: string;
  assay: string;
  url: string;
}

// One reference measurement or published range per ligand and receptor.
// Preserve the tested form, reported scale, bounds and units.
export const RECEPTOR_AFFINITIES: Readonly<Record<string, Partial<Record<ReceptorId, BindingMeasurement>> | undefined>> = {
  "acth": {
    MC2R: {
      value: "Kd 0.58 and 0.69 nM",
      assay: "Scatchard analysis of ACTH binding at high-affinity sites in two clones expressing wild-type human MC2R. Both also showed lower-affinity sites.",
      url: "https://pubmed.ncbi.nlm.nih.gov/9175632/",
    },
    MC1R: {
      value: "Ki 2.5 nM",
      assay: "ACTH · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/7774675/",
    },
    MC3R: {
      value: "Ki 86.9 nM",
      assay: "ACTH · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/7774675/",
    },
    MC4R: {
      value: "Ki 693 nM",
      assay: "ACTH · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/8884876/",
    },
    MC5R: {
      value: "Ki >10000 nM",
      assay: "ACTH · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/7774675/",
    },
  },
  "activin-a": {
    ACVR2A: {
      value: "Apparent Kd 22 pM",
      assay: "Surface plasmon resonance with activin A and captured ActRIIA-Fc (Figure 2, top row).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9224996/#fig2",
    },
    ACVR2B: {
      value: "Kd 86.6 pM",
      assay: "Surface plasmon resonance at 25 °C with captured human ActRIIB-Fc ectodomain",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4600334/#Tab1",
    },
  },
  "adiponectin": {
    CDH13: {
      value: "Apparent Kd 1.0 nM",
      assay: "Surface plasmon resonance with captured mouse T-cadherin–Fc and purified multimeric adiponectin. Concentrations are expressed in trimer equivalents (Fig. 4D).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5427265/",
    },
  },
  "alpha-msh": {
    MC3R: {
      value: "IC50 30 nM",
      assay: "Inhibition of [125I]NDP-MSH binding to Melanocortin 3 receptor expressed in HEK293 cells; (N = 4)",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1400783.json",
    },
    MC4R: {
      value: "IC50 5 nM",
      assay: "Inhibition of [125I]NDP-MSH binding to Melanocortin 4 receptor expressed in HEK293 cells; (N = 4)",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1400786.json",
    },
    MC5R: {
      value: "IC50 18 nM",
      assay: "Inhibition of [125I]NDP-MSH binding to Melanocortin 5 receptor expressed in HEK293 cells; N = 4",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1400778.json",
    },
    MC1R: {
      value: "IC50 0.4 nM",
      assay: "Inhibition of [125I]NDP-MSH binding to Melanocortin 1 receptor expressed in HEK293 cells; (N = 4)",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1400777.json",
    },
  },
  "amylin": {
    AMY1: {
      value: "IC50 3.1 nM",
      assay: "¹²⁵I-rat amylin displacement at human CTR2 + RAMP1 in rabbit aortic endothelial cells",
      url: "https://pubmed.ncbi.nlm.nih.gov/10342886/",
    },
    AMY3: {
      value: "IC50 4.0 nM",
      assay: "¹²⁵I-rat amylin displacement at human CTR2 + RAMP3 in rabbit aortic endothelial cells",
      url: "https://pubmed.ncbi.nlm.nih.gov/10342886/",
    },
  },
  "anp": {
    NPR1: {
      value: "Kd 1.9 pM",
      assay: "¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR2: {
      value: "Kd 5.4 nM",
      assay: "¹²⁵I-hCNP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR3: {
      value: "Kd 2.6 pM",
      assay: "¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
  },
  "apelin": {
    APLNR: {
      value: "Kd 0.35 nM",
      assay: "Saturation binding of ¹²⁵I-[Pyr¹]apelin-13 in human left ventricle",
      url: "https://pubmed.ncbi.nlm.nih.gov/11250876/",
    },
  },
  "bnp": {
    NPR1: {
      value: "Kd 7.3 pM and 0.14 nM",
      assay: "Two-site fit · ¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR2: {
      value: "Kd 30 nM",
      assay: "¹²⁵I-hCNP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR3: {
      value: "Kd 13 pM",
      assay: "¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
  },
  "cagrilintide": {
    AMY1: {
      value: "Ki 69.8 pM",
      assay: "Competitive radioligand binding at human AMY1. Briere et al., Table S3 (geometric mean, n = 9).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/#mmc1",
    },
    AMY3: {
      value: "IC50 0.17 nM",
      assay: "Determined by displacement of 125I-rat amylin binding to AMY3R in a radioligand binding assay",
      url: "https://pubmed.ncbi.nlm.nih.gov/34288673/",
    },
    CALCR: {
      value: "IC50 0.23 nM",
      assay: "Determined by displacement of 125I-Calcitonin binding to CT receptor in a radioligand binding assay",
      url: "https://pubmed.ncbi.nlm.nih.gov/34288673/",
    },
  },
  "calcitonin": {
    AMY3: {
      value: "pKi 7.01 ± 0.08 (−log M)",
      assay: "Human calcitonin displaced ¹²⁵I-rat amylin at wild-type AMY3 in CV-1 cells. Table 1 reports log Ki of −7.01 ± 0.08 (SEM, n = 17).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7088965/#tbl1",
    },
    CALCR: {
      value: "IC50 8.1 nM",
      assay: "Displacement of ¹²⁵I-human calcitonin by human calcitonin in a human breast carcinoma cell binding assay",
      url: "https://pubmed.ncbi.nlm.nih.gov/9487987/",
    },
  },
  "cck": {
    CCK1R: {
      value: "Kd 1.2 ± 0.2 nM",
      assay: "Sulfated CCK-8 binding at human CCK1R in HEK-293 cells. Table 1 reports mean ± SE from three experiments.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2536789/#t1",
    },
    CCK2R: {
      value: "Kd 31 pM",
      assay: "Saturation binding of Bolton–Hunter ¹²⁵I-sulfated CCK-8 at human CCK2R in COS-M6 cells",
      url: "https://pubmed.ncbi.nlm.nih.gov/7925610/",
    },
  },
  "cetrorelix": {
    GNRHR: {
      value: "Kd 0.135 nM",
      assay: "Inhibition of Tag-lite green-labeled agonist binding to terbium fluorophore-labeled human N-terminal SNAP-tag GnRh receptor expressed in HEK293 cells assessed as equilibrium dissociation constant by TR-FRET assay",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/22430574.json",
    },
  },
  "cnp": {
    NPR1: {
      value: "Kd >500 nM",
      assay: "¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR2: {
      value: "Kd 7 pM",
      assay: "¹²⁵I-hCNP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
    NPR3: {
      value: "Kd 10.8 pM",
      assay: "¹²⁵I-hANP displacement at human receptor ectodomain–IgG fusion",
      url: "https://doi.org/10.1161/01.CIR.86.4.1081",
    },
  },
  "crh": {
    CRHR1: {
      value: "Kd 3.3 ± 0.45 nM",
      assay: "Chen et al. (1993) measured rat/human CRF binding to the cloned human receptor in COS cells.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC47482/",
    },
    CRHR2: {
      value: "pKd 6.5–7.4 (−log M)",
      assay: "corticotrophin-releasing hormone · human receptor equilibrium binding across reported preparations",
      url: "https://pubmed.ncbi.nlm.nih.gov/11123370/",
    },
  },
  "elabela": {
    APLNR: {
      value: "Kd 0.51 nM",
      assay: "apelin receptor early endogenous ligand · human receptor equilibrium binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/25995451/",
    },
  },
  "eloralintide": {
    AMY3: {
      value: "Ki 3608.9 pM",
      assay: "Competitive radioligand binding at human AMY3. Briere et al., Table S3 (geometric mean, n = 9).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/#mmc1",
    },
    AMY1: {
      value: "Ki 478.1 pM",
      assay: "Competitive ligand binding at human AMY1R (Table S3)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/",
    },
    CALCR: {
      value: "Ki 3896.1 pM",
      assay: "Competitive ligand binding at human CTR (Table S3)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/",
    },
  },
  "exenatide": {
    GLP1R: {
      value: "IC50 0.66 nM",
      assay: "Displacement of [125I]GLP1 from human GLP1R expressed in CHOK1 cells",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/2353537.json",
    },
  },
  "fsh": {
    FSHR: {
      value: "Kd 1.7 nM",
      assay: "¹²⁵I-human FSH binding to recombinant human FSHR in HEK293 cell membranes",
      url: "https://pubmed.ncbi.nlm.nih.gov/1322283/",
    },
  },
  "ghrelin": {
    GHSR: {
      value: "IC50 0.39 nM",
      assay: "Binding affinity towards cloned human Growth hormone secretagogue receptor type I in LLC PK-1 cells using [125I][His9]-ghrelin as radioligand",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1142729.json",
    },
  },
  "ghrh": {
    GHRHR: {
      value: "IC50 0.083 nM",
      assay: "Labeled ligand displacement at recombinant human GHRHR in BHK cells",
      url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2010/022505Orig1s000PharmR.pdf#page=22",
    },
  },
  "gip": {
    GIPR: {
      value: "Ki 0.75 nM",
      assay: "gastric inhibitory polypeptide · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/26572091/",
    },
  },
  "glp-1": {
    GLP1R: {
      value: "pKi 9.2 (−log M)",
      assay: "glucagon-like peptide 1-(7-36) amide · human receptor competitive binding",
      url: "https://pubmed.ncbi.nlm.nih.gov/15528268/",
    },
  },
  "glucagon": {
    GLP1R: {
      value: "pKi 6.9–7 (−log M)",
      assay: "glucagon · human receptor competitive binding across reported preparations",
      url: "https://pubmed.ncbi.nlm.nih.gov/15528268/",
    },
    GCGR: {
      value: "IC50 81.6 nM",
      assay: "Native glucagon displacement of ¹²⁵I-glucagon in COS-7 cells expressing human GCGR",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8317634/",
    },
  },
  "gnrh": {
    GNRHR: {
      value: "IC50 10 nM",
      assay: "The Compound was tested for the concentration to inhibit 50% of [125 I ]leuprorelin binding to the cloned human Leutinizing releasing hormone receptor",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1106661.json",
    },
  },
  "goserelin": {
    GNRHR: {
      value: "Ki 1.6 nM",
      assay: "¹²⁵I-triptorelin displacement from CHO membranes expressing human GnRHR",
      url: "https://doi.org/10.1111/bph.13342",
    },
  },
  "growth-hormone": {
    GHR: {
      value: "Kd 0.91 nM",
      assay: "Binding affinity of recombinant GH1 (somatropin), to immobilised hGHR by SPR",
      url: "https://pubmed.ncbi.nlm.nih.gov/26713839/",
    },
  },
  "hcg": {
    LHCGR: {
      value: "Binding ED50 4.3 ng/mL",
      assay: "Recombinant human hCG displacing ¹²⁵I-hCG at human ovarian LHCGR in HEK293 cells",
      url: "https://pubmed.ncbi.nlm.nih.gov/1922095/",
    },
  },
  "humanin": {
    HN_COMPLEX: {
      value: "Apparent Kd 1–10 µM",
      assay: "Cell-associated humanin binding in F11 cells overexpressing CNTFR/WSX-1/gp130",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2695794/",
    },
  },
  "igf-1": {
    IGF1R: {
      value: "Kd 0.19 nM",
      assay: "Radioligand competition at recombinant human IGF-1R",
      url: "https://doi.org/10.1371/journal.pone.0238393",
    },
  },
  "igf-1-lr3": {
    IGF1R: {
      value: "Binding ED50 17 ng/mL",
      assay: "Correctly folded Long R3 IGF-I displaced 50% of ¹²⁵I-IGF-I from type 1 IGF receptors on rat L6 myoblasts after 18 hours at 4 °C (Table 2).",
      url: "https://doi.org/10.1042/bj3080865",
    },
  },
  "igf-2": {
    IGF1R: {
      value: "Kd 1.6 nM",
      assay: "Radioligand competition at recombinant human IGF-1R",
      url: "https://doi.org/10.1371/journal.pone.0238393",
    },
    INSR_A: {
      value: "Kd 2.6 nM",
      assay: "Radioligand competition at human IR-A in IM-9 cells",
      url: "https://doi.org/10.1371/journal.pone.0238393",
    },
    IGF2R: {
      value: "Kd 1.0 nM",
      assay: "Radioligand competition at isolated human IGF2R domain 11",
      url: "https://doi.org/10.1371/journal.pone.0238393",
    },
  },
  "insulin": {
    INSR: {
      value: "IC50 1.932 nM (rat liver)",
      assay: "DrugMatrix measured human insulin competition with ¹²⁵I-insulin at rat liver insulin receptors. The assay does not distinguish isoforms.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/7773831.json",
    },
    INSR_A: {
      value: "Kd 0.27 nM",
      assay: "Radioligand competition at human IR-A in IM-9 cells",
      url: "https://doi.org/10.1371/journal.pone.0238393",
    },
  },
  "ipamorelin": {
    GHSR: {
      value: "Ki 2.2 nM",
      assay: "Competition with ¹²⁵I-ghrelin in transiently transfected COS-7 cells (Table 1)",
      url: "https://academic.oup.com/mend/article/17/11/2201/2747365",
    },
  },
  "kisspeptin": {
    KISS1R: {
      value: "Ki 1.45 ± 0.1 nM",
      assay: "Kisspeptin-54 competed for human KISS1R in CHO-K1 cells. Table 1 reproduces the Kotani et al. (2001) result, PMID 11457843.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12112028/#ijms-26-04890-t001",
    },
  },
  "lanreotide": {
    SSTR2: {
      value: "Ki 0.5012 nM",
      assay: "Binding affinity towards human Somatostatin receptor type 2 (sst2) using Tyr11-[125I]-SRIF as radioligand was determined in CHO cells",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/515409.json",
    },
    SSTR3: {
      value: "Ki 63.1 nM",
      assay: "Binding affinity towards human Somatostatin receptor type 3 (sst3) using Tyr11-[125I]-SRIF as radioligand was determined in CHO cells",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/515410.json",
    },
    SSTR5: {
      value: "Ki 3.981 nM",
      assay: "Binding affinity towards human Somatostatin receptor type 5 (sst5) using Tyr11-[125I]-SRIF as radioligand was determined in COS cell",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/515412.json",
    },
    SSTR1: {
      value: "Ki 501.19 nM",
      assay: "Binding affinity towards human Somatostatin receptor type 1 (sst1) using Tyr11-[125I]-SRIF as radioligand was determined in CHO cells",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/515408.json",
    },
  },
  "leptin": {
    LEPR: {
      value: "Kd 15.3 nM",
      assay: "Surface plasmon resonance with the isolated human leptin-binding domain",
      url: "https://plr-ltd.com/images/articles/_7__Human_leptin_receptor_binding_domain_JBC_2002.pdf#page=5",
    },
  },
  "leuprolide": {
    GNRHR: {
      value: "IC50 0.3 nM",
      assay: "The Compound was tested for the concentration to inhibit 50% of [125 I ]leuprorelin binding to the cloned human Leutinizing releasing hormone receptor",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1114893.json",
    },
  },
  "lh": {
    LHCGR: {
      value: "Binding ED50 4.8 ng/mL",
      assay: "Recombinant human LH displacing ¹²⁵I-hCG at human ovarian LHCGR in HEK293 cells",
      url: "https://pubmed.ncbi.nlm.nih.gov/1922095/",
    },
  },
  "liraglutide": {
    GLP1R: {
      value: "IC50 0.11 nM",
      assay: "Displacement of [125I]-GLP1 from human GLP1 receptor expressed in BHK cells after 2 hrs in absence of human serum albumin",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/15712917.json",
    },
  },
  "motilin": {
    MLNR: {
      value: "Ki 3.1 nM",
      assay: "Motilin binding to human MLNR in Li et al. (2004), PMID 15027861.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1017940.json",
    },
  },
  "myostatin": {
    ACVR2B: {
      value: "Kd 16.8 pM",
      assay: "Surface plasmon resonance at 25 °C with captured human ActRIIB-Fc ectodomain",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4600334/#Tab1",
    },
  },
  "octreotide": {
    SSTR2: {
      value: "IC50 0.24 nM",
      assay: "Octreotide displacement at human SSTR2 in CHO-K1 cell membranes (95% CI 0.20–0.28 nM). Modena et al., Table 1.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10340464/#cancers-15-03453-t001",
    },
    SSTR3: {
      value: "IC50 3.25 nM",
      assay: "Octreotide displacement at human SSTR3 in CHO-K1 cell membranes (95% CI 2.61–4.06 nM). Modena et al., Table 1.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10340464/#cancers-15-03453-t001",
    },
    SSTR5: {
      value: "IC50 22 nM",
      assay: "Inhibition of human SSTR5 by radioligand binding assay",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18948297.json",
    },
    SSTR4: {
      value: "IC50 >1000 nM",
      assay: "Inhibition of human SSTR4 by radioligand binding assay",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18948301.json",
    },
  },
  "oxytocin": {
    OXTR: {
      value: "Ki 1.2 nM",
      assay: "Displacement of [3H]OT from human mammary gland oxytocin receptor expressed in HEK293 cell membrane after 1 hr by scintillation counting method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18285565.json",
    },
    AVPR1A: {
      value: "Ki 20 nM",
      assay: "Displacement of [3H]AVP from human liver vasopressin V1a receptor expressed in HEK293 cell membrane after 1 hr by scintillation counting method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18285547.json",
    },
    AVPR1B: {
      value: "Ki >6000 nM",
      assay: "Displacement of [3H]AVP from human vasopressin V1b receptor expressed in HEK293 cell membrane after 1 hr by scintillation counting method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18285553.json",
    },
    AVPR2: {
      value: "Ki >6000 nM",
      assay: "Displacement of [3H]AVP from human kidney vasopressin V2 receptor expressed in HEK293 cell membrane after 1 hr by scintillation counting method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/18285559.json",
    },
  },
  "pasireotide": {
    SSTR1: {
      value: "IC50 9.3 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR2: {
      value: "IC50 1.0 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR3: {
      value: "IC50 1.5 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR4: {
      value: "IC50 >100 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR5: {
      value: "IC50 0.16 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
  },
  "pramlintide": {
    AMY1: {
      value: "Ki 427.5 pM",
      assay: "Competitive radioligand binding at human AMY1. Briere et al., Table S3 (geometric mean, n = 7).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/#mmc1",
    },
    AMY3: {
      value: "IC50 0.114 nM",
      assay: "Displacement of 125I-rat amylin from human AMY3R complex of CTR/RAMP3 expressed in Baby hamster kidney cell membrane incubated for 120 mins by SPA method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/25914609.json",
    },
    CALCR: {
      value: "IC50 1.492 nM",
      assay: "Displacement of 125I-Calcitonin from human CTR expressed in Baby hamster kidney cell membrane incubated for 120 mins by SPA method",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/25914627.json",
    },
  },
  "pt-141": {
    MC1R: {
      value: "Ki 6.4 nM",
      assay: "Inhibition of 125I-NDP-αMSH binding to membranes from BHK570 cells stably expressing human MC1 receptor.",
      url: "https://pubmed.ncbi.nlm.nih.gov/22335602/",
    },
    MC3R: {
      value: "Ki 53 nM",
      assay: "Inhibition of 125I-NDP-αMSH binding to membranes from BHK570 cells stably expressing human MC3 receptor.",
      url: "https://pubmed.ncbi.nlm.nih.gov/22335602/",
    },
    MC4R: {
      value: "Ki 0.25 nM",
      assay: "Bremelanotide displaced radiolabeled ligand at human MC4R in a two-hour assay. Conde-Frieboes et al. (2012), PMID 22335602.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/10992074.json",
    },
    MC5R: {
      value: "Ki 17 nM",
      assay: "Inhibition of 125I-NDP-αMSH binding to membranes from BHK570 cells stably expressing human MC5 receptor.",
      url: "https://pubmed.ncbi.nlm.nih.gov/22335602/",
    },
  },
  "pth": {
    PTH1R: {
      value: "IC50 10.4 nM",
      assay: "PTH(1–34) competing with ¹²⁵I-PTH(1–34) at human PTH1R, R⁰ state, COS-7 membranes",
      url: "https://academic.oup.com/view-large/433506738",
    },
  },
  "pthrp": {
    PTH1R: {
      value: "IC50 8.20 nM",
      assay: "PTHrP(1–36) competing with ¹²⁵I-PTH(1–34) at human PTH1R, R⁰ state, COS-7 membranes",
      url: "https://academic.oup.com/view-large/433506738",
    },
  },
  "pyy": {
    NPY2R: {
      value: "Ki 0.51 nM",
      assay: "Augustin et al. measured PYY(3–36) binding in membranes expressing human Y2 receptors alongside BI 1820237 (Figure 1B).",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12311552/#fig1",
    },
  },
  "retatrutide": {
    GIPR: {
      value: "Ki 0.057 nM",
      assay: "Competitive binding to the recombinant human receptor",
      url: "https://pubmed.ncbi.nlm.nih.gov/35985340/",
    },
    GLP1R: {
      value: "Ki 7.2 nM",
      assay: "Competitive binding to the recombinant human receptor",
      url: "https://pubmed.ncbi.nlm.nih.gov/35985340/",
    },
    GCGR: {
      value: "Ki 5.6 nM",
      assay: "Competitive binding to the recombinant human receptor",
      url: "https://pubmed.ncbi.nlm.nih.gov/35985340/",
    },
  },
  "secretin": {
    SCTR: {
      value: "Ki 3.5 nM",
      assay: "Displacement of [125I]-secretin-27 from secretin receptor expressed in CHO cells by gamma-spectrometer analysis",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/3502937.json",
    },
  },
  "semaglutide": {
    GLP1R: {
      value: "IC50 0.38 nM",
      assay: "Displacement of [125I]-GLP1 from human GLP1 receptor expressed in BHK cells after 2 hrs in absence of human serum albumin",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/15713249.json",
    },
  },
  "sermorelin": {
    GHRHR: {
      value: "IC50 5.92 nM",
      assay: "GHRH(1–29) competing with ¹²⁵I-JV-1-42 in human pituitary membranes",
      url: "https://patentimages.storage.googleapis.com/e7/9e/5e/36297c6c87ff8d/WO2014100809A2.pdf#page=124",
    },
  },
  "somatostatin": {
    SSTR1: {
      value: "IC50 0.93 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2 · SRIF-14",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR2: {
      value: "IC50 0.15 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2 · SRIF-14",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR3: {
      value: "IC50 0.56 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2 · SRIF-14",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR4: {
      value: "IC50 1.5 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2 · SRIF-14",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
    SSTR5: {
      value: "IC50 0.29 nM",
      assay: "Human SSTR subtype binding · Signifor label, Table 2 · SRIF-14",
      url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74",
    },
  },
  "tesamorelin": {
    GHRHR: {
      value: "IC50 0.069 nM",
      assay: "Labeled ligand displacement at recombinant human GHRHR in BHK cells",
      url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2010/022505Orig1s000PharmR.pdf#page=22",
    },
  },
  "thymosin-beta-4": {
    VSIG4: {
      value: "Kd 3.56 µM",
      assay: "Full-length thymosin β4 binding to immobilized VSIG4 by surface plasmon resonance, fitted with a 1:1 Langmuir model (Fig. 9g).",
      url: "https://pubmed.ncbi.nlm.nih.gov/41467542/",
    },
    IL22RA2: {
      value: "Kd 9.69 µM",
      assay: "Full-length thymosin β4 binding to immobilized soluble IL-22Rα2 by surface plasmon resonance, fitted with a 1:1 Langmuir model (Fig. 9g).",
      url: "https://pubmed.ncbi.nlm.nih.gov/41467542/",
    },
  },
  "tirzepatide": {
    GIPR: {
      value: "Ki 0.135 nM",
      assay: "Radioligand competition in membranes expressing the cloned human receptor",
      url: "https://pubmed.ncbi.nlm.nih.gov/30473097/",
    },
    GLP1R: {
      value: "Ki 4.23 nM",
      assay: "Radioligand competition in membranes expressing the cloned human receptor",
      url: "https://pubmed.ncbi.nlm.nih.gov/30473097/",
    },
  },
  "trh": {
    TRHR: {
      value: "Ki 20 nM",
      assay: "Displacement of [3H]N(1)-Me-His-TRH from TRHR1",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/1852846.json",
    },
  },
  "vasopressin": {
    OXTR: {
      value: "Ki 1.7 nM",
      assay: "Vasopressin displaced ³H-AVP at human OXTR in CHO cells after 60 minutes. Corbani et al. (2011), PMID 21428295.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/6165327.json",
    },
    AVPR1A: {
      value: "Ki 1.1 nM",
      assay: "Vasopressin displaced ³H-AVP at human AVPR1A in CHO cells after 60 minutes. Corbani et al. (2011), PMID 21428295.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/6165324.json",
    },
    AVPR1B: {
      value: "Ki 0.68 nM",
      assay: "Vasopressin displaced ³H-AVP at human AVPR1B in CHO cells after 60 minutes. Corbani et al. (2011), PMID 21428295.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/6165325.json",
    },
    AVPR2: {
      value: "Ki 1.2 nM",
      assay: "Vasopressin displaced ³H-AVP at human AVPR2 in CHO cells after 60 minutes. Corbani et al. (2011), PMID 21428295.",
      url: "https://www.ebi.ac.uk/chembl/api/data/activity/6165326.json",
    },
  },
};

export function comparisonTargets(hormones: { slug: string; receptorActions?: ReceptorProfile }[]) {
  return (Object.keys(RECEPTORS) as ReceptorId[]).filter(id => hormones.some(h =>
    (typeof h.receptorActions === "object" && h.receptorActions[id] !== undefined) ||
    RECEPTOR_AFFINITIES[h.slug]?.[id]
  ));
}
