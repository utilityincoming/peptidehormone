// Reference data for the cycle planner tool. Dosing figures are illustrative
// reference ranges drawn from the published and community research literature —
// they are NOT dosing advice, and most listed peptides are research-use only.
// The disclaimer block in the UI is load-bearing; see CyclePlanner.tsx.

export type Evidence =
  | "clinical" // studied in human trials
  | "emerging" // early human / strong preclinical
  | "preclinical" // animal / in-vitro only
  | "anecdotal"; // community-reported, little formal data

export type Route = "SubQ" | "IM" | "Oral" | "Nasal";

export interface EscalationStep {
  /** First week (1-indexed) at this dose. */
  week: number;
  /** Dose per administration, in mcg. */
  dose: number;
}

/** A dose schedule transcribed from one label or trial protocol. */
export interface Escalation {
  source: { label: string; href: string };
  /** Published schedules, ascending by target. Each ends at its target dose. */
  schedules: EscalationStep[][];
}

export interface Peptide {
  /** URL-safe key, also used in the `p` query param. */
  id: string;
  name: string;
  /** Reference dose range, in mcg, per administration. */
  doseLow: number;
  doseHigh: number;
  /** Administrations per week (timeline frequency). */
  perWeek: number;
  route: Route;
  evidence: Evidence;
  /** Categorical bar hue (CSS color). */
  hue: string;
  /** One-line mechanism / use note. */
  note: string;
  /** Reference vial size in mg, for the supply estimate. */
  vialMg: number;
  /** Indicative price per vial, USD — a rough planning figure, not a quote. */
  vialUsd: number;
  /** Slug into the on-site catalog, when a monograph exists. */
  catalogSlug?: string;
  /** When in the day it is typically taken (e.g. "Pre-sleep", "AM", "As needed"). */
  timing?: string;
  /** Relation to meals (e.g. "Empty stomach", "Before meals", "Any"). */
  withFood?: string;
  /** Short-course / on-off scheduling. Absent = dosed every cycle week.
   *  `onWeeks` alone = a single course at the start; with `offWeeks` it repeats. */
  course?: { onWeeks: number; offWeeks?: number };
  /** Published step-up schedule. Absent = one dose throughout. */
  escalation?: Escalation;
}

// Categorical hues — teal / amber / violet / rose / blue / green.
const HUE = {
  teal: "#2F6B52",
  amber: "#865C27",
  violet: "#605A79",
  rose: "#885768",
  blue: "#2C5F86",
  green: "#60744E",
} as const;

export const PEPTIDES: Record<string, Peptide> = {
  "bpc-157": {
    id: "bpc-157", name: "BPC-157", doseLow: 250, doseHigh: 500, perWeek: 7,
    route: "SubQ", evidence: "preclinical", hue: HUE.teal,
    note: "Gastric pentadecapeptide studied for tendon, ligament, and gut healing.",
    vialMg: 5, vialUsd: 40, catalogSlug: "bpc-157",
  },
  "tb-500": {
    id: "tb-500", name: "TB-500", doseLow: 2000, doseHigh: 2500, perWeek: 2,
    route: "SubQ", evidence: "preclinical", hue: HUE.amber,
    note: "The analyzed TB-500 contained Ac-LKKTETQ. Human repair benefit remains unproven.",
    vialMg: 5, vialUsd: 50, catalogSlug: "tb-500",
  },
  "ghk-cu": {
    id: "ghk-cu", name: "GHK-Cu", doseLow: 1000, doseHigh: 2000, perWeek: 7,
    route: "SubQ", evidence: "preclinical", hue: HUE.violet,
    note: "Copper tripeptide studied for skin remodeling and wound signaling.",
    vialMg: 50, vialUsd: 45, catalogSlug: "ghk-cu",
  },
  ipamorelin: {
    id: "ipamorelin", name: "Ipamorelin", doseLow: 200, doseHigh: 300, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.rose,
    note: "GH release was measured in men. The cortisol comparison came from swine.",
    vialMg: 5, vialUsd: 40,
  },
  "cjc-1295": {
    id: "cjc-1295", name: "CJC-1295 (no DAC)", doseLow: 100, doseHigh: 200, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.blue,
    note: "This 29-residue analog lacks the modified lysine in the long-acting human studies.",
    vialMg: 5, vialUsd: 40,
  },
  tesamorelin: {
    id: "tesamorelin", name: "Tesamorelin", doseLow: 2000, doseHigh: 2000, perWeek: 7,
    route: "SubQ", evidence: "clinical", hue: HUE.green,
    note: "Egrifta SV and the Falutz 2007 trial used 2 mg SC once daily. Egrifta WR is a different formulation at 1.28 mg daily — not interchangeable milligrams. Titration is not used.",
    vialMg: 5, vialUsd: 90,
  },
  "aod-9604": {
    id: "aod-9604", name: "AOD-9604", doseLow: 300, doseHigh: 300, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.amber,
    note: "AOD-9604 increased fat oxidation in mice. The oral obesity trial missed its weight-loss endpoint.",
    vialMg: 5, vialUsd: 45,
  },
  semaglutide: {
    id: "semaglutide", name: "Semaglutide", doseLow: 1700, doseHigh: 2400, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.teal,
    note: "Wegovy maintenance is 1.7 or 2.4 mg once weekly; titration starts at 0.25 mg. Ozempic T2D maintenance is 0.5, 1, or 2 mg. This span is Wegovy's obesity maintenance, not a start dose.",
    vialMg: 5, vialUsd: 120, catalogSlug: "semaglutide",
  },
  tirzepatide: {
    id: "tirzepatide", name: "Tirzepatide", doseLow: 5000, doseHigh: 15000, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.blue,
    note: "Zepbound/Mounjaro maintenance is 5, 10, or 15 mg once weekly (SURMOUNT-1). Titration starts at 2.5 mg, which is not a maintenance dose.",
    vialMg: 10, vialUsd: 150, catalogSlug: "tirzepatide",
  },
  "mots-c": {
    id: "mots-c", name: "MOTS-c", doseLow: 5000, doseHigh: 10000, perWeek: 3,
    route: "SubQ", evidence: "preclinical", hue: HUE.violet,
    note: "MOTS-c prevented insulin resistance in mice. The cyclists received no peptide.",
    vialMg: 10, vialUsd: 55, catalogSlug: "mots-c",
  },
  epitalon: {
    id: "epitalon", name: "Epithalon", doseLow: 5000, doseHigh: 10000, perWeek: 7,
    route: "SubQ", evidence: "preclinical", hue: HUE.rose,
    note: "Tetrapeptide studied for telomerase and circadian/pineal signaling, in short courses.",
    vialMg: 50, vialUsd: 50, catalogSlug: "epitalon",
  },
  semax: {
    id: "semax", name: "Semax", doseLow: 300, doseHigh: 600, perWeek: 7,
    route: "Nasal", evidence: "emerging", hue: HUE.amber,
    note: "ACTH(4–10) analog studied for neuroprotection and cognition (intranasal).",
    vialMg: 30, vialUsd: 45,
  },
  selank: {
    id: "selank", name: "Selank", doseLow: 250, doseHigh: 500, perWeek: 7,
    route: "Nasal", evidence: "emerging", hue: HUE.green,
    note: "Tuftsin analog studied for anxiolytic and immune-modulating effects (intranasal).",
    vialMg: 10, vialUsd: 45, catalogSlug: "selank",
  },
  dsip: {
    id: "dsip", name: "DSIP", doseLow: 100, doseHigh: 300, perWeek: 7,
    route: "SubQ", evidence: "anecdotal", hue: HUE.blue,
    note: "Delta sleep-inducing peptide; pre-sleep timing, sparse human data.",
    vialMg: 5, vialUsd: 40,
  },
  "thymosin-alpha-1": {
    id: "thymosin-alpha-1", name: "Thymosin α1", doseLow: 1600, doseHigh: 1600, perWeek: 2,
    route: "SubQ", evidence: "clinical", hue: HUE.teal,
    note: "Immune-modulating peptide trialed in infection and adjuvant settings.",
    vialMg: 5, vialUsd: 70,
  },
  "melanotan-2": {
    id: "melanotan-2", name: "Melanotan II", doseLow: 250, doseHigh: 500, perWeek: 7,
    route: "SubQ", evidence: "anecdotal", hue: HUE.amber,
    note: "Melanocortin agonist studied for pigmentation; notable off-target effects.",
    vialMg: 10, vialUsd: 40,
  },
  retatrutide: {
    id: "retatrutide", name: "Retatrutide", doseLow: 4000, doseHigh: 12000, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.blue,
    note: "Phase 3 targets were 4, 9, or 12 mg once weekly, stepped from 2 mg (TRIUMPH-1). Not approved. This box is that target span, not a start dose.",
    vialMg: 10, vialUsd: 160, catalogSlug: "retatrutide",
  },
  cagrilintide: {
    id: "cagrilintide", name: "Cagrilintide", doseLow: 2400, doseHigh: 4500, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.teal,
    note: "Phase 2 obesity arms were 0.3, 0.6, 1.2, 2.4, or 4.5 mg once weekly, with up to 6 weeks of escalation (Lau 2021). Not approved. This box is the upper trial span, not the 0.3 mg start.",
    vialMg: 5, vialUsd: 130,
  },
  survodutide: {
    id: "survodutide", name: "Survodutide", doseLow: 2400, doseHigh: 4800, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.amber,
    note: "Phase 2 obesity arms were 0.6, 2.4, 3.6, or 4.8 mg once weekly after 20 weeks of escalation (le Roux 2024). Not approved. This box is the 2.4–4.8 mg target span, not the 0.6 mg start.",
    vialMg: 10, vialUsd: 160, catalogSlug: "survodutide",
  },
  eloralintide: {
    id: "eloralintide", name: "Eloralintide", doseLow: 1000, doseHigh: 9000, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.teal,
    note: "Selective amylin agonist in phase 3; 48-week phase 2 ran 1–9 mg weekly, titrated.",
    vialMg: 10, vialUsd: 180, catalogSlug: "eloralintide",
  },
  "pt-141": {
    id: "pt-141", name: "PT-141 (Bremelanotide)", doseLow: 1750, doseHigh: 1750, perWeek: 1,
    route: "SubQ", evidence: "clinical", hue: HUE.rose,
    note: "Vyleesi label is 1.75 mg SC as needed, at least 45 minutes before activity — not a weekly schedule.",
    vialMg: 10, vialUsd: 50,
  },
  "kisspeptin-10": {
    id: "kisspeptin-10", name: "Kisspeptin-10", doseLow: 50, doseHigh: 100, perWeek: 3,
    route: "SubQ", evidence: "emerging", hue: HUE.violet,
    note: "Upstream driver of GnRH pulses; studied for reproductive-axis signaling.",
    vialMg: 5, vialUsd: 50, catalogSlug: "kisspeptin",
  },
  sermorelin: {
    id: "sermorelin", name: "Sermorelin", doseLow: 200, doseHigh: 500, perWeek: 7,
    route: "SubQ", evidence: "clinical", hue: HUE.green,
    note: "GHRH(1–29) analog studied to stimulate endogenous GH release.",
    vialMg: 5, vialUsd: 45,
  },
  "ghrp-6": {
    id: "ghrp-6", name: "GHRP-6", doseLow: 100, doseHigh: 300, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.amber,
    note: "GH secretagogue; strong appetite (ghrelin) stimulation alongside GH release.",
    vialMg: 5, vialUsd: 35,
  },
  "ghrp-2": {
    id: "ghrp-2", name: "GHRP-2", doseLow: 100, doseHigh: 300, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.blue,
    note: "GH secretagogue with less appetite drive than GHRP-6; pairs with a GHRH analog.",
    vialMg: 5, vialUsd: 35,
  },
  hexarelin: {
    id: "hexarelin", name: "Hexarelin", doseLow: 100, doseHigh: 100, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.rose,
    note: "Potent GH secretagogue; receptor desensitization limits continuous use.",
    vialMg: 5, vialUsd: 45,
  },
  "igf-1-lr3": {
    id: "igf-1-lr3", name: "IGF-1 LR3", doseLow: 100, doseHigh: 500, perWeek: 7,
    route: "SubQ", evidence: "anecdotal", hue: HUE.blue,
    // Community convention, not clinical/preclinical: the 100–500 mcg range is
    // what the bodybuilding/research community currently circulates in knowledge
    // transfer — no human trial, no approved dose. Graded "anecdotal" honestly.
    note: "Long-acting IGF-1 analog studied for anabolic and hypertrophic signaling.",
    vialMg: 1, vialUsd: 55, catalogSlug: "igf-1",
  },
  humanin: {
    id: "humanin", name: "Humanin", doseLow: 1000, doseHigh: 4000, perWeek: 3,
    route: "SubQ", evidence: "preclinical", hue: HUE.violet,
    note: "The glucose reduction in diabetic rats involved HNGF6A, a humanin analog.",
    vialMg: 10, vialUsd: 60, catalogSlug: "humanin",
  },
  pinealon: {
    id: "pinealon", name: "Pinealon", doseLow: 5000, doseHigh: 10000, perWeek: 7,
    route: "SubQ", evidence: "preclinical", hue: HUE.violet,
    note: "Short peptide bioregulator studied for neuroprotection, in brief courses.",
    vialMg: 20, vialUsd: 50,
  },
  "ll-37": {
    id: "ll-37", name: "LL-37", doseLow: 100, doseHigh: 100, perWeek: 3,
    route: "SubQ", evidence: "preclinical", hue: HUE.teal,
    note: "Host-defense (cathelicidin) peptide studied for antimicrobial and immune roles.",
    vialMg: 5, vialUsd: 55,
  },
  thymalin: {
    id: "thymalin", name: "Thymalin", doseLow: 5000, doseHigh: 10000, perWeek: 7,
    route: "SubQ", evidence: "emerging", hue: HUE.blue,
    note: "Thymic peptide preparation studied for immune restoration, in short courses.",
    vialMg: 10, vialUsd: 50,
  },
  kpv: {
    id: "kpv", name: "KPV", doseLow: 250, doseHigh: 500, perWeek: 7,
    route: "SubQ", evidence: "preclinical", hue: HUE.amber,
    note: "α-MSH C-terminal tripeptide studied for anti-inflammatory and gut signaling.",
    vialMg: 5, vialUsd: 45,
  },
  larazotide: {
    id: "larazotide", name: "Larazotide", doseLow: 500, doseHigh: 500, perWeek: 7,
    route: "Oral", evidence: "clinical", hue: HUE.green,
    note: "Tight-junction regulator trialed orally for intestinal barrier integrity (celiac).",
    vialMg: 5, vialUsd: 60,
  },
  vip: {
    id: "vip", name: "VIP", doseLow: 50, doseHigh: 100, perWeek: 7,
    route: "Nasal", evidence: "emerging", hue: HUE.rose,
    note: "Vasoactive intestinal peptide studied for immune and inflammatory modulation.",
    vialMg: 5, vialUsd: 60,
  },
};

// Per-week scheduling metadata, merged onto the catalog above so the entries
// stay readable. timing/withFood drive the dosing table; `course` segments the
// timeline and scopes the supply estimate to weeks actually dosed.
const SCHEDULE: Record<string, Partial<Peptide>> = {
  "bpc-157": { timing: "AM or split", withFood: "Any" },
  "tb-500": { timing: "AM", withFood: "Any" },
  "ghk-cu": { timing: "AM", withFood: "Any", course: { onWeeks: 6, offWeeks: 3 } },
  ipamorelin: { timing: "Pre-sleep", withFood: "Empty stomach" },
  "cjc-1295": { timing: "Pre-sleep", withFood: "Empty stomach" },
  tesamorelin: { timing: "Pre-sleep", withFood: "Empty stomach" },
  "aod-9604": { timing: "AM, fasted", withFood: "Empty stomach" },
  semaglutide: { timing: "Any day", withFood: "Any" },
  tirzepatide: { timing: "Any day", withFood: "Any" },
  "mots-c": { timing: "AM", withFood: "Any" },
  epitalon: { timing: "AM", course: { onWeeks: 3 } },
  semax: { timing: "AM", withFood: "Any" },
  selank: { timing: "AM", withFood: "Any" },
  dsip: { timing: "Pre-sleep", withFood: "Empty stomach" },
  "thymosin-alpha-1": { timing: "AM", withFood: "Any" },
  "melanotan-2": { timing: "PM", withFood: "Any" },
  retatrutide: { timing: "Any day", withFood: "Any" },
  cagrilintide: { timing: "Any day", withFood: "Any" },
  survodutide: { timing: "Any day", withFood: "Any" },
  eloralintide: { timing: "Any day", withFood: "Any" },
  "pt-141": { timing: "As needed (~45 min prior)", withFood: "Empty stomach" },
  "kisspeptin-10": { timing: "AM", withFood: "Any" },
  sermorelin: { timing: "Pre-sleep", withFood: "Empty stomach" },
  "ghrp-6": { timing: "Pre-sleep", withFood: "Empty stomach" },
  "ghrp-2": { timing: "Pre-sleep", withFood: "Empty stomach" },
  hexarelin: { timing: "Pre-workout", withFood: "Empty stomach", course: { onWeeks: 4, offWeeks: 4 } },
  "igf-1-lr3": { timing: "Post-workout", withFood: "Any" },
  humanin: { timing: "AM", withFood: "Any" },
  pinealon: { timing: "AM", course: { onWeeks: 2 } },
  "ll-37": { timing: "AM", withFood: "Any" },
  thymalin: { timing: "AM", course: { onWeeks: 2 } },
  kpv: { timing: "AM", withFood: "Any" },
  larazotide: { timing: "Before meals", withFood: "Before meals" },
  vip: { timing: "AM", withFood: "Any" },
};

for (const [id, meta] of Object.entries(SCHEDULE)) {
  if (PEPTIDES[id]) Object.assign(PEPTIDES[id], meta);
}

// Step a list of doses at a fixed interval: every(4, 250, 500) starts 250 mcg in
// week 1 and 500 mcg in week 5.
const every = (interval: number, ...doses: number[]): EscalationStep[] =>
  doses.map((dose, i) => ({ week: 1 + i * interval, dose }));

// Transcribed from the cited label or protocol, never interpolated. Labels give
// minimum intervals; protocols let investigators hold or lower a dose.
const ESCALATION: Record<string, Escalation> = {
  // Table 1, weeks 1–4, 5–8, 9–12, 13–16, 17 onward.
  semaglutide: {
    source: { label: "Wegovy label", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ee06186f-2aa3-4990-a760-757579d8f77b" },
    schedules: [every(4, 250, 500, 1000, 1700), every(4, 250, 500, 1000, 1700, 2400)],
  },
  // Section 2.1: start at 2.5 mg, then 2.5 mg increments after at least 4 weeks each.
  tirzepatide: {
    source: { label: "Zepbound label", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487cd7e7-434c-4925-99fa-aa80b1cc776b" },
    schedules: [
      every(4, 2500, 5000),
      every(4, 2500, 5000, 7500, 10000),
      every(4, 2500, 5000, 7500, 10000, 12500, 15000),
    ],
  },
  // Phase 2 protocol, dose-escalation period: the arms that started at 2 mg.
  retatrutide: {
    source: { label: "Phase 2 protocol, NCT04881760", href: "https://clinicaltrials.gov/study/NCT04881760" },
    schedules: [every(4, 2000, 4000), every(4, 2000, 4000, 8000), every(4, 2000, 4000, 8000, 12000)],
  },
  // Phase 2 protocol, table 7-2: a step every other week.
  cagrilintide: {
    source: { label: "Phase 2 protocol, NCT03856047", href: "https://clinicaltrials.gov/study/NCT03856047" },
    schedules: [every(2, 600, 1200, 2400), every(2, 600, 1200, 2400, 4500)],
  },
  // Phase 2 protocol, table 4.1.4:1, dose groups B, C and D. Repeated doses are
  // two-step holds in the source table.
  survodutide: {
    source: { label: "Phase 2 protocol, NCT04667377", href: "https://clinicaltrials.gov/study/NCT04667377" },
    schedules: [
      every(2, 300, 600, 900, 1200, 1200, 1800, 1800, 2400),
      every(2, 300, 600, 900, 1200, 1200, 1800, 2400, 3000, 3600),
      every(2, 300, 600, 900, 1200, 1800, 2400, 3300, 4200, 4800),
    ],
  },
  // Phase 2 record: 1, 3 and 6 mg arms were fixed; 9 mg here is the 3/6/9 arm.
  eloralintide: {
    source: { label: "Phase 2 record, NCT06230523", href: "https://clinicaltrials.gov/study/NCT06230523" },
    schedules: [every(4, 1000), every(4, 3000), every(4, 6000), every(4, 3000, 6000, 9000)],
  },
};

for (const [id, escalation] of Object.entries(ESCALATION)) {
  PEPTIDES[id].escalation = escalation;
}

export interface Goal {
  id: string;
  label: string;
  blurb: string;
  /** Peptide ids in the default stack for this goal. */
  stack: string[];
}

export const GOALS: Goal[] = [
  { id: "injury", label: "Injury recovery", blurb: "The mouse wound study used LKKTETQ without the acetyl group found in the TB-500 sample.", stack: ["bpc-157", "tb-500", "ghk-cu"] },
  { id: "fat-loss", label: "Fat loss", blurb: "A daily GHRH analog, a GH fragment, and a weekly GLP-1. One wish, three clocks.", stack: ["tesamorelin", "aod-9604", "semaglutide"] },
  { id: "muscle", label: "Muscle growth", blurb: "CJC-1295 and tesamorelin share a receptor. Ipamorelin acts through ghrelin’s receptor. A GH rise leaves muscle gain unmeasured.", stack: ["cjc-1295", "ipamorelin", "tesamorelin"] },
  { id: "recomp", label: "Body recomposition", blurb: "The human half-life estimate for CJC-1295 with DAC leaves the timing of this no-DAC combination unresolved.", stack: ["cjc-1295", "ipamorelin", "tirzepatide"] },
  { id: "longevity", label: "Longevity", blurb: "Three preclinical names. A shared hope is not a measured half-life.", stack: ["epitalon", "mots-c", "humanin"] },
  { id: "cognitive", label: "Cognitive", blurb: "Semax and selank are registered medicines in Russia. Pinealon is not that evidence.", stack: ["semax", "selank", "pinealon"] },
  { id: "sleep", label: "Sleep", blurb: "A bedtime label is not a half-life. DSIP’s sleep effect never reliably replicated.", stack: ["dsip", "selank"] },
  { id: "aesthetic", label: "Aesthetic", blurb: "A copper tripeptide and a melanocortin agonist. Different receptors, different rungs.", stack: ["ghk-cu", "melanotan-2"] },
  { id: "libido", label: "Libido", blurb: "PT-141 is the labeled melanocortin. Melanotan II and kisspeptin-10 are not that label.", stack: ["pt-141", "kisspeptin-10", "melanotan-2"] },
  { id: "gut", label: "Gut health", blurb: "Larazotide has an oral celiac trial. BPC-157 and KPV do not.", stack: ["bpc-157", "kpv", "larazotide"] },
  { id: "anti-aging", label: "Anti-aging", blurb: "Sermorelin is a short GHRH pulse. Epitalon and GHK-Cu are different claims, lower rungs.", stack: ["sermorelin", "epitalon", "ghk-cu"] },
  { id: "metabolic", label: "Metabolic", blurb: "Two weekly investigational agonists, glucagon/GLP-1/GIP and amylin. Long clocks, no approval.", stack: ["retatrutide", "cagrilintide"] },
];

export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];

export const WEEKS_MIN = 4;
export const WEEKS_MAX = 24; // the longest cited schedule reaches its target in week 21
export const WEEKS_DEFAULT = 6;
export const MAX_PEPTIDES = 6;

const targetOf = (steps: EscalationStep[]) => steps[steps.length - 1].dose;

// The published schedule whose target is nearest the level's point in the range.
// A tie goes to the lower target. Null when the compound is not stepped.
export function scheduleForLevel(p: Peptide, level: Level): EscalationStep[] | null {
  if (!p.escalation) return null;
  const f = level === "beginner" ? 0 : level === "advanced" ? 1 : 0.5;
  const want = p.doseLow + (p.doseHigh - p.doseLow) * f;
  return p.escalation.schedules.reduce((best, s) =>
    Math.abs(targetOf(s) - want) < Math.abs(targetOf(best) - want) ? s : best);
}

// Pick a single reference dose within a peptide's range, by experience level:
// beginner → low end, intermediate → midpoint, advanced → high end. A stepped
// compound resolves to a target its source studied, not an arithmetic midpoint.
export function doseForLevel(p: Peptide, level: Level): number {
  const schedule = scheduleForLevel(p, level);
  if (schedule) return targetOf(schedule);
  if (p.doseLow === p.doseHigh) return p.doseLow;
  const f = level === "beginner" ? 0 : level === "advanced" ? 1 : 0.5;
  const raw = p.doseLow + (p.doseHigh - p.doseLow) * f;
  // round to a clean 25 mcg step
  return Math.round(raw / 25) * 25;
}

/** "250 mcg" below 1 mg, "2.4 mg" from there up. */
export function formatDose(mcg: number): string {
  return mcg >= 1000 ? `${formatMg(mcg)} mg` : `${mcg} mcg`;
}

/** Milligrams without a unit, to the nearest microgram. */
export function formatMg(mcg: number): string {
  return String(Number((mcg / 1000).toFixed(3)));
}

/** A dose range, with one unit when both ends share it. */
export function formatRange(low: number, high: number): string {
  if (low === high) return formatDose(low);
  if (low >= 1000 && high >= 1000) return `${formatMg(low)}–${formatMg(high)} mg`;
  if (low < 1000 && high < 1000) return `${low}–${high} mcg`;
  return `${formatDose(low)}–${formatDose(high)}`;
}

export interface SupplyLine {
  peptide: Peptide;
  dose: number; // target mcg per administration
  totalMcg: number; // across the whole cycle
  vials: number;
  cost: number;
  /** Running mcg and vials through each week, 0-indexed. */
  cumulative: { mcg: number; vials: number }[];
}

// Which cycle weeks a peptide is actually dosed (0-indexed booleans). Continuous
// compounds are active every week; short courses follow their on/off pattern.
export function weekFlags(p: Peptide, weeks: number): boolean[] {
  const c = p.course;
  return Array.from({ length: weeks }, (_, i) => {
    if (!c) return true;
    if (c.offWeeks && c.offWeeks > 0) return i % (c.onWeeks + c.offWeeks) < c.onWeeks;
    return i < c.onWeeks;
  });
}

// Short human label for a course, or null when the compound runs continuously.
export function courseLabel(p: Peptide): string | null {
  const c = p.course;
  if (!c) return null;
  if (c.offWeeks && c.offWeeks > 0) return `${c.onWeeks} on / ${c.offWeeks} off`;
  return `wk 1–${c.onWeeks}`;
}

// Dose per administration in each cycle week (0-indexed); 0 in an off week.
export function weeklyDoses(p: Peptide, level: Level, weeks: number): number[] {
  const steps = scheduleForLevel(p, level) ?? [{ week: 1, dose: doseForLevel(p, level) }];
  return weekFlags(p, weeks).map((on, i) =>
    on ? steps.filter((s) => s.week <= i + 1).at(-1)!.dose : 0);
}

export interface UnreachedTarget {
  target: number;
  /** Week the cited schedule first gives the target. */
  week: number;
  /** Highest dose the plan gets to before it ends. */
  reached: number;
}

// Non-null when the plan ends before the cited schedule arrives at its target.
export function unreachedTarget(p: Peptide, level: Level, weeks: number): UnreachedTarget | null {
  const last = scheduleForLevel(p, level)?.at(-1);
  if (!last || last.week <= weeks) return null;
  return { target: last.dose, week: last.week, reached: Math.max(...weeklyDoses(p, level, weeks)) };
}

export function supplyFor(peptide: Peptide, level: Level, weeks: number): SupplyLine {
  const dose = doseForLevel(peptide, level);
  // Sum the weeks as dosed, so short courses and step-ups don't over-order.
  let totalMcg = 0;
  const cumulative = weeklyDoses(peptide, level, weeks).map((weekDose) => {
    totalMcg += weekDose * peptide.perWeek;
    return { mcg: totalMcg, vials: Math.max(1, Math.ceil(totalMcg / 1000 / peptide.vialMg)) };
  });
  const vials = cumulative.at(-1)?.vials ?? 1;
  return { peptide, dose, totalMcg, vials, cost: vials * peptide.vialUsd, cumulative };
}

export const EVIDENCE_LABEL: Record<Evidence, string> = {
  clinical: "clinical",
  emerging: "emerging",
  preclinical: "preclinical",
  anecdotal: "anecdotal",
};

// ── Save / compare two plans ──
// A plan is the full planner state; comparison summaries are derived from it,
// and it round-trips through a single URL param so a comparison is shareable.

export interface PlanSnapshot {
  goal: string;
  weeks: number;
  level: Level;
  active: string[];
}

export interface PlanSummary {
  lines: SupplyLine[];
  totalVials: number;
  totalCost: number;
  count: number;
}

export function summarizePlan(s: PlanSnapshot): PlanSummary {
  const lines = s.active
    .map((id) => PEPTIDES[id])
    .filter((p): p is Peptide => Boolean(p))
    .map((p) => supplyFor(p, s.level, s.weeks));
  return {
    lines,
    totalVials: lines.reduce((a, l) => a + l.vials, 0),
    totalCost: lines.reduce((a, l) => a + l.cost, 0),
    count: lines.length,
  };
}

// Compact, URL-safe encoding: "goal~weeks~level~id1,id2" (peptide ids have no
// "~" or ",", so no escaping is needed).
export function encodePlan(s: PlanSnapshot): string {
  return [s.goal, s.weeks, s.level, s.active.join(",")].join("~");
}

export function decodePlan(raw: string | null | undefined): PlanSnapshot | null {
  if (!raw) return null;
  const [g, w, l, p] = raw.split("~");
  const weeks = Math.min(WEEKS_MAX, Math.max(WEEKS_MIN, parseInt(w, 10)));
  if (!Number.isFinite(weeks)) return null;
  const level: Level = (LEVELS as readonly string[]).includes(l) ? (l as Level) : "beginner";
  const active = (p ?? "").split(",").filter((id) => PEPTIDES[id]).slice(0, MAX_PEPTIDES);
  if (!active.length) return null;
  return { goal: g || "custom", weeks, level, active };
}

export function goalLabel(goalId: string): string {
  return GOALS.find((g) => g.id === goalId)?.label ?? "Custom stack";
}
