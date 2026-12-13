// Per-hormone reference monographs. Keyed by slug; each backreferences its
// signaling family. Content is reference-grade and intentionally concise —
// educational, not medical advice. Mechanisms summarize public scientific
// literature and may simplify active research.

import type { ReceptorProfile } from "./receptor-actions";
import { COMPOUND_TIERS, type CompoundTier } from "@/lib/evidence/compound";
import { aliasFaq } from "@/lib/aliases";
import { FORZINITY_FDA_APPROVAL_DATE, regulatoryFaq } from "@/lib/regulatory";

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

const BASE: Omit<Hormone, "card" | "lead">[] = [
  // ── Incretins & metabolic ──────────────────────────────────────────────
  {
    slug: "glp-1",
    name: "Glucagon-like peptide-1",
    abbr: "GLP-1",
    family: "incretins-metabolic",
    summary: "The incretin that anchors the modern metabolic toolkit.",
    class: "Proglucagon-derived peptide (~30–31 aa)",
    source: "Intestinal L-cells (and some CNS neurons)",
    receptor: "GLP-1 receptor (GLP-1R), a class B GPCR",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Released from gut L-cells in response to nutrients, GLP-1 binds GLP-1R on pancreatic beta cells to amplify glucose-dependent insulin secretion. It also slows gastric emptying and signals satiety centrally. Native GLP-1 is degraded within minutes by DPP-4, which is why long-acting receptor agonists are engineered for protease resistance.",
    facts: [
      "Glucose-dependence is the safety crux: GLP-1 augments insulin only when glucose is elevated, limiting hypoglycemia risk relative to insulin secretagogues.",
      "Co-agonism with GIP (and, in some candidates, glucagon) is an active design strategy aimed at additive metabolic effects.",
      "The very short native half-life is the central pharmacological problem its agonists are built to solve.",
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
      "The incretin effect — far more insulin from oral than IV glucose — reflects combined GLP-1 and GIP signaling.",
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
      "Counter-regulation makes glucagon central to understanding hypoglycemia.",
    ],
    questions: [
      "Why include glucagon agonism in a triple incretin co-agonist?",
      "How is proglucagon processed differently in the gut vs the pancreas?",
    ],
    mw: 3483,
  },
  {
    slug: "amylin",
    name: "Amylin",
    abbr: "IAPP",
    family: "incretins-metabolic",
    summary: "Co-secreted with insulin; the satiety and gastric-emptying partner.",
    class: "Islet amyloid polypeptide (37 aa)",
    source: "Pancreatic islet beta cells (with insulin)",
    receptor: "Amylin receptors (calcitonin receptor + RAMP complexes)",
    receptorActions: { AMY: "agonist" },
    mechanism:
      "Amylin is released alongside insulin and complements it: it slows gastric emptying, suppresses inappropriate glucagon secretion, and promotes satiety. Together with insulin it shapes the post-meal glucose excursion.",
    facts: [
      "Amylin and insulin are co-packaged and co-secreted — a built-in partnership.",
      "Amylin-pathway agonism is studied as an adjunct to incretin therapy for added satiety.",
      "Native human amylin aggregates readily, which shaped the design of stabilized analogs.",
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
    name: "Insulin",
    family: "incretins-metabolic",
    summary: "The anabolic master switch for glucose uptake and storage.",
    class: "Two-chain peptide hormone (51 aa, A+B chains)",
    source: "Pancreatic islet beta cells",
    receptor: "Insulin receptor (a receptor tyrosine kinase)",
    receptorActions: { INSR: "agonist" },
    mechanism:
      "Secreted in response to rising glucose, insulin binds its receptor tyrosine kinase to drive glucose uptake in muscle and fat (via GLUT4) and storage as glycogen and lipid. It is the dominant anabolic signal of the fed state.",
    facts: [
      "Insulin's receptor is a tyrosine kinase, unlike the GPCRs used by most peptide hormones here.",
      "The incretins act upstream — they amplify glucose-stimulated insulin secretion rather than replacing insulin.",
      "It was the first peptide hormone sequenced and the first produced by recombinant DNA.",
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
      "Semaglutide is a GLP-1 analog modified to resist DPP-4 and to bind albumin via a C18 fatty-diacid chain, stretching its half-life from GLP-1's ~2 minutes to roughly a week. At the receptor it is the same molecule as native GLP-1 — driving glucose-dependent insulin secretion, slowed gastric emptying, and central satiety. The engineering is entirely about durability and delivery, not a new mechanism.",
    facts: [
      "Two amino-acid substitutions plus fatty-acid acylation give albumin binding and DPP-4 resistance — the basis of weekly dosing.",
      "Approved for type 2 diabetes (Ozempic, 2017; oral Rybelsus, 2019) and chronic weight management (Wegovy, 2021).",
      "In the STEP-1 obesity trial the weekly injection cut body weight by roughly 15% at 68 weeks — the result that reset expectations for the whole class.",
      "SELECT showed a cardiovascular-event reduction in people with obesity and established heart disease — evidence the benefit reaches past weight and glucose.",
      "Mechanistically identical at the receptor to native GLP-1 — see the GLP-1 reference for the underlying cascade.",
    ],
    questions: [
      "How does semaglutide's acylation extend its half-life versus native GLP-1?",
      "What does the clinical trial evidence show for semaglutide in weight management?",
    ],
    narrative: [
      "Semaglutide is the single note the whole metabolic chord is built out from. At the receptor it is not a new molecule — it drives the same GLP-1 biology as the hormone the gut releases after a meal: glucose-dependent insulin, slowed gastric emptying, central satiety. What makes it a drug rather than a curiosity is durability. Native GLP-1 is gone in about two minutes; semaglutide lasts about a week.",
      "That week is bought by engineering, not biology. Two amino-acid substitutions shield the peptide from DPP-4, the enzyme that clears the native hormone, and a long fatty-diacid chain latches it onto circulating albumin so the kidney cannot flush it quickly. The result is a molecule that holds a steady signal from a single weekly dose — the delivery problem solved, the mechanism left untouched. An oral form clears the stomach with an absorption enhancer, trading a needle for a strict empty-stomach ritual.",
      "The clinical readouts are what turned a good diabetes drug into a cultural event: mid-teens percentage weight loss in STEP-1, then a cardiovascular-event reduction in SELECT that pointed past the scale. Semaglutide proved how far one well-delivered incretin note could go — which is exactly what set the field asking whether a second note (tirzepatide) or a third (retatrutide) could go further still. The empty GIP and glucagon slots in the figure above are the sequel the co-agonists were written to answer.",
    ],
    mw: 4113.6,
    halfLife: "~7 days (~165 h)",
    halfLifeMin: 9900,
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
      "The first approved 'twincretin' — one molecule with dual GIP/GLP-1 agonism (Mounjaro for type 2 diabetes, 2022; Zepbound for obesity, 2023).",
      "Built on a GIP backbone with fatty-acid acylation for once-weekly dosing.",
      "In the SURMOUNT-1 obesity trial the highest dose reduced body weight by about a fifth at 72 weeks — the result that put co-agonism on the map.",
      "In SURMOUNT-5, a head-to-head trial, it outperformed a GLP-1-only agonist (semaglutide) on weight — direct evidence that the second receptor earns its place.",
    ],
    questions: [
      "Why does dual GIP/GLP-1 agonism differ from a GLP-1 agonist alone?",
      "What does the evidence show for tirzepatide versus single-incretin agonists?",
    ],
    narrative: [
      "Tirzepatide is the two-note version of the metabolic idea. A GLP-1 agonist plays a single receptor; tirzepatide adds the GIP receptor and plays both from one acylated peptide — the first co-agonist to reach the clinic, and the proof that combining incretin signals in a single molecule is not just tidy chemistry but better medicine.",
      "The engineering tell is the backbone: rather than bolt GIP activity onto a GLP-1 peptide, the molecule is built on a GIP scaffold that also fits the GLP-1 receptor, with a fatty-acid chain that binds albumin and stretches the half-life to about five days for once-weekly dosing. GIP's biology had long been the awkward incretin — its role in obesity genuinely contested — so agonising it alongside GLP-1 was a real bet, not an obvious one.",
      "The bet paid. Against a GLP-1-only agonist in a head-to-head trial, the two-note molecule won on weight — the clearest evidence that the second receptor earns its keep. That result is the whole premise behind the next step: if two notes beat one, does a third beat two? Retatrutide adds the glucagon receptor to find out — which is why the empty glucagon slot in the figure above is worth staring at.",
    ],
    mw: 4813.5,
    halfLife: "~5 days (~120 h)",
    halfLifeMin: 7200,
  },
  {
    slug: "liraglutide",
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
      "Once-daily — an intermediate step between native GLP-1 and the weekly analogs.",
      "Approved for type 2 diabetes and weight management.",
    ],
    narrative: [
      "Where exenatide borrowed its durability from a lizard, liraglutide built its own from chemistry. The molecule is nearly native GLP-1 — about 97% sequence identity, a single amino-acid swap — with a C16 fatty-acid chain grafted on. The chain does two jobs at once: it latches the peptide onto circulating albumin, sheltering it from the kidney, and it makes the peptides self-associate into slow-dissolving heaps at the injection site. Together those tricks stretch a two-minute hormone into a thirteen-hour drug — once-daily dosing from a molecule that still looks, to the receptor, like the hormone itself.",
      "As Victoza in 2010 it was the first human-sequence GLP-1 analog, and for years it set the bar: better glucose control than anything before it, then a cardiovascular-outcome win in LEADER that first proved the class could protect the heart, not just the pancreas. As Saxenda it became the first GLP-1 approved for weight management — at a higher daily dose, in a population that had never had a pharmacological answer worth the name.",
      "Its position now is the pioneer left holding the middle. Semaglutide kept liraglutide's human-sequence playbook and swapped the C16 chain for a C18 plus a DPP-4-shielding substitution, stretching thirteen hours into a week. The daily pen was beaten by its own student. But liraglutide remains the proof of concept for everything after: that a chemist could keep the native hormone's face, change only its lifespan, and turn two minutes of biology into a decade of medicine.",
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
    name: "Exenatide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Established",
    parent: "glp-1",
    summary: "A GLP-1 receptor agonist derived from Gila monster venom (exendin-4).",
    class: "GLP-1 receptor agonist (exendin-4, 39 aa)",
    source: "Synthetic exendin-4; originally from Gila monster venom",
    receptor: "GLP-1 receptor (GLP-1R)",
    receptorActions: { GLP1R: "agonist" },
    mechanism:
      "Exenatide is the synthetic form of exendin-4, a peptide from Gila monster venom that fully activates GLP-1R but — unlike human GLP-1 — is naturally resistant to DPP-4. That built-in resistance gives a far longer half-life than native GLP-1 without any acylation.",
    facts: [
      "Exendin-4's natural DPP-4 resistance is the discovery that made long-acting GLP-1 therapy feasible.",
      "Shares only ~53% identity with human GLP-1 yet fully activates the receptor.",
      "Available in immediate-release and extended-release (microsphere) formulations.",
    ],
    narrative: [
      "The entire long-acting GLP-1 class begins with a lizard. The Gila monster eats a few times a year and somehow keeps its blood sugar stable through months of fasting; in its venom, John Eng found exendin-4, a peptide that fully activates the human GLP-1 receptor but shares only about half its sequence with human GLP-1. That divergence turns out to be the point — the lizard peptide is shaped so that DPP-4, the enzyme that erases human GLP-1 in two minutes, cannot cut it. Nature had already solved the durability problem; the drug industry just had to copy the answer.",
      "Exenatide is that copy. As Byetta, a twice-daily injection, it became the first GLP-1 receptor agonist approved, in 2005 — proof that incretin biology could be a medicine, not just a physiology lecture. A microsphere formulation (Bydureon) later stretched it to once weekly, the same durability ladder the rest of the class would climb. For a few years the lizard peptide defined what an incretin drug was.",
      "Its legacy is double. Scientifically, exendin-4 taught the field that a GLP-1 agonist did not have to look like GLP-1 — the pharmacophore could come from a different evolutionary branch and still work. Commercially, exenatide was the pioneer the weekly analogs displaced: semaglutide's acylation-and-albumin strategy bought a longer half-life with a human-like sequence, and the lizard retreated to a historical footnote. But every weekly incretin injection since is, in a sense, standing on scales.",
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
      "Retatrutide (LY3437943) engages three receptors — GIP, GLP-1, and glucagon — from a single 39-residue acylated peptide injected once weekly. The GLP-1 and GIP arms do the familiar incretin work: satiety, slowed gastric emptying, glucose-dependent insulin. The glucagon arm adds what the earlier dual agonists never had — energy expenditure and hepatic fat oxidation — spending calories rather than only reducing intake. Its in vitro activity is deliberately balanced between the glucagon and GLP-1 receptors, with extra GIP activity — a tuning choice so the glucose-raising edge of glucagon stays covered by incretin insulin. Like the rest of the class, the dose is titrated slowly over weeks rather than started where it lands. Phase 3 results are published; it is not approved.",
    facts: [
      "A 'triple agonist' — incretin co-agonism extended to a third receptor. Its code name is LY3437943; 'GLP-3' is the media nickname, not an official class.",
      "The molecule is a 39-residue peptide carrying Aib substitutions for protease resistance, an α-methyl-leucine, and a C20 fatty diacid conjugated at Lys17 through a γ-glutamate/OEG linker — the albumin tether that stretches the half-life to roughly six days for once-weekly dosing (Coskun et al., Cell Metabolism 2022).",
      "In vitro it shows balanced glucagon and GLP-1 receptor activity with extra GIP activity; in animals, the GCGR-mediated increase in energy expenditure added to GIPR/GLP-1R-driven intake reduction — the design rationale for recruiting weight loss from both sides of the energy ledger (Coskun et al., Cell Metabolism 2022).",
      "In a phase 2 obesity trial, the highest dose produced roughly a quarter of body weight lost by 48 weeks — the steepest curve reported for an incretin-class agent at the time. The class-typical costs came with it: gastrointestinal events rising with dose, and a dose-dependent heart-rate increase peaking at 24 weeks before declining (Jastreboff et al., NEJM 2023).",
      "Phase 3 has reported. In TRIUMPH-1, mean weight fell 25.0% at 12 mg versus 3.9% on placebo at 80 weeks on the treatment-regimen analysis that counts everyone randomized (Jastreboff et al., NEJM 2026). The larger on-treatment figure is a different analysis of the same trial. Still investigational; Lilly has said it plans a U.S. filing in Q1 2027.",
      "The liver is where the glucagon arm shows up most dramatically: in the phase 2 MASLD substudy, liver fat fell ~82% at 12 mg by 24 weeks, and 86% of participants on that dose reached normal liver fat (<5%) versus none on placebo (Sanyal et al., Nature Medicine 2024).",
      "Knee osteoarthritis has a published phase 3 result (Schnitzer et al., NEJM 2026). MASH and heart failure with preserved ejection fraction remain under study.",
      "In the phase 3 TRANSCEND-T2D-2 head-to-head, retatrutide 12 mg beat Ozempic (semaglutide) 2 mg at 80 weeks — A1C down 2.2 vs 1.8 points, weight down 20.9% vs 9.4% (Lilly topline, Oct 2026; superiority controlled for type 1 error on the primary A1C endpoint).",
      "TRIUMPH-1 compared the whole molecule with placebo, so it does not isolate what the glucagon or GIP arm contributes. Retatrutide remains investigational and not approved for any use.",
    ],
    narrative: [
      "Metabolic peptides started as a single note. A GLP-1 agonist activates one receptor; tirzepatide added a second, the GIP receptor, from one molecule. Retatrutide adds a third — the glucagon receptor — turning the chord into a triad. All three signals travel on one acylated peptide, engineered like its predecessors to resist the enzymes that clear the native hormones in minutes so a weekly dose can hold.",
      "The third note is the interesting one. Glucagon on its own raises blood glucose — the opposite of what a diabetes drug wants — but it also spends energy, nudging the body's resting burn upward, and pushes the liver to oxidize its own stored fat. The design bet is that the GLP-1 and GIP arms supply enough glucose-dependent insulin to hold blood sugar in check while the glucagon arm quietly turns up expenditure. Together the three recruit weight loss from both sides of the ledger: less taken in, more spent. The ledger's second column is where the clearest proof sits — in a phase 2 substudy the top dose cut liver fat by more than four-fifths in 24 weeks, emptying the organ faster than any scale reading could show.",
      "The phase 2 lead held at phase 3 scale, with a caveat the headlines skip. In the published obesity trial, people assigned 12 mg lost 25.0% of body weight at 80 weeks against 3.9% on placebo — the analysis that counts everyone, not only those who stayed on the drug. The sponsor's on-treatment figure is larger, and diabetes and knee-pain trials have published too. Lilly has said it plans a U.S. filing in early 2027. That is not an approval, and it is not a head-to-head against tirzepatide. Retatrutide is no longer a wager that phase 3 might fail to show weight loss. It is a wager that a filing becomes a medicine, and that the third receptor — not just a stronger incretin — is what the extra loss is made of.",
    ],
    questions: [
      "What does adding glucagon agonism contribute in a tri-agonist?",
      "How is retatrutide engineered to be dosed once weekly?",
      "What is the current clinical trial status of retatrutide?",
    ],
    halfLife: "~6 days",
    halfLifeMin: 8640,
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
      "A dual glucagon and GLP-1 receptor agonist — the co-agonist that skips GIP and aims at the liver.",
    class: "Glucagon/GLP-1 dual receptor agonist (acylated peptide)",
    source: "Synthetic; engineered dual agonist (Boehringer Ingelheim / Zealand Pharma)",
    receptor: "Glucagon receptor (GCGR) + GLP-1 receptor",
    receptorActions: { GCGR: "agonist", GLP1R: "agonist" },
    mechanism:
      "Survodutide activates two receptors from one acylated, once-weekly peptide — but a different pair than tirzepatide's. It keeps the GLP-1 arm for appetite and glucose-dependent insulin, and adds the glucagon receptor rather than GIP. Glucagon-receptor agonism raises energy expenditure and drives hepatic fat oxidation, which points the molecule at the liver as much as the scale. The GLP-1 arm is what keeps glucagon's tendency to raise blood glucose in check.",
    facts: [
      "A glucagon/GLP-1 dual agonist — the same two-receptor idea as tirzepatide, but with glucagon in place of GIP, so the second arm spends energy and mobilizes liver fat rather than amplifying insulin.",
      "Developed by Boehringer Ingelheim with Zealand Pharma as a once-weekly subcutaneous injection; investigational and not approved for any use.",
      "In a phase 2 obesity trial the highest dose reduced body weight by roughly 19% at 46 weeks, with the curve still falling at the end (Le Roux et al., Lancet 2024).",
      "Its standout signal is hepatic: in a phase 2 MASH trial up to ~83% of participants had MASH improvement without worsening fibrosis versus ~18% on placebo (Sanyal et al., NEJM 2024) — the result behind its FDA Breakthrough Therapy designation in MASH.",
      "The glucagon arm is double-edged: glucagon alone raises glucose and can lift heart rate, so the design leans on the GLP-1 arm and slow dose titration to hold glycemia — a reason the class is escalated gradually, never started at target dose.",
      "The phase 3 SYNCHRONIZE obesity program reported during 2026, ending with the cardiovascular safety readout in November. Boehringer says it is preparing regulatory submissions.",
    ],
    narrative: [
      "Survodutide is the co-agonist that made a different bet. Tirzepatide reads two receptors, GLP-1 and GIP; retatrutide reads three, adding glucagon. Survodutide drops GIP entirely and pairs GLP-1 with glucagon alone — two notes, but not the two everyone else plays. The whole molecule is a wager that the glucagon receptor, not the second incretin, is the arm worth adding to GLP-1.",
      "The reason is the liver. Glucagon on its own is a diabetes drug's enemy — it raises blood glucose — but it also turns up the body's resting burn and, crucially, pushes the liver to oxidize its own stored fat. Paired with a GLP-1 arm strong enough to keep glucose in line, it becomes a molecule pointed at hepatic fat as much as body weight. That is why survodutide's most striking result is not its weight-loss number — 14.9% at 4.8 mg on the planned-treatment analysis, with a ~19% actual-treatment figure from the same trial — but its MASH data: in phase 2 the great majority of participants cleared steatohepatitis without their fibrosis worsening, a class-leading liver signal that earned an FDA Breakthrough Therapy tag. The cost of the glucagon arm is the thing to respect — it can nudge glucose and heart rate the wrong way, which is exactly why the dose is titrated slowly rather than started where it lands.",
      "The obesity program has since reported at phase 3. The liver finding still belongs to the MASH trial that measured it, and the cardiovascular safety readout answers a third question of its own.",
    ],
    questions: [
      "How does survodutide's GLP-1/glucagon pairing differ from tirzepatide's GLP-1/GIP?",
      "Why does adding glucagon-receptor agonism target the liver and energy expenditure?",
      "What is survodutide's clinical trial status in obesity and MASH?",
    ],
    halfLife: "engineered for once-weekly dosing",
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
      "A long-acting dual GIP/GLP-1 agonist aimed at the brain's reward circuitry rather than the scale.",
    class: "GIP/GLP-1 dual agonist (acylated peptide)",
    source: "Synthetic; engineered long-acting dual agonist (Eli Lilly)",
    receptor: "GIP + GLP-1 receptors",
    receptorActions: { GLP1R: "agonist", GIPR: "agonist" },
    mechanism:
      "Brenipatide engages the same two receptors as tirzepatide — GIP and GLP-1 — from a single acylated peptide, but is engineered for a far longer duration; Lilly’s 2026 Phase 1 poster supports weekly maintenance dosing. Its development is unusual for the class: the lead RENEW program studies neuropsychiatric and addiction indications, betting that incretin co-agonism modulates the dopamine reward pathways behind craving and mood, not only appetite. It is investigational.",
    facts: [
      "A dual GIP/GLP-1 agonist — the same receptor pair as tirzepatide — with a roughly 9–12.5-day half-life; Lilly’s 2026 Phase 1 poster supports weekly maintenance dosing.",
      "Phase 3 first in psychiatry: the RENEW program runs two 1,100-participant trials in alcohol use disorder (RENEW-ALC) and two 1,000-participant trials of adjunctive treatment in major depressive disorder (RENEW-MDD), each 56 weeks, reading out from 2028.",
      "Phase 2 trials span bipolar disorder, schizophrenia, opioid use disorder, smoking relapse, irritable bowel syndrome, asthma, and COPD; obesity, the class's home ground, is still at Phase 1.",
      "The wager is that GIP/GLP-1 signalling reaches the brain's dopamine reward circuitry, extending the class from metabolism into addiction and mood.",
      "Developed by Eli Lilly and investigational — not approved for any use.",
    ],
    narrative: [
      "For a decade the incretin story was a metabolic one: hold blood sugar, quiet appetite, lower weight. Brenipatide shares the machinery — two receptors, GIP and GLP-1, read by one engineered peptide, armoured to outlast the enzymes that clear the native hormones — yet it is pointed somewhere else. Lilly is leading its development not with obesity but with alcohol use disorder and major depression — the two Phase 3 arms of the RENEW program — with bipolar disorder, schizophrenia, opioid use disorder and smoking relapse following at Phase 2, chasing the growing evidence that these gut signals also speak to the brain's reward system.",
      "The design choices follow the ambition. A drug intended for long-term use in addiction and mood disorders needs durable exposure; Lilly’s 2026 Phase 1 poster reported a roughly 9–12.5-day half-life and supported weekly maintenance dosing. It also reported safety and body-weight pharmacodynamic data, but not efficacy for either psychiatric indication. Whether co-agonism that reshapes metabolism can also quiet the dopamine loops behind addiction and mood is the open question the RENEW trials exist to settle — a bet that the incretin sentence, once written for the pancreas, can be read by the brain.",
    ],
    questions: [
      "How does brenipatide's dual GIP/GLP-1 agonism differ from tirzepatide's beyond dosing interval?",
      "What is the rationale for studying an incretin agonist in addiction and mood disorders?",
    ],
    halfLife: "9.08–12.5 days (Phase 1 sponsor poster; weekly dosing supported)",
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
    summary: "The first amylin analog — native amylin with its self-aggregation edited out.",
    class: "Amylin analog (synthetic 37 aa peptide)",
    source: "Synthetic analog of human amylin",
    receptor: "Amylin receptors (calcitonin receptor + RAMP)",
    receptorActions: { AMY: "agonist" },
    mechanism:
      "Pramlintide is a synthetic amylin analog carrying three proline substitutions — borrowed from non-aggregating rodent amylin — that prevent the fibril formation which makes native human amylin undruggable. At amylin receptors it reproduces amylin's biology: slowing gastric emptying, suppressing post-meal glucagon, and promoting satiety. It is approved as an adjunct to mealtime insulin, the two hormones' natural partnership rebuilt as a drug.",
    facts: [
      "The proline substitutions solve amylin's self-aggregation problem — the core engineering that made a stable amylin drug possible.",
      "Approved as an adjunct to mealtime insulin in type 1 and type 2 diabetes.",
      "Complements insulin rather than replacing it — amylin and insulin are co-secreted natively.",
    ],
    narrative: [
      "Insulin has a co-pilot almost nobody has heard of. Every time the beta cell releases insulin, it releases amylin in the same granules — a second hormone that handles the jobs insulin can't: slowing the meal's arrival, silencing glucagon after eating, and telling the brain the meal is over. In type 1 diabetes both are lost at once, yet for a century only one was replaced. Pramlintide is the attempt to replace the other — the first, and still the only, amylin drug.",
      "The engineering problem was vicious. Native human amylin clumps into fibrils — the same tendency that deposits it as amyloid in the diabetic pancreas — making it impossible to formulate. The fix was borrowed from rodents, whose amylin never aggregates: three proline substitutions at the fibril-forming positions broke the clumping while keeping the receptor pharmacology. Symlin, a mealtime injection beside insulin, reached approval in 2005. The fibril edited out, the co-pilot restored.",
      "Commercially it was a quiet drug — a separate injection at every meal, for a benefit measured in smoother glucose curves rather than dramatic numbers. But pramlintide is the proof of concept the amylin renaissance is built on. Cagrilintide took the same axis and stretched it from 48 minutes to a week; amycretin folded it into a single molecule with GLP-1. The forgotten twin's drug came first, and everything the amylin field is now betting started with three prolines.",
    ],
    questions: [
      "How do pramlintide's proline substitutions prevent the aggregation seen with native human amylin?",
      "What does pramlintide add when paired with mealtime insulin?",
    ],
    mw: 3949.4,
    halfLife: "~48 min",
    halfLifeMin: 48,
  },
  {
    slug: "cagrilintide",
    name: "Cagrilintide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "amylin",
    summary: "A long-acting amylin analog built for once-weekly dosing and GLP-1 pairing.",
    class: "Long-acting amylin analog (acylated peptide)",
    source: "Synthetic; engineered long-acting amylin analog",
    receptor: "Amylin receptors (calcitonin receptor + RAMP)",
    receptorActions: { AMY: "agonist", AMY1: "agonist", CALCR: "agonist" },
    mechanism:
      "Cagrilintide is an acylated amylin analog engineered for once-weekly dosing. It agonizes amylin receptors to drive satiety and slow gastric emptying, and is studied both on its own and — as the combination known as CagriSema — alongside semaglutide, stacking an amylin axis onto a GLP-1 axis for additive appetite suppression. It is investigational.",
    facts: [
      "Designed for once-weekly dosing, unlike the mealtime-injected first-generation amylin analog pramlintide. Reported human half-life is about 159–195 hours, so the level is not flat across the week.",
      "A drug on its own. In phase 2 it cut weight by a mean 6.0–10.8% at 26 weeks. The −20.4% figure is CagriSema, the combination with semaglutide, not this molecule.",
      "The feeling is meal termination — eating starts, then stops early — with nausea living next to that signal. It is not a stronger copy of a GLP-1.",
      "Investigational — under clinical study, not approved alone or in combination.",
    ],
    narrative: [
      "Every incretin story on this page starts from a gut hormone; cagrilintide starts from the pancreas's quieter second secretion. Amylin is co-released with insulin after every meal and does the jobs insulin cannot — slowing gastric emptying, suppressing post-meal glucagon, telling the brain the meal is enough. Native human amylin is a terrible drug: it clumps into fibrils in the vial. Cagrilintide is that same hormone rebuilt as a week-long molecule, its aggregation engineered out and a fatty-acid chain added for albumin binding, so a single injection can hold the amylin note for days rather than minutes.",
      "The clinical logic is stacking, not replacing. Semaglutide plays the GLP-1 axis; cagrilintide plays the amylin axis. On their own each suppresses appetite and slows the gut. Together, as the combination known as CagriSema, they are meant to add up to more than either alone — two distinct satiety signals run in parallel, in two separate pens. The phase 3 REDEFINE trials are where that arithmetic is being tested at scale.",
      "Cagrilintide itself is one molecule. CagriSema is the combination, and the −20.4% at 68 weeks belongs to both drugs together; cagrilintide alone, in phase 2, was a mean 6.0% to 10.8% at 26 weeks, in the liraglutide range. The experience is also its own: a meal that ends early, a stomach that empties slowly, and a level that fades across the week because the half-life is about a week, not a flat line from injection to injection. Amycretin is the later attempt to write GLP-1 and amylin into one chain. That is a different product, with the ratio welded in.",
    ],
    questions: [
      "Why is amylin agonism combined with GLP-1 agonism in CagriSema?",
      "What does the phase 2 evidence show for cagrilintide in weight management?",
    ],
    mw: 4408.9,
    halfLife: "~7 days (159-195 h)",
    halfLifeMin: 10080,
  },
  {
    slug: "eloralintide",
    name: "Eloralintide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "amylin",
    summary: "A selective, long-acting amylin agonist that reaches GLP-1-class weight loss without touching the GLP-1 receptor.",
    class: "Selective long-acting amylin analog (acylated 37 aa peptide)",
    source: "Synthetic; engineered amylin analog (Eli Lilly, LY3841136)",
    receptor: "Amylin receptors (calcitonin receptor + RAMP), AMY1-selective",
    receptorActions: { AMY: "agonist", AMY1: "agonist", CALCR: "agonist", GLP1R: "unknown" },
    mechanism:
      "Eloralintide is a 37-residue amylin analog engineered for selectivity at the amylin receptor over the bare calcitonin receptor, stabilised against aggregation, and carrying a C20 fatty-diacid chain that binds albumin for a roughly two-week half-life. Cell assays found stronger activation at human AMY1 than at the calcitonin receptor. The cited study did not establish an action at GLP-1R. It is the cleanest test yet of how far the amylin axis can go on its own, and is also being paired with tirzepatide. It is investigational.",
    facts: [
      "Receptor-selective by design: the earlier long-acting amylin analog cagrilintide also activates the calcitonin receptor; eloralintide was built to spare it.",
      "In the 48-week phase 2 obesity trial, weekly doses from 1 to 9 mg cut body weight by about 9.5% to 20.1% versus 0.4% on placebo — a GLP-1-class result from a non-incretin pathway.",
      "Gastrointestinal side effects were mostly mild to moderate; the trial had no GLP-1 comparator arm, so the tolerability edge the amylin field hopes for is suggested, not yet shown head-to-head.",
      "Paired with tirzepatide as the combination called EloraTZP: in a 48-week phase 2 trial in obesity with type 2 diabetes, the top dose reached about 23.3% weight loss versus 14.8% on tirzepatide 15 mg alone.",
      "Investigational — phase 3 trials are under way; not approved.",
    ],
    narrative: [
      "Cagrilintide proved that the amylin axis could be stretched to a weekly clock. Eloralintide asks a sharper question: what does the amylin signal do when it is played cleanly, on its own, with nothing else in the syringe? Native amylin signals through a receptor it borrows — the calcitonin receptor dressed in a RAMP accessory protein — and most amylin analogs, cagrilintide included, also activate the undressed calcitonin receptor. Eloralintide was engineered to prefer the dressed form. That selectivity is the molecular point of the drug, and it is why its results are read as a verdict on amylin specifically rather than on a blend.",
      "The engineering is the familiar long-acting playbook applied to a hormone that resists it. Thirty-seven residues, the fibril-forming tendency stabilised out, and a C20 fatty-diacid chain on a lysine that latches the peptide onto albumin, buying a half-life of roughly two weeks from a hormone that natively lasts minutes. The phase 2 readout was what made the molecule a headline: at 48 weeks, weekly doses from 1 to 9 milligrams took off between about a tenth and a fifth of body weight, against essentially nothing on placebo. That upper figure sits where semaglutide and tirzepatide sit — without the drug ever touching an incretin receptor.",
      "What comes with it is the thing the whole amylin field is betting on: gut side effects that were mostly mild to moderate, with no GLP-1 arm in the trial to prove the edge directly. The next experiment is the obvious one. Paired with tirzepatide as EloraTZP, in people with obesity and type 2 diabetes, the combination reached about 23% weight loss at 48 weeks where tirzepatide alone reached about 15% — two satiety signals from two different receptor families, stacked. Phase 3 trials of eloralintide alone and of a co-formulated pair are where that arithmetic gets tested at scale. It is investigational, and the long-term safety record is still being written.",
    ],
    questions: [
      "Why does eloralintide's selectivity for the amylin receptor over the calcitonin receptor matter?",
      "What did the 48-week phase 2 trial of eloralintide show for weight loss and tolerability?",
      "How does eloralintide combined with tirzepatide (EloraTZP) compare with tirzepatide alone?",
    ],
    mw: 4526,
    halfLife: "~13–15 days (310–366 h)",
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
      "Amycretin is a single molecule that agonizes both the GLP-1 receptor and amylin receptors — two appetite-suppressing pathways combined in one agent rather than as a two-drug combination. Developed in both subcutaneous and oral forms, it is an early-stage attempt to capture the additive GLP-1-plus-amylin effect from a single molecule. It is investigational.",
    facts: [
      "Combines GLP-1 and amylin agonism in one molecule — the single-agent counterpart to the CagriSema combination.",
      "Under investigation in both injectable and oral formulations.",
      "Investigational and early-stage — first-in-human and phase 1b/2a data only.",
    ],
    narrative: [
      "CagriSema proved the GLP-1-plus-amylin bet with two molecules in two pens. Amycretin asks the obvious next question: why two? It is a single peptide engineered to agonize both the GLP-1 receptor and the amylin receptors — the same two satiety pathways cagrilintide and semaglutide play separately, collapsed into one molecule. If the stack works as a combination, the argument runs, it should work unimolecular, with one injection, one pharmacokinetic profile, one manufacturing line.",
      "The ambition does not stop at the syringe. Amycretin is being developed in both subcutaneous and oral forms — the oral version riding the absorption-enhancer playbook that made Rybelsus possible, the injectable aiming for weekly dosing. A dual agonist in a daily pill would sit at the far end of the convenience spectrum from where this class began: a twice-daily injection derived from lizard venom.",
      "What exists so far is early. First-in-human and phase 1b/2a data have shown the class-typical weight-loss trajectory and a tolerability profile consistent with the GLP-1 family, but the sample sizes are small and the follow-up short. Amycretin is a promising sketch of where unimolecular multi-agonism goes next — not yet the evidence that it gets there.",
    ],
    questions: [
      "What is the rationale for combining GLP-1 and amylin agonism in a single molecule?",
      "How does amycretin's early clinical evidence look so far?",
    ],
    mw: 7900,
    mwApprox: true,
    halfLife: "~days (weekly SC dosing)",
  },
  {
    slug: "maridebart-cafraglutide",
    name: "Maridebart cafraglutide",
    abbr: "MariTide",
    family: "incretins-metabolic",
    type: "analog",
    evidence: "Investigational",
    parent: "glp-1",
    summary: "GLP-1 agonism paired with GIP receptor antagonism — the opposite GIP direction to tirzepatide.",
    class: "GLP-1 agonist–GIP-antagonist peptide–antibody conjugate",
    source: "Synthetic; anti-GIP-receptor antibody conjugated to GLP-1 peptides",
    receptor: "GLP-1 receptor (agonist) + GIP receptor (antagonist)",
    receptorActions: { GLP1R: "agonist", GIPR: "antagonist" },
    mechanism:
      "Maridebart cafraglutide pairs GLP-1 receptor agonism with GIP receptor antagonism on a single peptide–antibody conjugate — an anti-GIP-receptor antibody carrying GLP-1 peptides. It blocks the very GIP receptor that tirzepatide activates, yet also drives weight loss, and its antibody scaffold gives a long half-life that enables once-monthly dosing. It is investigational.",
    facts: [
      "Turns the GIP receptor off while turning GLP-1 on — the opposite GIP direction to tirzepatide, and both approaches reduce weight.",
      "Built as a peptide–antibody conjugate, whose long half-life supports once-monthly dosing.",
      "Investigational — phase 2 reported, larger trials ongoing.",
    ],
    narrative: [
      "Read the incretin story left to right and it looks like a march toward more: semaglutide plays one receptor, tirzepatide two, retatrutide three. Maridebart cafraglutide breaks the pattern by turning one of the notes the wrong way. It agonizes the GLP-1 receptor like the rest of the class, but at the GIP receptor it does the opposite of what tirzepatide does — it blocks it. Two drugs, the same receptor, opposite directions, and both take weight off. That contradiction is the single most instructive puzzle on the metabolic frontier, and this molecule is built around it.",
      "The design is also a departure in form. Where the others are acylated peptides tethered to albumin, maridebart is a peptide–antibody conjugate: GLP-1 peptides carried on an anti-GIP-receptor antibody. The antibody is not just a passenger — it is the reason the GIP arm blocks rather than activates, and it is the reason the whole molecule lingers. An antibody scaffold is recycled by the same salvage machinery that keeps native antibodies in circulation for weeks, so the dosing interval stretches from weekly toward once a month.",
      "How the paradox resolves is still open. Sustained GIP agonism may desensitize the receptor until it behaves as if blocked, making agonism and antagonism converge; or the two may act in different tissues; or the field simply does not yet understand what the GIP receptor contributes to weight. Maridebart is the clean experiment — a deliberate, durable GIP blockade set beside GLP-1 agonism — and its trials are where that question gets answered rather than argued.",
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
      "The axis is pulsatile and feedback-regulated — timing matters as much as amount.",
      "Releasing-peptide approaches (GHRH analogs, secretagogues) work with the body's own pulse; exogenous GH overrides it.",
      "IGF-1 provides negative feedback that limits unbounded GH output.",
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
      "IGF-1 is the principal effector of GH's growth-promoting actions.",
      "Its negative feedback is why sustained secretagogue exposure does not produce limitless GH.",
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
    summary: "IGF-1's imprinted sibling — the dominant growth factor before birth.",
    class: "Single-chain growth factor (67 aa)",
    source: "Liver and many tissues; highly expressed in fetal life",
    receptor: "IGF-1R and insulin receptor isoform A (IR-A); cleared by the IGF-2/M6P receptor",
    receptorActions: { IGF1R: "agonist", INSR_A: "agonist", IGF2R: "clearance" },
    mechanism:
      "IGF-2 is the principal driver of fetal growth and is the more abundant of the two IGFs in adult human serum. It signals for growth through IGF-1R and, distinctively, through the insulin receptor's A isoform. A third receptor — the IGF-2/mannose-6-phosphate receptor — does not signal at all: it binds IGF-2 and routes it for degradation, acting as a clearance valve on how much is available.",
    facts: [
      "IGF2 is an imprinted gene expressed almost exclusively from the paternal allele; losing that imprinting drives overgrowth syndromes and is common in cancer.",
      "Unlike IGF-1, IGF-2 is a high-affinity ligand for insulin receptor isoform A — a route to growth signalling that bypasses IGF-1R.",
      "Its dedicated 'receptor,' the mannose-6-phosphate receptor, is a non-signalling sink that clears IGF-2 rather than relaying it — buffering a tumour can overwhelm to cause hypoglycaemia.",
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
    summary: "IGF-1's local, load-triggered splice variant — a repair pulse, not a systemic signal.",
    class: "IGF-1 splice variant (IGF-1Ec); the research peptide is its C-terminal E-domain (~24 aa)",
    source: "Made locally in muscle after mechanical overload or damage",
    receptor: "The IGF-1 core acts at IGF-1R; the distinct E-domain peptide's receptor is unidentified",
    receptorActions: { IGF1R: "inactive" },
    mechanism:
      "Mechanical loading of muscle switches the IGF-1 gene's splicing toward the Ec exon, producing MGF — the same IGF-1 core carried on a different C-terminal E-domain. The mature E-domain peptide appears to act on its own, activating and proliferating satellite cells to seed repair, and it does so even in cells lacking the IGF-1 receptor — so it is not simply local IGF-1. The synthetic 'MGF' sold for research is that E-domain peptide.",
    facts: [
      "MGF is not a separate gene but an alternatively spliced product of IGF-1, distinguished entirely by its E-domain — the pulse a fibre makes when it is worked or injured.",
      "The E-domain peptide's satellite-cell and neuroprotective effects appear in cells without IGF-1R, implying a receptor of its own that has never been pinned down — genuinely open biology.",
      "The synthetic peptide is short-lived (minutes), which is why a pegylated form ('PEG-MGF') exists; human efficacy for either is unproven, and the 'distinct hormone' framing is still debated.",
    ],
    questions: [
      "How does mechanical load reroute IGF-1 splicing toward MGF?",
      "What is the evidence that MGF's E-domain acts independently of the IGF-1 receptor?",
    ],
    halfLife: "Minutes (E-domain peptide); longer as PEG-MGF",
  },
  {
    slug: "igf-1-lr3",
    name: "Long R3 IGF-1",
    abbr: "IGF-1 LR3",
    family: "growth-repair",
    type: "analog",
    evidence: "Preclinical",
    parent: "igf-1",
    summary: "IGF-1 re-engineered to slip past its binding proteins — unbound, unbuffered signal at the receptor.",
    class: "83-aa IGF-1 analog (Arg³ substitution + 13-aa N-terminal extension)",
    source: "Synthetic analog of IGF-1",
    receptor: "IGF-1 receptor (IGF-1R), a receptor tyrosine kinase",
    receptorActions: { IGF1R: "agonist" },
    mechanism:
      "Native IGF-1 travels almost entirely bound to IGF-binding proteins, which buffer its activity and clear it within minutes. LR3 carries two changes — arginine for glutamate at position 3, and a 13-residue N-terminal extension — that together cripple that binding. The analog stays unbound, delivers the same message to IGF-1R with far more of it reaching the receptor, and — in preclinical and cell-culture work — outlasts unbound native IGF-1.",
    facts: [
      "Both modifications serve one goal — escape the IGFBPs. Unbound and unbuffered, LR3 is markedly more potent than native IGF-1, and is a standard cell-culture reagent for exactly that reason.",
      "A widely repeated half-life claim is backwards: for native IGF-1, binding to IGFBP-3 and the acid-labile subunit is what extends circulating half-life (~12–16 h bound vs ~10–15 min unbound), so evading the IGFBPs should shorten persistence, not lengthen it. Any longer-lasting activity is attributed to protease resistance and in-vitro availability, and no human PK for LR3 has been published.",
      "The unbuffered, systemic exposure is the point and the problem: sustained IGF-1R activation is mitogenic, the core safety concern that keeps it research-only.",
      "des(1-3)IGF-1, which instead deletes the first three residues, is the sister analog built on the same idea of dodging the binding proteins.",
    ],
    questions: [
      "How do the R3 substitution and N-terminal extension reduce IGFBP binding?",
      "Why does escaping the binding proteins raise both potency and risk?",
    ],
    mw: 9111,
    mwApprox: true,
    halfLife: "Hours in vitro (no human PK published)",
  },
  {
    slug: "ghrh",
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
      "Because GHRH works through the pituitary, the resulting GH retains feedback regulation.",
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
    name: "Ghrelin",
    family: "growth-repair",
    summary: "Stomach-derived hunger signal that also amplifies GH pulses.",
    class: "Acylated peptide hormone (28 aa)",
    source: "Stomach (X/A-like cells)",
    receptor: "Growth hormone secretagogue receptor (GHS-R1a)",
    receptorActions: { GHSR: "agonist" },
    mechanism:
      "Ghrelin acts at GHS-R1a — a different receptor from GHRH — to amplify GH secretion, and centrally to drive appetite. Its activity depends on a unique acyl modification, making the acylating enzyme GOAT part of its biology.",
    facts: [
      "Ghrelin is the endogenous ligand for the receptor that synthetic GH secretagogues (GHRPs) target.",
      "It is one of the few clearly orexigenic (hunger-promoting) circulating hormones.",
      "Its acyl modification is required for GHS-R1a activity — an unusual structural requirement.",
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
    name: "Somatostatin",
    abbr: "SST",
    family: "growth-repair",
    summary: "The brake on the growth-hormone axis — and much else.",
    class: "Cyclic peptide (14 and 28 aa forms)",
    source: "Hypothalamus, pancreatic delta cells, GI tract",
    receptor: "Somatostatin receptors SSTR1–SSTR5",
    receptorActions: { SSTR1: "agonist", SSTR2: "agonist", SSTR3: "agonist", SSTR4: "agonist", SSTR5: "agonist" },
    mechanism:
      "Somatostatin inhibits GH (and TSH) release from the pituitary and broadly suppresses endocrine and exocrine secretion across the GI tract and pancreas. It is the inhibitory counterweight that, opposing GHRH, sculpts GH pulses.",
    facts: [
      "Any account of GH timing has to include somatostatin — it sets the troughs between pulses.",
      "Its broad inhibitory reach extends well beyond GH, into gut and pancreatic secretion.",
      "Stable somatostatin analogs are long-established tools in endocrinology.",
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
    summary: "The core melanocortin ligand — pigment, appetite, inflammation.",
    class: "POMC-derived peptide (13 aa)",
    source: "Pituitary and hypothalamic POMC neurons; skin",
    receptor: "Melanocortin receptors MC1R, MC3R, MC4R, MC5R",
    receptorActions: { MC1R: "agonist", MC3R: "agonist", MC4R: "agonist", MC5R: "agonist" },
    mechanism:
      "Cleaved from pro-opiomelanocortin (POMC), α-MSH activates several melanocortin receptors with strikingly different physiology by tissue: pigmentation via MC1R on melanocytes, energy balance via hypothalamic MC4R, and anti-inflammatory signaling more broadly.",
    facts: [
      "The same ligand family produces different effects purely by which receptor it reaches.",
      "POMC is processed tissue-specifically into α-MSH, ACTH, and other active peptides.",
      "Receptor selectivity across MC1R–MC5R is the central design question for any melanocortin agonist.",
    ],
    questions: [
      "How does receptor selectivity determine a melanocortin agonist's effects?",
      "How is POMC processed differently across tissues?",
    ],
    mw: 1664.9,
  },
  {
    slug: "acth",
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
      "MC2R is unusual in responding essentially only to ACTH, not the MSH peptides.",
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
    name: "Oxytocin",
    family: "neuropeptides",
    summary: "Parturition, lactation, and social bonding from a 9-residue peptide.",
    class: "Cyclic nonapeptide (9 aa)",
    source: "Hypothalamus (PVN/SON); released from the posterior pituitary",
    receptor: "Oxytocin receptor (OXTR), a class A GPCR",
    receptorActions: { OXTR: "agonist" },
    mechanism:
      "Synthesized in the hypothalamus and released from the posterior pituitary, oxytocin drives uterine contraction in labor and milk ejection in lactation, and acts centrally in social and affiliative behavior. It differs from vasopressin by only two amino acids.",
    facts: [
      "Oxytocin and vasopressin differ by just two residues yet act on distinct receptor families.",
      "Its central (behavioral) and peripheral (reproductive) roles reflect receptor distribution, not different ligands.",
      "It is a textbook example of how small sequence differences encode large functional ones.",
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
      "V2 (renal) and V1 (vascular) actions explain its dual role in water balance and blood pressure.",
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
    summary: "The apex of the HPA stress axis.",
    class: "Hypothalamic releasing peptide (41 aa)",
    source: "Hypothalamus (paraventricular nucleus)",
    receptor: "CRH receptors CRHR1 and CRHR2",
    receptorActions: { CRHR1: "agonist", CRHR2: "agonist" },
    mechanism:
      "CRH from the hypothalamus drives pituitary release of ACTH, which in turn stimulates adrenal cortisol — making CRH the top of the hypothalamic–pituitary–adrenal (HPA) stress axis. Cortisol feeds back to restrain CRH and ACTH.",
    facts: [
      "CRH sits one step above ACTH in the HPA cascade.",
      "Glucocorticoid negative feedback closes the loop on CRH output.",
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
      "TRH is only three amino acids — minimal size, full hormonal activity.",
      "It drives both TSH and prolactin secretion.",
      "It sits atop the hypothalamic–pituitary–thyroid axis.",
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
      "Released after meals from the same L-cells that produce GLP-1, PYY (as PYY3-36) acts at Y2 receptors to reduce appetite. It is one of several converging gut signals that report fullness to the brain.",
    facts: [
      "PYY and GLP-1 are co-secreted, directly linking this family to the incretin axis.",
      "The truncated PYY3-36 form is the physiologically relevant circulating species.",
      "Satiety is multi-signal — PYY is one contributor, not the single 'fullness hormone'.",
    ],
    questions: [
      "How does PYY3-36 reduce appetite via the Y2 receptor?",
      "How do PYY and GLP-1 work together after a meal?",
    ],
    mw: 4311,
    mwApprox: true,
  },
  {
    slug: "cck",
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
      "CCK couples nutrient sensing to the mechanics of digestion (bile and enzymes).",
      "CCK1 vs CCK2 distribution splits its digestive and central effects.",
      "It was one of the earliest gut peptides linked to meal-ending satiety.",
    ],
    questions: [
      "How does CCK coordinate gallbladder and pancreatic responses to a meal?",
      "How do CCK1 and CCK2 receptors differ in role?",
    ],
  },
  {
    slug: "secretin",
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
      "Secretin was the first hormone ever discovered, giving the field its name.",
      "Its trigger is duodenal acidity — a direct chemical feedback loop.",
      "It is the prototype of the secretin/glucagon peptide superfamily.",
    ],
    questions: [
      "How does duodenal acidity trigger secretin release?",
      "Why is secretin considered the founding example of a hormone?",
    ],
  },
  {
    slug: "motilin",
    name: "Motilin",
    family: "gut-appetite",
    summary: "Paces the migrating motor complex between meals.",
    class: "Gut peptide (22 aa)",
    source: "Endocrine cells of the small intestine",
    receptor: "Motilin receptor (a class A GPCR)",
    receptorActions: { MLNR: "agonist" },
    mechanism:
      "Motilin is released cyclically in the fasting state and drives the migrating motor complex — the rhythmic 'housekeeping' contractions that sweep residual contents through the gut between meals. Its role is timing, distinct from the post-meal satiety peptides.",
    facts: [
      "Motilin governs the fasting (interdigestive) motility pattern, not the fed state.",
      "Certain macrolide antibiotics act as motilin-receptor agonists — an off-target pharmacology.",
      "Its between-meal role distinguishes it from the post-meal gut peptides.",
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
    name: "Gonadotropin-releasing hormone",
    abbr: "GnRH",
    family: "reproductive-gonadal",
    summary: "The pulsatile hypothalamic driver of the reproductive axis.",
    class: "Decapeptide (10 aa)",
    source: "Hypothalamus (GnRH neurons)",
    receptor: "GnRH receptor (GnRHR), a class A GPCR",
    receptorActions: { GNRHR: "agonist" },
    mechanism:
      "GnRH is released in pulses that drive the anterior pituitary to secrete LH and FSH. Pulse frequency encodes the signal: pulsatile delivery stimulates the axis, while continuous exposure desensitizes the receptor and paradoxically suppresses it.",
    facts: [
      "Pulse frequency, not just amount, is the information GnRH carries.",
      "Continuous GnRH-agonist exposure suppresses the axis via receptor desensitization — the basis of agonist 'down-regulation'.",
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
    name: "Luteinizing hormone",
    abbr: "LH",
    family: "reproductive-gonadal",
    summary: "Triggers ovulation and gonadal steroidogenesis.",
    class: "Glycoprotein hormone (α/β heterodimer)",
    source: "Anterior pituitary gonadotrophs",
    receptor: "LH/choriogonadotropin receptor (LHCGR)",
    receptorActions: { LHCGR: "agonist" },
    mechanism:
      "Driven by GnRH pulses, LH triggers ovulation in females and stimulates gonadal steroid (testosterone, estrogen) production in both sexes. It shares an alpha subunit with FSH, TSH, and hCG; its beta subunit confers specificity.",
    facts: [
      "LH and hCG act on the same receptor (LHCGR), so hCG can substitute for an LH signal.",
      "The glycoprotein hormones share an alpha subunit; the beta subunit sets identity.",
      "The mid-cycle LH surge is the immediate trigger for ovulation.",
    ],
    questions: [
      "How do LH and FSH divide the work at the gonad?",
      "Why can hCG substitute for an LH signal?",
    ],
  },
  {
    slug: "fsh",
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
      "FSH and LH are co-secreted but act on different gonadal targets.",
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
      "Loss-of-function in KISS1R causes failure to enter puberty — the finding that revealed the pathway.",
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
    name: "Human chorionic gonadotropin",
    abbr: "hCG",
    family: "reproductive-gonadal",
    summary: "LH-like hormone: sustains the corpus luteum in pregnancy, and a clinical stand-in for LH at the gonad.",
    class: "Glycoprotein hormone (α/β heterodimer)",
    source: "Placental syncytiotrophoblast",
    receptor: "LH/choriogonadotropin receptor (LHCGR)",
    receptorActions: { LHCGR: "agonist" },
    mechanism:
      "Produced by the placenta in early pregnancy, hCG acts on the same LHCGR receptor as LH to maintain the corpus luteum and its progesterone output until the placenta takes over. Its presence is the basis of pregnancy testing. Because it reads as an LH signal at the gonad, hCG is also given therapeutically to drive it directly: in men on testosterone therapy it keeps the Leydig cells producing the intratesticular testosterone — and the wider steroid output — that exogenous testosterone suppresses, preserving testis size and, with added FSH activity from hMG or recombinant FSH, fertility.",
    facts: [
      "hCG and LH share the LHCGR receptor — functionally hCG provides an LH-like signal.",
      "Its longer half-life than LH suits the sustained support the corpus luteum needs.",
      "Detection of the hCG beta subunit underlies pregnancy tests.",
      "In men on testosterone therapy, hCG maintains the intratesticular testosterone and testis size that exogenous testosterone suppresses.",
      "Paired with FSH activity (hMG or recombinant FSH), hCG restores the Sertoli-cell arm needed for spermatogenesis.",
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
      "Leptin is secreted from fat in proportion to fat mass and acts on hypothalamic neurons to suppress appetite and permit energy expenditure — a signal of energy sufficiency. In common obesity the signal is high but the response is blunted (leptin resistance), so more leptin does not restore appetite control.",
    facts: [
      "Leptin is a satiety signal of plenty, not of hunger — low leptin (starvation) drives the strongest behavioral response.",
      "Leptin resistance, not deficiency, characterizes common obesity; rare congenital deficiency responds dramatically to replacement.",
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
    summary: "An adipokine that improves insulin sensitivity — and falls as fat rises.",
    class: "Adipokine (circulates as trimers, hexamers, and HMW multimers)",
    source: "Adipocytes",
    receptor: "Adiponectin receptors AdipoR1 and AdipoR2",
    receptorActions: { ADIPOR1: "agonist", ADIPOR2: "agonist" },
    mechanism:
      "Adiponectin enhances insulin sensitivity and fatty-acid oxidation, acting in part through AMPK. Unusually among adipokines, its circulating level is inversely related to fat mass — it falls in obesity and rises with metabolic improvement.",
    facts: [
      "Its inverse relationship to fat mass is the opposite of leptin's.",
      "It circulates as several multimer sizes; the high-molecular-weight form is considered the most metabolically active.",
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
    name: "Parathyroid hormone",
    abbr: "PTH",
    family: "calcium-bone",
    type: "endogenous",
    evidence: "Established",
    summary: "The fast-acting hormone that raises blood calcium.",
    class: "Peptide hormone (84 aa)",
    source: "Parathyroid glands",
    receptor: "PTH1 receptor (PTH1R), a class B GPCR",
    receptorActions: { PTH1R: "agonist" },
    mechanism:
      "Released within minutes of a fall in blood calcium, PTH acts on bone and kidney to raise it — mobilizing calcium from bone, increasing renal reabsorption, and stimulating activation of vitamin D. Its effect on bone is paradoxically dual: continuous exposure is catabolic, but intermittent exposure is anabolic.",
    facts: [
      "PTH is the body's fastest defense against low blood calcium.",
      "Intermittent PTH builds bone; continuous PTH breaks it down — a striking pulsatility effect.",
      "It raises calcium partly by activating vitamin D in the kidney.",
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
    name: "Calcitonin",
    family: "calcium-bone",
    type: "endogenous",
    evidence: "Established",
    summary: "The calcium-lowering counterpart to PTH.",
    class: "Peptide hormone (32 aa)",
    source: "Thyroid parafollicular (C) cells",
    receptor: "Calcitonin receptor, a class B GPCR",
    receptorActions: { CALCR: "agonist" },
    mechanism:
      "Calcitonin lowers blood calcium chiefly by inhibiting osteoclast-mediated bone resorption, opposing PTH. Its physiological role in adult humans is comparatively modest, but the pathway is pharmacologically useful.",
    facts: [
      "Calcitonin opposes PTH — lowering rather than raising calcium.",
      "It works mainly by restraining osteoclasts (the bone-resorbing cells).",
      "Its everyday role in human calcium balance is smaller than PTH's.",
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
      "PTHrP shares PTH's N-terminus and acts on the same PTH1 receptor, but functions largely as a local (paracrine) signal in development — notably in cartilage and bone growth. When tumors secrete it systemically, it drives the most common form of malignancy-associated hypercalcemia.",
    facts: [
      "PTHrP and PTH act on the same receptor but in different contexts — development vs minute-to-minute calcium control.",
      "Tumor secretion of PTHrP is the leading cause of hypercalcemia of malignancy.",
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
    name: "Atrial natriuretic peptide",
    abbr: "ANP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "Released when the atria stretch; promotes salt and water excretion.",
    class: "Natriuretic peptide (28 aa, ring-structured)",
    source: "Atrial cardiomyocytes",
    receptor: "Natriuretic peptide receptor A (NPR-A, a guanylyl cyclase)",
    receptorActions: { NPR1: "agonist" },
    mechanism:
      "Atrial stretch from volume overload releases ANP, which binds NPR-A to raise cGMP, promoting sodium and water excretion and vasodilation — reducing the blood volume and pressure that triggered it. It is a direct negative-feedback brake on cardiac load.",
    facts: [
      "ANP signals through a membrane guanylyl-cyclase receptor (cGMP), not a GPCR — a different second-messenger system from most of this catalog.",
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
    name: "B-type natriuretic peptide",
    abbr: "BNP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "A ventricular natriuretic peptide — and a routine heart-failure marker.",
    class: "Natriuretic peptide (32 aa)",
    source: "Ventricular cardiomyocytes",
    receptor: "Natriuretic peptide receptor A (NPR-A)",
    receptorActions: { NPR1: "agonist" },
    mechanism:
      "BNP is released from the ventricles under pressure or volume load and, like ANP, raises cGMP via NPR-A to promote natriuresis and vasodilation. Because its level rises with ventricular wall stress, BNP (and its NT-proBNP fragment) is widely measured to assess heart failure.",
    facts: [
      "BNP and NT-proBNP are standard blood biomarkers of heart failure.",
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
    name: "C-type natriuretic peptide",
    abbr: "CNP",
    family: "cardiovascular",
    type: "endogenous",
    evidence: "Established",
    summary: "The vascular and bone-growth member of the natriuretic family.",
    class: "Natriuretic peptide (22 aa, CNP-22)",
    source: "Vascular endothelium, CNS, and growth plate",
    receptor: "Natriuretic peptide receptor B (NPR-B)",
    receptorActions: { NPR2: "agonist" },
    mechanism:
      "Unlike ANP and BNP, CNP acts mainly locally through NPR-B, influencing vascular tone and — importantly — endochondral bone growth at the growth plate, where its pathway is a target in some skeletal disorders.",
    facts: [
      "CNP signals through NPR-B, a different receptor from ANP/BNP's NPR-A.",
      "It is a key regulator of long-bone growth at the growth plate.",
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
    summary: "The APJ peptide that strengthens the heartbeat while lowering pressure.",
    class: "Preproapelin-derived peptide; circulating form is [Pyr1]apelin-13",
    source: "Endothelium, heart, fat, and hypothalamic neurons",
    receptor: "Apelin receptor (APLNR, also called APJ), a class A GPCR",
    receptorActions: { APLNR: "agonist" },
    mechanism:
      "Apelin is cut from a 77-amino-acid precursor into several active lengths. The dominant circulating form, [Pyr1]apelin-13, binds the apelin receptor and, through Gi, strengthens cardiac contraction while dilating vessels, so output rises as pressure falls. Longer forms such as apelin-36 lean more on β-arrestin and pull the receptor inside the cell. A second endogenous ligand, elabela, uses the same receptor.",
    facts: [
      "The receptor was cloned in 1993 as an angiotensin-receptor lookalike that does not bind angiotensin; apelin was isolated in 1998.",
      "[Pyr1]apelin-13 is the main form in human plasma and heart. Apelin-36 is a weaker immediate agonist and a stronger driver of receptor internalization.",
      "ACE2 clips the C-terminal phenylalanine of apelin-13 with catalytic efficiency comparable to angiotensin II, which is why the native peptide lasts only minutes.",
      "In people, intravenous [Pyr1]apelin-13 raises cardiac output and lowers peripheral resistance, including in heart failure and, acutely, in pulmonary arterial hypertension. No APJ agonist is an approved drug.",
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
    summary: "The second ligand of the apelin receptor, required for early heart development.",
    class: "APELA-derived peptide (mature form ~32 aa)",
    source: "Embryo; adult endothelium, kidney, and prostate",
    receptor: "Apelin receptor (APLNR / APJ)",
    receptorActions: { APLNR: "agonist" },
    mechanism:
      "Elabela, also called Toddler, is encoded by APELA, a gene once annotated as non-coding. It shares little sequence with apelin and still activates the same receptor. In the embryo it is required for heart formation at a stage when apelin is dispensable for that step. In adults it can dilate vessels and support cardiac contraction, the same hemodynamic direction as apelin.",
    facts: [
      "Found independently in 2013 (elabela) and 2014 (Toddler) and treated by IUPHAR as a second endogenous apelin-receptor ligand.",
      "The precursor is cleaved to shorter active pieces, including forms of about 32, 22, and 11 residues.",
      "Sequence identity with apelin is low. The receptor reads a shared shape, not a shared sentence.",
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
    summary: "The TGF-β-family brake that limits skeletal muscle mass.",
    class: "TGF-β superfamily growth/differentiation factor (secreted dimer)",
    source: "Skeletal muscle",
    receptor: "Activin type II receptors (ActRIIB) → Smad2/3",
    receptorActions: { ACVR2B: "agonist" },
    mechanism:
      "Myostatin signals through activin type II receptors and the Smad2/3 pathway to restrain muscle growth — a negative regulator. Animals and rare humans lacking functional myostatin develop pronounced muscle hypertrophy, which is why blocking it is pursued therapeutically.",
    facts: [
      "Loss of myostatin causes dramatic muscle overgrowth across species — the clearest evidence of its braking role.",
      "It signals through activin type II receptors and Smad2/3, not a GPCR.",
      "Blocking myostatin is a leading strategy for muscle preservation, including during incretin-driven weight loss.",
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
      "Receptor-level (ActRII) blockade affects activin and myostatin together.",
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
      "Follistatin does not signal through a receptor; it binds activin and myostatin directly and neutralizes them. By removing the brake, raising follistatin increases muscle mass — making it a focus of gene-therapy and muscle-disease research.",
    facts: [
      "Follistatin is a ligand trap, not a receptor agonist — it works by sequestering activin and myostatin.",
      "Increasing follistatin raises muscle mass by relieving the myostatin/activin brake.",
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
    mechanism: "Laboratory studies have implicated Toll-like receptor signaling in some effects observed in experimental models. Those findings establish pathway involvement under the conditions studied. Direct binding to TLR9 was outside what those experiments established.",
    facts: [
      "Thymalfasin is the drug name for synthetic thymosin α1. Zadaxin is a brand name used in some jurisdictions.",
      "Thymalin is a thymic peptide mixture. Thymosin β4 is a distinct actin-binding peptide.",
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
    summary: "An endogenous actin-sequestering peptide involved in wound healing.",
    class: "Actin-binding peptide (43 aa)",
    source: "Widespread; abundant intracellularly",
    receptor: "No classical receptor; sequesters monomeric (G-)actin",
    receptorActions: "indirect",
    mechanism:
      "Thymosin β4 is the major intracellular store of monomeric actin, buffering the actin available for cytoskeletal remodeling. Through effects on cell migration, angiogenesis, and inflammation it supports tissue repair, which underlies its study in wound healing and the existence of fragment-based research compounds.",
    facts: [
      "Tβ4 works by binding monomeric actin, not by activating a surface receptor.",
      "Its repair effects come from modulating cell migration, angiogenesis, and inflammation.",
      "It is the endogenous molecule that the research compound TB-500 is derived from — they are not identical.",
    ],
    questions: [
      "How does actin sequestration translate into wound-healing effects?",
      "How does thymosin β4 differ from the marketed TB-500?",
    ],
    mw: 4963.4,
    halfLife: "Poorly characterized in humans",
  },
  {
    slug: "ghk-cu",
    name: "GHK-Cu",
    family: "repair",
    type: "endogenous",
    evidence: "Limited",
    summary: "An endogenous copper-binding tripeptide studied mainly in skin biology.",
    class: "Copper-binding tripeptide (Gly-His-Lys, with Cu²⁺)",
    source: "Endogenous; declines with age in plasma",
    receptor: "No classical receptor; acts via copper delivery and gene-expression effects",
    receptorActions: "indirect",
    mechanism:
      "GHK is a naturally occurring tripeptide that avidly binds copper. The GHK-Cu complex influences skin remodeling, collagen synthesis, and antioxidant gene expression, giving it a real role in dermatology — though many broader, systemic claims rest on limited human evidence.",
    facts: [
      "GHK is endogenous and its plasma level declines with age.",
      "It acts substantially through copper delivery and gene-expression effects, not a single receptor.",
      "Topical/dermatological evidence is the strongest; broader systemic claims are not well established.",
    ],
    questions: [
      "What is actually established about GHK-Cu in skin versus broader claims?",
      "How does copper binding relate to GHK's effects?",
    ],
    mw: 340.4,
    mwApprox: true,
    halfLife: "Minutes in plasma (poorly characterized)",
  },
  {
    slug: "glutathione",
    name: "Glutathione",
    abbr: "GSH",
    family: "repair",
    type: "endogenous",
    evidence: "Established",
    summary:
      "The cell's main thiol tripeptide — a redox buffer and enzyme cofactor, made enzymatically rather than released as a hormone.",
    class: "Tripeptide (γ-L-glutamyl-L-cysteinylglycine)",
    source: "Synthesized in the cytosol of nearly every cell by glutamate-cysteine ligase and glutathione synthetase",
    receptor: "No hormone receptor; functions as a cofactor and as a substrate for glutathione peroxidases, transferases, and reductases",
    receptorActions: "indirect",
    mechanism:
      "Glutathione is kept at millimolar concentrations inside cells, mostly in the reduced form (GSH). Its cysteine thiol donates electrons to peroxides through the glutathione peroxidases, conjugates electrophiles through the glutathione S-transferases, and is restored from the oxidized dimer (GSSG) by glutathione reductase at the expense of NADPH. Two ATP-dependent enzymes build it: glutamate-cysteine ligase, which is rate-limiting, and glutathione synthetase. The unusual γ-glutamyl bond is what keeps ordinary peptidases from cutting it; outside the cell, γ-glutamyl transpeptidase breaks that bond and clears circulating GSH within minutes. That intracellular redox job is settled biochemistry. It is not a secreted signal, and claims that an injected or oral dose reproduces the intracellular pool are a separate, much thinner question.",
    facts: [
      "GSH is a tripeptide, but it is assembled by enzymes, not cut from a preprohormone, and it is not a hormone.",
      "The reduced thiol (GSH) and the oxidized dimer (GSSG) are the pair cells use to buffer oxidative stress.",
      "Circulating glutathione is short-lived because γ-glutamyl transpeptidase degrades it outside the cell.",
      "The core biochemistry is textbook. Marketing claims for systemic 'detox' or skin lightening from exogenous glutathione are not that biochemistry.",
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
    summary: "A synthetic peptide with a broad preclinical repair record; the only human data are three uncontrolled pilots, and the first placebo-controlled trial reads out in 2027.",
    class: "Synthetic pentadecapeptide (15 aa)",
    source: "Synthetic; sequence derived from a gastric protein",
    receptor: "No established receptor; proposed effects on angiogenesis and growth-factor pathways",
    receptorActions: "unidentified",
    mechanism:
      "BPC-157 is a stable synthetic peptide whose sequence comes from a fragment of a gastric protein. Animal studies examine angiogenesis, tendon and gut healing, and nitric-oxide pathways.",
    facts: [
      "The evidence base is predominantly preclinical (rodent); a September 2026 critical review found it too heterogeneous to meta-analyse.",
      "Every published human report (30 people in total) is uncontrolled; no randomized trial has reported, and the first is due in 2027.",
      "Its molecular mechanism is proposed rather than firmly established.",
      "In July 2026 an FDA advisory committee voted 8–6 to recommend it for 503A compounding against agency staff advice; the vote is non-binding. It left Category 2 in April 2026 when its nomination was withdrawn, but it is not on the 503A list and still may not be compounded.",
    ],
    questions: [
      "What does the actual evidence show for BPC-157, and what is only claimed?",
      "Has a controlled human trial of BPC-157 been published?",
      "Why is BPC-157's mechanism considered poorly defined?",
    ],
    mw: 1419.5,
    halfLife: "Poorly characterized in humans",
  },
  {
    slug: "tb-500",
    name: "TB-500",
    family: "repair",
    type: "research",
    evidence: "Preclinical",
    parent: "thymosin-beta-4",
    summary: "A synthetic thymosin β4 fragment marketed for recovery; preclinical evidence.",
    class: "N-acetylated thymosin β4 fragment (7 aa; Ac-LKKTETQ)",
    source: "Synthetic; based on thymosin β4",
    receptor: "No established receptor; fragment effects cannot be assumed equivalent to thymosin β4",
    receptorActions: "unidentified",
    mechanism:
      "FDA's 2026 evaluation describes TB-500 as Ac-LKKTETQ, the N-acetylated fragment corresponding to residues 17–23 of thymosin β4. Commercial naming is inconsistent. Findings for the full-length 43-amino-acid peptide or unacetylated LKKTETQ cannot establish the fragment's clinical effects. Human recovery benefits are not established.",
    facts: [
      "TB-500 is derived from thymosin β4 but is not identical to the full endogenous peptide.",
      "Its claims lean on thymosin β4 biology; direct human evidence for TB-500 is limited.",
      "AminoClub’s lot TB0002 names thymosin β4 without specifying the seven-residue sequence. Peptira’s lot TB5-10-006 identifies thymosin β4 by LC-MS. Neither report establishes Ac-LKKTETQ.",
    ],
    questions: [
      "How does TB-500 relate to endogenous thymosin β4?",
      "What is genuinely known about TB-500 in humans?",
    ],
    mw: 889,
    halfLife: "Poorly characterized in humans",
  },

  // ── GnRH analogs ────────────────────────────────────────────────────────
  {
    slug: "leuprolide",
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
      "Leuprolide is a long-acting GnRH agonist. Because GnRH normally signals in pulses, continuous agonist exposure first causes a transient surge ('flare') and then desensitizes the receptor — paradoxically shutting the axis down. Depot formulations exploit this to maintain chronic suppression.",
    facts: [
      "It suppresses the reproductive axis by overriding GnRH's required pulsatility — continuous stimulation desensitizes the receptor.",
      "An initial hormonal 'flare' precedes suppression — a direct consequence of the agonist mechanism.",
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
    summary: "A depot GnRH agonist; same flare-then-suppression mechanism as leuprolide.",
    class: "GnRH receptor agonist (decapeptide analog)",
    source: "Synthetic analog of GnRH",
    receptor: "GnRH receptor (GnRHR)",
    receptorActions: { GNRHR: "agonist" },
    mechanism:
      "Goserelin is a GnRH agonist delivered as a slow-release implant. Like other agonists, continuous exposure desensitizes the GnRH receptor after an initial flare, producing sustained suppression of the gonadotropins and downstream sex steroids.",
    facts: [
      "Delivered as a subcutaneous depot implant for steady, long-term exposure.",
      "Shares the agonist flare-then-desensitization mechanism with leuprolide.",
      "Illustrates the pulsatility principle: continuous GnRH signaling suppresses the axis.",
    ],
    questions: [
      "How does continuous goserelin exposure differ from natural pulsatile GnRH?",
    ],
    mw: 1269.4,
    halfLife: "~4–5 h (implant depot)",
    halfLifeMin: 270,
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
    halfLife: "~5 h (immediate-release)",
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
    summary: "A long-acting somatostatin analog used to suppress GH and other hormones.",
    class: "Somatostatin analog (cyclic octapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors (SSTR2 and SSTR5 preferential)",
    receptorActions: { SSTR2: "agonist", SSTR5: "agonist" },
    mechanism:
      "Octreotide reproduces somatostatin's inhibitory action but with a far longer half-life than the native peptide's ~2 minutes. By preferentially engaging SSTR2/SSTR5 it suppresses growth hormone and several gut hormones, which is why it is used in acromegaly and neuroendocrine tumors.",
    facts: [
      "Native somatostatin is too short-lived to be a practical drug; octreotide solves the half-life problem.",
      "It is receptor-subtype-selective (SSTR2/5), unlike native somatostatin's broad SSTR coverage.",
      "Long-acting (LAR) depot formulations act over roughly a month.",
    ],
    questions: [
      "How does octreotide overcome somatostatin's very short half-life?",
      "Why does receptor-subtype selectivity matter for somatostatin analogs?",
    ],
    mw: 1019.2,
    halfLife: "~1.5 h (subcutaneous; LAR depot ~monthly)",
    halfLifeMin: 90,
  },
  {
    slug: "lanreotide",
    name: "Lanreotide",
    family: "growth-repair",
    type: "analog",
    evidence: "Established",
    parent: "somatostatin",
    summary: "A depot somatostatin analog, similar in action to octreotide.",
    class: "Somatostatin analog (cyclic octapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors (SSTR2 and SSTR5 preferential)",
    receptorActions: { SSTR2: "agonist", SSTR5: "agonist" },
    mechanism:
      "Lanreotide is a somatostatin analog formulated as a long-acting depot (autogel) that releases over weeks, suppressing growth hormone and neuroendocrine secretion much like octreotide. Its prolonged depot kinetics are the practical contrast with the native peptide's minutes-long half-life.",
    facts: [
      "Delivered as an extended-release depot acting over weeks.",
      "Shares octreotide's SSTR2/5-preferential profile.",
      "Used in acromegaly and neuroendocrine tumors.",
    ],
    questions: [
      "How does lanreotide's depot delivery change somatostatin pharmacology?",
    ],
    mw: 1096.3,
    halfLife: "depot-dominant (autogel acts over weeks)",
  },
  {
    slug: "pasireotide",
    name: "Pasireotide",
    family: "growth-repair",
    type: "analog",
    evidence: "Established",
    parent: "somatostatin",
    summary: "A broader-spectrum somatostatin analog hitting more receptor subtypes.",
    class: "Somatostatin analog (cyclic hexapeptide)",
    source: "Synthetic analog of somatostatin",
    receptor: "Somatostatin receptors (SSTR1, 2, 3, and 5)",
    receptorActions: { SSTR1: "agonist", SSTR2: "agonist", SSTR3: "agonist", SSTR5: "agonist" },
    mechanism:
      "Pasireotide binds a wider range of somatostatin receptor subtypes than octreotide — including SSTR1, 2, 3, and 5 — giving it a different activity profile, notably more SSTR5 engagement that underlies its use in conditions octreotide addresses less well.",
    facts: [
      "Its broader SSTR-subtype coverage is the key distinction from octreotide and lanreotide.",
      "Greater SSTR5 affinity drives a different clinical profile.",
      "Illustrates how analog receptor-selectivity engineering changes effects.",
    ],
    questions: [
      "How does pasireotide's broader receptor profile differ from octreotide's?",
    ],
    mw: 1047.2,
    halfLife: "~12 h",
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
    summary: "An FDA-approved GHRH analog that selectively trims visceral fat.",
    class: "Stabilized GHRH(1-44) analog",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "Tesamorelin is a stabilized analog of human GHRH(1-44) that stimulates pituitary GH secretion and raises IGF-1 while retaining the endogenous pulsatile pattern. In randomized trials it selectively reduced visceral adipose tissue, which is the basis of its approval for HIV-associated lipodystrophy.",
    facts: [
      "FDA-approved (2010) — the most clinically established compound in this GH-secretagogue group.",
      "Its signature clinical effect is a reduction in visceral, not subcutaneous, fat.",
      "Because the GH is released through the pituitary, it stays feedback-regulated rather than overriding the axis.",
    ],
    questions: [
      "Why does tesamorelin preferentially reduce visceral fat?",
      "How does a GHRH analog preserve pulsatile GH release?",
    ],
    mw: 5136,
    mwApprox: true,
    halfLife: "~26-38 min (subcutaneous)",
    halfLifeMin: 32,
  },
  {
    slug: "cjc-1295",
    name: "CJC-1295",
    family: "growth-repair",
    type: "analog",
    evidence: "Limited",
    parent: "ghrh",
    summary: "A long-acting GHRH analog engineered to stretch GH pulses.",
    class: "GHRH(1-29) analog (with or without a drug-affinity complex)",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "CJC-1295 is a modified GHRH(1-29) that resists DPP-4 degradation and, in its drug-affinity-complex (DAC) form, binds circulating albumin to extend its half-life from minutes to days — sustaining GHRH-receptor stimulation and elevating GH and IGF-1 over a prolonged window. Because it drives the pituitary rather than replacing GH, secretion stays broadly pulsatile and feedback-regulated.",
    facts: [
      "Two forms circulate under one name: the DAC version is long-acting (days), while the widely sold 'no-DAC' form (modified GRF 1-29) acts over roughly half an hour.",
      "A 2006 human study showed the DAC form sustained GH and IGF-1 elevations for about a week per dose.",
      "It is an unapproved research compound; controlled long-term human safety and efficacy data are sparse.",
    ],
    questions: [
      "How does the DAC modification extend CJC-1295's half-life?",
      "How does a GHRH analog differ from directly administering growth hormone?",
    ],
    mw: 3647,
    mwApprox: true,
    halfLife: "~6-8 days (DAC form); ~30 min without DAC",
  },
  {
    slug: "sermorelin",
    name: "Sermorelin",
    family: "growth-repair",
    type: "analog",
    evidence: "Clinical",
    parent: "ghrh",
    summary: "The GHRH(1-29) fragment once approved to assess and treat GH deficiency.",
    class: "GHRH(1-29) analog — the shortest fully active GHRH fragment",
    source: "Synthetic analog of GHRH",
    receptor: "GHRH receptor (GHRHR), a class B GPCR",
    receptorActions: { GHRHR: "agonist" },
    mechanism:
      "Sermorelin is GHRH(1-29), the minimal N-terminal fragment that retains full GHRH activity, stimulating pituitary GH release. Formerly approved (as Geref) for assessing and treating growth hormone deficiency, it drives endogenous, feedback-regulated GH rather than supplying it directly; it was later withdrawn from the US market for commercial rather than safety reasons.",
    facts: [
      "GHRH(1-29) is the shortest fragment that keeps full GH-releasing potency — the basis of sermorelin's design.",
      "The FDA approved diagnostic Geref in 1990 and a separate product for pediatric growth hormone deficiency in 1997. Marketing ended in 2008 before formal withdrawal in 2009.",
      "Its very short half-life produces a brief, physiologic GH pulse.",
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
    summary: "A selective GH secretagogue that mimics ghrelin at GHS-R.",
    class: "Synthetic pentapeptide GH secretagogue (GHRP)",
    source: "Synthetic ghrelin-receptor agonist",
    receptor: "Growth hormone secretagogue receptor (GHS-R1a)",
    receptorActions: { GHSR: "agonist" },
    mechanism:
      "Ipamorelin is a synthetic pentapeptide that activates the ghrelin receptor GHS-R1a to trigger GH release, working through the secretagogue pathway rather than the GHRH receptor. It was engineered for selectivity — releasing GH with little effect on cortisol or prolactin, unlike earlier GHRPs — which is why it is often paired with a GHRH analog for additive, still-pulsatile GH output.",
    facts: [
      "Introduced as 'the first selective growth hormone secretagogue' — its calling card is minimal cortisol and prolactin release.",
      "Foundational efficacy data are largely preclinical (rodent); it was trialed in humans for postoperative ileus, but development was discontinued.",
      "Its GHS-R pathway is synergistic with GHRH analogs because the two act on different receptors.",
    ],
    questions: [
      "How does ipamorelin's selectivity differ from earlier GHRPs?",
      "Why are GHS-R agonists and GHRH analogs often combined?",
    ],
    mw: 711.9,
    halfLife: "~2 h",
    halfLifeMin: 120,
  },

  // ── Melanocortin analog ─────────────────────────────────────────────────
  {
    slug: "pt-141",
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
      "Bremelanotide is a cyclic analog of α-MSH that activates central melanocortin receptors — principally MC4R — to engage sexual-desire pathways in the brain, a mechanism distinct from the vascular route of PDE5 inhibitors. It is dosed on demand and was approved for premenopausal hypoactive sexual desire disorder.",
    facts: [
      "FDA-approved (2019, as Vyleesi) for premenopausal hypoactive sexual desire disorder.",
      "It acts centrally through MC4R rather than on vascular tissue — a different mechanism from erectile-focused PDE5 inhibitors.",
      "It derives from the earlier melanotan II line, optimized away from that predecessor's pigmentation-heavy profile.",
    ],
    questions: [
      "How does MC4R agonism influence sexual desire centrally?",
      "How does bremelanotide's mechanism differ from PDE5 inhibitors?",
    ],
    mw: 1025.2,
    halfLife: "~2.5-3 h",
    halfLifeMin: 160,
  },

  // ── Mitochondrial-derived peptides ──────────────────────────────────────
  {
    slug: "mots-c",
    name: "MOTS-c",
    family: "mitochondrial",
    type: "endogenous",
    evidence: "Preclinical",
    summary: "A mitochondrial-encoded peptide linked to metabolism and exercise biology.",
    class: "Mitochondrial-derived peptide (16 aa, encoded in 12S rRNA)",
    source: "Encoded in mitochondrial DNA",
    receptor: "No classical receptor; acts via AMPK and metabolic signaling",
    receptorActions: "unidentified",
    mechanism:
      "MOTS-c is a short peptide encoded within mitochondrial DNA that signals to the rest of the cell, acting partly through AMPK to influence glucose metabolism and insulin sensitivity. In animal studies it behaves as an exercise-mimetic, though human evidence remains early.",
    facts: [
      "It is encoded in mitochondrial — not nuclear — DNA, an unusual origin for a signaling peptide.",
      "It acts substantially through AMPK and metabolic-stress pathways rather than a single surface receptor.",
      "Evidence is largely preclinical; human metabolic roles are still being mapped.",
    ],
    questions: [
      "What makes mitochondrial-derived peptides like MOTS-c unusual?",
      "How does MOTS-c relate to metabolism and exercise?",
    ],
    mw: 2174.6,
    halfLife: "Poorly characterized (short in circulation)",
  },
  {
    slug: "humanin",
    name: "Humanin",
    family: "mitochondrial",
    type: "endogenous",
    evidence: "Preclinical",
    summary: "A cytoprotective mitochondrial-derived peptide studied in stress and ageing.",
    class: "Mitochondrial-derived peptide (24 aa, encoded in 16S rRNA)",
    source: "Encoded in mitochondrial DNA",
    receptor: "Proposed receptors incl. a trimeric receptor and intracellular targets",
    receptorActions: { HN_COMPLEX: "cellActivation" },
    mechanism:
      "Humanin is a mitochondrial-encoded peptide with broad cytoprotective and anti-apoptotic effects, studied in neuroprotection, metabolic stress, and ageing. Several signaling routes have been proposed, but its full mechanism and human physiology are still being characterized.",
    facts: [
      "Like MOTS-c, it is encoded in mitochondrial DNA — part of the emerging mitochondrial-derived-peptide class.",
      "Its hallmark is cytoprotection — limiting cell death under stress.",
      "The evidence base is mostly preclinical; human roles remain under study.",
    ],
    questions: [
      "What is humanin's cytoprotective role?",
      "How do humanin and MOTS-c compare as mitochondrial-derived peptides?",
    ],
    mw: 2687.1,
    halfLife: "~minutes (native; analogs longer)",
  },

  // ── Additional research peptides ────────────────────────────────────────
  {
    slug: "epitalon",
    name: "Epitalon",
    family: "repair",
    type: "research",
    evidence: "Limited",
    summary: "A synthetic tetrapeptide promoted for longevity; limited independent evidence.",
    class: "Synthetic tetrapeptide (Ala-Glu-Asp-Gly)",
    source: "Synthetic; modeled on a pineal peptide preparation",
    receptor: "No established receptor; proposed effects on telomerase and pineal signaling",
    receptorActions: "unidentified",
    mechanism:
      "Epitalon is a synthetic tetrapeptide promoted for anti-ageing effects, with proposed influence on telomerase activity and pineal/melatonin signaling. Much of the supporting work comes from a small number of research groups, and rigorous, independent human evidence is limited.",
    facts: [
      "Its claims (telomerase, longevity) rest on limited and largely single-source evidence.",
      "No well-established receptor or mechanism in humans.",
      "A clear case for reading the evidence badge rather than the marketing.",
    ],
    questions: [
      "What is actually established about epitalon versus what is claimed?",
      "Why is the longevity evidence for epitalon considered limited?",
    ],
    mw: 390.4,
    halfLife: "Minutes (rapidly cleared)",
  },
  {
    slug: "selank",
    name: "Selank",
    family: "neuropeptides",
    type: "research",
    evidence: "Limited",
    summary: "A synthetic anxiolytic/nootropic peptide derived from tuftsin.",
    class: "Synthetic heptapeptide (tuftsin analog)",
    source: "Synthetic; based on the immunopeptide tuftsin",
    receptor: "No single established receptor; effects on GABA/serotonin and immune signaling proposed",
    receptorActions: "unidentified",
    mechanism:
      "Selank is a synthetic heptapeptide based on the immune-active fragment tuftsin, developed (largely in Russia) as an anxiolytic and nootropic. Proposed effects touch GABAergic, serotonergic, and immune signaling, but well-controlled independent human evidence is limited.",
    facts: [
      "Derived from tuftsin, an endogenous immunomodulatory peptide fragment.",
      "Developed primarily outside large international trial programs; independent evidence is limited.",
      "Mechanism is proposed across several systems rather than firmly established.",
    ],
    questions: [
      "What does the evidence actually show for selank?",
      "How does selank relate to the endogenous peptide tuftsin?",
    ],
    mw: 751.9,
    mwApprox: true,
    halfLife: "Minutes in plasma (CNS effects outlast)",
  },
  {
    slug: "ss-31",
    name: "Elamipretide",
    abbr: "SS-31",
    family: "repair",
    type: "research",
    evidence: "Clinical",
    summary: "A mitochondria-targeting peptide that stabilizes cardiolipin — newly approved.",
    class: "Synthetic mitochondria-targeting tetrapeptide (Szeto-Schiller)",
    source: "Synthetic; not derived from an endogenous hormone",
    receptor: "No cell-surface receptor; binds cardiolipin in the inner mitochondrial membrane",
    receptorActions: "indirect",
    mechanism:
      "SS-31 concentrates in the inner mitochondrial membrane and binds cardiolipin, helping preserve cristae structure and electron-transport efficiency while reducing reactive oxygen species. Because it protects mitochondrial energetics rather than acting on a surface receptor, it is studied wherever mitochondrial dysfunction is central — cardiomyopathy, mitochondrial myopathy, and neurodegeneration.",
    facts: [
      `After roughly a decade of clinical development, elamipretide received FDA accelerated approval as Forzinity on ${FORZINITY_FDA_APPROVAL_DATE} for muscle strength in patients with Barth syndrome weighing at least 30 kg.`,
      "Its molecular target is cardiolipin, a lipid unique to the inner mitochondrial membrane, rather than a classical receptor.",
      "It is sold in the research-peptide market as 'SS-31', though the underlying molecule now also exists in an approved, trial-backed form.",
    ],
    questions: [
      "How does binding cardiolipin protect mitochondrial function?",
      "What did the elamipretide trials establish, and where did they disappoint?",
    ],
    mw: 639.8,
    halfLife: "~4 h (subcutaneous)",
    halfLifeMin: 240,
  },
  {
    slug: "aod-9604",
    name: "AOD-9604",
    family: "growth-repair",
    type: "research",
    evidence: "Limited",
    summary: "A growth-hormone fragment marketed for fat loss; weak human data.",
    class: "Modified hGH(176-191) C-terminal fragment",
    source: "Synthetic fragment of human growth hormone",
    receptor: "No established receptor; a proposed lipolytic action separate from GH's growth effects",
    receptorActions: { GHR: "inactive" },
    mechanism:
      "AOD-9604 is a synthetic analog of growth hormone's C-terminal region (residues 176-191, plus an added tyrosine) — the fragment linked to GH's lipolytic activity but not its growth-promoting or glucose effects. The design aim was to isolate fat metabolism from the rest of GH biology, but controlled human obesity trials did not show a significant weight benefit.",
    facts: [
      "It is the 'lipolytic fragment' of GH, engineered to separate fat metabolism from GH's growth and glucose actions.",
      "Human obesity trials failed to demonstrate significant efficacy, and it was never approved as a weight-loss drug.",
      "It persists in the research-peptide market on claims that outrun the controlled data.",
    ],
    questions: [
      "What is the proposed lipolytic mechanism of AOD-9604?",
      "Why did AOD-9604's obesity trials fail to show benefit?",
    ],
    mw: 1815,
    mwApprox: true,
    halfLife: "Minutes in plasma (effects outlast clearance)",
  },
  {
    slug: "kpv",
    name: "KPV",
    family: "melanocortins",
    type: "research",
    evidence: "Preclinical",
    summary: "The anti-inflammatory C-terminal tripeptide of α-MSH.",
    class: "Tripeptide (Lys-Pro-Val) — α-MSH(11-13)",
    source: "Synthetic; the C-terminal fragment of α-MSH",
    receptor: "Anti-inflammatory action largely receptor-independent; gut uptake via the PepT1 transporter",
    receptorActions: "indirect",
    mechanism:
      "KPV is the C-terminal tripeptide of α-MSH (residues 11-13) and carries much of α-MSH's anti-inflammatory activity without its pigmentation or appetite effects. In cell and animal models it dampens NF-κB signaling and pro-inflammatory cytokines, and in the gut it is taken up intact via the PepT1 transporter — an effect that appears largely independent of the classical melanocortin receptors.",
    facts: [
      "It reproduces α-MSH's anti-inflammatory effect while dropping the pigment- and appetite-related actions of the parent peptide.",
      "Much of its activity is receptor-independent and, in the intestine, mediated by the PepT1 peptide transporter.",
      "Evidence is preclinical — cell and rodent models, notably colitis; controlled human data are absent.",
    ],
    questions: [
      "How does KPV keep α-MSH's anti-inflammatory effect without pigmentation?",
      "What role does the PepT1 transporter play in KPV's gut activity?",
    ],
    mw: 342.4,
    halfLife: "Minutes (poorly characterized)",
  },
  {
    slug: "dsip",
    name: "Delta sleep-inducing peptide",
    abbr: "DSIP",
    family: "neuropeptides",
    type: "research",
    evidence: "Limited",
    summary: "A naturally occurring nonapeptide named for a sleep effect that never fully replicated.",
    class: "Endogenous nonapeptide (Trp-Ala-Gly-Gly-Asp-Ala-Ser-Gly-Glu)",
    source: "Isolated from mammalian brain and blood; distribution poorly mapped",
    receptor: "No established receptor; no defined signaling pathway",
    receptorActions: "unidentified",
    mechanism:
      "DSIP was isolated in the 1970s from the cerebral venous blood of sleeping rabbits and named for the delta-wave sleep it appeared to induce. Decades later it remains, in the words of its own review literature, an 'unresolved riddle': it is genuinely endogenous, yet no receptor, no biosynthetic gene, and no consistent physiological role have been pinned down, and the original sleep effect has proven hard to reproduce.",
    facts: [
      "It is one of the rare 'research peptides' that is unambiguously endogenous — the puzzle is what, if anything, it actually does.",
      "Reported effects sprawl across sleep, stress buffering, thermoregulation, and antioxidant activity, but none are firmly established.",
      "Its plasma half-life is extremely short, which complicates any simple dose-to-effect story.",
    ],
    questions: [
      "Why has DSIP's namesake sleep effect been so hard to replicate?",
      "What would it take to establish a receptor and pathway for DSIP?",
    ],
    mw: 848.8,
    halfLife: "~7 min (rapidly degraded)",
    halfLifeMin: 7,
  },
  {
    slug: "semax",
    name: "Semax",
    family: "melanocortins",
    type: "research",
    evidence: "Limited",
    summary: "A Russian ACTH(4-10)-derived nootropic that acts through neurotrophins, not the adrenal axis.",
    class: "Synthetic heptapeptide — ACTH(4-7) extended with Pro-Gly-Pro",
    source: "Synthetic; based on the melanocortin fragment ACTH(4-10)",
    receptor: "No classical melanocortin-receptor role; drives BDNF/neurotrophin signaling centrally",
    receptorActions: "unidentified",
    mechanism:
      "Semax is an engineered fragment of ACTH(4-10) — the melanocortin sequence stripped of its cortisol-releasing hormone activity and capped with a C-terminal Pro-Gly-Pro that resists peptidase cleavage. Rather than acting as a melanocortin hormone, it upregulates BDNF and its receptor TrkB and shifts dopaminergic and serotonergic tone, the basis of the nootropic and neuroprotective effects studied largely in Russian programs, where it is a registered drug.",
    facts: [
      "It keeps the neuroactive core of ACTH(4-10) while shedding the steroidogenic hormone activity — a fragment repurposed away from its parent's endocrine role.",
      "Its central effects run through BDNF/TrkB and monoamine systems, not the melanocortin receptors.",
      "Registered and used clinically in Russia; independent Western trial evidence remains limited.",
    ],
    questions: [
      "How does Semax keep ACTH's neuroactivity while dropping its hormonal effect?",
      "How robust is the evidence that Semax raises BDNF?",
    ],
    mw: 813.9,
    halfLife: "Minutes in plasma (CNS effects outlast)",
  },
  {
    slug: "ara-290",
    name: "Cibinetide",
    abbr: "ARA-290",
    family: "repair",
    type: "research",
    evidence: "Investigational",
    summary: "An EPO-derived peptide with erythropoietin's tissue protection but none of its blood effects.",
    class: "Synthetic 11-mer from erythropoietin's helix-B domain",
    source: "Synthetic; models the helix-B surface of erythropoietin",
    receptor: "Innate repair receptor — the EPOR/β-common (CD131) heteroreceptor",
    receptorActions: { IRR: "agonist" },
    mechanism:
      "Erythropoietin protects tissue through a receptor distinct from the one that raises red cells: the innate repair receptor, an EPOR/β-common-chain heteromer that appears on injured and inflamed tissue. ARA-290 is a short peptide reproducing only the helix-B face of EPO that engages this receptor — delivering EPO's anti-inflammatory, tissue-protective signaling with no erythropoietic (hematocrit-raising) action, and therefore none of EPO's thrombotic liability.",
    facts: [
      "It decouples EPO's two jobs: tissue protection (kept) from red-cell production (dropped) — the entire design rationale.",
      "Human phase 2 trials targeted neuropathic pain — notably sarcoidosis-associated small-fiber neuropathy — and diabetic complications.",
      "The evidence is promising but unsettled: an investigational clinical-stage peptide, not an approved drug.",
    ],
    questions: [
      "How does the innate repair receptor differ from the classical erythropoietin receptor?",
      "Why does copying only EPO's helix-B strip out the blood-cell effect?",
    ],
    mw: 1257,
    mwApprox: true,
    halfLife: "~2 min (effects outlast clearance)",
    halfLifeMin: 2,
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
  pyy: { mw: 4309.7, mwApprox: true, halfLife: "~minutes", halfLifeMin: 8 },
  cck: { mw: 1143.3, mwApprox: true, halfLife: "~1–2.5 min", halfLifeMin: 2 },
  secretin: { mw: 3039.5, halfLife: "~4 min", halfLifeMin: 4 },
  motilin: { mw: 2698.1, halfLife: "~4–5 min", halfLifeMin: 5 },
  gnrh: { mw: 1182.3, halfLife: "~2–4 min", halfLifeMin: 3 },
  lh: { mw: 30000, mwApprox: true, halfLife: "~20 min", halfLifeMin: 20 },
  fsh: { mw: 35500, mwApprox: true, halfLife: "~3–4 h", halfLifeMin: 210 },
  kisspeptin: { mw: 1302.5, mwApprox: true, halfLife: "~4–30 min (by fragment)", halfLifeMin: 20 },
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
    "Two minutes of life, and the whole modern metabolic class built to prolong them — the clearest case in biology of brevity being the design, not the flaw.",
  gip:
    "The body rarely says anything important only once. GIP is the second voice in the incretin conversation, and the one still being argued over.",
  glucagon:
    "Insulin's opposite number. Metabolism reads better as an argument the body keeps having with itself than as a switch.",
  amylin:
    "Released in the same breath as insulin and overlooked for a century — proof that even a well-mapped system still holds unread sentences.",
  insulin:
    "The molecule that proved a peptide could be a medicine at all. Everything else in this catalog is written in the language it opened.",
  semaglutide:
    "The same sentence the gut speaks, rewritten to last a week instead of two minutes — and the clearest demonstration of what peptide engineering can now do.",
  tirzepatide:
    "One chain speaking to two receptors at once: the first strong evidence that combining signals beats shouting a single one louder.",
  liraglutide:
    "The daily precursor that established the trick — do not armour the peptide, tether it to something the body has already decided to keep.",
  exenatide:
    "A lizard's venom turned out to hold a durable copy of a human sentence. The class began as a loan from another species.",
  retatrutide:
    "Three receptors from one chain. The open question on this frontier is no longer whether signals can be combined, but how many.",
  survodutide:
    "Not more receptors, but a different pair — GLP-1 and glucagon — chosen so the second note is aimed at the liver. Which signals the molecule combines matters as much as how many it carries.",
  brenipatide:
    "The same two-receptor sentence tirzepatide speaks, pointed at the brain instead of the scale — a gut signal being read for what it might say about craving.",
  pramlintide:
    "What disqualifies a hormone as a drug is often a single residue. Correct it, and a molecule the body already makes becomes prescribable.",
  cagrilintide:
    "The amylin axis rebuilt on a weekly clock, on the wager that the incretins were never the only lever worth pulling.",
  eloralintide:
    "The amylin note played alone and in tune — selective at its receptor, and the first proof that a non-incretin signal can carry GLP-1-class weight loss by itself.",
  amycretin:
    "Two hormones written into one chain rather than mixed in one syringe — the difference between a combination and a molecule.",
  "maridebart-cafraglutide":
    "Turning the GIP receptor off also works, which makes this the most instructive puzzle on the metabolic frontier.",

  // ── Growth & repair ──
  "growth-hormone":
    "Delivered in pulses, not a stream — the timing carries as much information as the molecule, which is what makes it so hard to copy.",
  "igf-1":
    "The messenger that does the growing while growth hormone takes the name — most signals in the body are relayed before they act.",
  "igf-2":
    "The other insulin-like growth factor, and the one the body built a whole receptor to take back — knowing how to withdraw a signal is as designed as knowing how to send it.",
  mgf:
    "The same growth message the muscle already knows, re-spliced on the spot when the fibre is worked — a local dialect the tissue writes for itself, and one the field is still learning to read.",
  "igf-1-lr3":
    "Native IGF-1 spends its life held; this is the version engineered to travel unbound. A signal's reach is set as much by what carries it as by what it says.",
  ghrh:
    "One rung up the axis — the signal that asks for a signal, and the point at which the pituitary reveals itself as a relay rather than a source.",
  ghrelin:
    "The only well-established hormone that stimulates hunger rather than fullness — the counterweight that keeps appetite a balance.",
  somatostatin:
    "The system's brake. A growth axis with no off-switch would not be a physiology; it would be a tumour.",
  octreotide:
    "A natural off-switch too fleeting to prescribe, redrawn until it lasts long enough for a clinic to use.",
  lanreotide:
    "The braking signal again, this time formulated to release over weeks: in this field, delivery is as much of the invention as the sequence.",
  pasireotide:
    "Deliberately less selective than its predecessors, on the logic that a broader grip on the receptor family answers what a narrow one cannot.",
  tesamorelin:
    "Proof the axis can be addressed at its top: ask the pituitary properly and the body still does the arithmetic itself.",
  "cjc-1295":
    "Built to stretch a pulse — an interesting question about whether an axis tuned by its timing can be lengthened without being flattened.",
  sermorelin:
    "The shortest fragment of GHRH that still carries the whole instruction, and a clean demonstration that most of a peptide is scaffolding.",
  ipamorelin:
    "Selectivity as the design goal: the ghrelin receptor spoken to precisely, to see what the hunger signal does when isolated from hunger.",
  "aod-9604":
    "A fragment marketed far beyond its evidence. The underlying question — whether one region of GH carries its fat-handling alone — remains genuinely open, and largely unanswered in humans.",

  // ── Melanocortins ──
  "alpha-msh":
    "One short peptide the body uses to colour, to calm, and to say enough — the melanocortin system's oldest sentence, spoken wherever a receptor is listening.",
  acth:
    "Proof of the family's reach: the same POMC lineage that pigments skin also carries the body's alarm to the adrenal.",
  "pt-141":
    "Followed past appetite into desire — the melanocortin family surfacing somewhere nobody thought to look, and approved for it.",
  kpv:
    "Three residues from the tail of α-MSH, still carrying the anti-inflammatory half of the message. Brevity taken to its limit.",
  semax:
    "A piece of a peptide can come to mean something its parent never did, and act on a system the parent never touched.",

  // ── Neuropeptides ──
  oxytocin:
    "Nine residues running parturition, milk, and attachment. The disproportion between the size of the molecule and the size of the job is the whole field in miniature.",
  vasopressin:
    "Two residues apart from oxytocin and responsible for something else entirely — the clearest lesson in how little it takes to change a meaning.",
  crh:
    "The opening word of the stress response — an alarm routed through three relays, each one a chance to modulate it.",
  trh:
    "A tripeptide at the top of the thyroid axis — the shortest sentence in the catalog, and among the most consequential.",
  selank:
    "An endogenous fragment given a longer life by synthesis. The neuropeptide biology is real; the human evidence is thin, and mostly from one research tradition.",
  dsip:
    "A peptide keeps whatever name its first experiment gave it, long after the finding itself stops holding up.",

  // ── Gut & appetite ──
  pyy:
    "Secreted in proportion to the size of a meal, not merely its arrival — the gut reports quantity, and the brain reads it as fullness.",
  cck:
    "One signal coordinating gallbladder, pancreas, and appetite at once. Economy, not specialisation, is the organising principle here.",
  secretin:
    "The first molecule ever called a hormone. Every entry in this catalog descends from what it proved in 1902.",
  motilin:
    "The housekeeping signal between meals — evidence that the gut has work to do precisely when it has nothing to digest.",

  // ── Reproductive & gonadal ──
  gnrh:
    "Its message is carried in the rhythm rather than the molecule: pulse it and the axis wakes, hold it steady and the axis shuts down.",
  lh:
    "A surge rather than a level — one of the few endocrine signals whose meaning is written entirely in its shape over time.",
  fsh:
    "The slow counterpart to LH's surge, and half of why the reproductive axis needs two gonadotropins rather than one.",
  kisspeptin:
    "The gate above the gate. Finding it rewrote where the reproductive axis was thought to begin.",
  hcg:
    "An embryonic signal that borrows the LH receptor to keep a pregnancy going — biology reusing a channel rather than building one.",
  leuprolide:
    "Turning a pulsed signal into a constant one shuts the axis off. The clinical trick is the physiology read exactly backwards.",
  goserelin:
    "The same inversion in depot form: continuous stimulation as a means of suppression, delivered on a schedule a body can keep.",
  cetrorelix:
    "Blocking the receptor outright rather than exhausting it — the same endpoint reached without the flare that precedes it.",

  // ── Adipokines ──
  leptin:
    "Fat tissue turns out to be an endocrine organ reporting on itself. That discovery ended the idea of adipose as inert storage.",
  adiponectin:
    "A feedback loop pointing the wrong way: the signal that would help most is the one that thins out exactly when it is needed.",

  // ── Calcium & bone ──
  pth:
    "Minute-to-minute custody of blood calcium, because the margin between a working nerve and a failing one is narrower than most physiology allows.",
  calcitonin:
    "The opposing hand on the same dial. Calcium is held steady by two signals disagreeing, which is how the body holds most things steady.",
  pthrp:
    "A developmental signal that speaks through PTH's receptor — and, when a tumour reactivates it, the same words in the wrong context.",

  // ── Cardiovascular ──
  anp:
    "The heart as an endocrine gland: stretched by volume, it releases a hormone to reduce the volume stretching it.",
  bnp:
    "A signal so faithful to cardiac strain that medicine measures it instead of asking the heart directly.",
  cnp:
    "The natriuretic peptide that mostly stayed out of the bloodstream, working locally in vessel wall and growth plate instead.",
  apelin:
    "A stronger beat and a lower pressure from the same short peptide — and a receptor that waited five years to learn the name of its ligand.",
  elabela:
    "The second sentence the apelin receptor knows, written in a different sequence and spoken first, while the heart is still being built.",

  // ── Muscle & TGF-β ──
  myostatin:
    "The body writes brakes as carefully as accelerators. Muscle has a ceiling because something is actively holding it there.",
  "activin-a":
    "Shares myostatin's receptors and much else besides — which is precisely why blocking this pathway is harder than it first appears.",
  follistatin:
    "The body's own antagonist to its own brake. Before anyone thought to inhibit myostatin, the physiology had already done it.",

  // ── Repair ──
  "thymosin-alpha-1":
    "Changing an immune marker and helping someone survive sepsis are different clinical outcomes.",
  "thymosin-beta-4":
    "An actin-binding protein that turns out to matter in healing — a reminder that structural molecules can carry signals too.",
  "ghk-cu":
    "Copper is not usually thought of as a signal; a three-residue carrier makes it one. The marketing has run a long way ahead of the literature.",
  glutathione:
    "The shortest peptide almost every cell makes, and it is not a message at all. It is the spare chemistry the cell keeps on hand for itself.",
  "bpc-157":
    "The placebo group is missing from every published human report.",
  "tb-500":
    "A synthetic fragment sold under the name of the protein it came from. The parent biology is genuine; the fragment's own human evidence is not yet there.",
  epitalon:
    "Four residues carrying a very large claim. The longevity literature here is thin, largely from one group, and has not been independently reproduced.",
  "ss-31":
    "Aimed at a membrane lipid rather than a receptor — a different way to address a cell, and now an approved one.",
  "ara-290":
    "Erythropoietin's tissue-protective half, separated from its blood-building half. Splitting one molecule's two jobs is a strategy the field is only starting to use.",

  // ── Mitochondrial ──
  "mots-c":
    "Encoded by the mitochondrion rather than the nucleus. The cell's other genome turns out to be writing signals of its own.",
  humanin:
    "The peptide that started the search: written in mitochondrial DNA, and the reason anyone thought to look for more.",
};

// Catalog hooks, sourcing verdicts and monograph openings have separate editorial roles.
const PROFILE_COPY: Record<string, Pick<Hormone, "card" | "lead" | "availability">> = {
  "glp-1": {
    card: "The gut hormone behind a class of diabetes drugs.",
    lead: "The incretin the modern metabolic drugs are built from, though the native hormone lasts about two minutes and is not itself a medicine.",
  },
  "gip": {
    card: "After meals, a second incretin joins GLP-1 in stimulating insulin release.",
    lead: "Established incretin physiology, yet drug makers now push its receptor in opposite directions: tirzepatide activates it and maridebart cafraglutide blocks it.",
  },
  "glucagon": {
    card: "Fasting calls on the liver to release glucose.",
    lead: "Approved for decades as a rescue for severe low blood sugar, glucagon now has a receptor that new obesity drugs deliberately switch on.",
  },
  "amylin": {
    card: "Blood sugar rises more slowly when this pancreatic partner accompanies insulin.",
    lead: "Amylin leaves the beta cell alongside insulin, but the native hormone clumps, so every drug made from it is an edited copy.",
  },
  "insulin": {
    card: "The pancreatic hormone that lowers blood glucose.",
    lead: "The best-understood peptide hormone in medicine, where a century of use has left delivery and dosing, not mechanism, as the open problems.",
  },
  "semaglutide": {
    card: "For diabetes and obesity, a weekly injection built from a short-lived gut hormone.",
    availability: "Approved formulations treat type 2 diabetes or obesity. Research vials have a separate status.",
    lead: "Two substitutions and a fatty-diacid chain turned a two-minute hormone into the weekly drug every newer obesity peptide is measured against.",
  },
  "tirzepatide": {
    card: "One drug, three approved uses including obstructive sleep apnea.",
    availability: "Approved formulations treat type 2 diabetes, obesity and obstructive sleep apnea in defined populations.",
    lead: "The first approved co-agonist, and in the head-to-head SURMOUNT-5 trial it produced more weight loss than semaglutide.",
  },
  "liraglutide": {
    card: "Diabetes and obesity treatment came in a daily injection before weekly options arrived.",
    lead: "The once-daily analog that proved a fatty-acid chain could keep a GLP-1 drug in circulation, since overtaken by weekly successors built the same way.",
  },
  "exenatide": {
    card: "A diabetes drug with an unlikely ancestor in Gila monster venom.",
    lead: "The first GLP-1 drug came from Gila monster venom rather than human biology, and it works because the enzyme that clears native GLP-1 cannot cut it.",
  },
  "retatrutide": {
    card: "Three receptor targets in one investigational obesity drug.",
    availability: "Investigational obesity and diabetes drug with reported phase 3 outcomes.",
    lead: "One weekly peptide on three receptor arms, with phase 3 obesity and diabetes outcomes reported and no approval yet.",
  },
  "survodutide": {
    card: "Obesity and liver disease share a candidate in this dual agonist.",
    availability: "Investigational obesity drug with phase 3 data, also studied in liver disease.",
    lead: "A GLP-1 co-agonist that trades GIP for glucagon to aim at the liver, with its phase 3 obesity program complete and regulatory submissions in preparation.",
  },
  "brenipatide": {
    card: "Alcohol use disorder and depression are the targets of its psychiatric trials.",
    lead: "The incretin machinery of tirzepatide pointed at addiction and depression instead of weight, with Phase 3 trials in alcohol use disorder and depression under way.",
  },
  "pramlintide": {
    card: "At mealtimes, this amylin analog supplements insulin therapy.",
    lead: "The first amylin analog to reach patients, a mealtime add-on to insulin since 2005 whose weekly successors are now in late trials.",
  },
  "cagrilintide": {
    card: "For weight management, a weekly partner for semaglutide.",
    availability: "Investigational weight-management peptide studied with semaglutide in phase 3.",
    lead: "A weekly amylin analog whose case rests on pairing with semaglutide, and which is not approved alone or in combination.",
  },
  "eloralintide": {
    card: "Can an amylin drug deliver weight loss without activating GLP-1 receptors?",
    lead: "An amylin agonist that reached GLP-1-class weight loss in phase 2 without touching the GLP-1 receptor, now in phase 3 and unapproved.",
  },
  "amycretin": {
    card: "An obesity candidate that combines two satiety signals in one molecule.",
    lead: "One molecule that does what the semaglutide-cagrilintide pairing does, now in the phase 3 AMAZE program and not approved.",
  },
  "maridebart-cafraglutide": {
    card: "An obesity candidate that blocks the receptor tirzepatide stimulates.",
    lead: "A monthly obesity candidate that blocks the GIP receptor tirzepatide activates, so the two drugs cannot both be right about GIP for the same reason.",
  },
  "growth-hormone": {
    card: "The pituitary hormone that supports growth after birth.",
    lead: "Replacing pituitary growth hormone in genuine deficiency is settled medicine, while its use for ageing or muscle rests on no comparable evidence.",
  },
  "igf-1": {
    card: "A growth factor that carries the liver’s answer to the pituitary.",
    lead: "Most of growth hormone's growth effect arrives as IGF-1, and the approved drug, mecasermin, treats only severe primary IGF-1 deficiency.",
  },
  "igf-2": {
    card: "Before birth, this related growth factor takes a leading role.",
    lead: "The growth factor that dominates before birth is normally made only from the father's copy of the gene, and one of its three receptors exists only to clear it.",
  },
  "mgf": {
    card: "Under load, muscle makes a local variant of a familiar growth factor.",
    lead: "A splice variant of IGF-1 made locally when muscle is loaded, whose repair role rests on animal and cell work and whose own receptor has never been found.",
  },
  "igf-1-lr3": {
    card: "A laboratory reagent for studying growth in cultured cells.",
    availability: "Cell-growth laboratory reagent with preclinical evidence and no established therapeutic use.",
    lead: "A laboratory reagent engineered to escape IGF-1's binding proteins, sold for injection on the strength of cell-culture data and no human pharmacokinetics at all.",
  },
  "ghrh": {
    card: "Growth hormone release begins with this signal from the hypothalamus.",
    lead: "The hypothalamic go signal for growth hormone, whose short native life is why every drug built on it is a trimmed or armoured copy.",
  },
  "ghrelin": {
    card: "Before a meal, the stomach signals hunger.",
    lead: "The stomach's hunger signal was found after the drugs that mimic it, and one of those, macimorelin, is approved as a diagnostic while ghrelin itself is not a product.",
  },
  "somatostatin": {
    card: "The endocrine brake on growth hormone secretion.",
    lead: "The body's broadest hormonal brake lasts only minutes in blood, so medicine uses three longer-lived analogs and never markets the native peptide.",
  },
  "alpha-msh": {
    card: "Pigmentation and appetite depend in part on the same melanocortin.",
    lead: "One short peptide sets pigment, appetite and inflammation, and each drug taken from it keeps only the part it needs.",
  },
  "acth": {
    card: "The pituitary signal for adrenal cortisol production.",
    lead: "The pituitary order for cortisol is established physiology, and its approved forms split between a diagnostic, cosyntropin, and a repository gel, Acthar.",
  },
  "oxytocin": {
    card: "Labor and milk release depend on the same nine residues.",
    availability: "Approved oxytocin products induce labor and help control postpartum bleeding.",
    lead: "Its obstetric uses are proven and routine, while no spray or injection has shown a bonding or intimacy benefit in a registered trial.",
  },
  "vasopressin": {
    card: "The water-conserving hormone released when blood becomes concentrated.",
    lead: "One hormone holds water at the kidney and squeezes vessels elsewhere, and the drugs made from it each choose one of those jobs.",
  },
  "crh": {
    card: "Under stress, the hypothalamus sends this instruction to the pituitary.",
    lead: "The top of the stress axis reached medicine only as a diagnostic for Cushing's syndrome, and that product has since been discontinued.",
  },
  "trh": {
    card: "Three residues start the pituitary’s thyroid response.",
    lead: "The first hypothalamic hormone ever sequenced, once approved as a thyroid-axis diagnostic and since discontinued in the US.",
  },
  "pyy": {
    card: "A meal ends, and this intestinal hormone helps signal fullness.",
    lead: "A post-meal satiety signal from the gut with no product of its own, and analogs that have reached only early-phase obesity trials.",
  },
  "cck": {
    card: "After a fatty meal, bile delivery and pancreatic digestion work together.",
    lead: "Its CCK-8 fragment is approved to test gallbladder and pancreatic function, and no CCK-based appetite drug has followed it.",
  },
  "secretin": {
    card: "A digestive hormone that coordinates bicarbonate release.",
    lead: "The first hormone ever discovered now works mainly as a diagnostic, making the pancreas show what it can do.",
  },
  "motilin": {
    card: "The fasting gut’s signal to clear its contents.",
    lead: "The hormone that paces the gut between meals, known clinically through an antibiotic that happens to hit its receptor rather than through any drug of its own.",
  },
  "gnrh": {
    card: "Reproductive signaling changes direction when pulses become continuous exposure.",
    lead: "The reproductive axis listens to the rhythm of this signal, not its level: pulses switch it on, and steady exposure switches it off.",
  },
  "lh": {
    card: "The pituitary hormone whose midcycle surge triggers ovulation.",
    lead: "The ovulation trigger itself is no longer sold as a US drug, because its sibling hCG does the same job at the gonad and lasts far longer.",
  },
  "fsh": {
    card: "The pituitary hormone supporting ovarian follicles and sperm production.",
    lead: "The hormone that ripens follicles and drives sperm production, and an established fertility drug in recombinant and urinary forms.",
  },
  "kisspeptin": {
    card: "A reproductive signal linking pubertal timing to the hypothalamus.",
    availability: "Established reproductive signaling hormone under investigation for fertility applications.",
    lead: "The neurons that release it decide when GnRH pulses start, which makes it established physiology but still only an investigational fertility tool.",
  },
  "hcg": {
    card: "Early pregnancy relies on this placental signal to sustain progesterone.",
    lead: "The pregnancy hormone that keeps the corpus luteum alive, and an approved fertility drug that stands in for LH because it lasts far longer.",
  },
  "leptin": {
    card: "An energy-reserve signal sent by fat cells.",
    lead: "Metreleptin replaces leptin where it is missing, in generalised lipodystrophy, but common obesity runs on high leptin and a blunted response.",
  },
  "adiponectin": {
    card: "Metabolic health tracks a fat-derived signal that often falls as fat mass rises.",
    lead: "An adipokine that improves insulin sensitivity and falls as fat rises, well described in biology and still without a drug that delivers it.",
  },
  "pth": {
    card: "The parathyroid hormone that defends blood calcium.",
    lead: "Given as a constant excess it dissolves bone, and given as a daily pulse it builds bone, which is how the same hormone became an osteoporosis drug.",
  },
  "calcitonin": {
    card: "When calcium rises, this thyroid hormone slows bone resorption.",
    lead: "The calcium-lowering counterpart to PTH plays a modest part in human calcium balance, yet its salmon form is still approved for Paget's disease and osteoporosis.",
  },
  "pthrp": {
    card: "Bone development uses a local signal that some tumors release systemically.",
    lead: "A local developmental signal that shares PTH's receptor, and the cause of the high calcium of many cancers when tumours release it into blood.",
  },
  "anp": {
    card: "When the atria stretch, the kidneys excrete more sodium.",
    lead: "The heart's own salt-excretion signal, released when the atria stretch, and a drug in Japan as carperitide but not in the US.",
  },
  "bnp": {
    card: "A clinical marker of ventricular stress.",
    lead: "A routine heart-failure blood test whose drug form, nesiritide, was approved for acute heart failure and now has no current US label.",
  },
  "cnp": {
    card: "At the growth plate, this natriuretic peptide supports bone lengthening.",
    lead: "The natriuretic peptide that matters most for bone growth, and the basis of vosoritide, approved since 2021 to increase growth in achondroplasia.",
  },
  "apelin": {
    card: "A cardiovascular peptide linking heart contraction and blood vessel tone.",
    lead: "The apelin receptor raises cardiac output while lowering pressure in human infusion studies, and no drug that targets it has been approved.",
  },
  "elabela": {
    card: "An embryonic cardiovascular signal sharing apelin’s receptor.",
    lead: "A second ligand of the apelin receptor, coded by a gene once thought non-coding, essential for the embryonic heart and barely studied in adults.",
  },
  "myostatin": {
    card: "Remove this constraint on muscle growth and the phenotype is visible.",
    lead: "Animals and children born without working myostatin carry striking muscle, and the first antibody to block it, apitegromab, was approved in 2026 for spinal muscular atrophy.",
  },
  "activin-a": {
    card: "Muscle growth and reproductive signaling intersect in the activin family.",
    lead: "A TGF-β signal that shares myostatin's receptors, reached in medicine through sotatercept, an activin ligand trap approved for pulmonary arterial hypertension.",
  },
  "follistatin": {
    card: "A binding protein that limits activin and myostatin activity.",
    lead: "The body's own trap for myostatin and activin, with no approved product and gene-therapy delivery that has reached only early human trials.",
  },
  "thymosin-alpha-1": {
    card: "In sepsis, the largest trial tested whether immune modulation improved survival.",
    lead: "A defined thymic peptide sold abroad as thymalfasin, whose largest trial, in sepsis, found no difference in 28-day mortality, and which has no approved US product.",
  },
  "thymosin-beta-4": {
    card: "A tissue-repair research peptide with a role in cell movement.",
    availability: "Tissue-repair candidate with human eye-drop trials and no approved US product.",
    lead: "The cell's main actin buffer, tested in human eye-drop trials for tissue repair, with no approved US product and fragments sold on its record.",
  },
  "ghk-cu": {
    card: "A copper-binding peptide used in skin care.",
    availability: "Skin care is the main use. Evidence for systemic repair remains limited.",
    lead: "A copper-carrying tripeptide with a real record in skin, and only limited evidence for the systemic repair it is sold for by injection.",
  },
  "glutathione": {
    card: "Inside cells, this small antioxidant helps keep oxidation in check.",
    availability: "Established cellular antioxidant. Its biological role alone cannot establish benefits from an injectable product.",
    lead: "Every cell makes its own glutathione as a redox buffer, and that role says nothing about whether an injected or oral product adds to it.",
  },
  "bpc-157": {
    card: "A much-discussed repair peptide with little controlled human evidence.",
    availability: "Repair research spans animal models and three uncontrolled human pilots. A placebo-controlled hamstring study is underway.",
    lead: "A broad preclinical repair record and thirty uncontrolled humans — and the first placebo-controlled trial is due in 2027.",
  },
  "tb-500": {
    card: "A recovery-market fragment often confused with full-length thymosin β4.",
    lead: "A short synthetic fragment of thymosin β4 sold for recovery on the full protein's record, with no human trial of the fragment itself.",
  },
  "leuprolide": {
    card: "For hormone suppression, the first response is a surge.",
    lead: "A GnRH agonist that shuts the reproductive axis down by never letting it rest, after an initial flare, and a mainstay of prostate cancer and endometriosis care.",
  },
  "goserelin": {
    card: "An implant for suppressing sex hormones in hormone-sensitive disease.",
    lead: "An implanted GnRH agonist that works exactly as leuprolide does, flare first and then suppression, and differs mainly in how it is delivered.",
  },
  "cetrorelix": {
    card: "During ovarian stimulation, blocking a premature LH surge preserves timing.",
    lead: "A GnRH antagonist that shuts the axis off at once with no flare, which is why it is used to stop premature ovulation in IVF.",
  },
  "octreotide": {
    card: "An acromegaly drug modeled on the body’s own inhibitory hormone.",
    lead: "The first long-acting somatostatin analog, still a standard medical treatment for acromegaly and hormone-secreting neuroendocrine tumors.",
  },
  "lanreotide": {
    card: "Acromegaly treatment can use a depot that releases drug over weeks.",
    lead: "A depot somatostatin analog approved for the same core uses as octreotide, differing mainly in how it is given.",
  },
  "pasireotide": {
    card: "For Cushing disease, a somatostatin analog with a broader receptor profile.",
    lead: "A somatostatin analog with a wider receptor reach that works on Cushing's disease where octreotide does not, at the cost of high blood sugar.",
  },
  "tesamorelin": {
    card: "In HIV-associated lipodystrophy, excess abdominal fat is the treatment target.",
    availability: "Approved for excess abdominal fat in adults with HIV-associated lipodystrophy.",
    lead: "The only GHRH analog with a current US approval, and it is approved for one narrow use: abdominal fat in adults with HIV-associated lipodystrophy.",
  },
  "cjc-1295": {
    card: "A growth hormone research peptide sold under one name in two distinct forms.",
    availability: "Growth hormone stimulation has limited human evidence. Check whether the tested material includes DAC.",
    lead: "A GHRH analog that stretches growth hormone release for days when it carries DAC and for minutes when it does not, with sparse controlled human data either way.",
  },
  "sermorelin": {
    card: "Growth hormone deficiency once had a diagnostic and therapeutic agent in sermorelin.",
    availability: "Formerly approved for testing pituitary function and treating childhood growth hormone deficiency. The branded product was discontinued.",
    lead: "The minimal GHRH fragment the FDA approved in 1990 and 1997, unmarketed since 2008 and formally withdrawn in 2009.",
  },
  "ipamorelin": {
    card: "A growth hormone secretagogue once studied for bowel recovery after surgery.",
    availability: "Growth hormone research peptide with mainly preclinical evidence. Human bowel-recovery development was discontinued.",
    lead: "A selective growth hormone secretagogue whose only human development program, for postoperative ileus, was discontinued.",
  },
  "pt-141": {
    card: "A treatment for acquired, generalized low sexual desire in premenopausal women.",
    availability: "Approved bremelanotide treats acquired, generalized hypoactive sexual desire disorder in premenopausal women.",
    lead: "The approved form treats low sexual desire in premenopausal women by acting on the brain, not on blood flow.",
  },
  "mots-c": {
    card: "An exercise-metabolism candidate encoded inside mitochondria.",
    availability: "Exercise and metabolic research remains largely preclinical for the native peptide.",
    lead: "A peptide encoded in mitochondrial DNA that improves metabolism and exercise capacity in mice, with almost no human data on the native form.",
  },
  "humanin": {
    card: "Cell-survival research traces this peptide to mitochondrial DNA.",
    lead: "A protective peptide encoded in mitochondrial DNA, well documented in cells and animals, with evidence that has not moved beyond the preclinical stage and no settled receptor.",
  },
  "epitalon": {
    card: "Longevity claims hinge on human studies with limited independent replication.",
    availability: "Longevity research peptide with limited independent human evidence.",
    lead: "A tetrapeptide sold for longevity whose telomerase and lifespan claims come almost entirely from the group that developed it and have not been independently replicated.",
  },
  "selank": {
    card: "An anxiety drug in Russia with limited independent clinical evidence.",
    availability: "Used for anxiety in Russia, with limited independent human evidence.",
    lead: "A tuftsin-derived peptide used for anxiety in Russia, with little independent human evidence and no approval anywhere else.",
  },
  "ss-31": {
    card: "A Barth syndrome drug with accelerated US approval.",
    availability: "Barth syndrome is the indication for accelerated FDA approval of elamipretide.",
    lead: "Accelerated FDA approval for Barth syndrome makes elamipretide the rare mitochondrial peptide with a human trial record, though the research-market vial is not that product.",
  },
  "aod-9604": {
    card: "Weight-loss trials put this growth hormone fragment to the test.",
    availability: "Weight-loss research fragment with weak human efficacy data.",
    lead: "A growth hormone fragment sold for fat loss after its own human obesity trials failed to show a significant effect.",
  },
  "kpv": {
    card: "Intestinal inflammation research follows three residues from a much larger hormone.",
    availability: "Intestinal inflammation candidate with evidence from cell and animal models.",
    lead: "The anti-inflammatory tail of α-MSH, promising in cell and animal models of gut inflammation and untested in human trials.",
  },
  "dsip": {
    card: "A sleep-research peptide named for an effect that proved difficult to reproduce.",
    availability: "Experimental sleep peptide with inconsistent human findings and no established treatment role.",
    lead: "Named for a sleep effect that never reliably replicated in people, and still without an established receptor or treatment role.",
  },
  "semax": {
    card: "A Russian nootropic derived from an adrenal hormone fragment.",
    availability: "Used as a nootropic in Russia. Independent controlled human evidence is limited.",
    lead: "An ACTH-derived peptide used as a nootropic in Russia that acts through brain neurotrophins, with little independent controlled human evidence.",
  },
  "ara-290": {
    card: "In neuropathic pain research, an EPO derivative leaves red cell production behind.",
    availability: "Investigational neuropathy treatment with completed phase 2 studies in sarcoidosis.",
    lead: "An EPO-derived peptide that keeps the tissue protection and drops the blood effects, with phase 2 neuropathy data in sarcoidosis and no approval.",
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
    ...PROFILE_COPY[h.slug],
    ...(PROPS[h.slug] ?? {}),
    ...(THREADS[h.slug] ? { thread: THREADS[h.slug] } : {}),
  };
});

// Convert a half-life in minutes to a value + unit for the calculator deep-link.
export function halfLifeForLink(min: number): { value: number; unit: "min" | "h" | "d" } {
  if (min < 90) return { value: Math.round(min * 100) / 100, unit: "min" };
  const h = min / 60;
  if (h < 48) return { value: Math.round(h * 10) / 10, unit: "h" };
  return { value: Math.round((h / 24) * 10) / 10, unit: "d" };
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
  const faq = [
    {
      q: `What is ${h.name}${h.abbr ? ` (${h.abbr})` : ""}?`,
      a: `${h.summary} Structurally it is ${h.class}.`,
    },
    {
      q: `How does ${label} work?`,
      a: h.mechanism,
    },
    {
      q: `How strong is the evidence for ${label}?`,
      a: h.slug === "thymosin-alpha-1"
        ? "Thymosin α1 has been studied in human clinical trials. The phase 3 TESTS sepsis trial found no statistically significant difference in 28-day mortality. An older chronic hepatitis B trial reported a virologic response, which measures viral markers."
        : `PeptideHormone grades ${label} at the "${evidence}" evidence tier — ${EVIDENCE_CLAUSE[evidence]}. It is catalogued as ${TYPE_CLAUSE[type]}, and the tier is an editorial judgment about the public literature that can change as the science does.`,
    },
  ];
  if (h.halfLife) {
    faq.push({
      q: `What is the half-life of ${label}?`,
      a: `The reported circulating half-life of ${label} is ${h.halfLife}.`,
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
        a: "LY3537031 is Eli Lilly's investigational code name for brenipatide, a long-acting dual GIP/GLP-1 agonist aimed at the brain's reward circuitry rather than the scale. It is not an amylin analog.",
      },
      {
        q: "Is brenipatide (LY3537031) in clinical trials?",
        a: "Yes. The Phase 3 RENEW program studies alcohol use disorder and major depressive disorder. Phase 2 trials span bipolar disorder, schizophrenia, opioid use disorder, smoking relapse, irritable bowel syndrome, asthma, and COPD; obesity remains at Phase 1. It is not approved for any use.",
      },
    );
  }
  return faq;
}
