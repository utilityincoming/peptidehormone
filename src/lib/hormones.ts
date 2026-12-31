// Per-hormone reference monographs. Keyed by slug; each backreferences its
// signaling family. Content is reference-grade and intentionally concise —
// educational, not medical advice. Mechanisms summarize public scientific
// literature and may simplify active research.

import type { ReceptorProfile } from "./receptor-actions";
import { COMPOUND_TIERS, type CompoundTier } from "@/lib/evidence/compound";
import { aliasFaq } from "@/lib/aliases";
import { FORZINITY_FDA_APPROVAL_DATE, regulatoryFaq } from "@/lib/regulatory";

type RecordLink = { label: string; url: string };
type SourcedFact = { text: string; sources: RecordLink[] };

export interface Hormone {
  slug: string;
  name: string;
  abbr?: string;
  /** Family slug (see lib/families.ts). */
  family: string;
  /** Reference identity for metadata and related entries. */
  summary: string;
  card: string;
  lead: string;
  availability?: string;
  /** Structural class. */
  class: string;
  /** Where it is produced. */
  source: string;
  /** Primary receptor target(s). */
  receptor: string;
  /** Direct target actions for the form described by this record. */
  receptorActions: ReceptorProfile;
  /** 2–3 sentence mechanism. */
  mechanism: string;
  /** Reference notes — settled facts, studied uses, open questions. */
  facts: string[];
  factSources: RecordLink[][];
  /** Context for a measurement or the reason no estimate is given. */
  pkNote?: string;
  pkSources?: RecordLink[];
  /**
   * Optional long-form narrative — a few short paragraphs that tell the
   * molecule's story where the terse mechanism can only gesture. Rendered as an
   * "In depth" section; absent on most entries, reserved for molecules whose
   * design or history rewards the extra room.
   */
  narrative?: string[];
  /** Seed questions for the research agent. */
  questions: string[];
  /** Average molecular weight in daltons (approximate). */
  mw?: number;
  /** True when MW is a rough figure (glycoproteins, multiple active forms). */
  mwApprox?: boolean;
  /** Human-readable native circulating half-life. */
  halfLife?: string;
  /** Representative half-life in minutes, for sorting + calculator deep-links. */
  halfLifeMin?: number;
  /** Endogenous hormone, engineered analog, or community "research peptide". */
  type?: "endogenous" | "analog" | "research";
  /** Evidence tier — drives a filterable rigor badge. See lib/evidence/compound. */
  evidence?: CompoundTier;
  /** For analogs: slug of the endogenous hormone it is based on. */
  parent?: string;
  /**
   * One-line refrain tying this molecule back to the ideas on /why-peptides —
   * signalling as language, brevity as design, the engineering now rewriting
   * it. Written against the summary so it complements rather than restates.
   * Copy lives together in THREADS at the foot of this file.
   */
  thread?: string;
}

/** Re-exported for callers that already import the ladder from here. */
export const EVIDENCE_TIERS = COMPOUND_TIERS;

type Entry = Omit<Hormone, "card" | "lead" | "facts" | "factSources"> & {
  facts: (string | SourcedFact)[];
};

const BASE: Entry[] = [
  // ── Incretins & metabolic ──────────────────────────────────────────────
  {
    slug: "glp-1",
    pkNote: "Idorn and colleagues measured intact and total GLP-1 in 12 dialysis patients and 12 controls. Su and colleagues cite 1–2 minutes as background. Their mouse experiment tested a ferritin construct.",
    pkSources: [{ label: "Idorn et al. (2014)", url: "https://pubmed.ncbi.nlm.nih.gov/24712563/" }, { label: "Su et al. (2020)", url: "https://pubmed.ncbi.nlm.nih.gov/32243177/" }],
    name: "Glucagon-like peptide-1",
    abbr: "GLP-1",
    family: "incretins-metabolic",
    summary: "An intestinal hormone that amplifies glucose-stimulated insulin secretion.",
    class: "Proglucagon-derived peptide (~30–31 aa)",
    source: "Intestinal L-cells (and some CNS neurons)",
    receptor: "GLP-1 receptor (GLP-1R), a class B GPCR",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Released from gut L-cells in response to nutrients, GLP-1 binds GLP-1R on pancreatic beta cells to amplify glucose-dependent insulin secretion. It also slows gastric emptying and signals satiety centrally. Native GLP-1 is degraded within minutes by DPP-4, which is why long-acting receptor agonists are engineered for protease resistance.",
    facts: [
      "GLP-1 has a stronger effect on insulin secretion at higher glucose concentrations.",
      "Co-agonism with GIP (and, in some candidates, glucagon) is an active design strategy aimed at additive metabolic effects.",
      {
        text: "DPP-4 removes the first two amino acids of active GLP-1, sharply reducing its ability to stimulate insulin release.",
        sources: [
          { label: "Holst, physiology review", url: "https://pubmed.ncbi.nlm.nih.gov/17928588/" },
        ],
      },
    ],
    questions: [
      "How does GLP-1 receptor agonism produce weight loss beyond glucose control?",
      "Why is DPP-4 resistance central to GLP-1 drug design?",
    ],
    mw: 3298,
    mwApprox: true,
    halfLife: "~1–2 min",
    halfLifeMin: 2,
  },
  {
    slug: "gip",
    pkNote: "Vilsbøll and colleagues separated intact GIP from GIP(3–42) after an intravenous bolus. The 17.5 and 20.5 minute means belong to the metabolite. The abstract gives no intact 5–7 minute range.",
    pkSources: [{ label: "Vilsbøll et al. (2006)", url: "https://pubmed.ncbi.nlm.nih.gov/16934887/" }],
    name: "Glucose-dependent insulinotropic polypeptide",
    abbr: "GIP",
    family: "incretins-metabolic",
    summary: "The second incretin, with distinct adipose and CNS biology.",
    class: "Incretin peptide (42 aa)",
    source: "Intestinal K-cells (duodenum/jejunum)",
    receptor: "GIP receptor (GIPR), a class B GPCR",
    receptorActions: { GIPR: "agonist" },
    mechanism:
      "GIP is secreted from K-cells after a meal and, like GLP-1, potentiates glucose-dependent insulin release. Beyond the islet it has actions on adipose tissue and the CNS that differ from GLP-1, which is why GIP/GLP-1 co-agonism is studied for effects neither achieves alone.",
    facts: [
      "GIP's adipose and central actions are an area of active investigation and debate.",
      {
        text: "Nauck and colleagues compared oral and intravenous glucose in six volunteers at matched blood glucose levels. The extra insulin response after oral glucose measures the combined incretin effect. The experiment did not isolate the contribution of GIP.",
        sources: [
          { label: "Nauck et al.", url: "https://pubmed.ncbi.nlm.nih.gov/3522621/" },
        ],
      },
      "Whether GIPR agonism or antagonism is metabolically preferable is not fully settled.",
    ],
    questions: [
      "Why is GIP/GLP-1 co-agonism studied rather than GLP-1 alone?",
      "What does the evidence say about GIP receptor agonism vs antagonism?",
    ],
    mw: 4984,
    mwApprox: true,
  },
  {
    slug: "glucagon",
    pkNote: "Laurenti and colleagues estimated 4 ± 1.1 minutes from the rise during infusion in 51 people without diabetes. The wider catalog interval is approximate.",
    pkSources: [{ label: "Laurenti et al. (2021)", url: "https://pubmed.ncbi.nlm.nih.gov/33135460/" }],
    name: "Glucagon",
    family: "incretins-metabolic",
    summary: "The counter-regulatory hormone that raises blood glucose.",
    class: "Proglucagon-derived peptide (29 aa)",
    source: "Pancreatic islet alpha cells",
    receptor: "Glucagon receptor (GCGR), a class B GPCR",
    receptorActions: { GCGR: "agonist" },
    mechanism:
      "Glucagon opposes insulin: in fasting or hypoglycemia it drives hepatic glycogenolysis and gluconeogenesis to raise blood glucose. It also increases energy expenditure, which is why glucagon agonism is explored as a component of triple co-agonists.",
    facts: [
      "Glucagon and GLP-1 are both cleaved from the same proglucagon precursor, tissue-specifically.",
      "Its energy-expenditure effect is the rationale for including controlled glucagon agonism in some metabolic candidates.",
      {
        text: "Glucagon promotes both glycogen breakdown and the production of new glucose in the liver.",
        sources: [
          { label: "Glucose metabolism review", url: "https://pubmed.ncbi.nlm.nih.gov/12626323/" },
        ],
      },
    ],
    questions: [
      "Why include glucagon agonism in a triple incretin co-agonist?",
      "How is proglucagon processed differently in the gut vs the pancreas?",
    ],
    mw: 3483,
  },
  {
    slug: "amylin",
    pkNote: "The 13-minute figure is a catalog estimate. Bretherton-Watt and colleagues calculated 11.8 minutes in seven healthy volunteers given synthetic amidated human amylin.",
    pkSources: [{ label: "Bretherton-Watt et al., infusion study (1990)", url: "https://pubmed.ncbi.nlm.nih.gov/2328845/" }],
    name: "Amylin",
    abbr: "IAPP",
    family: "incretins-metabolic",
    summary: "Co-secreted with insulin; the satiety and gastric-emptying partner.",
    class: "Islet amyloid polypeptide (37 aa)",
    source: "Pancreatic islet beta cells (with insulin)",
    receptor: "Amylin receptors (calcitonin receptor + RAMP complexes)",
    receptorActions: { AMY: "agonist", AMY3: "cellActivation", CALCR: "cellActivation" },
    mechanism:
      "Amylin is released alongside insulin and complements it: it slows gastric emptying, suppresses inappropriate glucagon secretion, and promotes satiety. Together with insulin it shapes the post-meal glucose excursion.",
    facts: [
      {
        text: "In 1987, Cooper and colleagues reported a 37-residue peptide isolated from amyloid deposits in human pancreatic islets.",
        sources: [
          { label: "Islet amyloid isolation", url: "https://doi.org/10.1073/pnas.84.23.8628" },
        ],
      },
      {
        text: "A physiology review describes the role of beta-cell amylin in gastric emptying and control of food intake.",
        sources: [
          { label: "Amylin review", url: "https://pubmed.ncbi.nlm.nih.gov/26071095/" },
        ],
      },
      "The sequence of the drug pramlintide differs from human amylin at three positions.",
    ],
    questions: [
      "What does amylin add to insulin in post-meal glucose control?",
      "Why is amylin co-agonism studied alongside GLP-1 pathways?",
    ],
    mw: 3903,
    halfLife: "~12 min",
    halfLifeMin: 12,
  },
  {
    slug: "insulin",
    pkNote: "Silvers and colleagues resolved three phases after intravenous radioiodinated insulin. Those tracer curves do not establish one 4–6 minute interval or the duration of injected insulin products.",
    pkSources: [{ label: "Silvers et al. (1969)", url: "https://pubmed.ncbi.nlm.nih.gov/5796358/" }],
    name: "Insulin",
    family: "incretins-metabolic",
    summary: "A pancreatic hormone that promotes glucose uptake in muscle and fat.",
    class: "Two-chain peptide hormone (51 aa, A+B chains)",
    source: "Pancreatic islet beta cells",
    receptor: "Insulin receptor (a receptor tyrosine kinase)",
    receptorActions: { INSR: "agonist" },
    mechanism:
      "Secreted in response to rising glucose, insulin binds its receptor tyrosine kinase to drive glucose uptake in muscle and fat (via GLUT4) and storage as glycogen and lipid. It is the dominant anabolic signal of the fed state.",
    facts: [
      "Insulin's receptor is a tyrosine kinase, unlike the GPCRs used by most peptide hormones here.",
      "The incretins act upstream — they amplify glucose-stimulated insulin secretion rather than replacing insulin.",
      {
        text: "Leonard Thompson received insulin in Toronto in January 1922.",
        sources: [
          { label: "Wellington, historical account", url: "https://pubmed.ncbi.nlm.nih.gov/33261522/" },
        ],
      },
    ],
    questions: [
      "How does insulin signaling differ mechanistically from GPCR-based hormones?",
      "How do incretins amplify glucose-stimulated insulin secretion?",
    ],
    mw: 5808,
  },

  // ── Incretin analogs & therapeutics ─────────────────────────────────────
  {
    slug: "semaglutide",
    name: "Semaglutide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "glp-1",
    summary: "A long-acting GLP-1 receptor agonist engineered for once-weekly dosing.",
    class: "GLP-1 receptor agonist (acylated peptide, 31 aa)",
    source: "Synthetic analog of human GLP-1",
    receptor: "GLP-1 receptor (GLP-1R)",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Semaglutide activates the GLP-1 receptor, as native GLP-1 does. Two amino acid substitutions and a C18 fatty diacid side chain distinguish the analog. Resistance to DPP-4 and binding to albumin prolong its circulation.",
    facts: [
      {
        text: "The Ozempic label describes GLP-1 receptor activation, DPP-4 resistance and albumin binding.",
        sources: [
          { label: "Ozempic §§12.1–12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27f15fac-7d98-4114-a2ec-92494a91da98" },
        ],
      },
      "Approved for type 2 diabetes (Ozempic, 2017; oral Rybelsus, 2019) and chronic weight management (Wegovy, 2021).",
      {
        text: "STEP 1 reported mean weight change of −14.9% with semaglutide and −2.4% with placebo at 68 weeks.",
        sources: [
          { label: "STEP 1", url: "https://pubmed.ncbi.nlm.nih.gov/33567185/" },
        ],
      },
      {
        text: "In SELECT, cardiovascular death, nonfatal myocardial infarction or nonfatal stroke occurred in 6.5% with semaglutide and 8.0% with placebo. Participants had established cardiovascular disease and overweight or obesity without diabetes.",
        sources: [
          { label: "SELECT", url: "https://pubmed.ncbi.nlm.nih.gov/37952131/" },
        ],
      },
    ],
    questions: [
      "How does semaglutide's acylation extend its half-life versus native GLP-1?",
      "What does the clinical trial evidence show for semaglutide in weight management?",
    ],
    narrative: [
      "Native GLP-1 and semaglutide share a receptor. Their time in circulation differs by orders of magnitude. Native GLP-1 lasts about two minutes, semaglutide about a week.",
      "A substitution at position 8 protects against cleavage by DPP-4. A fatty diacid attached through a spacer at Lys26 promotes binding to albumin.",
      "STEP 1 measured weight change over 68 weeks. SELECT followed people with established cardiovascular disease and counted events including heart attack and stroke. The event counts alone cannot tell us how much of the difference came from weight loss.",
    ],
    mw: 4113.6,
    halfLife: "~7 days (~165 h)",
    halfLifeMin: 9900,
    pkNote: "The Ozempic label reports about one week in humans. The 46.1 hours in Lau’s discovery paper came from intravenous administration in mini-pigs.",
    pkSources: [
      { label: "Ozempic §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=27f15fac-7d98-4114-a2ec-92494a91da98" },
      { label: "Lau et al., discovery paper, J Med Chem 2015", url: "https://pubmed.ncbi.nlm.nih.gov/26308095/" },
    ],
  },
  {
    slug: "tirzepatide",
    name: "Tirzepatide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "gip",
    summary: "A dual GIP and GLP-1 receptor agonist — the first of the co-agonists.",
    class: "Dual GIP/GLP-1 receptor agonist (39 aa, acylated)",
    source: "Synthetic; engineered on a GIP backbone",
    receptor: "GIP receptor + GLP-1 receptor",
    receptorActions: { GLP1R: "agonist", GIPR: "agonist" },
    mechanism:
      "Tirzepatide activates both the GIP and GLP-1 receptors from a single GIP-based, acylated peptide, with a half-life of about five days. Engaging two incretin pathways at once is studied for metabolic effects beyond either alone — the rationale behind incretin co-agonism.",
    facts: [
      {
        text: "In 2018 Lilly researchers reported on LY3298176, the GIP-based peptide later named tirzepatide.",
        sources: [{ label: "Coskun et al., development paper, 2018", url: "https://pubmed.ncbi.nlm.nih.gov/30473097/" }],
      },
      {
        text: "Blocking GIP receptors in isolated human pancreatic islets reduced the insulin response to tirzepatide. The experiment measured secretion from cells.",
        sources: [{ label: "El et al., Nature Metabolism, 2023", url: "https://pubmed.ncbi.nlm.nih.gov/37277609/" }],
      },
      {
        text: "SURMOUNT-1 reported mean weight change of −20.9% with tirzepatide 15 mg and −3.1% with placebo at 72 weeks.",
        sources: [
          { label: "SURMOUNT-1", url: "https://pubmed.ncbi.nlm.nih.gov/35658024/" },
        ],
      },
      {
        text: "In SURMOUNT-5, adults with obesity without diabetes lost a mean 20.2% with tirzepatide and 13.7% with semaglutide over 72 weeks. The trial compared whole drugs.",
        sources: [
          { label: "SURMOUNT-5", url: "https://doi.org/10.1056/NEJMoa2416394" },
        ],
      },
    ],
    questions: [
      "Why does dual GIP/GLP-1 agonism differ from a GLP-1 agonist alone?",
      "What does the evidence show for tirzepatide versus single-incretin agonists?",
    ],
    narrative: [
      "Tirzepatide activates both GIP and GLP-1 receptors. Semaglutide activates GLP-1 receptors. How much does that difference explain about weight change?",
      "The two molecules also differ in backbone, exposure and the doses tested. Tirzepatide uses a GIP-based sequence and binds albumin through a fatty side chain.",
      "SURMOUNT-5 randomized participants to the two drugs. To isolate the contribution of GIP receptor activation, a comparison would also have to hold the other differences constant.",
    ],
    mw: 4813.5,
    halfLife: "~5 days (~120 h)",
    halfLifeMin: 7200,
    pkSources: [{ label: "Mounjaro prescribing information §12.3, 2022", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2022/215866s000lbl.pdf" }],
  },
  {
    slug: "liraglutide",
    pkNote: "The Victoza label reports an elimination half-life of about 13 hours after a single subcutaneous dose.",
    pkSources: [{ label: "Victoza prescribing information §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5a9ef4ea-c76a-4d34-a604-27c5b505f5a4" }],
    name: "Liraglutide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "glp-1",
    summary: "A once-daily GLP-1 receptor agonist; an earlier acylated analog.",
    class: "GLP-1 receptor agonist (acylated, 31 aa)",
    source: "Synthetic analog of human GLP-1",
    receptor: "GLP-1 receptor (GLP-1R)",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Liraglutide is a GLP-1 analog with a C16 fatty-acid acylation that promotes albumin binding and self-association, giving a ~13-hour half-life suited to once-daily dosing. It signals through the same GLP-1R cascade as native GLP-1.",
    facts: [
      "About 97% sequence identity to native GLP-1, with one substitution and a fatty-acid chain.",
      {
        text: "In LEADER, the combined cardiovascular endpoint occurred in 608 of 4,668 participants taking liraglutide (13.0%) and 694 of 4,672 taking placebo (14.9%).",
        sources: [
          { label: "Marso et al., LEADER", url: "https://pubmed.ncbi.nlm.nih.gov/27295427/" },
        ],
      },
      {
        text: "Novo Nordisk’s SCALE Kids trial enrolled 82 children with obesity. Among the 75 with week 56 measurements, mean BMI fell 6.7% with liraglutide (52 children) and rose 2.1% with placebo (23 children).",
        sources: [
          { label: "SCALE Kids registry results, November 2026", url: "https://clinicaltrials.gov/study/NCT04775082?tab=results" },
        ],
      },
      "Approved for type 2 diabetes and weight management.",
    ],
    narrative: [
      "Liraglutide differs from human GLP-1 at one amino acid position. A fatty acid attached to a lysine residue promotes self-association at the injection site and binding to albumin in circulation.",
      "In LEADER, investigators added liraglutide or placebo to standard care. They recorded the time to the first cardiovascular death, nonfatal heart attack or nonfatal stroke.",
      "The trial counted those events together. The result applies to that combined outcome in people with type 2 diabetes at high cardiovascular risk.",
    ],
    questions: [
      "How does liraglutide's half-life compare to native GLP-1 and to weekly analogs?",
    ],
    mw: 3751.2,
    halfLife: "~13 h",
    halfLifeMin: 780,
  },
  {
    slug: "exenatide",
    pkNote: "The Byetta label reports a mean terminal half-life of 2.4 hours in humans. The weekly extended-release formulation has a different absorption profile.",
    pkSources: [{ label: "Byetta prescribing information §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53d03c03-ebf7-418d-88a8-533eabd2ee4f" }],
    name: "Exenatide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "glp-1",
    summary: "The synthetic form of exendin-4, a GLP-1 receptor agonist first isolated from Gila monster venom.",
    class: "GLP-1 receptor agonist (exendin-4, 39 aa)",
    source: "Synthetic exendin-4; originally from Gila monster venom",
    receptor: "GLP-1 receptor (GLP-1R)",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Exenatide activates the GLP-1 receptor and increases glucose-dependent insulin secretion. Its sequence differs from human GLP-1 at the second residue, where glycine makes exendin-4 resistant to cleavage by DPP-4.",
    facts: [
      {
        text: "Eng and colleagues isolated the 39-residue exendin-4 from the venom of Heloderma suspectum in 1992.",
        sources: [
          { label: "Isolation paper", url: "https://pubmed.ncbi.nlm.nih.gov/1313797/" },
        ],
      },
      {
        text: "A comparison of GLP-1 and exendin-4 describes how their susceptibility to DPP-4 differs.",
        sources: [
          { label: "Peptide comparison", url: "https://pubmed.ncbi.nlm.nih.gov/12832104/" },
        ],
      },
      {
        text: "The Byetta prescribing information reports a mean terminal half-life of 2.4 hours for immediate-release exenatide.",
        sources: [
          { label: "Byetta §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=53d03c03-ebf7-418d-88a8-533eabd2ee4f" },
        ],
      },
    ],
    narrative: [
      "In 1992, John Eng and colleagues isolated a 39-residue peptide from Gila monster venom. They called it exendin-4.",
      "The second residue matters. Native GLP-1 has alanine at that position and DPP-4 readily cleaves it. Exendin-4 has glycine there and resists that cleavage.",
      "The drug exenatide reproduces the exendin-4 sequence. Its time in circulation also depends on the formulation. The immediate-release injection and the extended-release product have different concentration profiles.",
    ],
    questions: [
      "Why is exendin-4 resistant to DPP-4 when native GLP-1 is not?",
    ],
    mw: 4186.6,
    halfLife: "~2.4 h (immediate-release)",
    halfLifeMin: 144,
  },
  {
    slug: "retatrutide",
    name: "Retatrutide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "glp-1",
    summary:
      "An investigational GIP/GLP-1/glucagon triple receptor agonist — one weekly peptide, three receptor arms.",
    class:
      "GIP/GLP-1/glucagon triple agonist (39-residue acylated peptide, LY3437943)",
    source: "Synthetic; engineered tri-agonist (Eli Lilly)",
    receptor: "GIP + GLP-1 + glucagon receptors",
    receptorActions: { GLP1R: "agonist", GIPR: "agonist", GCGR: "agonist" },
    mechanism:
      "Retatrutide activates GIP, GLP-1 and glucagon receptors. The developing group studied food intake and energy expenditure in animals. In the human trials, participants received the intact peptide.",
    facts: [
      "LY3437943 is the development code for retatrutide. The nickname GLP-3 refers to its three receptor targets.",
      "The molecule is a 39-residue peptide carrying Aib substitutions for protease resistance, an α-methyl-leucine, and a C20 fatty diacid conjugated at Lys17 through a γ-glutamate/OEG linker — the albumin tether that stretches the half-life to roughly six days for once-weekly dosing (Coskun et al., Cell Metabolism 2022).",
      {
        text: "Coskun and colleagues tested receptor activation in cells and examined the contribution of glucagon signaling to energy expenditure in animals.",
        sources: [
          { label: "Discovery study", url: "https://pubmed.ncbi.nlm.nih.gov/35985340/" },
        ],
      },
      {
        text: "In the phase 2 obesity trial, mean weight change at week 48 was −24.2% at 12 mg and −2.1% with placebo. Gastrointestinal adverse events increased with dose.",
        sources: [
          { label: "Phase 2 obesity trial", url: "https://pubmed.ncbi.nlm.nih.gov/37366315/" },
        ],
      },
      {
        text: "In TRIUMPH-1, 2,339 participants underwent randomization. Mean weight fell 25.0% with 12 mg versus 3.9% with placebo at 80 weeks in the treatment-regimen analysis.",
        sources: [
          { label: "TRIUMPH-1", url: "https://pubmed.ncbi.nlm.nih.gov/42814954/" },
        ],
      },
      {
        text: "In the 98-person phase 2 liver substudy, mean relative liver fat change at week 24 was −82.4% with 12 mg versus +0.3% with placebo.",
        sources: [
          { label: "MASLD substudy", url: "https://pubmed.ncbi.nlm.nih.gov/38858523/" },
        ],
      },
      {
        text: "TRIUMPH-2 studied adults with obesity and type 2 diabetes. In Lilly’s separate trial of 445 adults with overweight or obesity and knee osteoarthritis, participants rated pain on a 0–10 scale. At week 68, the modeled mean reduction was 4.48 points with 9 mg, 4.41 with 12 mg and 2.43 with placebo.",
        sources: [
          { label: "TRIUMPH-2", url: "https://pubmed.ncbi.nlm.nih.gov/42810372/" },
          { label: "Knee pain registry results, December 2026", url: "https://clinicaltrials.gov/study/NCT05931367?tab=results" },
          { label: "Knee osteoarthritis trial", url: "https://pubmed.ncbi.nlm.nih.gov/43001755/" },
        ],
      },
      {
        text: "On October 28, 2026, Lilly reported the 80-week TRANSCEND-T2D-2 efficacy estimand for adults with type 2 diabetes. A1C, the primary endpoint, fell 2.2 percentage points with retatrutide 12 mg versus 1.8 with semaglutide 2 mg. Mean weight fell 20.9% versus 9.4%.",
        sources: [
          { label: "Lilly sponsor release", url: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-delivered-greater-a1c-reduction-and-more" },
          { label: "Trial protocol", url: "https://clinicaltrials.gov/study/NCT06260722" },
        ],
      },
      {
        text: "On December 7, 2026, Lilly reported the 80-week TRIUMPH-5 efficacy estimand for 863 adults with class 2 or 3 obesity. Mean weight fell 25.7% with retatrutide versus 20.3% with tirzepatide. Discontinuation for adverse events was 7.9% versus 3.9%. Dysesthesia was 9.1% versus 2.6%.",
        sources: [
          { label: "Lilly sponsor release", url: "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs" },
          { label: "Trial protocol", url: "https://clinicaltrials.gov/study/NCT06662383" },
        ],
      },
      "The placebo comparison in TRIUMPH-1 leaves the contribution of each receptor unresolved. TRIUMPH-5 compared two whole drugs. Retatrutide remains investigational.",
    ],
    narrative: [
      "Four results often appear side by side for retatrutide. They come from different populations and answer different questions.",
      "The liver substudy measured the relative change in liver fat at 24 weeks. A fall of 82.4% in that measure says nothing directly about the proportion of people whose fibrosis improved.",
      "For body weight, check the comparator. TRIUMPH-1 used placebo. TRANSCEND-T2D-2 compared retatrutide with semaglutide in adults with type 2 diabetes. TRIUMPH-5 compared retatrutide with tirzepatide in adults with obesity. The figures for both head-to-head trials come from Lilly’s announcements.",
    ],
    questions: [
      "What does adding glucagon agonism contribute in a tri-agonist?",
      "How is retatrutide engineered to be dosed once weekly?",
      "What is the current clinical trial status of retatrutide?",
    ],
    halfLife: "~6 days",
    halfLifeMin: 8640,
    pkNote: "The early study followed body weight through day 43 after one injection. Duration of weight change and elimination half-life measure different things.",
    pkSources: [{ label: "Coskun et al., single-dose study, 2022", url: "https://pubmed.ncbi.nlm.nih.gov/35985340/" }],
    mw: 4900,
    mwApprox: true,
  },
  {
    slug: "survodutide",
    name: "Survodutide",
    abbr: "BI 456906",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "glp-1",
    summary:
      "An investigational dual glucagon and GLP-1 receptor agonist studied in obesity and metabolic liver disease.",
    class: "Glucagon/GLP-1 dual receptor agonist (acylated peptide)",
    source: "Synthetic; engineered dual agonist (Boehringer Ingelheim / Zealand Pharma)",
    receptor: "Glucagon receptor (GCGR) + GLP-1 receptor",
    receptorActions: { GCGR: "agonist", GLP1R: "agonist" },
    mechanism:
      "Survodutide activated the glucagon and GLP-1 receptors in cell assays. The human trials tested the whole peptide. They measured changes in weight and liver histology in separate populations.",
    facts: [
      {
        text: "The developing group tested glucagon and GLP-1 receptor activation in preclinical models.",
        sources: [
          { label: "BI 456906 pharmacology", url: "https://pubmed.ncbi.nlm.nih.gov/36356832/" },
        ],
      },
      "Developed by Boehringer Ingelheim with Zealand Pharma as a once-weekly subcutaneous injection; investigational and not approved for any use.",
      {
        text: "At week 46, le Roux and colleagues reported mean weight loss of 14.9% at the planned 4.8 mg dose versus 2.8% with placebo. The roughly 19% estimate uses actual treatment received.",
        sources: [
          { label: "Phase 2 obesity trial", url: "https://pubmed.ncbi.nlm.nih.gov/38330987/" },
        ],
      },
      {
        text: "At week 48, Sanyal and colleagues found MASH improvement without worsening fibrosis in 47%, 62% and 43% of the 2.4, 4.8 and 6.0 mg groups, respectively, versus 14% on placebo.",
        sources: [
          { label: "Phase 2 MASH trial", url: "https://pubmed.ncbi.nlm.nih.gov/38847460/" },
        ],
      },
    ],
    narrative: [
      "The two phase 2 trials used different measures of success. One followed body weight for 46 weeks. The other asked pathologists to assess liver biopsies at 48 weeks.",
      "The obesity trial grouped participants by planned dose for its primary analysis. The larger figure of about 19% comes from grouping by treatment actually received in that same trial.",
      "In the liver trial, a biopsy showing improvement in steatohepatitis counted only if fibrosis had not worsened. That endpoint allowed fibrosis to stay the same.",
    ],
    questions: [
      "How does survodutide's GLP-1/glucagon pairing differ from tirzepatide's GLP-1/GIP?",
      "Why does adding glucagon-receptor agonism target the liver and energy expenditure?",
      "What is survodutide's clinical trial status in obesity and MASH?",
    ],
    pkNote: "The phase 2 protocol used weekly injections. That interval alone does not establish a circulating half-life.",
    mw: 4800,
    mwApprox: true,
  },
  {
    slug: "brenipatide",
    name: "Brenipatide",
    abbr: "LY3537031",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "glp-1",
    summary:
      "An investigational GIP and GLP-1 receptor agonist in trials for alcohol use disorder and major depressive disorder.",
    class: "GIP/GLP-1 dual agonist (acylated peptide)",
    source: "Synthetic; engineered long-acting dual agonist (Eli Lilly)",
    receptor: "GIP + GLP-1 receptors",
    receptorActions: { GLP1R: "agonist", GIPR: "agonist" },
    mechanism:
      "Brenipatide activates GIP and GLP-1 receptors. One hypothesis is that incretin signaling influences dopamine pathways involved in reward. The phase 1 pharmacokinetic study did not establish that mechanism in people.",
    facts: [
      {
        text: "Lilly’s phase 1 poster describes multiple ascending doses in study NCT06606106. It reports pharmacokinetics and weight change.",
        sources: [
          { label: "Goldsmith et al., poster P-175", url: "https://assets.ctfassets.net/mpejy6umgthp/1DBu0eLHcS9NjjpujOaamF/f0d57d38b14a73d659c3504020088e79/Brenipatide_a_GIP_GLP-1_Receptor_Agonist_DV-041369-MDD.pdf" },
        ],
      },
      {
        text: "Two phase 3 RENEW studies evaluate brenipatide in alcohol use disorder.",
        sources: [
          { label: "RENEW-ALC-1", url: "https://clinicaltrials.gov/study/NCT07219966" },
          { label: "RENEW-ALC-2", url: "https://clinicaltrials.gov/study/NCT07219953" },
        ],
      },
      {
        text: "Two other phase 3 protocols study adjunctive treatment for major depressive disorder.",
        sources: [
          { label: "RENEW-MDD-1", url: "https://clinicaltrials.gov/study/NCT07412756" },
          { label: "RENEW-MDD-2", url: "https://clinicaltrials.gov/study/NCT07775300" },
        ],
      },
      {
        text: "A separate phase 2 protocol compares brenipatide with placebo in adults with uncontrolled moderate to severe asthma.",
        sources: [
          { label: "Asthma protocol", url: "https://clinicaltrials.gov/study/NCT07219173" },
        ],
      },
      "Developed by Eli Lilly and investigational — not approved for any use.",
    ],
    narrative: [
      "In the phase 1 study, the investigators measured plasma concentrations after repeated injections. They also tracked body weight as an indicator of incretin activity.",
      "An effect on weight would leave the clinical questions in RENEW open. The alcohol studies and the depression studies each have their own endpoints.",
    ],
    questions: [
      "How does brenipatide's dual GIP/GLP-1 agonism differ from tirzepatide's beyond dosing interval?",
      "What is the rationale for studying an incretin agonist in addiction and mood disorders?",
    ],
    halfLife: "9.08–12.5 days (phase 1 sponsor poster)",
    pkNote: "Lilly’s 2026 phase 1 poster reports mean half-lives ranging from 9.08 to 12.5 days after repeated weekly doses.",
    pkSources: [
      { label: "Sponsor poster P-175", url: "https://assets.ctfassets.net/mpejy6umgthp/1DBu0eLHcS9NjjpujOaamF/f0d57d38b14a73d659c3504020088e79/Brenipatide_a_GIP_GLP-1_Receptor_Agonist_DV-041369-MDD.pdf" },
    ],
    mw: 4900,
    mwApprox: true,
  },
  {
    slug: "pramlintide",
    name: "Pramlintide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "amylin",
    summary: "A 37-residue amylin analog with three proline substitutions.",
    class: "Amylin analog (synthetic 37 aa peptide)",
    source: "Synthetic analog of human amylin",
    receptor: "Amylin receptors (calcitonin receptor + RAMP)",
    receptorActions: { AMY: "agonist", AMY3: "cellActivation", CALCR: "cellActivation", AMY1: "cellActivation" },
    mechanism:
      "Pramlintide acts at amylin receptors. The Symlin label describes slower gastric emptying, reduced post-meal glucagon secretion and increased satiety. Its approved use is alongside mealtime insulin.",
    facts: [
      {
        text: "The Symlin prescribing information identifies proline at positions 25, 28 and 29 in place of alanine, serine and serine in human amylin.",
        sources: [
          { label: "Symlin §11", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff" },
        ],
      },
      {
        text: "The US indication covers people with type 1 or type 2 diabetes using mealtime insulin who have not achieved the desired glucose control despite optimal insulin therapy.",
        sources: [
          { label: "Symlin §1", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff" },
        ],
      },
      "The three substitutions change the peptide’s tendency to aggregate in solution.",
    ],
    narrative: [
      "Pancreatic beta cells release amylin with insulin. The two peptides play different roles in the response to a meal.",
      "In pramlintide, proline replaces one alanine and two serines. The sequence changes help stabilize the analog in solution.",
      "The clinical trials assessed pramlintide alongside insulin. That distinction matters when interpreting changes in glucose after meals.",
    ],
    questions: [
      "How do pramlintide's proline substitutions prevent the aggregation seen with native human amylin?",
      "What does pramlintide add when paired with mealtime insulin?",
    ],
    mw: 3949.4,
    halfLife: "~48 min (healthy participants)",
    pkNote: "The Symlin label reports an approximate half-life of 48 minutes in healthy individuals.",
    pkSources: [
      { label: "Symlin §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff" },
    ],
    halfLifeMin: 48,
  },
  {
    slug: "cagrilintide",
    name: "Cagrilintide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "amylin",
    summary: "A long-acting amylin analog studied alone and in combination with semaglutide.",
    class: "Long-acting amylin analog (acylated peptide)",
    source: "Synthetic; engineered long-acting amylin analog",
    receptor: "Amylin receptors (calcitonin receptor + RAMP)",
    receptorActions: { AMY: "agonist", AMY1: "agonist", AMY2: "agonist", AMY3: "agonist", CALCR: "agonist" },
    mechanism:
      "Cagrilintide activates amylin receptors, which pair the calcitonin receptor with an accessory protein. It also activates the calcitonin receptor alone. Researchers have studied its effects on body weight with and without semaglutide.",
    facts: [
      {
        text: "Structural studies examine how cagrilintide binds amylin receptors and the calcitonin receptor.",
        sources: [
          { label: "Receptor study", url: "https://pubmed.ncbi.nlm.nih.gov/40204768/" },
        ],
      },
      {
        text: "In the 26-week phase 2 study, mean weight loss across cagrilintide dose groups was 6.0–10.8% versus 3.0% with placebo under the trial-product estimand.",
        sources: [
          { label: "Monotherapy trial", url: "https://pubmed.ncbi.nlm.nih.gov/34798060/" },
        ],
      },
      {
        text: "In that trial, 20–47% of participants across the cagrilintide groups reported nausea, compared with 18% on placebo.",
        sources: [
          { label: "Phase 2 safety results", url: "https://pubmed.ncbi.nlm.nih.gov/34798060/" },
        ],
      },
      {
        text: "At week 68 in REDEFINE 1, mean weight fell 20.4% with cagrilintide plus semaglutide versus 3.0% with placebo.",
        sources: [
          { label: "Combination trial", url: "https://pubmed.ncbi.nlm.nih.gov/40544433/" },
        ],
      },
    ],
    narrative: [
      "The phase 2 trial measured weight change with cagrilintide alone over 26 weeks. Its groups received different doses, so a range of mean changes appears in the report.",
      "REDEFINE 1 followed participants for 68 weeks. Its largest group received cagrilintide together with semaglutide. That group accounts for the widely quoted 20.4% mean reduction.",
      "Check which arm supplied the number before attributing it to cagrilintide. In REDEFINE 1, 302 participants were assigned to cagrilintide alone and 2,108 to the combination.",
    ],
    questions: [
      "Why is amylin agonism combined with GLP-1 agonism in CagriSema?",
      "What does the phase 2 evidence show for cagrilintide in weight management?",
    ],
    mw: 4408.9,
    halfLife: "~7 days (159-195 h)",
    halfLifeMin: 10080,
    pkNote: "Enebo and colleagues measured the 159–195 hour range during coadministration with semaglutide. The curve uses seven days as an approximation.",
    pkSources: [{ label: "Phase 1b pharmacokinetic study, Lancet 2021", url: "https://pubmed.ncbi.nlm.nih.gov/33894838/" }],
  },
  {
    slug: "eloralintide",
    name: "Eloralintide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "amylin",
    summary: "A long-acting amylin receptor agonist studied alone and in combination with tirzepatide.",
    class: "Selective long-acting amylin analog (acylated 37 aa peptide)",
    source: "Synthetic; engineered amylin analog (Eli Lilly, LY3841136)",
    receptor: "Amylin receptors (calcitonin receptor + RAMP), AMY1-selective",
    receptorActions: { AMY: "agonist", AMY1: "agonist", CALCR: "agonist", GLP1R: "unknown", AMY3: "cellActivation" },
    mechanism:
      "Eloralintide is a 37-residue amylin analog. In cell assays it activated human AMY1 more strongly than the calcitonin receptor alone. Those assays leave its activity at GLP-1R unresolved.",
    facts: [
      {
        text: "The developing group compared activation at AMY1 and the calcitonin receptor in cell assays.",
        sources: [
          { label: "Receptor study", url: "https://pubmed.ncbi.nlm.nih.gov/41109426/" },
        ],
      },
      {
        text: "In the Lilly-funded phase 2 monotherapy trial of 263 adults, mean weight fell about 20% with 9 mg and 0.4% with placebo at 48 weeks under the efficacy estimand.",
        sources: [
          { label: "Monotherapy trial", url: "https://pubmed.ncbi.nlm.nih.gov/41207310/" },
        ],
      },
      {
        text: "At EASD on September 30, 2026, Lilly reported 48-week mean weight loss of 23.3% with eloralintide 9 mg plus tirzepatide 15 mg versus 14.8% with tirzepatide 15 mg alone in adults with obesity and type 2 diabetes.",
        sources: [
          { label: "Lilly sponsor disclosure", url: "https://investor.lilly.com/news-releases/news-release-details/lillys-eloratzp-combination-eloralintide-and-tirzepatide" },
          { label: "Phase 2b protocol", url: "https://clinicaltrials.gov/study/NCT06603571" },
        ],
      },
      "Investigational — phase 3 trials are under way; not approved.",
    ],
    narrative: [
      "The AMY1 receptor pairs a calcitonin receptor with an accessory protein called RAMP1. Testing the receptor with and without that protein lets researchers measure selectivity.",
      "The published monotherapy trial compared eloralintide with placebo. It cannot establish a tolerability advantage over GLP-1 drugs.",
      "The separate combination trial enrolled adults with obesity and type 2 diabetes. Lilly reported its results at EASD. The phase 3 AMPLIFY-1 registry describes a later study of a co-formulation.",
    ],
    questions: [
      "Why does eloralintide's selectivity for the amylin receptor over the calcitonin receptor matter?",
      "What did the 48-week phase 2 trial of eloralintide show for weight loss and tolerability?",
      "How does eloralintide combined with tirzepatide (EloraTZP) compare with tirzepatide alone?",
    ],
    mw: 4526,
    halfLife: "~13–15 days (310–366 h)",
    pkNote: "In their single-dose phase 1 study, Briere and colleagues reported geometric mean terminal half-lives of 310–366 hours (about 13–15 days) across the 0.4–12 mg groups. At 0.04 and 0.12 mg, follow-up was too short for reliable estimates.",
    pkSources: [{ label: "Briere et al., single-dose study, Table S11 (2025)", url: "https://pubmed.ncbi.nlm.nih.gov/41109426/" }],
    halfLifeMin: 20160,
  },
  {
    slug: "amycretin",
    name: "Amycretin",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "amylin",
    summary: "GLP-1 and amylin agonism combined in a single molecule, not a two-drug combination.",
    class: "Unimolecular GLP-1 + amylin receptor agonist (peptide)",
    source: "Synthetic; engineered unimolecular dual agonist",
    receptor: "GLP-1 receptor + amylin receptors",
    receptorActions: { GLP1R: "agonist", AMY: "agonist", CALCR: "agonist" },
    mechanism:
      "Amycretin activates GLP-1 and amylin receptors within one molecule. CagriSema combines two separate agents. Shared targets alone cannot establish equivalent clinical effects.",
    facts: [
      "Combines GLP-1 and amylin agonism in one molecule — the single-agent counterpart to the CagriSema combination.",
      {
        text: "The early studies examined oral and subcutaneous amycretin separately.",
        sources: [
          { label: "Phase 1", url: "https://pubmed.ncbi.nlm.nih.gov/40550229/" },
          { label: "Phase 1b/2a", url: "https://pubmed.ncbi.nlm.nih.gov/40550231/" },
        ],
      },
      {
        text: "The registry lists phase 3 AMAZE studies. A registered protocol establishes trial design and status.",
        sources: [
          { label: "NCT07668414", url: "https://clinicaltrials.gov/study/NCT07668414" },
          { label: "NCT07720271", url: "https://clinicaltrials.gov/study/NCT07720271" },
        ],
      },
    ],
    narrative: [
      "Amycretin links two receptor activities in one peptide. A change in exposure to that peptide affects both activities together.",
      "The oral and subcutaneous formulations entered separate early trials. Their routes and study populations matter when comparing the reported changes in weight.",
      "The phase 3 AMAZE registrations describe the next set of trials. Their protocols and the results of earlier experiments answer different questions.",
    ],
    questions: [
      "What is the rationale for combining GLP-1 and amylin agonism in a single molecule?",
      "How does amycretin's early clinical evidence look so far?",
    ],
    mw: 7900,
    mwApprox: true,
    pkNote: "The subcutaneous study used weekly dosing. An elimination estimate would need to specify the formulation and route.",
  },
  {
    slug: "maridebart-cafraglutide",
    pkNote: "In the first human trial, the developing group reported means of 14–24 days across assays for intact and total AMG 133 and summarized the half-life as about 21 days. Four weeks was the dosing interval.",
    pkSources: [{ label: "Véniant et al. (2024)", url: "https://pubmed.ncbi.nlm.nih.gov/38316982/" }],
    name: "Maridebart cafraglutide",
    abbr: "MariTide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "glp-1",
    summary: "An investigational conjugate that activates GLP-1 receptors and blocks GIP receptors.",
    class: "GLP-1 agonist–GIP-antagonist peptide–antibody conjugate",
    source: "Synthetic; anti-GIP-receptor antibody conjugated to GLP-1 peptides",
    receptor: "GLP-1 receptor (agonist) + GIP receptor (antagonist)",
    receptorActions: { GLP1R: "agonist", GIPR: "antagonist" },
    mechanism:
      "Maridebart cafraglutide links GLP-1 receptor agonist peptides to an antibody that blocks the GIP receptor. Tirzepatide activates the GIP receptor. Each drug combines two actions in a different molecule.",
    facts: [
      {
        text: "The developing group tested AMG 133 as an intact peptide–antibody conjugate.",
        sources: [
          { label: "AMG 133 study", url: "https://pubmed.ncbi.nlm.nih.gov/38316982/" },
        ],
      },
      {
        text: "In the 465-person obesity cohort of Amgen’s phase 2 trial, mean weight loss at week 52 ranged from 12.3% to 16.2% across active groups versus 2.5% with placebo under the treatment-policy estimand.",
        sources: [
          { label: "Phase 2 trial", url: "https://pubmed.ncbi.nlm.nih.gov/40549887/" },
        ],
      },
      {
        text: "The phase 3 MARITIME-1 study is testing weight management in adults without type 2 diabetes.",
        sources: [
          { label: "MARITIME-1", url: "https://clinicaltrials.gov/study/NCT06858839" },
        ],
      },
    ],
    narrative: [
      "The phase 2 trial enrolled two cohorts. One included people with obesity and the other included people with obesity and type 2 diabetes. The weight estimates below refer to the first cohort.",
      "The trial compared doses and schedules of the conjugate with placebo. Every active arm delivered both the antibody and its attached peptides.",
      "To measure what GIP receptor blockade adds, the comparison would have to hold GLP-1 activity and other treatment differences constant.",
    ],
    questions: [
      "How can GIP antagonism (maridebart) and GIP agonism (tirzepatide) both aid weight loss?",
      "What does the antibody-conjugate design contribute to maridebart's dosing interval?",
    ],
    mw: 150000,
    mwApprox: true,
    halfLife: "~21 days (monthly dosing)",
    halfLifeMin: 30240,
  },

  // ── Growth & repair ────────────────────────────────────────────────────
  {
    slug: "growth-hormone",
    pkNote: "Faria and colleagues suppressed further GH release in seven men. A single exponential fit gave 18.9 minutes. The wider catalog range is an estimate.",
    pkSources: [{ label: "Faria et al., endogenous GH (1989)", url: "https://pubmed.ncbi.nlm.nih.gov/2563734/" }],
    name: "Growth hormone",
    abbr: "GH",
    family: "growth-repair",
    summary: "The pulsatile pituitary driver of growth and metabolism.",
    class: "Single-chain protein hormone (191 aa)",
    source: "Anterior pituitary somatotrophs",
    receptor: "Growth hormone receptor (GHR, JAK2/STAT signaling)",
    receptorActions: { GHR: "agonist" },
    mechanism:
      "GH is released in pulses set by the balance of hypothalamic GHRH (stimulatory) and somatostatin (inhibitory). Much of its anabolic effect is indirect, mediated by IGF-1 produced in the liver, while it also exerts direct metabolic actions such as lipolysis.",
    facts: [
      {
        text: "Surya and colleagues compared continuous infusion with pulses of the same daily amount of GH over three days in nine adults with abdominal obesity.",
        sources: [
          { label: "GH delivery study", url: "https://pubmed.ncbi.nlm.nih.gov/19470622/" },
        ],
      },
      "Continuous infusion produced a larger rise in circulating IGF-1. Only the pulsatile regimen significantly increased the measured rate of fat breakdown.",
      "This short experiment measured metabolic responses. It leaves long-term growth and clinical outcomes open.",
    ],
    questions: [
      "How do GHRH and somatostatin together shape GH pulses?",
      "How does endogenous GH release differ from administering GH directly?",
    ],
    halfLife: "~18 min",
    halfLifeMin: 18,
  },
  {
    slug: "igf-1",
    pkNote: "Grahnén and colleagues estimated about 20 hours in healthy volunteers and six hours in growth hormone receptor deficiency after subcutaneous recombinant IGF-I. Neither estimate isolates the unbound and bound fractions above.",
    pkSources: [{ label: "Grahnén et al. (1993)", url: "https://pubmed.ncbi.nlm.nih.gov/8219484/" }],
    name: "Insulin-like growth factor 1",
    abbr: "IGF-1",
    family: "growth-repair",
    summary: "The hepatic mediator of growth hormone's anabolic effects.",
    class: "Single-chain growth factor (70 aa)",
    source: "Liver (GH-stimulated) and local tissues",
    receptor: "IGF-1 receptor (IGF-1R, a receptor tyrosine kinase)",
    receptorActions: { IGF1R: "agonist" },
    mechanism:
      "GH stimulates hepatic IGF-1, which carries out much of GH's tissue-growth effect and feeds back negatively on the pituitary and hypothalamus to restrain further GH release. IGF-1 circulates bound to IGF-binding proteins that modulate its availability.",
    facts: [
      {
        text: "The IGF-1 receptor belongs to the same family of receptor tyrosine kinases as the insulin receptor.",
        sources: [
          { label: "Insulin and IGF receptor review", url: "https://pubmed.ncbi.nlm.nih.gov/39930003/" },
        ],
      },
      "IGF-binding proteins are a key layer controlling how much IGF-1 is bioavailable.",
    ],
    questions: [
      "How does IGF-1 feedback regulate the somatotropic axis?",
      "What role do IGF-binding proteins play in IGF-1 availability?",
    ],
  },
  {
    slug: "igf-2",
    name: "Insulin-like growth factor 2",
    abbr: "IGF-2",
    family: "growth-repair",
    type: "endogenous",
    evidence: "Established",
    summary: "A growth factor involved in fetal development whose gene expression varies by tissue and promoter.",
    class: "Single-chain growth factor (67 aa)",
    source: "Liver and many tissues; highly expressed in fetal life",
    receptor: "IGF-1R and insulin receptor isoform A (IR-A); cleared by the IGF-2/M6P receptor",
    receptorActions: { IGF1R: "agonist", INSR_A: "agonist", IGF2R: "clearance" },
    mechanism:
      "IGF-2 promotes fetal growth through signaling that includes IGF-1R and insulin receptor isoform A. IGF2R binds IGF-2 and participates in its clearance. Which parental copy of IGF2 is expressed depends in part on the promoter in use.",
    facts: [
      {
        text: "In human fetal liver, IGF2 expression comes mainly from the imprinted P3 and P4 promoters. The P1 promoter supports expression from both parental copies in liver.",
        sources: [
          { label: "IGF2 regulation review", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9221339/" },
        ],
      },
      "IGF-2 also activates insulin receptor isoform A in cell experiments.",
      "The mannose-6-phosphate receptor IGF2R participates in clearance of IGF-2.",
    ],
    questions: [
      "Why is IGF-2 imprinted, and what happens when that imprinting is lost?",
      "How can a receptor regulate a hormone by degrading rather than signalling it?",
    ],
    mw: 7471,
    halfLife: "Short when unbound; extended in IGFBP/ALS ternary complexes",
  },
  {
    slug: "mgf",
    name: "Mechano growth factor",
    abbr: "MGF",
    family: "growth-repair",
    type: "research",
    evidence: "Preclinical",
    parent: "igf-1",
    summary: "MGF refers to an IGF-1 splice variant and, in some experiments, its isolated E-domain peptide.",
    class: "IGF-1 splice variant (IGF-1Ec); the research peptide is its C-terminal E-domain (~24 aa)",
    source: "Made locally in muscle after mechanical overload or damage",
    receptor: "IGF1R for full-length MGF. No established receptor for the isolated E-peptide.",
    receptorActions: { IGF1R: "inactive" },
    mechanism:
      "Alternative splicing produces the IGF-1Ec precursor. Its isolated E-peptide behaved differently from full-length MGF in a receptor activation assay. The distinction matters when interpreting work described simply as MGF.",
    facts: [
      {
        text: "Full-length MGF activated IGF1R in the kinase assay. The isolated human E-peptide showed no activity in the same assay.",
        sources: [
          { label: "Receptor assay", url: "https://pubmed.ncbi.nlm.nih.gov/26991004/" },
        ],
      },
      "This experiment leaves the existence of a separate E-peptide receptor unresolved.",
      "PEG-MGF is a chemically modified preparation. Human efficacy and clearance require separate evidence for each form.",
    ],
    questions: [
      "How does mechanical load reroute IGF-1 splicing toward MGF?",
      "What is the evidence that MGF's E-domain acts independently of the IGF-1 receptor?",
    ],
    pkNote: "The cited receptor assay provides no human half-life for the E-peptide or PEG-MGF.",
  },
  {
    slug: "igf-1-lr3",
    name: "Long R3 IGF-1",
    abbr: "IGF-1 LR3",
    family: "growth-repair",
    type: "analog",
    evidence: "Preclinical",
    parent: "igf-1",
    summary: "A modified IGF-1 used to study signaling in cultured cells.",
    class: "83-aa IGF-1 analog (Arg³ substitution + 13-aa N-terminal extension)",
    source: "Synthetic analog of IGF-1",
    receptor: "IGF-1 receptor (IGF-1R), a receptor tyrosine kinase",
    receptorActions: { IGF1R: "agonist" },
    mechanism:
      "LR3 has a 13-residue extension and an arginine substitution at position 3. It binds less readily to IGF-binding proteins. The cited epithelial cell experiment measured receptor phosphorylation after exposure to LR3.",
    facts: [
      {
        text: "In MCF-10A breast epithelial cells, LR3 stimulated IGF1R phosphorylation.",
        sources: [
          { label: "Cell signaling experiment", url: "https://pubmed.ncbi.nlm.nih.gov/19633297/" },
        ],
      },
      "Binding proteins affect the persistence of native IGF-1. Its circulating half-life cannot be assigned to LR3.",
      "des(1-3)IGF-1, which instead deletes the first three residues, is the sister analog built on the same idea of dodging the binding proteins.",
    ],
    questions: [
      "How do the R3 substitution and N-terminal extension reduce IGFBP binding?",
      "Why does escaping the binding proteins raise both potency and risk?",
    ],
    mw: 9111,
    mwApprox: true,
    pkNote: "The cited study measured signaling in cultured cells. It does not establish a human circulating half-life for LR3.",
  },
  {
    slug: "ghrh",
    pkNote: "Girard and colleagues distinguished distribution from elimination after intravenous GRF-44 in healthy volunteers. The harmonic means were 6.6 and 39 minutes. These are separate phases.",
    pkSources: [{ label: "Girard et al. (1987)", url: "https://pubmed.ncbi.nlm.nih.gov/3113974/" }],
    name: "Growth-hormone-releasing hormone",
    abbr: "GHRH",
    family: "growth-repair",
    summary: "The hypothalamic signal that tells the pituitary to release GH.",
    class: "Hypothalamic releasing peptide (44 aa)",
    source: "Hypothalamus (arcuate nucleus)",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "GHRH from the hypothalamus stimulates pituitary somatotrophs to synthesize and secrete GH, opposed by somatostatin. GHRH analogs are studied as a way to amplify endogenous, still-pulsatile GH rather than supplying GH exogenously.",
    facts: [
      "GHRH and the ghrelin/GHS-R pathway act on different receptors and are synergistic.",
      {
        text: "GHRH stimulates both synthesis and release of growth hormone in pituitary somatotrophs.",
        sources: [
          { label: "GHRH review", url: "https://pubmed.ncbi.nlm.nih.gov/2874984/" },
        ],
      },
      "Somatostatin opposition is essential to the pulsatile pattern.",
    ],
    questions: [
      "How do GHRH analogs differ from GHRPs in mechanism?",
      "Why does GHRH-driven GH release stay feedback-regulated?",
    ],
    mw: 5040,
  },
  {
    slug: "ghrelin",
    pkNote: "Tong and colleagues infused acyl ghrelin in 12 healthy subjects and distinguished acyl, des-acyl and total ghrelin. The abstract does not establish 30 minutes for the acyl form.",
    pkSources: [{ label: "Tong et al. (2013)", url: "https://pubmed.ncbi.nlm.nih.gov/23482590/" }],
    name: "Ghrelin",
    family: "growth-repair",
    summary: "A stomach-derived hormone involved in appetite and growth hormone release.",
    class: "Acylated peptide hormone (28 aa)",
    source: "Stomach (X/A-like cells)",
    receptor: "Growth hormone secretagogue receptor (GHS-R1a)",
    receptorActions: { GHSR: "agonist" },
    mechanism:
      "Acylated ghrelin activates the growth hormone secretagogue receptor GHS-R1a. This receptor participates in appetite signaling and stimulates pituitary growth hormone release through a pathway distinct from the GHRH receptor.",
    facts: [
      {
        text: "The original discovery group identified an acylated peptide in rat stomach that stimulated growth hormone release.",
        sources: [
          { label: "Kojima et al.", url: "https://pubmed.ncbi.nlm.nih.gov/10604470/" },
        ],
      },
      {
        text: "Wren and colleagues compared intravenous ghrelin with saline in a blinded crossover study. The nine healthy volunteers consumed a mean 28% more energy during ghrelin infusion.",
        sources: [
          { label: "Human food-intake experiment", url: "https://pubmed.ncbi.nlm.nih.gov/11739476/" },
        ],
      },
      "The buffet measured intake during a single experiment. Longer-term weight change was outside its scope.",
    ],
    questions: [
      "How does ghrelin signaling differ from the GHRH pathway?",
      "Why does ghrelin require acylation to be active?",
    ],
    mw: 3371,
    mwApprox: true,
  },
  {
    slug: "somatostatin",
    pkNote: "Ho and colleagues measured about 1.5 minutes for plasma immunoreactivity during a study of intravenous synthetic cyclic somatostatin in volunteers. The catalog gives a wider interval.",
    pkSources: [{ label: "Ho et al. (1986)", url: "https://pubmed.ncbi.nlm.nih.gov/2884084/" }],
    name: "Somatostatin",
    abbr: "SST",
    family: "growth-repair",
    summary: "An inhibitory hormone that regulates pituitary and gastrointestinal secretion.",
    class: "Cyclic peptide (14 and 28 aa forms)",
    source: "Hypothalamus, pancreatic delta cells, GI tract",
    receptor: "Somatostatin receptors SSTR1–SSTR5",
    receptorActions: { SSTR1: "agonist", SSTR2: "agonist", SSTR3: "agonist", SSTR4: "agonist", SSTR5: "agonist" },
    mechanism:
      "Somatostatin inhibits GH (and TSH) release from the pituitary and broadly suppresses endocrine and exocrine secretion across the GI tract and pancreas. It is the inhibitory counterweight that, opposing GHRH, sculpts GH pulses.",
    facts: [
      {
        text: "In eight postmenopausal volunteers, Veldhuis and colleagues measured a rebound in GH release after stopping a somatostatin infusion. The rebound was larger during estradiol treatment than during placebo.",
        sources: [
          { label: "Human withdrawal study", url: "https://pubmed.ncbi.nlm.nih.gov/14715838/" },
        ],
      },
      "Somatostatin also regulates gastrointestinal and pancreatic secretion.",
      {
        text: "A receptor review describes the five somatostatin receptor subtypes and differences in their tissue distribution.",
        sources: [
          { label: "Receptor review", url: "https://pubmed.ncbi.nlm.nih.gov/39116368/" },
        ],
      },
    ],
    questions: [
      "How does somatostatin shape the pulsatile pattern of GH?",
      "Why does somatostatin suppress such a broad range of secretions?",
    ],
    mw: 1638,
    halfLife: "~3 min",
    halfLifeMin: 3,
  },

  // ── Melanocortins ──────────────────────────────────────────────────────
  {
    slug: "alpha-msh",
    name: "Alpha-melanocyte-stimulating hormone",
    abbr: "α-MSH",
    family: "melanocortins",
    summary: "A peptide derived from POMC that acts on several melanocortin receptors.",
    class: "POMC-derived peptide (13 aa)",
    source: "Pituitary and hypothalamic POMC neurons; skin",
    receptor: "Melanocortin receptors MC1R, MC3R, MC4R, MC5R",
    receptorActions: { MC1R: "agonist", MC3R: "agonist", MC4R: "agonist", MC5R: "agonist" },
    mechanism:
      "Processing of the precursor POMC produces α-MSH. In skin, melanocytes respond through MC1R. The magnitude of a pigment response also depends on cell state and the conditions used to grow the cells.",
    facts: [
      {
        text: "Researchers identified MC1R in subsets of human hair follicle melanocytes and examined their response to α-MSH.",
        sources: [
          { label: "Follicular melanocytes", url: "https://pubmed.ncbi.nlm.nih.gov/15498881/" },
        ],
      },
      {
        text: "Hedley and colleagues found that α-MSH increased both melanin content and enzyme activity under only one of the culture conditions tested in adult skin melanocytes.",
        sources: [
          { label: "Skin melanocyte study", url: "https://pubmed.ncbi.nlm.nih.gov/9523335/" },
        ],
      },
      "Results from these pigment cells cannot establish an appetite effect in people.",
    ],
    questions: [
      "How does receptor selectivity determine a melanocortin agonist's effects?",
      "How is POMC processed differently across tissues?",
    ],
    mw: 1664.9,
  },
  {
    slug: "acth",
    pkNote: "A study of postoperative ACTH cites 8–15 minutes as background. The investigators tracked recovery after surgery rather than measuring the catalog interval.",
    pkSources: [{ label: "Pimentel-Filho et al. (2001)", url: "https://pubmed.ncbi.nlm.nih.gov/11263476/" }],
    name: "Adrenocorticotropic hormone",
    abbr: "ACTH",
    family: "melanocortins",
    summary: "The melanocortin that drives adrenal cortisol synthesis.",
    class: "POMC-derived peptide (39 aa)",
    source: "Anterior pituitary corticotrophs",
    receptor: "Melanocortin-2 receptor (MC2R)",
    receptorActions: { MC2R: "agonist" },
    mechanism:
      "ACTH, another POMC product, acts selectively at MC2R on the adrenal cortex to stimulate cortisol synthesis — the endocrine arm of the melanocortin family and the output of the HPA stress axis below CRH.",
    facts: [
      {
        text: "ACTH acts at melanocortin receptor 2 (MC2R) on cells of the adrenal cortex.",
        sources: [
          { label: "ACTH receptor review", url: "https://pubmed.ncbi.nlm.nih.gov/27547198/" },
        ],
      },
      "ACTH ties the melanocortin family directly into the HPA stress axis.",
      "It shares the POMC precursor with α-MSH but has a distinct receptor and role.",
    ],
    questions: [
      "Why does MC2R respond to ACTH but not to MSH peptides?",
      "How does ACTH connect the melanocortin family to the HPA axis?",
    ],
    mw: 4541,
  },

  // ── Neuropeptides ──────────────────────────────────────────────────────
  {
    slug: "oxytocin",
    pkNote: "The Pitocin label gives a plasma half-life of about one to six minutes. It shortens in late pregnancy and during lactation.",
    pkSources: [{ label: "Pitocin label, Clinical Pharmacology", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6d4b2c25-2e5d-49b5-93bc-2ae8a20916d1" }],
    name: "Oxytocin",
    family: "neuropeptides",
    summary: "A nine-residue hormone involved in uterine contractions and milk ejection.",
    class: "Cyclic nonapeptide (9 aa)",
    source: "Hypothalamus (PVN/SON); released from the posterior pituitary",
    receptor: "Oxytocin receptor (OXTR), a class A GPCR",
    receptorActions: { OXTR: "agonist" },
    mechanism:
      "The hypothalamus produces oxytocin and the posterior pituitary releases it into blood. Oxytocin stimulates uterine muscle contractions and contraction of cells surrounding milk-producing glands. Researchers have separately tested intranasal oxytocin for behavioral outcomes.",
    facts: [
      {
        text: "Obstetric use relies on oxytocin’s effects on uterine muscle. A review of labor and the peripartum period describes that physiology.",
        sources: [
          { label: "Peripartum review", url: "https://pubmed.ncbi.nlm.nih.gov/38462255/" },
        ],
      },
      {
        text: "Sikich and colleagues enrolled 290 participants aged 3–17 in a 24-week placebo-controlled trial of intranasal oxytocin for autism. The primary outcome was change on a modified social withdrawal scale.",
        sources: [
          { label: "SOARS-B trial", url: "https://pubmed.ncbi.nlm.nih.gov/34644471/" },
        ],
      },
      "Mean scores on that scale fell 3.7 points with oxytocin and 3.5 with placebo. The adjusted difference was −0.2 points (95% CI −1.5 to 1.0).",
    ],
    questions: [
      "Why do oxytocin and vasopressin differ so much despite near-identical sequences?",
      "How do oxytocin's central and peripheral roles relate?",
    ],
    halfLife: "~1–6 min",
    halfLifeMin: 3,
    mw: 1007,
  },
  {
    slug: "vasopressin",
    pkNote: "Beardwell and colleagues reported a mean of 6.4 minutes during Pitressin infusion studies in healthy subjects. Their radioimmunoassay result falls below the catalog range.",
    pkSources: [{ label: "Beardwell et al. (1975)", url: "https://pubmed.ncbi.nlm.nih.gov/1206269/" }],
    name: "Vasopressin (antidiuretic hormone)",
    abbr: "ADH",
    family: "neuropeptides",
    summary: "Water retention and vascular tone — osmotic control.",
    class: "Cyclic nonapeptide (9 aa)",
    source: "Hypothalamus; released from the posterior pituitary",
    receptor: "V1a, V1b, and V2 receptors",
    receptorActions: { AVPR1A: "agonist", AVPR1B: "agonist", AVPR2: "agonist" },
    mechanism:
      "Released in response to rising plasma osmolality, vasopressin acts at renal V2 receptors to promote water reabsorption and at V1 receptors to cause vasoconstriction. It is the primary hormonal regulator of water balance.",
    facts: [
      {
        text: "Renal V2 receptors mediate water retention. V1a receptors on vascular smooth muscle mediate vasoconstriction.",
        sources: [
          { label: "Birnbaumer, receptor review", url: "https://pubmed.ncbi.nlm.nih.gov/11091117/" },
        ],
      },
      "It differs from oxytocin by two residues, illustrating sequence-level specificity.",
      "Osmoreceptor-driven release ties it tightly to plasma osmolality.",
    ],
    questions: [
      "How do V1 and V2 receptors split vasopressin's actions?",
      "How does plasma osmolality control vasopressin release?",
    ],
    halfLife: "~10 min (≤10 min)",
    halfLifeMin: 10,
    mw: 1084,
  },
  {
    slug: "crh",
    name: "Corticotropin-releasing hormone",
    abbr: "CRH",
    family: "neuropeptides",
    summary: "A hypothalamic peptide that stimulates ACTH release.",
    class: "Hypothalamic releasing peptide (41 aa)",
    source: "Hypothalamus (paraventricular nucleus)",
    receptor: "CRH receptors CRHR1 and CRHR2",
    receptorActions: { CRHR1: "agonist", CRHR2: "agonist" },
    mechanism:
      "Hypothalamic neurons release CRH into the pituitary portal vessels. Blood carries CRH to the anterior pituitary, where it stimulates corticotrophs to secrete ACTH.",
    facts: [
      {
        text: "The adrenal cortex releases cortisol in response to ACTH. Rising cortisol inhibits both hypothalamic CRH and pituitary ACTH release.",
        sources: [
          { label: "Miller, HPA axis review", url: "https://pubmed.ncbi.nlm.nih.gov/29719288/" },
        ],
      },
      "It links neural stress signals to systemic endocrine responses.",
    ],
    questions: [
      "How does CRH sit atop the HPA axis?",
      "How does cortisol feedback regulate CRH?",
    ],
    mw: 4758,
    mwApprox: true,
  },
  {
    slug: "trh",
    pkNote: "Eight men received intravenous TRH. Bassiri and Utiger reported a mean of 5.3 minutes and a slower subsequent decline.",
    pkSources: [{ label: "Bassiri and Utiger (1973)", url: "https://pubmed.ncbi.nlm.nih.gov/4198107/" }],
    name: "Thyrotropin-releasing hormone",
    abbr: "TRH",
    family: "neuropeptides",
    summary: "The hypothalamic trigger for the thyroid axis.",
    class: "Tripeptide (3 aa) — the smallest peptide hormone here",
    source: "Hypothalamus",
    receptor: "TRH receptor (TRHR), a class A GPCR",
    receptorActions: { TRHR: "agonist" },
    mechanism:
      "TRH stimulates the anterior pituitary to release TSH (and prolactin), setting the tone of the thyroid axis. At just three residues it is among the smallest peptide hormones, showing that potency does not require length.",
    facts: [
      {
        text: "TRH consists of pyroglutamate, histidine and proline with an amidated C terminus.",
        sources: [
          { label: "TRH chemistry review", url: "https://pubmed.ncbi.nlm.nih.gov/16472189/" },
        ],
      },
      {
        text: "A clinical study measured both TSH and prolactin after TRH stimulation in people with primary empty sella and in controls.",
        sources: [
          { label: "Pituitary response study", url: "https://pubmed.ncbi.nlm.nih.gov/8796337/" },
        ],
      },
      "TSH then stimulates the thyroid gland to produce thyroid hormones.",
    ],
    questions: [
      "How does TRH set thyroid-axis tone?",
      "Why can such a small peptide be a potent hormone?",
    ],
    mw: 362,
  },

  // ── Gut & appetite ─────────────────────────────────────────────────────
  {
    slug: "pyy",
    name: "Peptide YY",
    abbr: "PYY",
    family: "gut-appetite",
    summary: "A post-meal satiety signal from intestinal L-cells.",
    class: "PP-fold peptide (36 aa); active PYY3-36 form",
    source: "Intestinal L-cells (with GLP-1)",
    receptor: "Y2 receptor (for the circulating PYY3-36 form)",
    receptorActions: { NPY2R: "agonist" },
    mechanism:
      "After a meal, L-cells in the intestine release peptide YY. Two major forms circulate in the blood. DPP-4 cleaves PYY1–36 to produce PYY3–36, which acts on Y2 receptors involved in appetite regulation.",
    facts: [
      "PYY and GLP-1 are co-secreted, directly linking this family to the incretin axis.",
      {
        text: "Batterham and colleagues described a rise in PYY3–36 proportional to meal calories. In a separate experiment, they measured food intake after infusing PYY3–36 in volunteers.",
        sources: [
          { label: "Batterham et al.", url: "https://pubmed.ncbi.nlm.nih.gov/12167864/" },
        ],
      },
    ],
    questions: [
      "How does PYY3-36 reduce appetite via the Y2 receptor?",
      "How do PYY and GLP-1 work together after a meal?",
    ],
    mwApprox: true,
  },
  {
    slug: "cck",
    pkNote: "Jebbink and colleagues measured 4.2 minutes in the saline arm after CCK-33 infusion in six volunteers. That result falls outside the catalog range and applies to this fragment.",
    pkSources: [{ label: "Jebbink et al. (1990)", url: "https://pubmed.ncbi.nlm.nih.gov/2378793/" }],
    name: "Cholecystokinin",
    abbr: "CCK",
    family: "gut-appetite",
    summary: "Triggers gallbladder contraction, pancreatic enzymes, and satiety.",
    class: "Gut peptide (multiple active lengths, e.g. CCK-8)",
    source: "Duodenal I-cells (and CNS neurons)",
    receptor: "CCK1 (gut) and CCK2 (CNS) receptors",
    receptorActions: { CCK1R: "agonist", CCK2R: "agonist" },
    mechanism:
      "Released in response to dietary fat and protein, CCK stimulates gallbladder contraction and pancreatic enzyme secretion and signals satiety. Its peripheral (CCK1) and central (CCK2) receptors separate its digestive and neural roles.",
    facts: [
      {
        text: "CCK coordinates bile delivery from the gallbladder with digestive enzyme secretion by the pancreas.",
        sources: [
          { label: "CCK review", url: "https://pubmed.ncbi.nlm.nih.gov/17940422/" },
        ],
      },
      "CCK1 vs CCK2 distribution splits its digestive and central effects.",
    ],
    questions: [
      "How does CCK coordinate gallbladder and pancreatic responses to a meal?",
      "How do CCK1 and CCK2 receptors differ in role?",
    ],
  },
  {
    slug: "secretin",
    pkNote: "Kolts and McGuigan measured disappearance after intravenous secretin in humans. The mean was 4.06 minutes with a standard error of 0.82 minutes.",
    pkSources: [{ label: "Kolts and McGuigan, radioimmunoassay (1977)", url: "https://pubmed.ncbi.nlm.nih.gov/830238/" }],
    name: "Secretin",
    family: "gut-appetite",
    summary: "Stimulates pancreatic bicarbonate to neutralize gastric acid.",
    class: "Secretin-family peptide (27 aa)",
    source: "Duodenal S-cells",
    receptor: "Secretin receptor (a class B GPCR)",
    receptorActions: { SCTR: "agonist" },
    mechanism:
      "When acidic chyme enters the duodenum, S-cells release secretin, which stimulates the pancreas and bile ducts to secrete bicarbonate-rich fluid, neutralizing acid to protect the mucosa and create the pH range digestive enzymes need.",
    facts: [
      {
        text: "In 1902, Bayliss and Starling showed that injecting an extract of intestinal mucosa stimulated pancreatic secretion in dogs.",
        sources: [
          { label: "Original experiment", url: "https://pubmed.ncbi.nlm.nih.gov/16992627/" },
        ],
      },
      {
        text: "Acid entering the duodenum triggers secretin release. Secretin promotes bicarbonate secretion, helping neutralize the acid.",
        sources: [
          { label: "Bicarbonate physiology review", url: "https://pubmed.ncbi.nlm.nih.gov/38221598/" },
        ],
      },
      "The pancreatic response was the observation that led the investigators to propose a blood-borne signal.",
    ],
    questions: [
      "How does duodenal acidity trigger secretin release?",
      "Why is secretin considered the founding example of a hormone?",
    ],
  },
  {
    slug: "motilin",
    pkNote: "Mitznegg and colleagues measured a 4.56-minute disappearance half-time for endogenous motilin after suppressing secretion and 4.36 minutes after stopping an infusion of a synthetic analog. The catalog rounds these observations to a range.",
    pkSources: [{ label: "Mitznegg et al. (1977)", url: "https://pubmed.ncbi.nlm.nih.gov/832789/" }],
    name: "Motilin",
    family: "gut-appetite",
    summary: "Paces the migrating motor complex between meals.",
    class: "Gut peptide (22 aa)",
    source: "Endocrine cells of the small intestine",
    receptor: "Motilin receptor (a class A GPCR)",
    receptorActions: { MLNR: "agonist" },
    mechanism:
      "Motilin concentrations rise and fall cyclically during fasting. Peaks coincide with phase III contractions that begin in the stomach and propagate into the small intestine.",
    facts: [
      {
        text: "During fasting, motilin peaks accompany phase III of the gastric migrating motor complex.",
        sources: [
          { label: "Gastrointestinal signaling review", url: "https://pubmed.ncbi.nlm.nih.gov/34153172/" },
        ],
      },
      "Certain macrolide antibiotics act as motilin-receptor agonists — an off-target pharmacology.",
    ],
    questions: [
      "What is the migrating motor complex and how does motilin pace it?",
      "Why do some antibiotics act on the motilin receptor?",
    ],
    mw: 2699,
    mwApprox: true,
  },

  // ── Reproductive & gonadal ─────────────────────────────────────────────
  {
    slug: "gnrh",
    pkNote: "Saito and colleagues reported disappearance half-times of 4–6 minutes after intravenous LH-RH in a human plasma radioimmunoassay study. This overlaps only the upper end of the catalog range.",
    pkSources: [{ label: "Saito et al. (1975)", url: "https://pubmed.ncbi.nlm.nih.gov/1100364/" }],
    name: "Gonadotropin-releasing hormone",
    abbr: "GnRH",
    family: "reproductive-gonadal",
    summary: "The pulsatile hypothalamic driver of the reproductive axis.",
    class: "Decapeptide (10 aa)",
    source: "Hypothalamus (GnRH neurons)",
    receptor: "GnRH receptor (GnRHR), a class A GPCR",
    receptorActions: { GNRHR: "agonist" },
    mechanism:
      "Hypothalamic neurons release GnRH in pulses into the pituitary portal circulation. Pulse frequency influences how much LH and FSH the anterior pituitary releases.",
    facts: [
      {
        text: "GnRH stimulates the anterior pituitary to produce the gonadotropins LH and FSH.",
        sources: [
          { label: "GnRH review", url: "https://pubmed.ncbi.nlm.nih.gov/17940457/" },
        ],
      },
      "It sits at the top of the hypothalamic–pituitary–gonadal (HPG) axis.",
    ],
    questions: [
      "Why does pulsatile vs continuous GnRH exposure have opposite effects?",
      "How does GnRH frequency encode different downstream signals?",
    ],
    mw: 1182,
    halfLife: "~5–8 min",
    halfLifeMin: 6,
  },
  {
    slug: "lh",
    pkNote: "In eight men, Veldhuis and colleagues modeled an 87-minute single-phase disappearance time for endogenous LH. Their estimate differs from the catalog value. A secretory burst lasted much less time.",
    pkSources: [{ label: "Veldhuis et al. (1988)", url: "https://pubmed.ncbi.nlm.nih.gov/3372689/" }],
    name: "Luteinizing hormone",
    abbr: "LH",
    family: "reproductive-gonadal",
    summary: "Triggers ovulation and gonadal steroidogenesis.",
    class: "Glycoprotein hormone (α/β heterodimer)",
    source: "Anterior pituitary gonadotrophs",
    receptor: "LH/choriogonadotropin receptor (LHCGR)",
    receptorActions: { LHCGR: "agonist" },
    mechanism:
      "Pituitary LH stimulates steroid production in the gonads. At midcycle a surge in LH triggers ovulation. LH and hCG bind the same receptor, but the responses measured in laboratory cells differ.",
    facts: [
      {
        text: "Recombinant hCG was more potent than recombinant LH in HEK293 cells and a mouse Leydig tumor cell line. The investigators measured several responses, including recruitment of β-arrestin.",
        sources: [
          { label: "Cell signaling study", url: "https://pubmed.ncbi.nlm.nih.gov/28424471/" },
        ],
      },
      "The glycoprotein hormones share an alpha subunit; the beta subunit sets identity.",
      {
        text: "In 2016 the FDA withdrew approval of Luveris, a recombinant LH product, at EMD Serono’s request. The notice gives no role to hCG in that decision.",
        sources: [
          { label: "FDA withdrawal notice", url: "https://www.govinfo.gov/content/pkg/FR-2016-04-12/pdf/2016-08336.pdf" },
        ],
      },
    ],
    questions: [
      "How do LH and FSH divide the work at the gonad?",
      "Why can hCG substitute for an LH signal?",
    ],
  },
  {
    slug: "fsh",
    pkNote: "Kjeld and colleagues resolved two phases after intravenous FSH in five men. The means were 2.9 and 50.6 hours. The short estimate misses the slower phase.",
    pkSources: [{ label: "Kjeld et al. (1976)", url: "https://pubmed.ncbi.nlm.nih.gov/946144/" }],
    name: "Follicle-stimulating hormone",
    abbr: "FSH",
    family: "reproductive-gonadal",
    summary: "Drives follicular development and spermatogenesis.",
    class: "Glycoprotein hormone (α/β heterodimer)",
    source: "Anterior pituitary gonadotrophs",
    receptor: "FSH receptor (FSHR)",
    receptorActions: { FSHR: "agonist" },
    mechanism:
      "FSH promotes ovarian follicle maturation in females and supports spermatogenesis via Sertoli cells in males. With LH it forms the two-gonadotropin output of the pituitary under pulsatile GnRH control.",
    facts: [
      {
        text: "In the testes, FSH acts on Sertoli cells, which support developing sperm cells. LH stimulates testosterone production in Leydig cells.",
        sources: [
          { label: "Gonadotropins and spermatogenesis review", url: "https://pubmed.ncbi.nlm.nih.gov/34884539/" },
        ],
      },
      "GnRH pulse frequency biases the relative output of FSH vs LH.",
      "It shares the common glycoprotein alpha subunit with LH, hCG, and TSH.",
    ],
    questions: [
      "How does GnRH pulse frequency bias FSH vs LH secretion?",
      "What is FSH's distinct role at the gonad compared with LH?",
    ],
  },
  {
    slug: "kisspeptin",
    pkNote: "After intravenous kisspeptin-10, Jayasena and colleagues measured 3.8 minutes in men and 4.1 minutes in both groups of women. The longer estimate concerns a different fragment, kisspeptin-54.",
    pkSources: [{ label: "Jayasena et al. (2011)", url: "https://pubmed.ncbi.nlm.nih.gov/21976724/" }],
    name: "Kisspeptin",
    family: "reproductive-gonadal",
    summary: "The upstream gatekeeper that gates GnRH pulse generation.",
    class: "RF-amide peptide (KISS1 products, e.g. kisspeptin-54/10)",
    source: "Hypothalamus (KNDy and AVPV neurons)",
    receptor: "KISS1R (formerly GPR54)",
    receptorActions: { KISS1R: "agonist" },
    mechanism:
      "Kisspeptin neurons act upstream of GnRH, providing the excitatory drive that gates GnRH pulse generation. Their discovery reframed how the reproductive axis is switched on at puberty and tuned across the cycle.",
    facts: [
      {
        text: "Inherited changes that impair KISS1R function can prevent normal puberty. Researchers identified these variants in people with hypogonadotropic hypogonadism.",
        sources: [
          { label: "Seminara et al., 2003", url: "https://pubmed.ncbi.nlm.nih.gov/14573733/" },
        ],
      },
      "Kisspeptin is now seen as a key gatekeeper sitting above GnRH.",
      "It integrates metabolic and steroid-feedback signals into the reproductive axis.",
    ],
    questions: [
      "How did kisspeptin reshape the model of how puberty is switched on?",
      "How does kisspeptin gate GnRH pulse generation?",
    ],
    mw: 1302,
    mwApprox: true,
  },
  {
    slug: "hcg",
    pkNote: "The catalog estimate approximates the slower phase. In six mothers after delivery, Reyes and colleagues reported averages of 4.75 hours for the rapid phase and 32.2 hours for the slow phase.",
    pkSources: [{ label: "Reyes et al., postpartum clearance (1985)", url: "https://pubmed.ncbi.nlm.nih.gov/4061509/" }],
    name: "Human chorionic gonadotropin",
    abbr: "hCG",
    family: "reproductive-gonadal",
    summary: "A placental hormone that sustains the corpus luteum in early pregnancy.",
    class: "Glycoprotein hormone (α/β heterodimer)",
    source: "Placental syncytiotrophoblast",
    receptor: "LH/choriogonadotropin receptor (LHCGR)",
    receptorActions: { LHCGR: "agonist" },
    mechanism:
      "Placental hCG stimulates progesterone secretion by the corpus luteum until the placenta takes over progesterone production. In the testes, hCG activates LH receptors on Leydig cells, stimulating testosterone production.",
    facts: [
      "hCG and LH share the LHCGR receptor — functionally hCG provides an LH-like signal.",
      "Its longer half-life than LH suits the sustained support the corpus luteum needs.",
      "Detection of the hCG beta subunit underlies pregnancy tests.",
      {
        text: "Coviello and colleagues studied intratesticular testosterone in 29 healthy men receiving testosterone plus hCG or placebo for three weeks. They found a dose-dependent effect on intratesticular testosterone. The study did not establish whether hCG preserved fertility.",
        sources: [
          { label: "Coviello et al.", url: "https://pubmed.ncbi.nlm.nih.gov/15713727/" },
        ],
      },
    ],
    questions: [
      "How does hCG sustain the corpus luteum in early pregnancy?",
      "Why does hCG act like LH at the receptor level?",
      "Why do some men add hCG to testosterone therapy?",
    ],
  },

  // ── Adipokines & energy balance ─────────────────────────────────────────
  {
    slug: "leptin",
    pkNote: "Klein and colleagues estimated a mean plasma half-life of 24.9 minutes in 14 men. The catalog interval is approximate.",
    pkSources: [{ label: "Klein et al. (1996)", url: "https://pubmed.ncbi.nlm.nih.gov/8666153/" }],
    name: "Leptin",
    family: "adipokines",
    type: "endogenous",
    evidence: "Established",
    summary: "The adipocyte hormone that reports fat-store size and restrains appetite.",
    class: "Adipokine (167 aa, four-helix-bundle cytokine fold)",
    source: "Adipocytes (white adipose tissue)",
    receptor: "Leptin receptor (LepR / ObR; JAK2-STAT3 signaling)",
    receptorActions: { LEPR: "agonist" },
    mechanism:
      "Fat cells release leptin into the circulation in amounts that generally reflect the size of fat stores. In the hypothalamus, leptin acts on neurons that regulate appetite and energy expenditure.",
    facts: [
      {
        text: "Ahima and colleagues studied the fall in leptin during fasting in mice and its contribution to hormonal responses to food deprivation.",
        sources: [
          { label: "Ahima et al.", url: "https://pubmed.ncbi.nlm.nih.gov/8717038/" },
        ],
      },
      "Common obesity often coincides with high leptin concentrations and a reduced response to the hormone.",
      "It links adipose tissue to the same hypothalamic circuits that the melanocortin and incretin systems act on.",
    ],
    questions: [
      "What is leptin resistance, and why doesn't more leptin fix common obesity?",
      "How does leptin signal energy sufficiency to the hypothalamus?",
    ],
    mw: 16026,
    mwApprox: true,
    halfLife: "~25–30 min",
    halfLifeMin: 27,
  },
  {
    slug: "adiponectin",
    name: "Adiponectin",
    family: "adipokines",
    type: "endogenous",
    evidence: "Established",
    summary: "A hormone secreted by fat cells and associated with insulin sensitivity.",
    class: "Adipokine (circulates as trimers, hexamers, and HMW multimers)",
    source: "Adipocytes",
    receptor: "Adiponectin receptors AdipoR1 and AdipoR2",
    receptorActions: { ADIPOR1: "agonist", ADIPOR2: "agonist" },
    mechanism:
      "Adiponectin binds the receptors AdipoR1 and AdipoR2. In skeletal muscle, signaling through AMP-activated protein kinase promotes glucose uptake and fatty acid oxidation.",
    facts: [
      {
        text: "Arita and colleagues reported lower circulating adiponectin in people with obesity.",
        sources: [
          { label: "Arita et al.", url: "https://pubmed.ncbi.nlm.nih.gov/22925674/" },
        ],
      },
      "Adiponectin circulates as trimers, hexamers and larger complexes.",
      "Higher adiponectin generally tracks with better insulin sensitivity.",
    ],
    questions: [
      "Why does adiponectin fall as fat mass rises?",
      "How does adiponectin improve insulin sensitivity?",
    ],
    mw: 30000,
    mwApprox: true,
    halfLife: "Hours (poorly characterized in humans)",
  },

  // ── Calcium & bone ──────────────────────────────────────────────────────
  {
    slug: "pth",
    pkNote: "The catalog estimate describes early clearance. In six patients with single-gland disease, Davies and colleagues reported 3.3 minutes for the early phase and 96.4 minutes for the late phase after parathyroid surgery.",
    pkSources: [{ label: "Davies et al., intact PTH after surgery (1990)", url: "https://pubmed.ncbi.nlm.nih.gov/2368438/" }],
    name: "Parathyroid hormone",
    abbr: "PTH",
    family: "calcium-bone",
    type: "endogenous",
    evidence: "Established",
    summary: "A parathyroid hormone that helps restore blood calcium when ionized calcium falls.",
    class: "Peptide hormone (84 aa)",
    source: "Parathyroid glands",
    receptor: "PTH1 receptor (PTH1R), a class B GPCR",
    receptorActions: { PTH1R: "agonist" },
    mechanism:
      "A fall in ionized calcium increases parathyroid hormone secretion. PTH promotes calcium reabsorption and vitamin D activation in the kidney and influences bone remodeling. The timing and duration of exposure matter for the bone response.",
    facts: [
      {
        text: "Schmitt and colleagues sampled blood every minute in seven healthy volunteers. During the first 30 minutes of induced hypocalcemia, pulsatile PTH secretion increased while tonic secretion initially stayed steady.",
        sources: [
          { label: "Calcium clamp experiment", url: "https://pubmed.ncbi.nlm.nih.gov/8954021/" },
        ],
      },
      {
        text: "Neer and colleagues studied daily PTH(1–34) in postmenopausal women with previous vertebral fractures. New vertebral fractures occurred in 5% of the 20 microgram group and 14% of the placebo group.",
        sources: [
          { label: "Fracture trial", url: "https://pubmed.ncbi.nlm.nih.gov/11346808/" },
        ],
      },
      "The fracture trial studied intermittent exposure to a fragment of PTH. Its findings apply to that preparation and population.",
    ],
    questions: [
      "Why does intermittent vs continuous PTH have opposite effects on bone?",
      "How does PTH coordinate bone, kidney, and vitamin D to raise calcium?",
    ],
    mw: 9425,
    halfLife: "~2–4 min",
    halfLifeMin: 3,
  },
  {
    slug: "calcitonin",
    pkNote: "In eight volunteers, intravenous human calcitonin showed two phases with half-lives of 10.2 and 37.8 minutes. The catalog approximates the first phase alone.",
    pkSources: [{ label: "Antonin et al. (1992)", url: "https://pubmed.ncbi.nlm.nih.gov/1335402/" }],
    name: "Calcitonin",
    family: "calcium-bone",
    type: "endogenous",
    evidence: "Established",
    summary: "A thyroid C-cell hormone that inhibits osteoclast-mediated bone resorption.",
    class: "Peptide hormone (32 aa)",
    source: "Thyroid parafollicular (C) cells",
    receptor: "Calcitonin receptor, a class B GPCR",
    receptorActions: { CALCR: "agonist", AMY3: "cellActivation" },
    mechanism:
      "Calcitonin acts on osteoclasts, the cells that resorb bone. Inhibiting resorption reduces the movement of calcium from bone into blood. Kidney function and intestinal absorption also contribute to calcium balance.",
    facts: [
      {
        text: "In rat osteoclasts, Kajiya and colleagues found that calcitonin inhibited proton extrusion, a process involved in bone resorption.",
        sources: [
          { label: "Osteoclast study", url: "https://pubmed.ncbi.nlm.nih.gov/12632184/" },
        ],
      },
      {
        text: "A review of calcitonin pharmacology describes the reduction in calcium release from bone when osteoclast activity falls.",
        sources: [
          { label: "Calcitonin review", url: "https://pubmed.ncbi.nlm.nih.gov/10519914/" },
        ],
      },
      "Calcium regulation in adults also involves PTH, vitamin D, the kidneys and the intestine.",
    ],
    questions: [
      "How does calcitonin lower blood calcium?",
      "Why is calcitonin's physiological role smaller than PTH's in humans?",
    ],
    mw: 3417.9,
    halfLife: "~10 min",
    halfLifeMin: 10,
  },
  {
    slug: "pthrp",
    name: "Parathyroid-hormone-related protein",
    abbr: "PTHrP",
    family: "calcium-bone",
    type: "endogenous",
    evidence: "Established",
    summary: "A PTH-receptor ligand central to development — and to cancer hypercalcemia.",
    class: "Peptide hormone (multiple isoforms, ~139–173 aa)",
    source: "Many tissues (paracrine); some tumors",
    receptor: "PTH1 receptor (PTH1R) — shared with PTH",
    receptorActions: { PTH1R: "agonist" },
    mechanism:
      "PTHrP and PTH share a region of sequence similarity near the N terminus and activate the same PTH1 receptor. In growth plates, PTHrP regulates the maturation of cartilage cells.",
    facts: [
      "PTHrP and PTH act on the same receptor but in different contexts — development vs minute-to-minute calcium control.",
      {
        text: "Tumors that secrete PTHrP into the bloodstream may cause hypercalcemia even without direct invasion of bone.",
        sources: [
          { label: "PTHrP and malignancy review", url: "https://pubmed.ncbi.nlm.nih.gov/35953108/" },
        ],
      },
      "It is essential to normal endochondral bone growth.",
    ],
    questions: [
      "How can PTHrP and PTH share a receptor yet do different jobs?",
      "Why does PTHrP cause hypercalcemia in some cancers?",
    ],
    mw: 17000,
    mwApprox: true,
    halfLife: "~minutes in plasma (isoform-dependent)",
  },

  // ── Cardiovascular & natriuretic ────────────────────────────────────────
  {
    slug: "anp",
    pkNote: "Nakao and colleagues resolved fast and slow plasma phases after an intravenous bolus in healthy volunteers. The half-times were 1.7 and 13.3 minutes.",
    pkSources: [{ label: "Nakao et al. (1986)", url: "https://pubmed.ncbi.nlm.nih.gov/2946587/" }],
    name: "Atrial natriuretic peptide",
    abbr: "ANP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "Released when the atria stretch; promotes salt and water excretion.",
    class: "Natriuretic peptide (28 aa, ring-structured)",
    source: "Atrial cardiomyocytes",
    receptor: "Natriuretic peptide receptor A (NPR-A, a guanylyl cyclase)",
    receptorActions: { NPR1: "agonist", NPR3: "clearance" },
    mechanism:
      "As the atria fill, their walls stretch and atrial muscle cells release ANP. In the kidney, ANP promotes the excretion of sodium and water, reducing circulating blood volume.",
    facts: [
      {
        text: "ANP activates NPR-A, a receptor with guanylyl cyclase activity that raises intracellular cyclic GMP.",
        sources: [
          { label: "ANP physiology review", url: "https://pubmed.ncbi.nlm.nih.gov/33530911/" },
        ],
      },
      "Its trigger is mechanical: atrial wall stretch.",
      "It opposes the renin-angiotensin system's salt-and-water retention.",
    ],
    questions: [
      "How does ANP reduce the cardiac load that releases it?",
      "Why do natriuretic peptides use cGMP rather than cAMP?",
    ],
    mw: 3080.5,
    halfLife: "~2–3 min",
    halfLifeMin: 2.5,
  },
  {
    slug: "bnp",
    pkNote: "Richards and colleagues reported 19.5 minutes after intravenous infusion in six men with essential hypertension. The catalog rounds that value.",
    pkSources: [{ label: "Richards et al. (1993)", url: "https://pubmed.ncbi.nlm.nih.gov/8385176/" }],
    name: "B-type natriuretic peptide",
    abbr: "BNP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "A ventricular natriuretic peptide — and a routine heart-failure marker.",
    class: "Natriuretic peptide (32 aa)",
    source: "Ventricular cardiomyocytes",
    receptor: "Natriuretic peptide receptor A (NPR-A)",
    receptorActions: { NPR1: "agonist", NPR3: "clearance" },
    mechanism:
      "Ventricular wall stress stimulates BNP release. BNP activates NPR-A, a receptor that produces cyclic GMP. Signaling through this pathway promotes sodium excretion in the kidney and relaxes vascular smooth muscle.",
    facts: [
      {
        text: "Blood assays measure BNP or the inactive N-terminal fragment of its precursor, NT-proBNP. Both help clinicians assess suspected heart failure.",
        sources: [
          { label: "NT-proBNP review", url: "https://pubmed.ncbi.nlm.nih.gov/15948107/" },
        ],
      },
      "It is ventricular in origin, in contrast to ANP's atrial source.",
      "It shares the NPR-A receptor and cGMP mechanism with ANP.",
    ],
    questions: [
      "Why does BNP rise in heart failure?",
      "How do ANP and BNP differ in source and use?",
    ],
    mw: 3464,
    halfLife: "~20 min",
    halfLifeMin: 20,
  },
  {
    slug: "cnp",
    pkNote: "Charles and colleagues measured 1.6 minutes after a CNP-22 infusion in eight sheep. This animal result does not establish the catalog range in humans.",
    pkSources: [{ label: "Charles et al. (1995)", url: "https://pubmed.ncbi.nlm.nih.gov/7840321/" }],
    name: "C-type natriuretic peptide",
    abbr: "CNP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "The vascular and bone-growth member of the natriuretic family.",
    class: "Natriuretic peptide (22 aa, CNP-22)",
    source: "Vascular endothelium, CNS, and growth plate",
    receptor: "Natriuretic peptide receptor B (NPR-B)",
    receptorActions: { NPR2: "agonist", NPR3: "clearance" },
    mechanism:
      "CNP activates NPR-B on cartilage cells in the growth plate. The receptor generates cyclic GMP, which helps regulate the proliferation and enlargement of cartilage cells as long bones grow.",
    facts: [
      "CNP signals through NPR-B, a different receptor from ANP/BNP's NPR-A.",
      {
        text: "Chusho and colleagues found impaired endochondral ossification in mice lacking CNP. This process normally replaces cartilage with bone as long bones grow.",
        sources: [
          { label: "Chusho et al.", url: "https://pubmed.ncbi.nlm.nih.gov/11259675/" },
        ],
      },
      "Its role is more paracrine (local) than systemic.",
    ],
    questions: [
      "How does CNP differ from ANP and BNP in receptor and role?",
      "Why is CNP important for bone growth?",
    ],
    mw: 2197,
    halfLife: "~2–3 min",
    halfLifeMin: 2.5,
  },
  {
    slug: "apelin",
    name: "Apelin",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "An apelin receptor ligand studied in human blood flow and cardiac function experiments.",
    class: "Preproapelin-derived peptide; circulating form is [Pyr1]apelin-13",
    source: "Endothelium, heart, fat, and hypothalamic neurons",
    receptor: "Apelin receptor (APLNR, also called APJ), a class A GPCR",
    receptorActions: { APLNR: "agonist" },
    mechanism:
      "Several peptide lengths derived from the apelin precursor activate APJ. Their cardiovascular effects depend on the form tested and the route of administration. Elabela also activates this receptor.",
    facts: [
      {
        text: "In 1998, Tatemoto and colleagues reported isolating apelin from bovine stomach extracts.",
        sources: [
          { label: "Tatemoto et al.", url: "https://pubmed.ncbi.nlm.nih.gov/9792798/" },
        ],
      },
      {
        text: "Japp and colleagues found that intravenous [Pyr1]apelin-13 increased cardiac index and lowered mean arterial pressure. In a separate experiment, intracoronary apelin-36 increased the maximum rate of rise of left ventricular pressure.",
        sources: [
          { label: "Japp et al.", url: "https://pubmed.ncbi.nlm.nih.gov/20385929/" },
        ],
      },
      {
        text: "Monnerat and colleagues induced water retention in 15 healthy adults. In their randomized crossover trial, neither dose of intravenous [Pyr¹]apelin-13 produced a clinically meaningful difference in four-hour urine output versus placebo.",
        sources: [
          { label: "Monnerat et al., Nature Communications, 2026", url: "https://pubmed.ncbi.nlm.nih.gov/43035494/" },
        ],
      },
    ],
    questions: [
      "Why does apelin raise cardiac output while lowering blood pressure?",
      "How do apelin-13 and apelin-36 differ at the same receptor?",
      "What does elabela do that apelin does not?",
    ],
    mw: 1534,
    mwApprox: true,
    halfLife: "Minutes (ACE2 and other peptidases)",
    halfLifeMin: 5,
  },
  {
    slug: "elabela",
    name: "Elabela",
    abbr: "ELA",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "An apelin receptor ligand implicated in heart formation in zebrafish.",
    class: "APELA-derived peptide (mature form ~32 aa)",
    source: "Embryo; adult endothelium, kidney, and prostate",
    receptor: "Apelin receptor (APLNR / APJ)",
    receptorActions: { APLNR: "agonist" },
    mechanism:
      "The APELA gene encodes a peptide that activates the same receptor as apelin. Zebrafish embryos lacking the peptide show defects in early cell movements and heart development.",
    facts: [
      {
        text: "Chng and colleagues reported rudimentary or absent hearts in zebrafish embryos lacking Elabela. Pauli and colleagues described disrupted cell movements during gastrulation in zebrafish lacking the same peptide, which they called Toddler.",
        sources: [
          { label: "Chng et al.", url: "https://pubmed.ncbi.nlm.nih.gov/24316148/" },
          { label: "Pauli et al.", url: "https://pubmed.ncbi.nlm.nih.gov/24407481/" },
        ],
      },
      "The precursor is cleaved to shorter active pieces, including forms of about 32, 22, and 11 residues.",
    ],
    questions: [
      "Why does the apelin receptor have two endogenous ligands?",
      "What does elabela do in heart development that apelin does not?",
    ],
    mw: 3600,
    mwApprox: true,
    halfLife: "Minutes (peptide ligand)",
    halfLifeMin: 5,
  },

  // ── Muscle & TGF-β signaling ────────────────────────────────────────────
  {
    slug: "myostatin",
    name: "Myostatin",
    abbr: "GDF-8",
    family: "muscle-tgfb",
    type: "endogenous",
    evidence: "Established",
    summary: "A member of the TGF-β family that limits skeletal muscle growth.",
    class: "TGF-β superfamily growth/differentiation factor (secreted dimer)",
    source: "Skeletal muscle",
    receptor: "Activin type II receptors (ActRIIB) → Smad2/3",
    receptorActions: { ACVR2B: "agonist" },
    mechanism:
      "Myostatin activates a receptor complex that includes an activin type II receptor. Downstream signaling through Smad2 and Smad3 limits skeletal muscle growth.",
    facts: [
      {
        text: "McPherron and colleagues found that individual muscles in mice lacking GDF-8 weighed two to three times as much as in wild-type mice.",
        sources: [
          { label: "McPherron et al.", url: "https://pubmed.ncbi.nlm.nih.gov/9139826/" },
        ],
      },
      "It signals through activin type II receptors and Smad2/3, not a GPCR.",
      "The mouse experiments examined lifelong loss of myostatin. They leave open how much strength an adult gains from blocking the protein.",
    ],
    questions: [
      "How does myostatin restrain muscle growth at the molecular level?",
      "What happens when myostatin signaling is lost?",
    ],
    mw: 25000,
    mwApprox: true,
    halfLife: "Long (circulates as a latent complex)",
  },
  {
    slug: "activin-a",
    name: "Activin A",
    family: "muscle-tgfb",
    type: "endogenous",
    evidence: "Established",
    summary: "A TGF-β-family signal sharing myostatin's receptors, with broader roles.",
    class: "TGF-β superfamily dimer (βA–βA)",
    source: "Many tissues (gonads, muscle, immune cells)",
    receptor: "Activin type II receptors (ActRIIA/B) → Smad2/3",
    receptorActions: { ACVR2A: "agonist", ACVR2B: "agonist" },
    mechanism:
      "Activin A signals through the same activin type II receptors as myostatin, contributing to muscle wasting, fibrosis, inflammation, and reproductive signaling depending on context. Its overlap with myostatin is why receptor-level blockade affects both.",
    facts: [
      "Activin A and myostatin converge on the same activin type II receptors.",
      "It has wide-ranging roles beyond muscle, including in reproduction and fibrosis.",
      {
        text: "A receptor-directed inhibitor may interrupt signaling from several ligands that bind that receptor, including activin A and myostatin.",
        sources: [
          { label: "Myostatin and activin receptor review", url: "https://pubmed.ncbi.nlm.nih.gov/34520530/" },
        ],
      },
    ],
    questions: [
      "How does activin A overlap with myostatin signaling?",
      "Why does blocking activin type II receptors affect multiple ligands?",
    ],
    mw: 26000,
    mwApprox: true,
    halfLife: "Short; set by follistatin binding",
  },
  {
    slug: "follistatin",
    name: "Follistatin",
    family: "muscle-tgfb",
    type: "endogenous",
    evidence: "Established",
    summary: "The endogenous antagonist that neutralizes myostatin and activin.",
    class: "Secreted glycoprotein (multiple isoforms)",
    source: "Many tissues",
    receptor: "Ligand trap — binds activin/myostatin, no signaling receptor of its own",
    receptorActions: "indirect",
    mechanism:
      "Follistatin binds extracellular activin and myostatin. This reduces the amount of each ligand available to activate type II receptors on nearby cells, limiting downstream Smad signaling.",
    facts: [
      {
        text: "Follistatin binds activin and reduces its availability to cell surface receptors.",
        sources: [
          { label: "Follistatin review", url: "https://pubmed.ncbi.nlm.nih.gov/9785474/" },
        ],
      },
      "It is studied in muscular dystrophy and muscle-wasting research.",
    ],
    questions: [
      "How does follistatin increase muscle without a receptor of its own?",
      "Why is follistatin studied for muscle-wasting conditions?",
    ],
    mw: 35000,
    mwApprox: true,
    halfLife: "~minutes (rapid clearance; form-dependent)",
  },

  // ── Repair & regenerative ───────────────────────────────────────────────
  {
    slug: "thymosin-alpha-1",
    name: "Thymosin α1",
    abbr: "Tα1",
    family: "repair",
    type: "endogenous",
    evidence: "Clinical",
    summary: "A defined thymic peptide studied as thymalfasin. A large phase 3 sepsis trial found no significant difference in 28-day mortality.",
    class: "N-terminally acetylated peptide (28 residues)",
    source: "Originally isolated from thymic extracts; thymalfasin is the synthetic drug form",
    receptor: "No direct receptor target established by the cited experiments",
    receptorActions: "unidentified",
    mechanism: "Experiments in dendritic cells implicated Toll-like receptor signaling in the immune response to thymosin α1. They did not establish direct binding of thymosin α1 to TLR9.",
    facts: [
      "Thymalfasin is the drug name for synthetic thymosin α1. Zadaxin is a brand name used in some jurisdictions.",
      "Thymalin is a thymic peptide mixture. Thymosin β4 is a distinct actin-binding peptide.",
      {
        text: "The TESTS trial assessed death from any cause within 28 days in adults with sepsis. The investigators found no statistically significant difference between groups.",
        sources: [
          { label: "Wu et al., TESTS", url: "https://pubmed.ncbi.nlm.nih.gov/39814420/" },
          { label: "Published correction", url: "https://pubmed.ncbi.nlm.nih.gov/40447307/" },
        ],
      },
    ],
    questions: [
      "What did the corrected TESTS phase 3 sepsis trial find about 28-day mortality?",
      "What did the older hepatitis B trial measure, and what can it tell us about patient outcomes?",
    ],
  },
  {
    slug: "thymosin-beta-4",
    name: "Thymosin β4",
    abbr: "Tβ4",
    family: "repair",
    type: "endogenous",
    evidence: "Established",
    summary: "An actin-binding peptide studied in models of tissue repair.",
    class: "Actin-binding peptide (43 aa)",
    source: "Widespread; abundant intracellularly",
    receptor: "No classical receptor; sequesters monomeric (G-)actin",
    receptorActions: "indirect",
    mechanism:
      "Thymosin β4 binds individual actin molecules and limits their incorporation into filaments. Changes in the pool of available actin affect how cells reorganize their cytoskeleton during movement.",
    facts: [
      {
        text: "Weber and colleagues measured a 1:1 complex between thymosin β4 and monomeric actin in vitro.",
        sources: [
          { label: "Weber et al.", url: "https://pubmed.ncbi.nlm.nih.gov/1627561/" },
        ],
      },
      {
        text: "Philp and colleagues reported faster skin wound repair in diabetic and aged mice. The experiment leaves human wound healing unresolved.",
        sources: [
          { label: "Philp et al.", url: "https://pubmed.ncbi.nlm.nih.gov/12581423/" },
        ],
      },
      "It is the endogenous molecule that the research compound TB-500 is derived from — they are not identical.",
    ],
    questions: [
      "How does actin sequestration translate into wound-healing effects?",
      "How does thymosin β4 differ from the marketed TB-500?",
    ],
    mw: 4963.4,
    pkNote: "The cited evidence does not establish a reliable circulating half-life in humans.",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    family: "repair",
    type: "endogenous",
    evidence: "Limited",
    summary: "GHK-Cu is the copper complex of the three-residue peptide GHK.",
    class: "Copper-binding tripeptide (Gly-His-Lys, with Cu²⁺)",
    source: "Endogenous; declines with age in plasma",
    receptor: "Copper binding and gene expression have been studied without establishing a single receptor.",
    receptorActions: "indirect",
    mechanism:
      "Glycine, histidine and lysine form GHK. Binding copper produces GHK-Cu. Skin studies differ in which form they tested, how it was formulated and whether they measured penetration or a clinical outcome.",
    facts: [
      {
        text: "Siméon and colleagues measured MMP-2 in the liquid around cultured fibroblasts. Copper alone reproduced the increase seen with GHK-Cu. GHK alone did not.",
        sources: [
          { label: "Siméon et al., Life Sciences, 2000", url: "https://pubmed.ncbi.nlm.nih.gov/11045606/" },
        ],
      },
      {
        text: "A review of topical formulations distinguishes copper-bound GHK from palmitoylated GHK and discusses how each crosses the skin.",
        sources: [
          { label: "Topical formulation review", url: "https://pubmed.ncbi.nlm.nih.gov/39963574/" },
        ],
      },
      {
        text: "The review of GHK-Cu describes fibroblast and gene-expression findings. A gene-expression change alone does not show a clinical benefit.",
        sources: [
          { label: "GHK-Cu review", url: "https://pubmed.ncbi.nlm.nih.gov/29986520/" },
        ],
      },
      "A topical study leaves the benefits and safety of systemic administration unresolved.",
    ],
    questions: [
      "What is actually established about GHK-Cu in skin versus broader claims?",
      "How does copper binding relate to GHK's effects?",
    ],
    mw: 340.4,
    mwApprox: true,
    pkNote: "The topical formulation review does not establish a circulating half-life for injected GHK-Cu.",
  },
  {
    slug: "glutathione",
    name: "Glutathione",
    abbr: "GSH",
    family: "repair",
    type: "endogenous",
    evidence: "Established",
    summary:
      "Glutathione is a tripeptide that participates in cellular redox reactions.",
    class: "Tripeptide (γ-L-glutamyl-L-cysteinylglycine)",
    source: "Synthesized in the cytosol of nearly every cell by glutamate-cysteine ligase and glutathione synthetase",
    receptor: "No hormone receptor; functions as a cofactor and as a substrate for glutathione peroxidases, transferases, and reductases",
    receptorActions: "indirect",
    mechanism:
      "Glutamate, cysteine and glycine form glutathione. The thiol group on cysteine participates in oxidation and reduction. Cells regenerate reduced glutathione from its oxidized form.",
    facts: [
      {
        text: "Glutathione synthesis takes place in the cytosol. Cysteine availability and glutamate cysteine ligase activity help determine the rate.",
        sources: [
          { label: "Synthesis review", url: "https://pubmed.ncbi.nlm.nih.gov/22995213/" },
        ],
      },
      {
        text: "Two glutathione molecules form a disulfide bond during oxidation. Researchers measure reduced glutathione (GSH) and the oxidized form (GSSG) separately.",
        sources: [
          { label: "Biochemistry and measurement review", url: "https://pubmed.ncbi.nlm.nih.gov/18796312/" },
        ],
      },
      "Circulating glutathione is short-lived because γ-glutamyl transpeptidase degrades it outside the cell.",
      "A clinical claim about supplementation also needs evidence for the formulation, population and outcome in question.",
    ],
    questions: [
      "How do cells make glutathione, and why is the bond a γ-glutamyl link?",
      "What is the difference between reduced GSH and oxidized GSSG?",
      "Why does injected glutathione not simply refill the intracellular pool?",
    ],
    mw: 307.3,
    halfLife: "Minutes in plasma (cleared by γ-glutamyl transpeptidase)",
  },
  {
    slug: "bpc-157",
    name: "BPC-157",
    family: "repair",
    type: "research",
    evidence: "Preclinical",
    summary: "A synthetic peptide studied in animal repair models and three uncontrolled human reports.",
    class: "Synthetic pentadecapeptide (15 aa)",
    source: "Synthetic; sequence derived from a gastric protein",
    receptor: "No established receptor; proposed effects on angiogenesis and growth-factor pathways",
    receptorActions: "unidentified",
    mechanism:
      "BPC-157 is a stable synthetic peptide whose sequence comes from a fragment of a gastric protein. Animal studies examine angiogenesis, tendon and gut healing, and nitric-oxide pathways.",
    facts: [
      {
        text: "A review of rodent ischemia-reperfusion experiments found too much variation across organs and study designs to pool the results.",
        sources: [
          { label: "Preclinical review", url: "https://pubmed.ncbi.nlm.nih.gov/42794771/" },
        ],
      },
      {
        text: "The knee series reached 16 of 17 patients by phone. Twelve received BPC-157 alone and four also received thymosin β4.",
        sources: [
          { label: "Knee series", url: "https://pubmed.ncbi.nlm.nih.gov/34324435/" },
        ],
      },
      {
        text: "The bladder report included 12 patients and the infusion pilot included two. Adding report counts does not establish how many distinct people took part, because the reports come from one clinic and concern different conditions.",
        sources: [
          { label: "Bladder study", url: "https://pubmed.ncbi.nlm.nih.gov/39325560/" },
          { label: "Infusion pilot", url: "https://pubmed.ncbi.nlm.nih.gov/40131143/" },
        ],
      },
      {
        text: "BPC-HAMSTR lists estimated primary completion in February 2027. The registry gives no date for publication of results.",
        sources: [
          { label: "NCT07437547", url: "https://clinicaltrials.gov/study/NCT07437547" },
        ],
      },
    ],
    questions: [
      "What does the actual evidence show for BPC-157, and what is only claimed?",
      "Has a controlled human trial of BPC-157 been published?",
      "Why is BPC-157's mechanism considered poorly defined?",
    ],
    mw: 1419.5,
    pkNote: "No reliable human half-life is established; an elimination curve would imply precision the evidence does not have.",
  },
  {
    slug: "tb-500",
    name: "TB-500",
    family: "repair",
    type: "research",
    evidence: "Preclinical",
    parent: "thymosin-beta-4",
    summary: "The acetylated fragment Ac-LKKTETQ has no demonstrated repair benefit in the human evidence reviewed here.",
    class: "N-acetylated thymosin β4 fragment (7 aa; Ac-LKKTETQ)",
    source: "Synthetic; based on thymosin β4",
    receptor: "No established receptor; fragment effects cannot be assumed equivalent to thymosin β4",
    receptorActions: "unidentified",
    mechanism:
      "Ac-LKKTETQ spans residues 17–23 of thymosin β4 and carries an acetyl group on its first leucine. The mouse wound experiment used the fragment without that group.",
    facts: [
      {
        text: "High-resolution mass spectrometry identified Ac-LKKTETQ, the N-terminally acetylated fragment corresponding to residues 17–23 of human thymosin β4.",
        sources: [
          { label: "Analytical identification", url: "https://pubmed.ncbi.nlm.nih.gov/22962027/" },
        ],
      },
      {
        text: "Philp and colleagues reported improved wound repair in 26-month-old mice with unacetylated LKKTETQ. FDA reviewers distinguished it from the acetylated fragment in their July 2026 briefing.",
        sources: [
          { label: "Aged mice", url: "https://pubmed.ncbi.nlm.nih.gov/12581423/" },
          { label: "FDA review of the two forms", url: "https://www.fda.gov/media/193349/download" },
        ],
      },
      {
        text: "In Rahaman’s fibroblast experiment, only the shorter breakdown product Ac-LKKTE significantly improved scratch closure versus control. The researchers saw no significant difference with Ac-LKKTETQ itself.",
        sources: [{ label: "Cell experiment", url: "https://pubmed.ncbi.nlm.nih.gov/38382158/" }],
      },
      "AminoClub’s lot TB0002 names thymosin β4 without specifying the seven-residue sequence. Peptira’s lot TB5-10-006 identifies thymosin β4 by LC-MS. Neither report establishes Ac-LKKTETQ.",
    ],
    questions: [
      "How does TB-500 relate to endogenous thymosin β4?",
      "What is genuinely known about TB-500 in humans?",
    ],
    mw: 889,
    pkNote: "Ho and colleagues measured the acetylated fragment in horses. Their samples give no circulating half-life for a person.",
    pkSources: [{ label: "Equine plasma and urine", url: "https://pubmed.ncbi.nlm.nih.gov/23084823/" }],
  },

  // ── GnRH analogs ────────────────────────────────────────────────────────
  {
    slug: "leuprolide",
    pkNote: "The label derives three hours from a two-compartment model after an intravenous bolus in healthy men. The depot releases drug over a separate timescale.",
    pkSources: [{ label: "Lupron Depot prescribing information §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=00c486b0-bd7b-4898-834d-8c656e5e73cb" }],
    name: "Leuprolide",
    family: "reproductive-gonadal",
    type: "analog",
    evidence: "Established",
    parent: "gnrh",
    summary: "A GnRH agonist that suppresses the axis through continuous stimulation.",
    class: "GnRH receptor agonist (nonapeptide analog)",
    source: "Synthetic analog of GnRH",
    receptor: "GnRH receptor (GnRHR)",
    receptorActions: { GNRHR: "agonist" },
    mechanism:
      "Leuprolide activates GnRH receptors on pituitary gonadotrophs. Continued stimulation desensitizes these cells, reducing LH and FSH release and lowering gonadal sex hormone production.",
    facts: [
      {
        text: "In men, the early rise in LH stimulates testosterone release before continued leuprolide exposure suppresses it.",
        sources: [
          { label: "Leuprorelin review", url: "https://pubmed.ncbi.nlm.nih.gov/1794035/" },
        ],
      },
      "Depot formulations release the drug over months to sustain the effect.",
    ],
    questions: [
      "Why does a GnRH agonist suppress, rather than stimulate, the axis?",
      "What causes the initial flare with leuprolide?",
    ],
    mw: 1209.4,
    halfLife: "~3 h (depot formulations act for months)",
    halfLifeMin: 180,
  },
  {
    slug: "goserelin",
    name: "Goserelin",
    family: "reproductive-gonadal",
    type: "analog",
    evidence: "Established",
    parent: "gnrh",
    summary: "A gonadotropin-releasing hormone agonist delivered through a sustained-release implant.",
    class: "GnRH receptor agonist (decapeptide analog)",
    source: "Synthetic analog of GnRH",
    receptor: "GnRH receptor (GnRHR)",
    receptorActions: { GNRHR: "agonist" },
    mechanism:
      "Goserelin stimulates pituitary GnRH receptors. The initial rise in gonadotropins gives way to suppression during sustained exposure as the pituitary response diminishes. The implant releases goserelin over weeks.",
    facts: [
      {
        text: "The Zoladex 3.6 mg implant has a 28-day administration interval. Drug release continues during that interval.",
        sources: [
          { label: "Zoladex §§2 and 12", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=294b168b-6e5f-4db9-bf70-d599271458b3" },
        ],
      },
      {
        text: "Section 8.6 describes a different preparation. With goserelin solution, the serum elimination half-life was 4.2 hours in subjects with normal renal function.",
        sources: [
          { label: "Solution pharmacokinetics", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=294b168b-6e5f-4db9-bf70-d599271458b3" },
        ],
      },
      "Renal function also affected clearance in the solution study. The reported half-life reached 12.1 hours in participants with severe renal impairment.",
    ],
    questions: [
      "How does continuous goserelin exposure differ from natural pulsatile GnRH?",
    ],
    mw: 1269.4,
    halfLife: "4.2 h (solution, normal renal function)",
    pkNote: "The model uses the solution estimate in subjects with creatinine clearance above 70 mL/min. It does not model the sustained release of goserelin from an implant.",
    pkSources: [
      { label: "Zoladex §8.6", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=294b168b-6e5f-4db9-bf70-d599271458b3" },
    ],
    halfLifeMin: 252,
  },
  {
    slug: "cetrorelix",
    name: "Cetrorelix",
    family: "reproductive-gonadal",
    type: "analog",
    evidence: "Established",
    parent: "gnrh",
    summary: "A GnRH antagonist — immediate suppression with no flare.",
    class: "GnRH receptor antagonist (decapeptide)",
    source: "Synthetic GnRH antagonist",
    receptor: "GnRH receptor (GnRHR) — competitive antagonist",
    receptorActions: { GNRHR: "antagonist" },
    mechanism:
      "Cetrorelix blocks the GnRH receptor directly, so it suppresses gonadotropin release immediately and without the initial flare that agonists cause. This clean, rapid suppression is the key mechanistic contrast with agonists like leuprolide.",
    facts: [
      "As an antagonist, it produces immediate suppression — no agonist flare.",
      "It is the mechanistic mirror image of GnRH agonists at the same receptor.",
      "The flare-vs-no-flare difference is a clear teaching case in receptor pharmacology.",
    ],
    questions: [
      "Why does a GnRH antagonist avoid the flare that agonists cause?",
      "How do cetrorelix and leuprolide differ at the same receptor?",
    ],
    mw: 1431.0,
    halfLife: "5.0 h (single 0.25 mg subcutaneous dose in healthy women)",
    pkNote: "The 5.0-hour estimate is the median after one 0.25 mg subcutaneous dose in healthy women. Table 1 reports 20.6 hours after repeated 0.25 mg doses and 62.8 hours after one 3 mg dose, with 12 participants per group.",
    pkSources: [
      { label: "Cetrorelix · Table 1", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89f8f8ee-68ac-4ed0-a7e3-ffd6e0c1290a" },
    ],
    halfLifeMin: 300,
  },

  // ── Somatostatin analogs ────────────────────────────────────────────────
  {
    slug: "octreotide",
    name: "Octreotide",
    family: "growth-repair",
    type: "analog",
    evidence: "Established",
    parent: "somatostatin",
    summary: "A somatostatin analog available as an immediate-release injection and a long-acting depot.",
    class: "Somatostatin analog (cyclic octapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors including SSTR2 and SSTR5",
    receptorActions: { SSTR2: "agonist", SSTR5: "agonist" },
    mechanism:
      "Octreotide activates somatostatin receptors and inhibits the release of growth hormone. Separate structural studies captured it bound to SSTR2 and SSTR5. The two clinical formulations differ in how quickly they release the peptide.",
    facts: [
      {
        text: "Cryo-electron microscopy resolved octreotide bound to active human SSTR2 in a complex with a G protein.",
        sources: [
          { label: "SSTR2 structure", url: "https://pubmed.ncbi.nlm.nih.gov/35210615/" },
        ],
      },
      {
        text: "A separate group resolved the octreotide–SSTR5 complex and tested receptor activation.",
        sources: [
          { label: "SSTR5 structure", url: "https://pubmed.ncbi.nlm.nih.gov/38885377/" },
        ],
      },
      {
        text: "The four-week interval in the Sandostatin LAR Depot label describes the injection schedule. The immediate-release product has separate pharmacokinetic data.",
        sources: [
          { label: "Sandostatin LAR Depot", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d0b7fe9e-7000-4b79-ba3b-291ce92c14f9" },
        ],
      },
    ],
    questions: [
      "How does octreotide overcome somatostatin's very short half-life?",
      "Why does receptor-subtype selectivity matter for somatostatin analogs?",
    ],
    mw: 1019.2,
    halfLife: "1.7–1.9 h (Sandostatin Injection)",
    pkNote: "The label reports an apparent plasma half-life of 1.7–1.9 hours for Sandostatin Injection. The model uses the midpoint of 1.8 hours. The LAR depot releases octreotide over weeks.",
    pkSources: [
      { label: "Sandostatin Injection §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e2c9856-1836-49f0-9472-4dbeeb408f39" },
    ],
    halfLifeMin: 108,
  },
  {
    slug: "lanreotide",
    name: "Lanreotide",
    family: "growth-repair",
    type: "analog",
    evidence: "Established",
    parent: "somatostatin",
    summary: "A sustained-release somatostatin analog used in acromegaly and gastroenteropancreatic neuroendocrine tumors.",
    class: "Somatostatin analog (cyclic octapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors, with high affinity for SSTR2 and SSTR5",
    receptorActions: { SSTR2: "agonist", SSTR5: "agonist" },
    mechanism:
      "Lanreotide binds human SSTR2 and SSTR5 with high affinity. The Somatuline Depot label identifies activity at these receptors as the likely basis for inhibition of growth hormone release.",
    facts: [
      {
        text: "Somatuline Depot releases lanreotide gradually after deep subcutaneous injection. Its label reports pharmacokinetics for this formulation.",
        sources: [
          { label: "Somatuline Depot §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d" },
        ],
      },
      {
        text: "The label reports higher binding affinity for human SSTR2 and SSTR5 than for SSTR1, SSTR3 or SSTR4.",
        sources: [
          { label: "Somatuline Depot §12.1", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d" },
        ],
      },
      "Binding affinity describes how readily a ligand binds. The duration of release from the depot is a separate property of the formulation.",
    ],
    questions: [
      "How does lanreotide's depot delivery change somatostatin pharmacology?",
    ],
    mw: 1096.3,
    halfLife: "23–30 days (Somatuline Depot)",
    pkNote: "The Somatuline Depot label reports 23–30 days after one deep subcutaneous injection in healthy subjects. Sustained release contributes to this estimate, so it cannot be used as a simple elimination constant.",
    pkSources: [
      { label: "Somatuline Depot §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d" },
    ],
  },
  {
    slug: "pasireotide",
    name: "Pasireotide",
    family: "growth-repair",
    type: "analog",
    evidence: "Established",
    parent: "somatostatin",
    summary: "A somatostatin analog with activity at four human receptor subtypes.",
    class: "Somatostatin analog (cyclic hexapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors (SSTR1, 2, 3, and 5)",
    receptorActions: { SSTR1: "agonist", SSTR2: "agonist", SSTR3: "agonist", SSTR5: "agonist" },
    mechanism:
      "The Signifor label reports binding to SSTR1, SSTR2, SSTR3 and SSTR5. Pasireotide inhibits ACTH secretion from corticotroph cells, reducing the stimulus for adrenal cortisol production.",
    facts: [
      {
        text: "Table 2 of the Signifor label reports the strongest binding to SSTR5 among the subtypes tested.",
        sources: [
          { label: "Signifor §12.1", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74" },
        ],
      },
      {
        text: "The Cushing disease study measured urinary free cortisol. The clinical endpoint and the receptor binding data come from separate experiments.",
        sources: [
          { label: "Signifor §14", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74" },
        ],
      },
      "A binding assay alone cannot predict how much a patient’s cortisol level will change.",
    ],
    questions: [
      "How does pasireotide's broader receptor profile differ from octreotide's?",
    ],
    mw: 1047.2,
    halfLife: "~12 h (effective, subcutaneous Signifor)",
    pkNote: "The label calculates an effective half-life of about 12 hours from drug accumulation in healthy volunteers receiving subcutaneous pasireotide. This estimate excludes Signifor LAR.",
    pkSources: [
      { label: "Signifor §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a09a25fc-a5a3-0c82-e053-2995a90a5d74" },
    ],
    halfLifeMin: 720,
  },

  // ── GH-axis secretagogue analogs ────────────────────────────────────────
  {
    slug: "tesamorelin",
    name: "Tesamorelin",
    family: "growth-repair",
    type: "analog",
    evidence: "Clinical",
    parent: "ghrh",
    summary: "A 44-residue GHRH analog approved for excess abdominal fat in adults with HIV-associated lipodystrophy.",
    class: "Stabilized GHRH(1-44) analog",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "Tesamorelin is a stabilized analog of human GHRH(1-44) that stimulates pituitary GH secretion and raises IGF-1 while retaining the endogenous pulsatile pattern. In randomized trials it selectively reduced visceral adipose tissue, which is the basis of its approval for HIV-associated lipodystrophy.",
    facts: [
      "The FDA first approved Egrifta in 2010 for adults with HIV-associated lipodystrophy.",
      {
        text: "Falutz and colleagues randomized 412 adults. CT showed a 15.2% fall in visceral fat with tesamorelin and a 5.0% rise with placebo after 26 weeks.",
        sources: [{ label: "Falutz et al., randomized trial, NEJM 2007", url: "https://pubmed.ncbi.nlm.nih.gov/18057338/" }],
      },
      {
        text: "The 2025 Egrifta WR label excludes weight management. It says Egrifta WR and SV are not substitutable and long-term cardiovascular safety remains unknown.",
        sources: [{ label: "Egrifta WR §§1–2, 11", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf" }],
      },
    ],
    questions: [
      "Why does tesamorelin preferentially reduce visceral fat?",
      "How does a GHRH analog preserve pulsatile GH release?",
    ],
    mw: 5136,
    mwApprox: true,
    halfLife: "8 min (Egrifta SV) · 11 min (Egrifta WR)",
    pkNote: "After one subcutaneous dose in healthy subjects, mean elimination half-life was 8 minutes for Egrifta SV and 11 minutes for Egrifta WR. Each estimate applies to its own formulation.",
    pkSources: [
      { label: "Egrifta SV §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d783378-b02d-4f19-99dd-0fc91a042224" },
      { label: "Egrifta WR §12.3", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf" },
    ],
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    family: "growth-repair",
    type: "analog",
    evidence: "Limited",
    parent: "ghrh",
    summary: "A long-acting GHRH analog studied in healthy adults in its albumin-binding form.",
    class: "Modified GHRH(1–29) with a drug affinity complex (DAC) on Lys30",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "Four substitutions change the first 29 residues of GHRH. A modified lysine at position 30 attaches the analog to circulating albumin. The pituitary responds by releasing growth hormone (GH).",
    facts: [
      {
        text: "Jetté’s group detected the albumin conjugate in rat plasma. The 29-residue molecule sold as no-DAC lacks the added lysine. Its half-life needs a separate measurement.",
        sources: [
          { label: "Developer experiments", url: "https://pubmed.ncbi.nlm.nih.gov/15817669/" },
          { label: "FDA structural comparison", url: "https://www.fda.gov/media/183819/download" },
        ],
      },
      {
        text: "In healthy adults, a single injection raised mean GH concentrations for at least six days and mean IGF-1 concentrations for nine to eleven days.",
        sources: [
          { label: "Human CJC-1295 study", url: "https://pubmed.ncbi.nlm.nih.gov/16352683/" },
        ],
      },
      {
        text: "A week after long-acting CJC-1295, Ionescu and Frohman measured a 7.5-fold rise in GH between pulses in healthy men. Pulse frequency and magnitude were unchanged. Neither experiment tested strength or recovery.",
        sources: [{ label: "Overnight sampling", url: "https://pubmed.ncbi.nlm.nih.gov/17018654/" }],
      },
    ],
    questions: [
      "How does the DAC modification extend CJC-1295's half-life?",
      "How does a GHRH analog differ from directly administering growth hormone?",
    ],
    mw: 3647,
    mwApprox: true,
    halfLife: "5.8–8.1 days (DAC form)",
    pkNote: "Teichman and colleagues estimated the half-life of the albumin-binding drug in healthy adults after subcutaneous injection. They measured GH and IGF-1 on separate curves.",
    pkSources: [
      { label: "Human pharmacokinetics", url: "https://pubmed.ncbi.nlm.nih.gov/16352683/" },
    ],
  },
  {
    slug: "sermorelin",
    pkNote: "Esposito and colleagues cite about 10–20 minutes for circulating GRF(1–29) in humans as background to work on modified analogs. That source does not narrow the estimate to 11–12 minutes or time the pituitary GH response.",
    pkSources: [{ label: "Esposito et al. (2003)", url: "https://pubmed.ncbi.nlm.nih.gov/14499707/" }],
    name: "Sermorelin",
    family: "growth-repair",
    type: "analog",
    evidence: "Clinical",
    parent: "ghrh",
    summary: "Sermorelin is GHRH(1–29), formerly marketed in the United States as Geref.",
    class: "GHRH(1-29) analog — the shortest fully active GHRH fragment",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "Sermorelin corresponds to the first 29 residues of human growth hormone-releasing hormone. It activates GHRH receptors on pituitary cells, stimulating the release of endogenous growth hormone.",
    facts: [
      {
        text: "Prakash and Goa’s 1999 review distinguished the rapid pituitary response from the more limited evidence for growth in prepubertal children.",
        sources: [{ label: "Pediatric clinical review, BioDrugs 1999", url: "https://pubmed.ncbi.nlm.nih.gov/18031173/" }],
      },
      {
        text: "FDA approved diagnostic Geref on December 28, 1990 and the treatment for children with growth failure due to idiopathic GH deficiency on September 26, 1997.",
        sources: [
          { label: "Diagnostic Geref", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=019863" },
          { label: "Pediatric Geref", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=020443" },
        ],
      },
      {
        text: "Marketing ended in 2008 and the approvals were withdrawn in 2009. In 2013 FDA determined that safety or effectiveness concerns had not prompted removal from sale.",
        sources: [
          { label: "Federal Register determination", url: "https://www.govinfo.gov/content/pkg/FR-2013-03-04/html/2013-04827.htm" },
        ],
      },
    ],
    questions: [
      "Why is GHRH(1-29) sufficient for full GHRH activity?",
      "How does sermorelin-driven GH release differ from exogenous GH?",
    ],
    mw: 3358,
    mwApprox: true,
    halfLife: "~11-12 min",
    halfLifeMin: 11,
  },
  {
    slug: "ipamorelin",
    name: "Ipamorelin",
    family: "growth-repair",
    type: "analog",
    evidence: "Preclinical",
    parent: "ghrelin",
    summary: "A growth hormone secretagogue studied in endocrine experiments and a postoperative bowel recovery trial.",
    class: "Synthetic pentapeptide GH secretagogue (GHRP)",
    source: "Synthetic ghrelin-receptor agonist",
    receptor: "Growth hormone secretagogue receptor (GHS-R1a)",
    receptorActions: { GHSR: "agonist" },
    mechanism:
      "Ipamorelin is a five-residue agonist at the ghrelin receptor. Pituitary cells release growth hormone (GH) in response. The human trials measured a hormone pulse and tolerance of solid food in separate populations.",
    facts: [
      {
        text: "Raun and colleagues found no significant difference in ACTH or cortisol responses between ipamorelin and GHRH in swine. That comparison leaves the human cortisol response unresolved.",
        sources: [
          { label: "Animal pharmacology", url: "https://pubmed.ncbi.nlm.nih.gov/9849822/" },
        ],
      },
      {
        text: "Beck’s phase 2 trial enrolled 117 adults after bowel resection and included 114 in the analysis. Median time from the first dose to a tolerated solid meal was 25.3 hours with ipamorelin and 32.6 with placebo (P = 0.15). No efficacy comparison reached statistical significance.",
        sources: [
          { label: "Postoperative trial", url: "https://pubmed.ncbi.nlm.nih.gov/25331030/" },
        ],
      },
      {
        text: "In Gobburu’s study of healthy men, GH peaked about 40 minutes after infusion began. The hormone peak gives no measure of strength or muscle growth.",
        sources: [
          { label: "Human infusion study", url: "https://pubmed.ncbi.nlm.nih.gov/10496658/" },
        ],
      },
    ],
    questions: [
      "How does ipamorelin's selectivity differ from earlier GHRPs?",
      "Why are GHS-R agonists and GHRH analogs often combined?",
    ],
    mw: 711.9,
    halfLife: "~2 h (infusion in healthy men)",
    pkNote: "The two-hour terminal half-life describes circulating ipamorelin after infusion in healthy men. The earlier peak belongs to the GH response.",
    pkSources: [
      { label: "Human pharmacokinetics", url: "https://pubmed.ncbi.nlm.nih.gov/10496658/" },
    ],
    halfLifeMin: 120,
  },

  // ── Melanocortin analog ─────────────────────────────────────────────────
  {
    slug: "pt-141",
    pkNote: "After a single subcutaneous injection of Vyleesi, the mean terminal half-life was about 2.7 hours. Individual values ranged from 1.9 to 4.0 hours.",
    pkSources: [{ label: "Vyleesi prescribing information §12.3", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf" }],
    name: "Bremelanotide",
    abbr: "PT-141",
    family: "melanocortins",
    type: "analog",
    evidence: "Clinical",
    parent: "alpha-msh",
    summary: "An FDA-approved melanocortin agonist for hypoactive sexual desire.",
    class: "Cyclic heptapeptide melanocortin agonist (α-MSH analog)",
    source: "Synthetic melanocortin-receptor agonist",
    receptor: "Melanocortin receptors (MC4R, with MC1R activity)",
    receptorActions: { MC4R: "agonist", MC1R: "agonist", MC3R: "agonist", MC5R: "agonist", MC2R: "agonist" },
    mechanism:
      "Bremelanotide activates several melanocortin receptors, including MC4R and MC1R. The Vyleesi label leaves open how this activity relates to improvement in hypoactive sexual desire disorder.",
    facts: [
      "FDA-approved (2019, as Vyleesi) for premenopausal hypoactive sexual desire disorder.",
      {
        text: "Section 12.1 of the prescribing information identifies receptor activity and says the mechanism of benefit in HSDD is unknown.",
        sources: [
          { label: "Vyleesi §12.1", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf" },
        ],
      },
    ],
    questions: [
      "How does MC4R agonism influence sexual desire centrally?",
      "How does bremelanotide's mechanism differ from PDE5 inhibitors?",
    ],
    mw: 1025.2,
    halfLife: "~2.7 h (mean, subcutaneous)",
    halfLifeMin: 162,
  },

  // ── Mitochondrial-derived peptides ──────────────────────────────────────
  {
    slug: "mots-c",
    name: "MOTS-c",
    family: "mitochondrial",
    type: "endogenous",
    evidence: "Preclinical",
    summary: "MOTS-c improved insulin sensitivity in mice. Researchers measured the body’s own peptide in men who exercised.",
    class: "Mitochondrial-derived peptide (16 aa, encoded in 12S rRNA)",
    source: "Encoded in mitochondrial DNA",
    receptor: "Metabolic signaling under study. No established surface receptor.",
    receptorActions: "unidentified",
    mechanism:
      "The mitochondrial 12S rRNA gene contains the sequence for MOTS-c. Lee’s group linked changes in folate metabolism to AMPK activation in cells. The insulin sensitivity experiments used mice.",
    facts: [
      {
        text: "Reynolds and colleagues measured running time and distance in young male CD-1 mice. Every mouse in the higher-dose group reached the sprint stage, compared with one in six controls.",
        sources: [
          { label: "Mouse performance experiments, Fig. 2", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/" },
        ],
      },
      {
        text: "Reynolds recruited ten healthy young men for a cycling study. Four hours after exercise, circulating MOTS-c had returned to baseline while the muscle signal remained elevated. The men received no peptide.",
        sources: [
          { label: "Exercise study", url: "https://pubmed.ncbi.nlm.nih.gov/33473109/" },
        ],
      },
      {
        text: "In mice, Lee and colleagues reported that MOTS-c prevented insulin resistance on a high-fat diet. The human cycling study did not test that effect.",
        sources: [{ label: "Cell metabolism and mouse experiments", url: "https://pubmed.ncbi.nlm.nih.gov/25738459/" }],
      },
      {
        text: "Hudson Biotech registered a placebo comparison in adults with prediabetes. The planned 12-week endpoint is the Matsuda index of insulin sensitivity. The entry names MOTS-c without specifying its sequence and posts no results.",
        sources: [{ label: "Sponsor registration NCT07505745", url: "https://clinicaltrials.gov/study/NCT07505745" }],
      },
    ],
    questions: [
      "What makes mitochondrial-derived peptides like MOTS-c unusual?",
      "How does MOTS-c relate to metabolism and exercise?",
    ],
    mw: 2174.6,
    pkNote: "The fall in circulating MOTS-c after cycling reflects the body’s own production and clearance. It gives no half-life for administered MOTS-c in people.",
    pkSources: [{ label: "Exercise time course, Fig. 1", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/" }],
  },
  {
    slug: "humanin",
    name: "Humanin",
    family: "mitochondrial",
    type: "endogenous",
    evidence: "Preclinical",
    summary: "Humanin protected cultured neurons. The blood glucose experiment in diabetic rats used a modified peptide.",
    class: "Mitochondrial-derived peptide (24 residues in the original report)",
    source: "Identified through a neuronal cell survival screen",
    receptor: "Proposed receptors incl. a trimeric receptor and intracellular targets",
    receptorActions: { HN_COMPLEX: "cellActivation" },
    mechanism:
      "Hashimoto and colleagues screened for factors that protected cultured neuronal cells from death associated with familial Alzheimer’s disease mutations. Later work implicated a receptor complex containing CNTFRα, WSX-1 and gp130 in a neuronal response to humanin.",
    facts: [
      {
        text: "Hashimoto and colleagues used an F11 neuronal hybrid cell line engineered to express mutant amyloid precursor protein. Humanin protected the cells against death in that model.",
        sources: [
          { label: "Original cell screen", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/" },
        ],
      },
      {
        text: "Follow-up experiments implicated a cytokine receptor complex in the neuronal response. Identifying a receptor complex and establishing where the peptide is translated are separate questions.",
        sources: [
          { label: "Receptor study", url: "https://pubmed.ncbi.nlm.nih.gov/19386761/" },
        ],
      },
      {
        text: "Muzumdar and colleagues measured insulin sensitivity in rats given humanin. In a separate experiment, glucose fell by nearly half in Zucker diabetic fatty rats given the analog HNGF6A. In people, the investigators compared circulating humanin across ages.",
        sources: [{ label: "Rat interventions and human measurements, Figs. 7–8", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0006334" }],
      },
    ],
    questions: [
      "What is humanin's cytoprotective role?",
      "How do humanin and MOTS-c compare as mitochondrial-derived peptides?",
    ],
    mw: 2687.1,
    pkNote: "Chin and colleagues tracked HNG and HNGF6A in mice and HNG in rats. Their estimates leave the half-life of native humanin in people unknown.",
    pkSources: [{ label: "Rodent analog study", url: "https://pubmed.ncbi.nlm.nih.gov/23836030/" }],
  },

  // ── Additional research peptides ────────────────────────────────────────
  {
    slug: "epitalon",
    name: "Epitalon",
    family: "repair",
    type: "research",
    evidence: "Limited",
    summary: "A synthetic tetrapeptide studied for telomerase activity in cultured human cells.",
    class: "Synthetic tetrapeptide (Ala-Glu-Asp-Gly)",
    source: "Synthetic; modeled on a pineal peptide preparation",
    receptor: "No established receptor; proposed effects on telomerase and pineal signaling",
    receptorActions: "unidentified",
    mechanism:
      "Epitalon, also spelled Epithalon, is the tetrapeptide Ala-Glu-Asp-Gly. A developing-group experiment measured telomerase activity and telomere length in cultured fibroblasts. Human lifespan was outside that experiment.",
    facts: [
      {
        text: "The developing group reported telomerase activity and telomere elongation after adding Epithalon to telomerase-negative human fetal fibroblast cultures.",
        sources: [
          { label: "Fibroblast experiment", url: "https://pubmed.ncbi.nlm.nih.gov/12937682/" },
          { label: "Khavinson et al., cell division follow-up, 2004", url: "https://pubmed.ncbi.nlm.nih.gov/15455129/" },
        ],
      },
      {
        text: "Epithalamin is a bovine pineal extract. Results reported for the extract cannot be assigned to synthetic AEDG without a separate test.",
        sources: [
          { label: "Review of peptide identity", url: "https://pubmed.ncbi.nlm.nih.gov/40141333/" },
        ],
      },
      "The experiment measured telomeres in cells. It did not follow people over time.",
    ],
    questions: [
      "What is actually established about epitalon versus what is claimed?",
      "Why is the longevity evidence for epitalon considered limited?",
    ],
    mw: 390.4,
    pkNote: "The fibroblast experiment provides no measurement of clearance in people.",
  },
  {
    slug: "selank",
    name: "Selank",
    family: "neuropeptides",
    type: "research",
    evidence: "Limited",
    summary: "A synthetic heptapeptide based on tuftsin and studied for effects on neurotransmission.",
    class: "Synthetic heptapeptide (tuftsin analog)",
    source: "Synthetic; based on the immunopeptide tuftsin",
    receptor: "No single receptor established in the cited gene-expression study",
    receptorActions: "unidentified",
    mechanism:
      "Selank extends the tuftsin sequence by three residues. A study in rats examined the expression of genes related to neurotransmission, including genes for GABA receptor subunits. The authors proposed a possible effect on GABA signaling.",
    facts: [
      {
        text: "The investigators measured expression of 84 genes in rat frontal cortex one and three hours after exposure to Selank or GABA.",
        sources: [
          { label: "Rat gene-expression study", url: "https://pubmed.ncbi.nlm.nih.gov/26924987/" },
        ],
      },
      "The panel included genes for transporters, ion channels and several receptor subunits.",
      "A change in gene expression leaves both direct receptor binding and clinical effects on anxiety unresolved.",
    ],
    questions: [
      "What does the evidence actually show for selank?",
      "How does selank relate to the endogenous peptide tuftsin?",
    ],
    mw: 751.9,
    mwApprox: true,
    pkNote: "The cited rat study does not establish a human plasma half-life for Selank or how long any effect in the brain lasts.",
  },
  {
    slug: "ss-31",
    name: "Elamipretide",
    abbr: "SS-31",
    family: "repair",
    type: "research",
    evidence: "Clinical",
    summary: "Elamipretide is a cardiolipin-binding peptide with accelerated FDA approval for a defined Barth syndrome population.",
    class: "Synthetic mitochondria-targeting tetrapeptide (Szeto-Schiller)",
    source: "Synthetic; not derived from an endogenous hormone",
    receptor: "Cardiolipin in the inner mitochondrial membrane",
    receptorActions: "indirect",
    mechanism:
      "Elamipretide binds cardiolipin in the inner mitochondrial membrane. Researchers have studied how that interaction affects mitochondrial structure and function. The clinical record for Barth syndrome measures muscle strength.",
    facts: [
      {
        text: `On ${FORZINITY_FDA_APPROVAL_DATE}, the FDA granted accelerated approval to Forzinity to improve muscle strength in adults and children with Barth syndrome weighing at least 30 kg.`,
        sources: [
          { label: "FDA approval letter", url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2025/215244Orig1s000Approv.pdf" },
        ],
      },
      {
        text: "Cardiolipin in the inner mitochondrial membrane is the molecular target studied in the elamipretide literature.",
        sources: [
          { label: "Mechanism review", url: "https://pubmed.ncbi.nlm.nih.gov/39940712/" },
        ],
      },
      {
        text: "Ten participants entered the open-label extension. The FDA used improvement in knee extensor muscle strength as an intermediate clinical endpoint. Continued approval may depend on confirmation of clinical benefit.",
        sources: [
          { label: "Forzinity §§1 and 14", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=146bf34c-76f2-48db-ac07-fb29cce2cd75" },
        ],
      },
    ],
    questions: [
      "How does binding cardiolipin protect mitochondrial function?",
      "What did the elamipretide trials establish, and where did they disappoint?",
    ],
    mw: 639.8,
    halfLife: "~4 h (subcutaneous)",
    pkNote: "Four hours remains a catalog estimate. The Forzinity label describes subcutaneous exposure without reporting a terminal half-life.",
    halfLifeMin: 240,
  },
  {
    slug: "aod-9604",
    name: "AOD-9604",
    family: "growth-repair",
    type: "research",
    evidence: "Limited",
    summary: "A modified growth hormone fragment that increased fat oxidation in mice and missed its weight-loss endpoint in adults.",
    class: "Tyr-hGH(177–191), a modified 16-residue fragment",
    source: "Synthetic fragment of human growth hormone",
    receptor: "No established receptor; a proposed lipolytic action separate from GH's growth effects",
    receptorActions: { GHR: "inactive" },
    mechanism:
      "AOD-9604 derives from the C-terminal region of growth hormone. Investigators measured fat oxidation in mice and tested receptor binding separately in cells expressing human growth hormone receptors.",
    facts: [
      {
        text: "After 14 days, obese ob/ob mice given AOD-9604 gained less weight and oxidized more fat than controls. Heffernan’s group also studied lean C57BL/6J mice and found no competition at the human GH receptor in a cell assay.",
        sources: [
          { label: "Mouse and cell study", url: "https://pubmed.ncbi.nlm.nih.gov/11673763/" },
        ],
      },
      {
        text: "Witkamp’s 2011 review reports that obesity development stopped in 2007 after a trial involving 536 people. The sponsor’s filing distinguishes enrollment from randomization.",
        sources: [
          { label: "Secondary account", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3130908/" },
        ],
      },
      {
        text: "The OPTIONS trial randomized 502 adults to oral AOD-9604 or placebo. The sponsor reported less than 1 kg of additional weight loss in every dose group. The differences from placebo were nonsignificant at the primary 12-week assessment and the secondary 24-week assessment.",
        sources: [
          { label: "FDA review of the filing, pp. 21–22", url: "https://www.fda.gov/media/183584/download" },
          { label: "Metabolic Pharmaceuticals filing", url: "https://www.sec.gov/Archives/edgar/vprr/0702/07021963.pdf" },
        ],
      },
    ],
    questions: [
      "What is the proposed lipolytic mechanism of AOD-9604?",
      "Why did AOD-9604's obesity trials fail to show benefit?",
    ],
    mw: 1815,
    mwApprox: true,
    pkNote: "The roughly three-minute estimate in FDA’s review comes from intravenous administration in pigs. It gives no human half-life for the oral fragment.",
    pkSources: [{ label: "FDA pharmacokinetic review", url: "https://www.fda.gov/media/183584/download" }],
  },
  {
    slug: "kpv",
    name: "KPV",
    family: "melanocortins",
    type: "research",
    evidence: "Preclinical",
    summary: "A three-residue fragment of α-MSH studied in intestinal cells and mouse models of colitis.",
    class: "Tripeptide (Lys-Pro-Val) — α-MSH(11-13)",
    source: "Synthetic; the C-terminal fragment of α-MSH",
    receptor: "PepT1 mediates cellular uptake. No direct receptor is established here.",
    receptorActions: "indirect",
    mechanism:
      "KPV consists of the final three residues of α-MSH. In intestinal epithelial and immune cells, the transporter PepT1 carried KPV into the cell. Researchers then measured inflammatory signaling and cytokine secretion.",
    facts: [
      {
        text: "In cultured cells, investigators linked PepT1 uptake to lower NF-κB and MAP kinase signaling.",
        sources: [
          { label: "Cell experiments", url: "https://pubmed.ncbi.nlm.nih.gov/18061177/" },
        ],
      },
      {
        text: "The same paper reported lower inflammatory cytokine expression in mice with DSS- or TNBS-induced colitis.",
        sources: [
          { label: "Mouse experiments", url: "https://pubmed.ncbi.nlm.nih.gov/18061177/" },
        ],
      },
      "These experiments leave human efficacy and effects on appetite or pigmentation unresolved.",
    ],
    questions: [
      "How does KPV keep α-MSH's anti-inflammatory effect without pigmentation?",
      "What role does the PepT1 transporter play in KPV's gut activity?",
    ],
    mw: 342.4,
    pkNote: "The cited uptake and colitis experiments do not establish a human plasma half-life.",
  },
  {
    slug: "dsip",
    name: "Delta sleep-inducing peptide",
    abbr: "DSIP",
    family: "neuropeptides",
    type: "research",
    evidence: "Limited",
    summary: "A nine-residue peptide named for a proposed effect on delta-wave sleep.",
    class: "Nonapeptide (Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu)",
    source: "Originally reported in rabbit cerebral venous blood",
    receptor: "No established receptor; no defined signaling pathway",
    receptorActions: "unidentified",
    mechanism:
      "The original report described a peptide isolated from rabbit cerebral venous blood. Later investigators used antibodies to detect DSIP-like material in human plasma. An antibody signal alone cannot identify the sequence of the molecule that produced it.",
    facts: [
      {
        text: "The review traces the original isolation report to rabbit cerebral venous blood in 1977. Its authors judged the evidence for a natural sleep factor weak.",
        sources: [
          { label: "DSIP review", url: "https://pubmed.ncbi.nlm.nih.gov/16539679/" },
        ],
      },
      {
        text: "A radioimmunoassay detected DSIP-like material in unextracted human plasma. The authors described the finding as immunoreactivity.",
        sources: [
          { label: "Human plasma assay", url: "https://pubmed.ncbi.nlm.nih.gov/6895671/" },
        ],
      },
      "The physiological role of DSIP in sleep remains unresolved.",
    ],
    questions: [
      "Why has DSIP's namesake sleep effect been so hard to replicate?",
      "What would it take to establish a receptor and pathway for DSIP?",
    ],
    mw: 848.8,
    pkNote: "The cited plasma assay does not establish an elimination half-life for sequence-confirmed DSIP in people.",
  },
  {
    slug: "semax",
    name: "Semax",
    family: "melanocortins",
    type: "research",
    evidence: "Limited",
    summary: "An ACTH-derived synthetic peptide studied in rat brain tissue.",
    class: "Synthetic heptapeptide — ACTH(4-7) extended with Pro-Gly-Pro",
    source: "Synthetic; based on the melanocortin fragment ACTH(4-10)",
    receptor: "Specific binding reported in rat basal forebrain. Receptor identity remains unresolved.",
    receptorActions: "unidentified",
    mechanism:
      "Semax contains the ACTH(4–7) sequence followed by Pro-Gly-Pro. Dolotov and colleagues measured binding in rat basal forebrain and examined levels of brain-derived neurotrophic factor (BDNF) in two brain regions.",
    facts: [
      {
        text: "Three hours after intranasal Semax, Dolotov and colleagues reported higher BDNF protein levels in rat basal forebrain. They found no corresponding increase in the cerebellum.",
        sources: [
          { label: "Rat brain study", url: "https://pubmed.ncbi.nlm.nih.gov/16635254/" },
        ],
      },
      "The experiment measured a protein concentration. It did not establish whether BDNF mediates a cognitive effect in humans.",
      "Evidence for a clinical effect would require a defined patient population and a controlled comparison.",
    ],
    questions: [
      "How does Semax keep ACTH's neuroactivity while dropping its hormonal effect?",
      "How robust is the evidence that Semax raises BDNF?",
    ],
    mw: 813.9,
    pkNote: "The cited rat study does not establish a human plasma half-life for Semax or how long any effect in the brain lasts.",
  },
  {
    slug: "ara-290",
    name: "Cibinetide",
    abbr: "ARA-290",
    family: "repair",
    type: "research",
    evidence: "Investigational",
    summary: "An erythropoietin-derived peptide designed to investigate tissue protection without stimulating red blood cell production.",
    class: "Synthetic 11-mer from erythropoietin's helix-B domain",
    source: "Synthetic; models the helix-B surface of erythropoietin",
    receptor: "Proposed innate repair receptor (EPOR–CD131)",
    receptorActions: { IRR: "proposedAgonist" },
    mechanism:
      "Cibinetide, also called ARA-290, was designed to study tissue protection through a proposed EPOR–CD131 receptor complex. The clinical study in sarcoidosis measured nerve fibers in the cornea and skin alongside pain scores.",
    facts: [
      {
        text: "An islet transplant experiment examined graft function in mice. The human sarcoidosis trial examined different outcomes.",
        sources: [
          { label: "Mouse graft study", url: "https://pubmed.ncbi.nlm.nih.gov/32345869/" },
        ],
      },
      {
        text: "Culver and colleagues randomized 64 people with sarcoidosis and nerve fiber loss. At day 28 the 4 mg group showed an increase in corneal nerve fiber area relative to placebo (P = 0.012).",
        sources: [
          { label: "Phase 2b trial", url: "https://pubmed.ncbi.nlm.nih.gov/28475703/" },
          { label: "Registry", url: "https://clinicaltrials.gov/study/NCT02039687" },
        ],
      },
      {
        text: "Pain improved across groups. Among participants with moderate to severe pain, the difference between 4 mg and placebo was statistically inconclusive (P = 0.157).",
        sources: [
          { label: "Pain subgroup", url: "https://pubmed.ncbi.nlm.nih.gov/28475703/" },
        ],
      },
    ],
    questions: [
      "How does the innate repair receptor differ from the classical erythropoietin receptor?",
      "Why does copying only EPO's helix-B strip out the blood-cell effect?",
    ],
    mw: 1257,
    mwApprox: true,
    pkNote: "A review cites a plasma half-life of about two minutes for ARA-290. Its abstract does not specify a human study population or route for that figure.",
    pkSources: [
      { label: "Mechanism review", url: "https://pubmed.ncbi.nlm.nih.gov/25728128/" },
    ],
  },
];

// Physical properties, merged onto the base records. Values are reference-grade
// approximations for the NATIVE/endogenous hormone — average MW in daltons and a
// representative circulating half-life. Engineered analogs differ substantially.
// Glycoprotein MWs vary with glycosylation (mwApprox).
const PROPS: Record<string, Pick<Hormone, "mw" | "mwApprox" | "halfLife" | "halfLifeMin">> = {
  "glp-1": { mw: 3297.7, halfLife: "~1–2 min (native; DPP-4 cleaved)", halfLifeMin: 1.5 },
  gip: { mw: 4983.6, halfLife: "~5–7 min (native; DPP-4)", halfLifeMin: 6 },
  glucagon: { mw: 3482.8, halfLife: "~3–6 min", halfLifeMin: 5 },
  amylin: { mw: 3903.3, halfLife: "~13 min (native)", halfLifeMin: 13 },
  insulin: { mw: 5807.6, halfLife: "~4–6 min", halfLifeMin: 5 },
  "growth-hormone": { mw: 22124, mwApprox: true, halfLife: "~10–20 min", halfLifeMin: 15 },
  "igf-1": { mw: 7649, halfLife: "~12–16 h bound to IGFBPs (~10 min unbound)", halfLifeMin: 720 },
  ghrh: { mw: 5039.6, halfLife: "~7–50 min", halfLifeMin: 10 },
  ghrelin: { mw: 3370.9, halfLife: "~30 min (acyl-ghrelin)", halfLifeMin: 30 },
  somatostatin: { mw: 1637.9, halfLife: "~1–3 min (very short)", halfLifeMin: 2 },
  "alpha-msh": { mw: 1664.9, halfLife: "~minutes (very short)", halfLifeMin: 5 },
  acth: { mw: 4541.1, halfLife: "~10–20 min", halfLifeMin: 15 },
  oxytocin: { mw: 1007.2, halfLife: "~1–6 min", halfLifeMin: 3 },
  vasopressin: { mw: 1084.2, halfLife: "~15–30 min", halfLifeMin: 20 },
  crh: { mw: 4757.5, halfLife: "~minutes (biphasic clearance)", halfLifeMin: 30 },
  trh: { mw: 362.4, halfLife: "~2–5 min", halfLifeMin: 4 },
  // Human PYY(3–36), UniProt P10082 residues 31–64, amidated. C184H288N56O54.
  pyy: { mw: 4148.6, mwApprox: true, halfLife: "~minutes", halfLifeMin: 8 },
  cck: { mw: 1143.3, mwApprox: true, halfLife: "~1–2.5 min", halfLifeMin: 2 },
  secretin: { mw: 3039.5, halfLife: "~4 min", halfLifeMin: 4 },
  motilin: { mw: 2698.1, halfLife: "~4–5 min", halfLifeMin: 5 },
  gnrh: { mw: 1182.3, halfLife: "~2–4 min", halfLifeMin: 3 },
  lh: { mw: 30000, mwApprox: true, halfLife: "~20 min", halfLifeMin: 20 },
  fsh: { mw: 35500, mwApprox: true, halfLife: "~3–4 h", halfLifeMin: 210 },
  kisspeptin: { mw: 1302.5, mwApprox: true, halfLife: "~4–30 min (by fragment)" },
  hcg: { mw: 36700, mwApprox: true, halfLife: "~24–36 h", halfLifeMin: 1800 },
};

// Per-monograph refrains. One line each, threading the molecule back to the
// ideas on /why-peptides: signalling as a language, brevity as design, and the
// engineering now rewriting it. Written against each summary so the two
// complement rather than repeat, and kept together here so the voice can be
// read and tuned as a body of copy rather than hunted through 1,700 lines.
//
// RULE for the thinly-evidenced entries — the research peptides graded
// Preclinical or Limited: the refrain is reverent about the BIOLOGY and honest
// about the evidence. It never sells the compound. Where a molecule's story is
// mostly marketing, the line says so.
const THREADS: Record<string, string> = {
  // ── Incretins & metabolic ──
  "glp-1":
    "DPP-4 cuts native GLP-1 near its N terminus. The intact hormone has a circulating half-life of about two minutes.",
  gip:
    "When six volunteers drank glucose, they secreted more insulin than when an infusion reproduced the same blood glucose profile.",
  glucagon:
    "In the liver, glucagon stimulates the breakdown of glycogen. In the gut, cells process the same precursor into GLP-1.",
  amylin:
    "In 1987, researchers isolated a 37-residue peptide from amyloid deposits in human pancreatic islets.",
  insulin:
    "In January 1922, Leonard Thompson became the first person treated with insulin for diabetes.",
  semaglutide:
    "Two substitutions and a fatty side chain extend the time a GLP-1 analog spends in circulation.",
  tirzepatide:
    "SURMOUNT-5 tells us how much weight people lost on each drug. The contribution of each receptor remains open.",
  liraglutide:
    "A 16-carbon fatty acid helps liraglutide bind albumin, extending its half-life to about 13 hours and allowing once-daily use.",
  exenatide:
    "The Gila monster peptide has glycine where human GLP-1 has alanine. That difference changes how DPP-4 handles it.",
  retatrutide:
    "The same peptide reached three receptors. The weight trial measured their combined effect.",
  survodutide:
    "A biopsy could meet the MASH endpoint while showing no change in fibrosis.",
  brenipatide:
    "A plasma concentration curve gives a time course. It cannot tell us whether participants drink less.",
  pramlintide:
    "Three positions distinguish pramlintide from human amylin. All three contain proline in the analog.",
  cagrilintide:
    "Of the 3,417 participants in REDEFINE 1, 302 received cagrilintide alone.",
  eloralintide:
    "The monotherapy trial used placebo as its comparator. The combination study included tirzepatide alone.",
  amycretin:
    "Two hormones written into one chain rather than mixed in one syringe — the difference between a combination and a molecule.",
  "maridebart-cafraglutide":
    "Every active arm delivered the antibody and the GLP-1 peptides together.",

  // ── Growth & repair ──
  "growth-hormone":
    "In the same nine adults, continuous and pulsed growth hormone exposure had different effects on IGF-1 and fat breakdown.",
  "igf-1":
    "Growth hormone stimulates the liver to produce IGF-1. Circulating IGF-1 feeds back on the pituitary to limit further growth hormone release.",
  "igf-2":
    "The same gene has several promoters. Which one is active matters when tracing IGF-2 to a parental copy.",
  mgf:
    "Two preparations called MGF gave different results in the same receptor assay.",
  "igf-1-lr3":
    "A phosphorylation measurement in cultured cells tells us little about how long LR3 circulates in people.",
  ghrh:
    "When GHRH reaches the anterior pituitary, somatotrophs release stored growth hormone.",
  ghrelin:
    "All nine volunteers ate more at the buffet during ghrelin infusion than during saline infusion.",
  somatostatin:
    "Growth hormone release rose when investigators stopped a somatostatin infusion.",
  octreotide:
    "One octreotide study captured the peptide bound to SSTR2. Another resolved it bound to SSTR5.",
  lanreotide:
    "The depot continues to release lanreotide as the body clears the drug from blood.",
  pasireotide:
    "The binding table measures affinity at four receptors. The clinical trial measures urinary free cortisol.",
  tesamorelin:
    "Proof the axis can be addressed at its top: ask the pituitary properly and the body still does the arithmetic itself.",
  "cjc-1295":
    "A week later, the biggest change in growth hormone came between pulses.",
  sermorelin:
    "The diagnostic product tested the pituitary response. The pediatric product used that response to treat growth hormone deficiency.",
  ipamorelin:
    "The bowel surgery trial measured time to a tolerated meal. A peak in growth hormone answers a different question.",
  "aod-9604":
    "The mouse experiment measured fat oxidation. The human program had to show a difference in body weight.",

  // ── Melanocortins ──
  "alpha-msh":
    "Even in cells from adult human skin, the culture medium changed the pigment response to α-MSH.",
  acth:
    "Pituitary cells cut ACTH from a larger protein called POMC. ACTH activates MC2R in the adrenal cortex, stimulating cortisol production.",
  "pt-141":
    "Followed past appetite into desire — the melanocortin family surfacing somewhere nobody thought to look, and approved for it.",
  kpv:
    "PepT1 carried three residues into intestinal cells. The investigators tracked the inflammatory signals that followed.",
  semax:
    "Three hours after exposure, the investigators saw a BDNF increase in one rat brain region and none in the other.",

  // ── Neuropeptides ──
  oxytocin:
    "In the social withdrawal trial, scores fell by nearly the same amount in the oxytocin and placebo groups.",
  vasopressin:
    "Vasopressin differs from oxytocin at two of nine positions. It promotes water reabsorption through renal V2 receptors and constricts blood vessels through V1a receptors.",
  crh:
    "Hypothalamic CRH triggers pituitary ACTH release. ACTH stimulates adrenal cortisol production, and cortisol feeds back on the pituitary to reduce ACTH release.",
  trh:
    "Three residues form TRH, which stimulates release of both TSH and prolactin from the pituitary.",
  selank:
    "The investigators measured gene expression in rat frontal cortex at one and three hours.",
  dsip:
    "An antibody recognized material in human plasma. Identifying the nine residues requires another measurement.",

  // ── Gut & appetite ──
  pyy:
    "The rise in circulating PYY3–36 after a meal tracks how many calories the meal contained.",
  cck:
    "After a meal, CCK stimulates the gallbladder to contract and the pancreas to release digestive enzymes.",
  secretin:
    "An intestinal extract stimulated pancreatic secretion after the researchers injected it into the bloodstream.",
  motilin:
    "Between meals, peaks in motilin coincide with the strong gastric contractions of phase III of the migrating motor complex.",

  // ── Reproductive & gonadal ──
  gnrh:
    "Pulses of GnRH stimulate LH and FSH release. Continuous exposure to a GnRH agonist eventually suppresses both.",
  lh:
    "LH and hCG bind the same receptor. In a cell assay, the response depended on which hormone bound it.",
  fsh:
    "In ovarian follicles, FSH stimulates granulosa cells to convert androgens into estrogens.",
  kisspeptin:
    "The gate above the gate. Finding it rewrote where the reproductive axis was thought to begin.",
  hcg:
    "LH and hCG bind the same receptor, LHCGR. In early pregnancy, hCG sustains progesterone production by the corpus luteum.",
  leuprolide:
    "Leuprolide initially raises LH and FSH. With sustained exposure, the pituitary becomes less responsive and both hormone levels fall.",
  goserelin:
    "A 28-day implant interval and a 4.2-hour elimination estimate describe different formulations of goserelin.",
  cetrorelix:
    "Blocking the receptor outright rather than exhausting it — the same endpoint reached without the flare that precedes it.",

  // ── Adipokines ──
  leptin:
    "Leptin falls during fasting. That decline signals an energy deficit even before fat stores run low.",
  adiponectin:
    "Fat cells secrete adiponectin, yet people with more body fat generally have less of it in circulation.",

  // ── Calcium & bone ──
  pth:
    "During the first half hour of low calcium, the parathyroid glands increased the size and frequency of their secretory bursts.",
  calcitonin:
    "An osteoclast acidifies the space against bone. Calcitonin changes that process.",
  pthrp:
    "PTHrP acts locally through the PTH1 receptor in developing cartilage. When a tumor releases enough PTHrP into circulation, blood calcium rises.",

  // ── Cardiovascular ──
  anp:
    "Stretching the walls of the atria releases ANP, which increases sodium excretion by the kidneys.",
  bnp:
    "Cleaving proBNP produces two fragments. BNP acts on blood vessels and kidneys, while NT-proBNP circulates as an inactive marker.",
  cnp:
    "CNP acts locally through NPR-B in growth plate cartilage, where long bones lengthen.",
  apelin:
    "During brief infusions of [Pyr1]apelin-13, cardiac index rose and mean arterial pressure fell in both healthy volunteers and people with heart failure.",
  elabela:
    "Two groups studying zebrafish embryos gave the same peptide different names. The Elabela paper followed heart formation and the Toddler paper tracked cell movement.",

  // ── Muscle & TGF-β ──
  myostatin:
    "In mice lacking myostatin, individual muscles weighed two to three times as much as those of wild-type mice.",
  "activin-a":
    "Activin A and myostatin share type II receptors. Blocking a shared receptor affects both signals.",
  follistatin:
    "Follistatin binds activin A directly, keeping it from reaching its receptor.",

  // ── Repair ──
  "thymosin-alpha-1":
    "Changing an immune marker and helping someone survive sepsis are different clinical outcomes.",
  "thymosin-beta-4":
    "In experiments with muscle actin, one molecule of thymosin β4 bound one actin monomer.",
  "ghk-cu":
    "The skin study depends on which form of GHK the researchers used and what carried it through the skin.",
  glutathione:
    "The cysteine in glutathione supplies the thiol group that participates in redox reactions.",
  "bpc-157":
    "The placebo group is missing from every published human report.",
  "tb-500":
    "Only the shorter breakdown product significantly improved closure in the cell experiment.",
  epitalon:
    "The human material in the telomerase experiment was a fibroblast culture.",
  "ss-31":
    "The FDA based accelerated approval on knee extensor strength measured during an open-label extension.",
  "ara-290":
    "A microscope counts nerve fibers. Only the participant reports how much the pain changed.",

  // ── Mitochondrial ──
  "mots-c":
    "The mice received MOTS-c before testing. In the human study, the investigators measured what exercise did to MOTS-c levels.",
  humanin:
    "The rats received a modified peptide. The people gave blood samples.",
};

// Catalog hooks, sourcing verdicts and monograph openings have separate editorial roles.
const PROFILE_COPY: Record<string, Pick<Hormone, "card" | "lead" | "availability">> = {
  "glp-1": {
    card: "The gut hormone behind a class of diabetes drugs.",
    lead: "After a meal, intestinal L-cells release GLP-1, which amplifies insulin secretion as blood glucose rises.",
  },
  "gip": {
    card: "After meals, a second incretin joins GLP-1 in stimulating insulin release.",
    lead: "Tirzepatide activates the GIP receptor, while the investigational drug maridebart cafraglutide blocks it.",
  },
  "glucagon": {
    card: "Fasting calls on the liver to release glucose.",
    lead: "During fasting, glucagon helps maintain blood glucose by increasing glucose output from the liver.",
  },
  "amylin": {
    card: "Blood sugar rises more slowly when this pancreatic partner accompanies insulin.",
    lead: "Pancreatic beta cells release amylin alongside insulin after a meal.",
  },
  "insulin": {
    card: "The pancreatic hormone that lowers blood glucose.",
    lead: "A rise in blood glucose prompts pancreatic beta cells to release insulin.",
  },
  "semaglutide": {
    card: "For diabetes and obesity, a weekly injection built from a short-lived gut hormone.",
    availability: "Approved formulations treat type 2 diabetes or obesity. Research vials have a separate status.",
    lead: "Injected semaglutide has a half-life of about one week in humans, but that figure alone cannot tell you how long appetite suppression lasts.",
  },
  "tirzepatide": {
    card: "One drug, three approved uses including obstructive sleep apnea.",
    availability: "Approved formulations treat type 2 diabetes, obesity and obstructive sleep apnea in defined populations.",
    lead: "Tirzepatide outperformed semaglutide by 6.5 percentage points of mean weight loss in SURMOUNT-5, but the trial left the GIP receptor’s share unresolved.",
  },
  "liraglutide": {
    card: "Diabetes and obesity treatment came in a daily injection before weekly options arrived.",
    lead: "The LEADER trial followed 9,340 people with type 2 diabetes and high cardiovascular risk for a median of 3.8 years.",
  },
  "exenatide": {
    card: "A diabetes drug with an unlikely ancestor in Gila monster venom.",
    lead: "A peptide isolated from Gila monster venom resists the enzyme that rapidly cleaves human GLP-1.",
  },
  "retatrutide": {
    card: "Three receptor targets in one investigational obesity drug.",
    availability: "Investigational obesity and diabetes drug with reported phase 3 outcomes.",
    lead: "Lilly reported greater weight loss with retatrutide than with tirzepatide in TRIUMPH-5, while TRIUMPH-1 never isolated glucagon’s contribution.",
  },
  "survodutide": {
    card: "Obesity and liver disease share a candidate in this dual agonist.",
    availability: "An investigational dual agonist studied in obesity and liver disease.",
    lead: "In a phase 2 liver trial, 62% of the 4.8 mg group met the biopsy endpoint, compared with 14% on placebo.",
  },
  "brenipatide": {
    card: "Alcohol use disorder and depression are the targets of its psychiatric trials.",
    lead: "The RENEW program is testing a dual incretin agonist in alcohol use disorder and major depressive disorder.",
  },
  "pramlintide": {
    card: "At mealtimes, this amylin analog supplements insulin therapy.",
    lead: "Three proline substitutions distinguish pramlintide, a mealtime adjunct to insulin, from human amylin.",
  },
  "cagrilintide": {
    card: "For weight management, a weekly partner for semaglutide.",
    availability: "Investigational weight-management peptide studied with semaglutide in phase 3.",
    lead: "Cagrilintide alone produced up to 10.8% mean weight loss at 26 weeks in phase 2, while the 20.4% estimate at 68 weeks belongs to the combination with semaglutide.",
  },
  "eloralintide": {
    card: "An amylin analog studied alone and alongside tirzepatide.",
    lead: "In a 48-week phase 2 trial, mean weight fell by about 20% with eloralintide 9 mg and 0.4% with placebo.",
  },
  "amycretin": {
    card: "An obesity candidate that combines two satiety signals in one molecule.",
    lead: "The phase 3 AMAZE program is testing amycretin, a single peptide targeting GLP-1 and amylin receptors.",
  },
  "maridebart-cafraglutide": {
    card: "An obesity candidate that blocks the receptor tirzepatide stimulates.",
    lead: "In a phase 2 trial, participants lost weight on a conjugate that blocks GIP receptors and activates GLP-1 receptors.",
  },
  "growth-hormone": {
    card: "The pituitary hormone that supports growth after birth.",
    lead: "In a study of nine adults, the pattern of growth hormone delivery influenced which metabolic responses investigators observed.",
  },
  "igf-1": {
    card: "A growth factor that carries the liver’s answer to the pituitary.",
    lead: "Growth hormone stimulates IGF-1 production in the liver and in tissues such as bone.",
  },
  "igf-2": {
    card: "Before birth, this related growth factor takes a leading role.",
    lead: "In fetal liver, IGF2 expression usually favors the paternal copy, while one liver promoter supports expression from both copies.",
  },
  "mgf": {
    card: "Under load, muscle makes a local variant of a familiar growth factor.",
    lead: "In one laboratory assay, full-length MGF activated the IGF-1 receptor while the isolated E-peptide did not.",
  },
  "igf-1-lr3": {
    card: "A laboratory reagent for studying growth in cultured cells.",
    availability: "Cell-growth laboratory reagent with preclinical evidence and no established therapeutic use.",
    lead: "Researchers measured IGF-1 receptor activation in cultured breast epithelial cells, leaving human clearance an open question.",
  },
  "ghrh": {
    card: "Growth hormone release begins with this signal from the hypothalamus.",
    lead: "GHRH and somatostatin have opposing effects on growth hormone release from pituitary cells.",
  },
  "ghrelin": {
    card: "Before a meal, the stomach signals hunger.",
    lead: "Nine volunteers consumed an average of 28% more energy at a buffet during ghrelin infusion than during saline infusion.",
  },
  "somatostatin": {
    card: "The endocrine brake on growth hormone secretion.",
    lead: "Somatostatin suppresses pituitary growth hormone release, and researchers have measured the rebound after an infusion ends.",
  },
  "alpha-msh": {
    card: "Pigmentation and appetite depend in part on the same melanocortin.",
    lead: "In cultured human melanocytes, the pigment response to α-MSH depended on the growth medium.",
  },
  "acth": {
    card: "The pituitary signal for adrenal cortisol production.",
    lead: "ACTH links the anterior pituitary to the cortisol-producing cells of the adrenal cortex.",
  },
  "oxytocin": {
    card: "Labor and milk release depend on the same nine residues.",
    availability: "Approved oxytocin products induce labor and help control postpartum bleeding.",
    lead: "A 24-week trial in autistic children and adolescents found no significant difference in social withdrawal with intranasal oxytocin versus placebo.",
  },
  "vasopressin": {
    card: "The water-conserving hormone released when blood becomes concentrated.",
    lead: "A rise in plasma osmolality stimulates vasopressin release and helps the kidneys conserve water.",
  },
  "crh": {
    card: "Under stress, the hypothalamus sends this instruction to the pituitary.",
    lead: "During a stress response, CRH travels through the pituitary portal vessels to reach cells that release ACTH.",
  },
  "trh": {
    card: "Three residues start the pituitary’s thyroid response.",
    lead: "The hypothalamus releases a three-residue peptide that stimulates pituitary secretion of thyroid-stimulating hormone and prolactin.",
  },
  "pyy": {
    card: "A meal ends, and this intestinal hormone helps signal fullness.",
    lead: "After a meal, intestinal L-cells release peptide YY alongside GLP-1.",
  },
  "cck": {
    card: "After a fatty meal, bile delivery and pancreatic digestion work together.",
    lead: "Fat and protein entering the small intestine stimulate CCK release.",
  },
  "secretin": {
    card: "A digestive hormone that coordinates bicarbonate release.",
    lead: "In 1902, Bayliss and Starling followed a chemical signal from the small intestine to the pancreas.",
  },
  "motilin": {
    card: "The fasting gut’s signal to clear its contents.",
    lead: "Eating interrupts the recurring waves of stomach and intestinal contractions associated with motilin.",
  },
  "gnrh": {
    card: "Reproductive signaling changes direction when pulses become continuous exposure.",
    lead: "The timing of GnRH exposure changes how the pituitary responds.",
  },
  "lh": {
    card: "The pituitary hormone whose midcycle surge triggers ovulation.",
    lead: "A surge in pituitary LH triggers ovulation, and the same receptor also responds to hCG.",
  },
  "fsh": {
    card: "The pituitary hormone supporting ovarian follicles and sperm production.",
    lead: "FSH acts on granulosa cells in ovarian follicles and on Sertoli cells in the testes.",
  },
  "kisspeptin": {
    card: "A reproductive signal linking pubertal timing to the hypothalamus.",
    availability: "Established reproductive signaling hormone under investigation for fertility applications.",
    lead: "The neurons that release it decide when GnRH pulses start, which makes it established physiology but still only an investigational fertility tool.",
  },
  "hcg": {
    card: "Early pregnancy relies on this placental signal to sustain progesterone.",
    lead: "Pregnancy tests detect hCG, a hormone released by placental tissue after implantation.",
  },
  "leptin": {
    card: "An energy-reserve signal sent by fat cells.",
    lead: "Circulating leptin reflects both the size of fat stores and recent food intake.",
  },
  "adiponectin": {
    card: "Metabolic health tracks a fat-derived signal that often falls as fat mass rises.",
    lead: "Adiponectin circulates in clusters of different sizes, and their distribution varies with insulin sensitivity.",
  },
  "pth": {
    card: "The parathyroid hormone that defends blood calcium.",
    lead: "In seven healthy volunteers, blood samples taken every minute showed how PTH secretion changed as calcium fell.",
  },
  "calcitonin": {
    card: "When calcium rises, this thyroid hormone slows bone resorption.",
    lead: "Calcitonin inhibits bone resorption by osteoclasts, one of several processes that regulate blood calcium in adults.",
  },
  "pthrp": {
    card: "Bone development uses a local signal that some tumors release systemically.",
    lead: "PTHrP regulates cartilage development and also accounts for some cases of high blood calcium in people with cancer.",
  },
  "anp": {
    card: "When the atria stretch, the kidneys excrete more sodium.",
    lead: "Atrial muscle cells store ANP in granules and release it as the heart fills.",
  },
  "bnp": {
    card: "A clinical marker of ventricular stress.",
    lead: "Blood tests for heart failure measure either BNP or NT-proBNP, two products of the same precursor.",
  },
  "cnp": {
    card: "At the growth plate, this natriuretic peptide supports bone lengthening.",
    lead: "In mice lacking CNP, impaired cartilage replacement by bone limits skeletal growth.",
  },
  "apelin": {
    card: "A cardiovascular peptide linking heart contraction and blood vessel tone.",
    lead: "Japp and colleagues tested two forms of apelin in short cardiovascular experiments, including a study in people with heart failure.",
  },
  "elabela": {
    card: "An embryonic cardiovascular signal sharing apelin’s receptor.",
    lead: "The gene that encodes Elabela was once classified as noncoding.",
  },
  "myostatin": {
    card: "Mice lacking myostatin develop larger skeletal muscles.",
    lead: "McPherron and colleagues traced muscle enlargement in mice lacking myostatin to changes in both muscle fiber size and number.",
  },
  "activin-a": {
    card: "Muscle growth and reproductive signaling intersect in the activin family.",
    lead: "Activin A signals through some of the same receptors as myostatin in skeletal muscle.",
  },
  "follistatin": {
    card: "A binding protein that limits activin and myostatin activity.",
    lead: "Follistatin limits signaling by binding several proteins in the TGF-β family, including myostatin.",
  },
  "thymosin-alpha-1": {
    card: "The TESTS trial measured survival in adults with sepsis.",
    lead: "In the TESTS trial, investigators found no statistically significant difference in 28-day mortality between thymosin α1 and placebo.",
  },
  "thymosin-beta-4": {
    card: "A tissue-repair research peptide with a role in cell movement.",
    availability: "Tissue-repair candidate with human eye-drop trials and no approved US product.",
    lead: "Thymosin β4 binds individual actin molecules, limiting how much actin is available to assemble into filaments.",
  },
  "ghk-cu": {
    card: "A copper-binding peptide used in skin care.",
    availability: "Skin care is the main use. Evidence for systemic repair remains limited.",
    lead: "GHK-Cu raised MMP-2 levels in cultured skin cells, but copper ions alone reproduced the effect, leaving the peptide’s contribution uncertain.",
  },
  "glutathione": {
    card: "Inside cells, this small antioxidant helps keep oxidation in check.",
    availability: "Established cellular antioxidant. Its biological role alone cannot establish benefits from an injectable product.",
    lead: "Glutathione links glutamate, cysteine and glycine in a tripeptide that helps cells manage oxidative stress.",
  },
  "bpc-157": {
    card: "A much-discussed repair peptide with little controlled human evidence.",
    availability: "Repair research spans animal models and three uncontrolled human pilots. A placebo-controlled hamstring study is underway.",
    lead: "Eleven of the twelve patients given BPC-157 alone reported less knee pain, but the clinic had no placebo group to measure how much relief came from the peptide.",
  },
  "tb-500": {
    card: "The aged mice received LKKTETQ. The TB-500 sample contained Ac-LKKTETQ.",
    lead: "Mass spectrometry identified Ac-LKKTETQ in a TB-500 sample, but the cited experiments leave tissue repair in people unproven.",
  },
  "leuprolide": {
    card: "For hormone suppression, the first response is a surge.",
    lead: "Depot formulations release leuprolide over weeks or months to sustain suppression after an initial hormone surge.",
  },
  "goserelin": {
    card: "An implant for suppressing sex hormones in hormone-sensitive disease.",
    lead: "The Zoladex implant releases goserelin over weeks, with an initial rise in gonadotropins followed by suppression.",
  },
  "cetrorelix": {
    card: "During ovarian stimulation, blocking a premature LH surge preserves timing.",
    lead: "A GnRH antagonist that shuts the axis off at once with no flare, which is why it is used to stop premature ovulation in IVF.",
  },
  "octreotide": {
    card: "An acromegaly drug modeled on the body’s own inhibitory hormone.",
    lead: "Octreotide suppresses growth hormone release, and the length of exposure depends on the formulation.",
  },
  "lanreotide": {
    card: "A depot formulation releases lanreotide over weeks to treat acromegaly.",
    lead: "The Somatuline Depot label describes sustained release of lanreotide after a single deep subcutaneous injection.",
  },
  "pasireotide": {
    card: "For Cushing disease, a somatostatin analog with a broader receptor profile.",
    lead: "The Signifor prescribing information separates receptor binding measurements from clinical outcomes in Cushing disease.",
  },
  "tesamorelin": {
    card: "In HIV-associated lipodystrophy, excess abdominal fat is the treatment target.",
    availability: "Approved for excess abdominal fat in adults with HIV-associated lipodystrophy.",
    lead: "Tesamorelin reduced visceral fat by 15.2% over 26 weeks in adults with HIV-associated lipodystrophy, while long-term cardiovascular safety remains unsettled.",
  },
  "cjc-1295": {
    card: "The albumin-binding form carries a modified lysine at position 30.",
    availability: "Growth hormone stimulation has limited human evidence. Check whether the tested material includes DAC.",
    lead: "Albumin-binding CJC-1295 raised mean growth hormone for at least six days in healthy adults, with no measure of muscle gain.",
  },
  "sermorelin": {
    card: "Growth hormone deficiency once had a diagnostic and therapeutic agent in sermorelin.",
    availability: "Formerly approved for testing pituitary function and treating childhood growth hormone deficiency. The branded product was discontinued.",
    lead: "Sermorelin triggered pituitary growth hormone release in diagnostic testing, but a single response tells little about a child’s eventual height.",
  },
  "ipamorelin": {
    card: "Growth hormone peaked about 40 minutes into the infusion study.",
    availability: "The postoperative trial found no significant benefit on meal tolerance after bowel resection.",
    lead: "Ipamorelin raised growth hormone in healthy men, but a separate trial found no significant improvement in time to a solid meal after bowel surgery.",
  },
  "pt-141": {
    card: "A treatment for acquired, generalized low sexual desire in premenopausal women.",
    availability: "Approved bremelanotide treats acquired, generalized hypoactive sexual desire disorder in premenopausal women.",
    lead: "Bremelanotide activates melanocortin receptors, but how it improves hypoactive sexual desire disorder in premenopausal women remains unknown.",
  },
  "mots-c": {
    card: "Ten men rode stationary bicycles. Researchers tracked MOTS-c in blood and muscle.",
    availability: "A registered insulin sensitivity study lists no results. The exercise study measured endogenous MOTS-c.",
    lead: "MOTS-c prevented diet-induced insulin resistance in mice, while the human cycling study measured the body’s own response to exercise.",
  },
  "humanin": {
    card: "The blood glucose result in diabetic rats belongs to the analog HNGF6A.",
    lead: "Humanin improved insulin sensitivity in rats, but the human data in that paper describe blood levels across ages.",
  },
  "epitalon": {
    card: "The telomerase result comes from cultured human fibroblasts.",
    availability: "Longevity research peptide with limited independent human evidence.",
    lead: "Epitalon extended the dividing life of cultured lung fibroblasts by at least ten passages in the developers’ experiment, while its effect on human lifespan remains unknown.",
  },
  "selank": {
    card: "A tuftsin derivative studied in anxiety research.",
    availability: "The rat gene-expression study leaves human anxiety outcomes unresolved.",
    lead: "A study of Selank measured expression of 84 genes involved in neurotransmission in rat frontal cortex.",
  },
  "ss-31": {
    card: "A Barth syndrome drug with accelerated US approval.",
    availability: "Barth syndrome is the indication for accelerated FDA approval of elamipretide.",
    lead: "The FDA granted accelerated approval to Forzinity to improve muscle strength in people with Barth syndrome weighing at least 30 kg.",
  },
  "aod-9604": {
    card: "The obesity trial enrolled 536 adults and randomized 502.",
    availability: "The oral fragment missed its 12-week weight-loss endpoint against placebo.",
    lead: "AOD-9604 increased fat oxidation in obese mice, but the oral fragment showed no significant weight-loss advantage over placebo in adults.",
  },
  "kpv": {
    card: "Intestinal inflammation research follows three residues from a much larger hormone.",
    availability: "Intestinal inflammation candidate with evidence from cell and animal models.",
    lead: "Researchers traced KPV uptake in cultured cells and measured inflammation in mice with chemically induced colitis.",
  },
  "dsip": {
    card: "Researchers named this peptide for a proposed effect on sleep.",
    availability: "Experimental sleep peptide with unresolved physiological activity.",
    lead: "Researchers detected DSIP-like material in human blood, but the identity of the circulating material remains uncertain.",
  },
  "semax": {
    card: "A rat study measured BDNF in two brain regions.",
    availability: "Researchers have studied this ACTH fragment in rats. Human cognitive benefit remains uncertain.",
    lead: "In rats, Semax increased BDNF levels in the basal forebrain while levels in the cerebellum showed no increase.",
  },
  "ara-290": {
    card: "Corneal nerve fibers and pain scores tell different stories in sarcoidosis.",
    availability: "Investigational neuropathy treatment with completed phase 2 studies in sarcoidosis.",
    lead: "In a 28-day sarcoidosis trial, one cibinetide group gained corneal nerve fiber area while the pain comparison remained inconclusive.",
  },
};

export const HORMONES: Hormone[] = BASE.map((h) => {
  // The native hormones are exactly the keys of PROPS: by construction each is
  // endogenous, and its core biology is Established. Default those two axes here
  // so the catalog filter can tag them — while any value set inline on the base
  // record still wins (…h is spread after the defaults).
  const nativeDefaults: Partial<Hormone> =
    h.slug in PROPS ? { type: "endogenous", evidence: "Established" } : {};
  return {
    ...nativeDefaults,
    ...h,
    facts: h.facts.map(f => typeof f === "string" ? f : f.text),
    factSources: h.facts.map(f => typeof f === "string" ? [] : f.sources),
    ...PROFILE_COPY[h.slug],
    ...(PROPS[h.slug] ?? {}),
    ...(THREADS[h.slug] ? { thread: THREADS[h.slug] } : {}),
  };
});

// A published range or formulation-specific estimate need not be a model input.
export function washoutNote(h: Hormone) {
  if (h.halfLifeMin != null) return h.pkNote;
  if (!h.halfLife) return h.pkNote ?? "No circulating half-life estimate is available.";
  if (h.slug === "cjc-1295" || h.slug === "brenipatide") {
    return [h.pkNote, "No single value was selected from the reported range."].filter(Boolean).join(" ");
  }
  return h.pkNote ?? "No single estimate was selected for modeling.";
}

// Keep calculator inputs in sync with the catalog. Round only display labels.
export function halfLifeForLink(min: number, requestedUnit?: "min" | "h" | "d") {
  const unit = requestedUnit ?? (min < 90 ? "min" : min < 48 * 60 ? "h" : "d");
  const minutesPerUnit = { min: 1, h: 60, d: 1440 };
  return { value: min / minutesPerUnit[unit], unit } as const;
}

export function getHormone(slug: string): Hormone | undefined {
  return HORMONES.find((h) => h.slug === slug);
}

export function hormonesByFamily(familySlug: string): Hormone[] {
  return HORMONES.filter((h) => h.family === familySlug);
}

// One-clause evidence-tier and molecule-type descriptions — mirror the ladder on
// /methodology, used to answer "how strong is the evidence?" from a molecule's
// own grading rather than any new claim.
const EVIDENCE_CLAUSE: Record<string, string> = {
  Established: "its mechanism and core effects are settled across the peer-reviewed literature",
  Clinical: "it is supported by human clinical trials, though still maturing or narrower in scope",
  Investigational: "it is under active human investigation — promising, but not yet settled",
  Preclinical: "the evidence is largely animal or in-vitro, with human data thin or absent",
  Limited: "the evidence is sparse, older, or mostly community-reported",
};
const TYPE_CLAUSE: Record<string, string> = {
  endogenous: "an endogenous signal the body produces itself",
  analog: "an engineered analog built on an endogenous hormone",
  research: "a community research peptide outside the approved-drug system",
};

export function halfLifeAnswer(h: Hormone): string {
  if (h.pkNote) return h.pkNote;
  if (!h.halfLife) return "No half-life estimate is listed.";
  const label = h.abbr ?? h.name;
  return `The estimated half-life of ${label} is ${h.halfLife}.`;
}

// Answer the identity question and distinguish what the cited records establish.
const profileAnswers: Partial<Record<string, { q: string; a: string; evidence: string }>> = {
  "bpc-157": {
    q: "What is BPC-157?",
    a: "A synthetic peptide tested in animal repair models and three uncontrolled human reports. The largest followed 16 knee-pain patients and had no placebo group.",
    evidence: "Peptide Hormone grades BPC-157 at the \"Preclinical\" evidence tier — the evidence is largely animal or in-vitro, with human data thin or absent. It is catalogued as a community research peptide outside the approved-drug system, and the tier is an editorial judgment about the public literature.",
  },
  eloralintide: {
    q: "What is eloralintide?",
    a: "Eloralintide is an investigational 37-amino-acid peptide modeled on amylin. It activates amylin receptors. EloraTZP pairs eloralintide with tirzepatide.",
    evidence: "The 2025 Lancet paper reports a Lilly-funded phase 2 trial of eloralintide alone versus placebo in 263 adults. The combination results come from a separate trial that Lilly presented at EASD in 2026.",
  },
  insulin: {
    q: "Is insulin a peptide hormone?",
    a: "Yes. Mature human insulin has 51 amino acids split between two chains, A and B. Pancreatic beta cells release the hormone as blood glucose rises.",
    evidence: "A 2022 review in Metabolism describes how insulin regulates glucose uptake. For the history of insulin as a diabetes treatment, see the 2021 centenary review in Nature Medicine.",
  },
  pyy: {
    q: "What is peptide YY (PYY)?",
    a: "Peptide YY is a 36-amino-acid gut hormone that intestinal L-cells release after a meal. The numbers in PYY3–36 tell you which amino acids remain after the first two are removed.",
    evidence: "The 2024 review of gut hormones and appetite covers PYY’s role in satiety. Measuring fullness after one meal tells you little about weight change over months.",
  },
  somatostatin: {
    q: "What is somatostatin (SST)?",
    a: "Somatostatin (SST) is a peptide hormone that restrains growth hormone release from the pituitary. It also slows secretion in the digestive tract.",
    evidence: "The 2025 Endocrine Reviews article describes five somatostatin receptors, SSTR1 through SSTR5. The numbers on those receptors identify subtypes. The numbers on SST-14 and SST-28 give peptide length.",
  },
};

/**
 * Search-oriented FAQ for a monograph, composed ENTIRELY from the molecule's own
 * vetted fields (summary, class, mechanism, evidence tier, half-life) — no new
 * facts, the same "sourced, not asserted" discipline as the rest of the catalog.
 * Rendered visibly on the page AND emitted as FAQPage JSON-LD from the same
 * source, so schema and content always match. Captures the long-tail
 * "what is X / how does X work / is X proven / X half-life" queries without
 * touching the brand-voice H1.
 */
export function hormoneFaq(h: Hormone): { q: string; a: string }[] {
  const label = h.abbr ?? h.name;
  const evidence = h.evidence ?? "Established";
  const type = h.type ?? "endogenous";
  const profile = profileAnswers[h.slug];
  const faq = [
    profile ? { q: profile.q, a: profile.a } : {
      q: `What is ${h.name}${h.abbr ? ` (${h.abbr})` : ""}?`,
      a: h.lead,
    },
    {
      q: `How does ${label} work?`,
      a: h.mechanism,
    },
    {
      q: `How strong is the evidence for ${label}?`,
      a: profile?.evidence ?? (h.slug === "thymosin-alpha-1"
        ? "Thymosin α1 has been studied in human clinical trials. The phase 3 TESTS sepsis trial found no statistically significant difference in 28-day mortality. An older chronic hepatitis B trial reported a virologic response, which measures viral markers."
        : `Peptide Hormone grades ${label} at the "${evidence}" evidence tier — ${EVIDENCE_CLAUSE[evidence]}. It is catalogued as ${TYPE_CLAUSE[type]}, and the tier is an editorial judgment about the public literature.`),
    },
  ];
  if (h.halfLife || h.pkNote) {
    faq.push({
      q: `What is the half-life of ${label}?`,
      a: halfLifeAnswer(h),
    });
  }
  if (h.slug === "tesamorelin") {
    faq.push({
      q: "Does tesamorelin cause weight loss?",
      a: "Egrifta is approved to reduce excess abdominal fat in adults with HIV-associated lipodystrophy. The pivotal trial measured visceral fat on CT scans. A change in that fat depot cannot be read as the same percentage change in body weight. The FDA label excludes weight-loss management.",
    });
  }
  if (h.slug === "sermorelin") {
    faq.push({
      q: "Why was Geref discontinued?",
      a: "The sponsor stopped marketing Geref in 2008. Both US approvals ended in 2009. In 2013 the FDA determined that safety or effectiveness concerns were not the reason for taking these products off the market. That finding did not reinstate either approval.",
    });
  }
  if (h.slug === "ghk-cu") {
    faq.push({
      q: "What is the difference between GHK and GHK-Cu?",
      a: "GHK stands for glycine, histidine and lysine in sequence. GHK-Cu is the complex that forms when this tripeptide binds copper. A study of a particular copper complex or formulation applies to the material tested.",
    }, {
      q: "Do topical GHK-Cu studies establish the safety of injections?",
      a: "No. Skin penetration depends on the formulation. Topical studies cannot establish the safety of injecting GHK-Cu or show how other organs would respond.",
    });
  }
  const regulatory = regulatoryFaq(h);
  if (regulatory) faq.push(regulatory);
  const brand = aliasFaq(h);
  if (brand) faq.push(brand);
  // Code-name / registry queries that already rank a sibling page. Keep the
  // answers inside this molecule's own facts so schema does not invent news.
  if (h.slug === "brenipatide") {
    faq.push(
      {
        q: "What is LY3537031?",
        a: "LY3537031 is Lilly’s development code for brenipatide, an investigational dual GIP and GLP-1 receptor agonist. It is not an amylin analog.",
      },
      {
        q: "Is brenipatide (LY3537031) in clinical trials?",
        a: "Yes. The phase 3 RENEW studies cover alcohol use disorder and major depressive disorder. A separate phase 2 trial studies asthma. Brenipatide is not approved.",
      },
    );
  }
  return faq;
}
