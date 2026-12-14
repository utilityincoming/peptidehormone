// lib/regulatory — the REGULATORY STATUS axis for the catalog.
// ---------------------------------------------------------------------------
// A third axis beside molecule type (endogenous / analog / research) and the
// evidence tier. Type says what a molecule IS, the tier says how well it is
// UNDERSTOOD, and this says where it STANDS with the regulator: approved as a
// medicine, still in trials, withdrawn, barred from compounding, or simply sold
// outside the drug system as "research use only".
//
// Scope is deliberately narrow and honest:
//   • United States (FDA) unless the basis line says otherwise. Other
//     jurisdictions are mentioned only where they change the picture (e.g. a
//     Russian approval for selank).
//   • A status describes the MOLECULE as a drug substance. A native hormone
//     whose synthetic form is an approved product (insulin, oxytocin) reads
//     "approved"; a native hormone with no product of its own but approved
//     analogs (GLP-1, GHRH) reads "endogenous" with the analogs named.
//   • Every entry carries a one-line `basis` naming the product, trial stage
//     or FDA list the status rests on, the month that row was last checked,
//     and (where a status can move) a link to the public record it can be
//     rechecked against, because this is the field most likely to go stale.
//
// Palette follows §6 of the Standard: never red. "Restricted" is the closest
// thing to a warning here and it takes amber, the same hue the evidence ladder
// gives its weakest tier — a disclosure, not an error.

import type { Hormone } from "@/lib/hormones";

export const REGULATORY_STATUSES = [
  "approved",
  "investigational",
  "withdrawn",
  "endogenous",
  "unapproved",
  "restricted",
] as const;

export type RegulatoryStatus = (typeof REGULATORY_STATUSES)[number];

/** Month of the most recent review pass. Each row carries its own `verified` month. */
export const REGULATORY_AS_OF = "2026-12";
export const LAST_BROAD_REVIEW = "2026-11";
// December product and compounding record checks. Other rows retain their earlier dates.
const DECEMBER_PRODUCTS = new Set(["aod-9604", "mots-c", "cjc-1295", "ipamorelin", "tb-500", "tirzepatide", "retatrutide", "cagrilintide", "pramlintide", "semaglutide"]);

export const FORZINITY_FDA_APPROVAL_DATE = "September 19, 2025";

/** Rows not rechecked in the latest pass keep the month of the last full-table review. */
const BASELINE = "2026-09";

export type RegulatoryHue = "teal" | "blue" | "purple" | "slate" | "amber";

export interface RegulatoryStatusMeta {
  /** Chip label. */
  label: string;
  /** One clause, for the FAQ and tooltips. Reads after "…is". */
  clause: string;
  hue: RegulatoryHue;
}

export const REGULATORY_META: Record<RegulatoryStatus, RegulatoryStatusMeta> = {
  approved: {
    label: "FDA-approved",
    clause: "an approved prescription medicine in the United States",
    hue: "teal",
  },
  investigational: {
    label: "Investigational",
    clause: "in registered human trials but not approved for any indication",
    hue: "blue",
  },
  withdrawn: {
    label: "Withdrawn",
    clause: "a formerly approved product that is no longer marketed",
    hue: "purple",
  },
  endogenous: {
    label: "Endogenous signal",
    clause: "a native hormone with no drug product of its own, though engineered analogs may be approved",
    hue: "slate",
  },
  unapproved: {
    label: "Unapproved",
    clause: "sold outside the approved-drug system as research-use-only material, with no FDA approval for human use",
    hue: "slate",
  },
  restricted: {
    label: "FDA compounding concerns",
    clause: "an unapproved substance flagged by FDA for potential compounding risks",
    hue: "amber",
  },
};

export interface RegulatorySource {
  /** Names the record, not the claim: "DailyMed: current US labels". */
  label: string;
  url: string;
}

interface RegulatoryRow {
  /** Additional milestones explicitly documented in this row’s basis. */
  milestone?: "combination-filed" | "preclinical";
  noRegisteredDrugTrial?: boolean;
  status: RegulatoryStatus;
  /** What the status rests on: product name, trial stage, FDA list. One line. */
  basis: string;
  /** Product-specific FDA records for dated approvals and indication changes. */
  approvalRecords?: RegulatorySource[];
  /** Compounding recommendations are separate from drug approvals. */
  advisory?: { decision: string; records: RegulatorySource[] };
}

export interface RegulatoryEntry extends RegulatoryRow {
  /** Month (YYYY-MM) this row was last checked against the record in `source`. */
  verified: string;
  /**
   * The public record the row can be rechecked against. Present for every
   * approved, investigational and restricted row; absent where the status is
   * the absence of a product (endogenous, unapproved, withdrawn).
   */
  source?: RegulatorySource;
}

// The FDA safety table distinguishes withdrawn nominations from active
// Category 2 entries. It does not document committee votes or final rules.
const WITHDRAWN = "FDA lists this substance among withdrawn nominations previously in Category 2 of its interim 503A policy. Withdrawal alone does not establish eligibility for compounding.";


// One entry per catalog slug. Missing an entry is a test failure, not a silent
// blank — a monograph without a status would look like an oversight rather
// than a disclosure.
const ROWS: Record<string, RegulatoryRow> = {
  // ── Incretins & metabolic ──
  "glp-1": {
    status: "endogenous",
    basis: "Native GLP-1 is not a product; its agonists (semaglutide, liraglutide, exenatide) are approved.",
  },
  gip: {
    status: "endogenous",
    basis: "No GIP product exists; GIPR agonism reaches patients only inside tirzepatide.",
  },
  glucagon: {
    status: "approved",
    basis: "Recombinant glucagon (GlucaGen, Gvoke, Baqsimi) approved for severe hypoglycemia.",
  },
  amylin: {
    status: "endogenous",
    basis: "Native amylin aggregates; the approved product is its analog pramlintide.",
  },
  insulin: {
    status: "approved",
    basis: "Recombinant human insulin and its analogs are approved across all diabetes indications.",
  },
  semaglutide: {
    status: "approved",
    basis: "For type 2 diabetes, the FDA approved Ozempic injection in 2017 and Rybelsus tablets in 2019. For chronic weight management, Wegovy injection was approved in 2021 and the once-daily Wegovy tablet on December 22, 2025.",
    approvalRecords: [
      { label: "Ozempic injection", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=209637" },
      { label: "Original Rybelsus tablet approval", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=213051" },
      { label: "Wegovy injection", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215256" },
      { label: "Wegovy tablet approval letter", url: "https://www.accessdata.fda.gov/drugsatfda_docs/appletter/2025/218316Orig1s000ltr.pdf" },
    ],
  },
  tirzepatide: {
    status: "approved",
    basis: "The FDA approved Mounjaro for type 2 diabetes in 2022 and Zepbound for chronic weight management in 2023. On December 20, 2024, the FDA approved Zepbound for moderate to severe obstructive sleep apnea in adults with obesity.",
    approvalRecords: [
      { label: "Mounjaro, NDA 215866", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215866" },
      { label: "Zepbound, NDA 217806", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=217806" },
    ],
  },
  liraglutide: {
    status: "approved",
    basis: "Victoza was approved for type 2 diabetes in 2010 and Saxenda for chronic weight management in 2014. The first FDA-approved generic referencing Victoza followed in 2024. The first referencing Saxenda followed in 2025.",
    approvalRecords: [
      { label: "Victoza", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=022341" },
      { label: "Saxenda", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=206321" },
      { label: "Generic referencing Victoza", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=215503" },
      { label: "Generic referencing Saxenda", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=214568" },
    ],
  },
  exenatide: {
    status: "approved",
    basis: "Byetta (2005) and Bydureon (2012) approved for type 2 diabetes; Byetta has since been discontinued commercially.",
  },
  retatrutide: {
    status: "investigational",
    basis: "TRIUMPH-1 and TRIUMPH-2 reported phase 3 results. Lilly announced plans on September 29, 2026 to submit a US application in the first quarter of 2027. No retatrutide product appears in the December 10, 2026 Drugs@FDA file.",
  },
  survodutide: {
    status: "investigational",
    basis: "Survodutide is investigational. The phase 3 SYNCHRONIZE-CVOT registry describes a cardiovascular safety study.",
  },
  brenipatide: {
    status: "investigational",
    basis: "Phase 3 RENEW trials study alcohol use disorder and major depressive disorder. Brenipatide remains investigational.",
  },
  pramlintide: {
    status: "approved",
    basis: "Symlin (2005) approved as an adjunct to mealtime insulin in type 1 and type 2 diabetes.",
  },
  cagrilintide: {
    milestone: "combination-filed",
    status: "investigational",
    basis: "Novo Nordisk submitted the combination with semaglutide (CagriSema) to FDA in December 2025 following the REDEFINE trials. The December 10, 2026 Drugs@FDA file lists neither cagrilintide alone nor the combination.",
  },
  eloralintide: {
    status: "investigational",
    basis: "Phase 3 program (Eli Lilly) in obesity, alone and co-formulated with tirzepatide as EloraTZP; no approval.",
  },
  amycretin: {
    status: "investigational",
    basis: "Phase 3 AMAZE program (Novo Nordisk) under way; no approval.",
  },
  "maridebart-cafraglutide": {
    status: "investigational",
    basis: "Phase 3 MARITIME program (Amgen, MariTide); no approval.",
  },

  // ── Growth & somatotropic ──
  "growth-hormone": {
    status: "approved",
    basis: "The FDA approved Protropin (somatrem) in 1985 and Humatrope (somatropin) in 1987 for children with growth hormone deficiency.",
  },
  "igf-1": {
    status: "approved",
    basis: "Mecasermin (Increlex, 2005) approved for severe primary IGF-1 deficiency.",
  },
  "igf-2": {
    status: "endogenous",
    basis: "No IGF-2 drug product; interest is diagnostic (IGF-2-secreting tumours) rather than therapeutic.",
  },
  mgf: {
    noRegisteredDrugTrial: true,
    status: "unapproved",
    basis: "No approved product and no registered human trials; sold research-use-only.",
  },
  "igf-1-lr3": {
    status: "unapproved",
    basis: "A laboratory reagent with no human drug development; sold research-use-only.",
  },
  ghrh: {
    status: "endogenous",
    basis: "Native GHRH is not a product; its analogs tesamorelin (approved) and sermorelin (withdrawn) are.",
  },
  ghrelin: {
    status: "endogenous",
    basis: "No ghrelin product; the receptor agonist macimorelin (Macrilen) is approved as a diagnostic.",
  },
  somatostatin: {
    status: "endogenous",
    basis: "Native somatostatin is too short-lived to market; octreotide, lanreotide and pasireotide are the approved analogs.",
  },

  // ── Melanocortin & stress axis ──
  "alpha-msh": {
    status: "endogenous",
    basis: "No α-MSH product; the analog afamelanotide (Scenesse, 2019) is approved for erythropoietic protoporphyria.",
  },
  acth: {
    status: "approved",
    basis: "Repository corticotropin (Acthar Gel) and cosyntropin (Cortrosyn) are approved products.",
  },
  oxytocin: {
    status: "approved",
    basis: "Synthetic oxytocin (Pitocin) approved for labour induction and postpartum haemorrhage.",
  },
  vasopressin: {
    status: "approved",
    basis: "Vasopressin injection (Vasostrict) approved for vasodilatory shock; desmopressin is an approved analog.",
  },
  crh: {
    status: "approved",
    basis: "Corticorelin ovine (Acthrel) approved as a diagnostic for Cushing's syndrome; commercially discontinued.",
  },
  trh: {
    status: "withdrawn",
    basis: "Protirelin (Thyrel TRH) was approved as a diagnostic and later discontinued in the US.",
  },

  // ── Gut & appetite ──
  pyy: {
    status: "endogenous",
    basis: "No PYY product; PYY analogs have reached early-phase trials in obesity.",
  },
  cck: {
    status: "approved",
    basis: "Sincalide (Kinevac), the CCK-8 fragment, approved as a diagnostic for gallbladder and pancreatic function.",
  },
  secretin: {
    status: "approved",
    basis: "Human secretin (ChiRhoStim) approved as a diagnostic for pancreatic function and gastrinoma.",
  },
  motilin: {
    status: "endogenous",
    basis: "No motilin product; erythromycin is used off-label as a motilin-receptor agonist.",
  },

  // ── Reproductive & gonadal ──
  gnrh: {
    status: "withdrawn",
    basis: "Gonadorelin (Factrel) was approved as a human diagnostic and is no longer marketed for people; the gonadorelin labels current in the US are veterinary. Clinical use is via analogs such as leuprolide.",
  },
  lh: {
    status: "withdrawn",
    basis: "The FDA withdrew approval of Luveris (lutropin alfa) in 2016 at the sponsor’s request. This action concerned the Luveris application.",
  },
  fsh: {
    status: "approved",
    basis: "Follitropin alfa and beta (Gonal-f, Follistim) approved for infertility treatment.",
  },
  kisspeptin: {
    status: "investigational",
    basis: "Kisspeptin-10 and kisspeptin-54 are investigational. FDA’s September 29, 2023 entry under section 503A flags potential immunogenicity and peptide impurities specifically for compounded kisspeptin-10.",
  },
  hcg: {
    status: "approved",
    basis: "Urinary hCG (Novarel, Pregnyl) and choriogonadotropin alfa (Ovidrel) are approved fertility products.",
  },
  leuprolide: {
    status: "approved",
    basis: "Lupron injection was approved for advanced prostate cancer in 1985. Lupron Depot 7.5 mg followed for that indication in 1989, and Lupron Depot 3.75 mg for endometriosis in 1990. The pediatric Lupron injection and Lupron Depot-Ped approvals for central precocious puberty followed in 1993.",
    approvalRecords: [
      { label: "FDA review of Lupron formulations and indications", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/pre96/020517_S000_Lupron_Depot.PDF#page=37" },
    ],
  },
  goserelin: {
    status: "approved",
    basis: "Zoladex implant approved for prostate and breast cancer and endometriosis.",
  },
  cetrorelix: {
    status: "approved",
    basis: "Cetrotide approved to prevent premature LH surges in controlled ovarian stimulation.",
  },

  // ── Adipokines ──
  leptin: {
    status: "approved",
    basis: "Metreleptin (Myalept, 2014) approved for generalised lipodystrophy.",
  },
  adiponectin: {
    status: "endogenous",
    basis: "No adiponectin product; small-molecule receptor agonists remain preclinical.",
  },

  // ── Calcium & bone ──
  pth: {
    status: "approved",
    basis: "Teriparatide (Forteo, PTH 1-34) approved for osteoporosis; palopegteriparatide (Yorvipath) for hypoparathyroidism.",
  },
  calcitonin: {
    status: "approved",
    basis: "Salmon calcitonin (Miacalcin) approved for Paget's disease, hypercalcaemia and osteoporosis.",
  },
  pthrp: {
    status: "endogenous",
    basis: "The approved product is abaloparatide (Tymlos), a PTHrP analog. Its 2017 osteoporosis approval covered postmenopausal women at high fracture risk. In 2022 the FDA added an indication to increase bone density in men with osteoporosis at high fracture risk.",
    approvalRecords: [
      { label: "Tymlos original and supplemental approvals", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=208743" },
    ],
  },

  // ── Cardiovascular ──
  anp: {
    status: "endogenous",
    basis: "Carperitide (recombinant ANP) is approved in Japan, not the US.",
  },
  bnp: {
    status: "withdrawn",
    basis: "Nesiritide (Natrecor, 2001) was approved for acute decompensated heart failure and later discontinued; it has no current US label.",
  },
  cnp: {
    status: "endogenous",
    basis: "Vosoritide (Voxzogo), a CNP analog, received accelerated approval in 2021 to increase linear growth in children aged 5 years and older with achondroplasia and open growth plates. In 2023 the FDA expanded the indication to younger children with open growth plates.",
    approvalRecords: [
      { label: "Voxzogo indications and marketing approval dates", url: "https://www.accessdata.fda.gov/scripts/opdlisting/oopd/detailedIndex.cfm?cfgridkey=386012" },
    ],
  },
  apelin: {
    status: "endogenous",
    basis: "No approved apelin product. Human evidence is from short intravenous infusions; the small-molecule agonist AMG 986 reached phase 1 without a clinically meaningful cardiac effect.",
  },
  elabela: {
    status: "endogenous",
    basis: "No elabela product. It is the second endogenous ligand of the apelin receptor, studied for development and cardiovascular effects, with no approved drug.",
  },

  // ── Muscle & TGF-β ──
  myostatin: {
    status: "endogenous",
    basis: "Not a drug itself; the anti-myostatin antibody apitegromab (Isembyld) was approved in September 2026 for spinal muscular atrophy.",
  },
  "activin-a": {
    status: "endogenous",
    basis: "Not a drug itself; the activin ligand trap sotatercept (Winrevair, 2024) is approved for pulmonary arterial hypertension.",
  },
  follistatin: {
    status: "endogenous",
    basis: "No follistatin product; gene-therapy delivery has reached early human trials only.",
  },

  // ── Repair & tissue ──
  "thymosin-alpha-1": {
    status: "unapproved",
    basis: "FDA’s review reports no approved U.S. drug product containing thymosin α1. FDA separately flags potential immunogenicity and concerns about impurities and active ingredient characterization in compounding.",
  },
  "thymosin-beta-4": {
    status: "unapproved",
    basis: "No approved product; RGN-259 (Tβ4 eye drops) has completed Phase 3 trials in dry eye without approval.",
  },
  "ghk-cu": {
    noRegisteredDrugTrial: true,
    status: "unapproved",
    basis: "GHK-Cu appears in cosmetics. FDA lists the nomination for injectable GHK-Cu among those withdrawn from Category 2. That entry concerns the injectable route.",
  },
  glutathione: {
    status: "unapproved",
    basis: "No approved glutathione drug. Oral forms are sold as dietary supplements. Injectable glutathione remains in Category 1 of the FDA's interim 503A bulk-substances policy (under evaluation; list updated May 2026). The 2022 Pharmacy Compounding Advisory Committee recommended adding it to the 503A list against FDA staff advice; the vote is non-binding and it is not on the 503A list.",
  },
  "bpc-157": {
    status: "restricted",
    basis: WITHDRAWN,
  },
  "tb-500": {
    status: "restricted",
    basis: "FDA lists the withdrawn 503A nomination under LKKTETQ. Its July 2026 briefing specifies the acetylated fragment Ac-LKKTETQ.",
    advisory: {
      decision: "Staff recommended against listing it for wound healing. The advisory committee voted 8–6 in favor, with one abstention. The vote alone does not authorize compounding.",
      records: [
        { label: "FDA evaluation of TB-500", url: "https://www.fda.gov/media/193349/download" },
        { label: "July meeting and recordings", url: "https://www.fda.gov/advisory-committees/advisory-committee-calendar/july-23-24-2026-meeting-pharmacy-compounding-advisory-committee-07232026" },
      ],
    },
  },

  // ── Analogs: somatostatin & GHRH ──
  octreotide: {
    status: "approved",
    basis: "Sandostatin injection was approved in 1988 to control severe diarrhea and flushing from metastatic carcinoid tumors and profuse watery diarrhea from VIPomas. The acromegaly indication followed in 1994. The long-acting Sandostatin LAR Depot formulation was approved in 1998.",
    approvalRecords: [
      { label: "Sandostatin injection indication history", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/98/021008a_admindocs_corres_P2.pdf#page=19" },
      { label: "Sandostatin LAR Depot", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=021008" },
    ],
  },
  lanreotide: {
    status: "approved",
    basis: "Somatuline Depot was approved for acromegaly in 2007. The FDA added an indication for certain advanced gastroenteropancreatic neuroendocrine tumors in 2014 and for carcinoid syndrome in 2017.",
    approvalRecords: [
      { label: "Somatuline Depot original and supplemental approvals", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=022074" },
    ],
  },
  pasireotide: {
    status: "approved",
    basis: "Signifor subcutaneous injection was approved in 2012 for Cushing’s disease. Signifor LAR, the long-acting intramuscular formulation, was approved for acromegaly in 2014 and for Cushing’s disease in 2018.",
    approvalRecords: [
      { label: "Signifor injection", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=200677" },
      { label: "Signifor LAR original and supplemental approvals", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=203255" },
    ],
  },
  tesamorelin: {
    status: "approved",
    basis: "The FDA approved Egrifta in 2010 to reduce excess abdominal fat in adults with HIV-associated lipodystrophy. Egrifta WR, a later formulation for the same indication, was approved in 2025.",
    approvalRecords: [
      { label: "Egrifta original and supplemental approvals", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=022505" },
      { label: "Egrifta WR prescribing information (2025)", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf" },
    ],
  },
  "cjc-1295": {
    status: "restricted",
    basis: "FDA lists CJC-1295 among withdrawn nominations and flags reports of increased heart rate and systemic vasodilation.",
    advisory: {
      decision: "On December 4, 2024, FDA’s advisory committee voted 13–0 against adding each of three DAC forms to the 503A list. It voted separately on the two forms without DAC.",
      records: [
        { label: "Five separate votes, pages 6–7", url: "https://www.fda.gov/media/185642/download" },
        { label: "FDA review of the five forms", url: "https://www.fda.gov/media/183819/download" },
      ],
    },
  },
  sermorelin: {
    status: "withdrawn",
    basis: "Geref was approved for diagnostic testing of pituitary growth hormone reserve in 1990 and for treatment of children with growth failure due to growth hormone deficiency in 1997. The sponsor discontinued marketing in 2008. FDA withdrawal of both approvals took effect June 18, 2009. On March 4, 2013, FDA published its finding that neither product had been withdrawn from sale for reasons of safety or effectiveness.",
    approvalRecords: [
      { label: "Diagnostic product", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=019863" },
      { label: "Pediatric treatment product", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=020443" },
      { label: "FDA withdrawal determination", url: "https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm" },
    ],
  },
  ipamorelin: {
    status: "restricted",
    basis: "FDA lists ipamorelin acetate among withdrawn nominations under section 503A and separately in Category 2 under its 503B interim policy for outsourcing facilities. Reviewers recorded two deaths after bowel surgery in the ipamorelin arm. The relationship to the drug was unclear.",
    advisory: {
      decision: "On October 29, 2024, FDA’s advisory committee voted 12–0 against adding ipamorelin and its acetate to the 503A list, with one abstention.",
      records: [
        { label: "October vote on ipamorelin", url: "https://www.fda.gov/media/185412/download" },
        { label: "FDA assessment of postoperative events", url: "https://www.fda.gov/media/182088/download" },
      ],
    },
  },

  // ── Melanocortin analog ──
  "pt-141": {
    status: "approved",
    basis: "The FDA approved Vyleesi in 2019 for acquired, generalized hypoactive sexual desire disorder in premenopausal women.",
  },

  // ── Mitochondrial ──
  "mots-c": {
    status: "restricted",
    basis: "FDA continued evaluating MOTS-c and its acetate after the 503A nomination was withdrawn. Its July 2026 briefing identified no clinical studies establishing effectiveness for the proposed uses.",
    advisory: {
      decision: "FDA staff recommended against listing both forms. The briefing records the staff assessment before the advisory meeting.",
      records: [{ label: "July 2026 briefing", url: "https://www.fda.gov/media/193347/download" }],
    },
  },
  humanin: {
    milestone: "preclinical",
    noRegisteredDrugTrial: true,
    status: "unapproved",
    basis: "No approved humanin product or registered trial administering native humanin was identified in the catalog review. Human studies include measurements of circulating peptide.",
  },

  // ── Neuro & longevity peptides ──
  epitalon: {
    status: "restricted",
    basis: WITHDRAWN,
  },
  selank: {
    status: "restricted",
    basis: `The FDA entry covers selank acetate (TP-7). ${WITHDRAWN}`,
  },
  "ss-31": {
    status: "approved",
    basis: `On ${FORZINITY_FDA_APPROVAL_DATE}, the FDA granted accelerated approval to Forzinity (elamipretide) to improve muscle strength in adult and pediatric patients with Barth syndrome weighing at least 30 kg.`,
  },
  "aod-9604": {
    status: "restricted",
    basis: WITHDRAWN,
    advisory: {
      decision: "On December 4, 2024, FDA’s compounding advisory committee voted 12–0 against adding AOD-9604 and its acetate to the 503A list.",
      records: [{ label: "Committee minutes, question 2", url: "https://www.fda.gov/media/185642/download" }],
    },
  },
  kpv: {
    status: "restricted",
    basis: WITHDRAWN,
  },
  dsip: {
    status: "restricted",
    basis: WITHDRAWN,
  },
  semax: {
    status: "restricted",
    basis: WITHDRAWN,
  },
  "ara-290": {
    status: "investigational",
    basis: "Cibinetide has completed Phase 2 trials in sarcoidosis-associated neuropathy; no approval.",
  },
};

// ── Where each row can be rechecked ──────────────────────────────────────────
// Three records cover every status that can move. An approved row points at
// DailyMed, where a current US label either exists or does not. A trial-stage
// row points at the ClinicalTrials.gov records for the molecule. A restricted
// row points at FDA's page on bulk substances that may present safety risks.

const dailymed = (drug: string): RegulatorySource => ({
  label: "DailyMed: current US labels",
  url: `https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query=${encodeURIComponent(drug)}`,
});

const trials = (term: string): RegulatorySource => ({
  label: "ClinicalTrials.gov records",
  url: `https://clinicaltrials.gov/search?intr=${encodeURIComponent(term)}`,
});

const FDA_SAFETY_RISKS: RegulatorySource = {
  label: "FDA: bulk substances that may present significant safety risks",
  url: "https://www.fda.gov/drugs/human-drug-compounding/certain-bulk-drug-substances-use-compounding-may-present-significant-safety-risks",
};

/** Search term per row, where the catalog slug is not the name the record uses. */
const LABEL_NAME: Record<string, string> = {
  insulin: "insulin human",
  "growth-hormone": "somatropin",
  "igf-1": "mecasermin",
  acth: "corticotropin",
  crh: "corticorelin",
  cck: "sincalide",
  secretin: "human secretin",
  gnrh: "gonadorelin",
  fsh: "follitropin",
  hcg: "chorionic gonadotropin",
  leptin: "metreleptin",
  pth: "teriparatide",
  "pt-141": "bremelanotide",
};

const TRIAL_TERM: Record<string, string> = {
  amycretin: "amycretin OR NNC0487-0111",
  "maridebart-cafraglutide": "maridebart cafraglutide",
  "ara-290": 'cibinetide OR "ARA 290"',
};

/** Rows whose source is not the default for their status. */
const SOURCE_OVERRIDE: Record<string, RegulatorySource> = {
  "growth-hormone": {
    label: "FDA approval record for Humatrope",
    url: "https://www.accessdata.fda.gov/scripts/purplebooksearch/index.cfm?blaNo=019640&event=productdetails",
  },
  tirzepatide: {
    label: "FDA approval of Zepbound for sleep apnea",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-medication-obstructive-sleep-apnea",
  },
  "ss-31": {
    label: "FDA accelerated approval letter (NDA 215244)",
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/215244Orig1s000Approv.pdf",
  },
  "thymosin-alpha-1": { label: "FDA review", url: "https://www.fda.gov/media/183820/download" },
  myostatin: dailymed("apitegromab"),
  "ghk-cu": FDA_SAFETY_RISKS,
  lh: { label: "FDA withdrawal of Luveris approval", url: "https://www.federalregister.gov/documents/2016/04/12/2016-08336/emd-serono-withdrawal-of-approval-of-a-new-drug-application-for-luveris" },
  kisspeptin: FDA_SAFETY_RISKS,
  survodutide: { label: "SYNCHRONIZE-CVOT", url: "https://clinicaltrials.gov/study/NCT06077864" },
};

function sourceFor(slug: string, status: RegulatoryStatus): RegulatorySource | undefined {
  if (SOURCE_OVERRIDE[slug]) return SOURCE_OVERRIDE[slug];
  if (status === "approved") return dailymed(LABEL_NAME[slug] ?? slug);
  if (status === "investigational") return trials(TRIAL_TERM[slug] ?? slug);
  if (status === "restricted") return FDA_SAFETY_RISKS;
  return undefined;
}

// November 2026 pass. Every approved row was checked for a current label on
// DailyMed, every investigational row for registered trials and the absence of
// a label, every restricted row against FDA's safety-risks page, and the four
// withdrawn rows for the absence of a label. Endogenous and unapproved rows
// were not rechecked, apart from the two named here, and keep the baseline.
const RECHECKED_STATUSES: RegulatoryStatus[] = ["approved", "investigational", "restricted", "withdrawn"];
const RECHECKED_ROWS = new Set(["myostatin", "ghk-cu", "glutathione", "thymosin-alpha-1"]);

// One entry per catalog slug: the row above plus its check month and source.
export const REGULATORY: Record<string, RegulatoryEntry> = Object.fromEntries(
  Object.entries(ROWS).map(([slug, row]) => [
    slug,
    {
      ...row,
      verified:
        DECEMBER_PRODUCTS.has(slug) ? REGULATORY_AS_OF :
        RECHECKED_STATUSES.includes(row.status) || RECHECKED_ROWS.has(slug) ? LAST_BROAD_REVIEW : BASELINE,
      source: sourceFor(slug, row.status),
    },
  ]),
);
// ── Molecules the insights discuss that are not in the catalog ───────────────
// The catalog test guarantees a row for every monograph, but articles also make
// status claims about drugs that have no monograph. Those claims went stale
// unnoticed (orforglipron and apitegromab were both approved while articles
// still called them investigational), so they are tracked here on the same
// terms: a status, a basis, a check month and a record to recheck against.
// regulatory.test.ts reads this list to catch prose that contradicts it.
export interface WatchedEntry extends RegulatoryEntry {
  /** Name as the articles write it. */
  name: string;
}

export const WATCHED: Record<string, WatchedEntry> = {
  orforglipron: {
    name: "orforglipron",
    status: "approved",
    basis: "Foundayo approved in April 2026 for chronic weight management.",
    verified: "2026-11",
    source: dailymed("orforglipron"),
  },
  apitegromab: {
    name: "apitegromab",
    status: "approved",
    basis: "Isembyld approved in September 2026 for spinal muscular atrophy.",
    verified: "2026-11",
    source: dailymed("apitegromab"),
  },
  garetosmab: {
    name: "garetosmab",
    status: "approved",
    basis: "Pasatru has a current US label; the application was for fibrodysplasia ossificans progressiva.",
    verified: "2026-11",
    source: dailymed("garetosmab"),
  },
  sotatercept: {
    name: "sotatercept",
    status: "approved",
    basis: "Winrevair approved in 2024 for pulmonary arterial hypertension.",
    verified: "2026-11",
    source: dailymed("sotatercept"),
  },
  fezolinetant: {
    name: "fezolinetant",
    status: "approved",
    basis: "Veozah has a current US label.",
    verified: "2026-11",
    source: dailymed("fezolinetant"),
  },
  elinzanetant: {
    name: "elinzanetant",
    status: "approved",
    basis: "Lynkuet has a current US label.",
    verified: "2026-11",
    source: dailymed("elinzanetant"),
  },
  eloratzp: {
    name: "EloraTZP",
    status: "investigational",
    basis: "Eloralintide given with tirzepatide (Eli Lilly); phase 2b reported in 2026, with no label for either the combination or eloralintide when checked.",
    verified: "2026-11",
    source: trials("eloralintide"),
  },
  cagrisema: {
    name: "CagriSema",
    status: "investigational",
    basis: "Submitted to the FDA in December 2025; no cagrilintide label existed when checked.",
    verified: "2026-12",
    source: trials("cagrilintide"),
  },
  bimagrumab: {
    name: "bimagrumab",
    status: "investigational",
    basis: "No US label when checked; in trials for obesity.",
    verified: "2026-11",
    source: trials("bimagrumab"),
  },
  trevogrumab: {
    name: "trevogrumab",
    status: "investigational",
    basis: "No US label when checked; in trials as an add-on to GLP-1 agonists.",
    verified: "2026-11",
    source: trials("trevogrumab"),
  },
};

/**
 * Sentences that call `name` investigational, in already-flattened article
 * text. Two shapes are caught: "X is investigational" and a list such as
 * "X, Y and Z are investigational" with the name anywhere in it. Used to find prose that an approval has
 * overtaken.
 */
export function investigationalClaims(text: string, name: string): string[] {
  const n = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const single = new RegExp(`\\b${n}\\b( \\([^)]*\\))? (is|remains|is still) (an )?investigational[^.]*`, "gi");
  const list = new RegExp(`\\b${n}\\b(,| and | or )[\\w\\s,-]{0,90}\\bare investigational[^.]*|\\b${n} are investigational[^.]*`, "gi");
  return [...(text.match(single) ?? []), ...(text.match(list) ?? [])];
}

/** Status record for a slug, or undefined when the table has no row. */
export function regulatoryFor(slug: string): RegulatoryEntry | undefined {
  return REGULATORY[slug];
}

/** Meta (label, clause, hue) for a status, falling to "unapproved" for unknown labels. */
export function regulatoryMeta(status: string): RegulatoryStatusMeta {
  return REGULATORY_META[status as RegulatoryStatus] ?? REGULATORY_META.unapproved;
}

/** Catalog slugs the table does not cover — used by the test and by nothing else. */
export function uncoveredSlugs(hormones: Hormone[]): string[] {
  return hormones.map((h) => h.slug).filter((s) => !(s in REGULATORY));
}

/**
 * FAQ row derived entirely from the table — "Is X FDA-approved?" is one of the
 * commonest queries a monograph gets, and the answer here is only ever the
 * status clause plus its basis line, never a new claim.
 */
export function regulatoryFaq(h: Hormone): { q: string; a: string } | undefined {
  const entry = REGULATORY[h.slug];
  if (!entry) return undefined;
  const label = h.abbr ?? h.name;
  const meta = REGULATORY_META[entry.status];
  const yes = entry.status === "approved";
  return {
    q: `Is ${label} FDA-approved?`,
    a: `${yes ? "Yes" : "No"} — as of ${formatAsOf(entry.verified)}, ${label} is ${meta.clause}. ${entry.basis} Status is US-centric and can change; check the FDA record for the current position.`,
  };
}

/** "2026-09" → "September 2026". */
export function formatAsOf(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  if (!y || !m) return ym;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
