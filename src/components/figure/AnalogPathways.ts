import type { RelatedSlug } from "@/lib/peptide-comparisons";
import type { Route } from "./PathwayExplorer";

const release: Route = {
  label: "GH release",
  steps: [["GHRH", "GHRH receptor", "ghrh"], ["GH release", "Pituitary", "growth-hormone"], ["Ipamorelin", "Ghrelin receptor", "ipamorelin"]],
  verbs: ["stimulates", "stimulates"], inward: true,
  text: "Pituitary cells respond to two different signals. GHRH acts through its own receptor. Ipamorelin acts through the ghrelin receptor. A rise in GH alone cannot establish a clinical benefit.",
};

const growth: Route[] = [
  {
    label: "GHRH",
    steps: [["Sermorelin", "29 residues", "sermorelin"], ["GHRH", "44 residues", "ghrh"], ["Tesamorelin", "44 residues", "tesamorelin"]],
    verbs: ["shortened", "modified"], outward: true,
    text: "Sermorelin retains the first 29 amino acids of GHRH. Tesamorelin retains all 44 and adds a group to the amino end. Both act on the pituitary GHRH receptor.",
  },
  {
    label: "Albumin",
    steps: [["GHRH", "First 29 residues", "ghrh"], ["CJC-1295", "DAC on Lys30", "cjc-1295"], ["Albumin", "Blood protein"]],
    verbs: ["modified", "binds"],
    text: "Four substitutions and a modified terminal lysine distinguish CJC-1295 with DAC from GHRH(1–29). The group on Lys30 forms a covalent bond with albumin. Human studies of this long-acting form cannot establish the duration of a shorter product.",
  },
  release,
];

const secretagogues: Route[] = [
  release,
  {
    label: "Shared receptor",
    steps: [["Ghrelin", "Stomach", "ghrelin"], ["GHS-R1a", "Receptor"], ["Ipamorelin", "Synthetic", "ipamorelin"]],
    verbs: ["activates", "activates"], inward: true,
    text: "Ghrelin and ipamorelin activate the same receptor. The ghrelin structure shows the native hormone. Its binding pose cannot tell us the exact position of ipamorelin.",
  },
];

const derivatives: Route[] = [
  {
    label: "IGF-1",
    steps: [["GH", "Pituitary", "growth-hormone"], ["IGF-1", "70 residues", "igf-1"], ["IGF-1 LR3", "83 residues", "igf-1-lr3"]],
    verbs: ["increases", "modified"],
    text: "GH promotes IGF-1 production in the liver and other tissues. Researchers made LR3 by extending the IGF-1 sequence and changing one amino acid. The body does not produce LR3 as part of this pathway.",
  },
  {
    label: "GH fragment",
    steps: [["GH", "191 residues", "growth-hormone"], ["177–191", "Last 15 residues"], ["AOD-9604", "16 residues", "aod-9604"]],
    verbs: ["take tail", "add Tyr"],
    text: "The AOD-9604 sequence comes from GH itself. The added tyrosine precedes the last 15 residues of GH. A cell study found no competition at the human GH receptor.",
  },
];

const gnrh: Route[] = [
  {
    label: "Pulses",
    steps: [["GnRH", "Hypothalamus", "gnrh"], ["LH and FSH", "Pituitary"], ["Gonads", "Ovary or testis"]],
    verbs: ["stimulates", "stimulate"],
    text: "Intermittent GnRH signals sustain release of the pituitary hormones LH and FSH. Continuous stimulation changes how the pituitary responds.",
  },
  {
    label: "Agonists",
    steps: [["Leuprolide", "Agonist", "leuprolide"], ["GnRHR", "Pituitary"], ["Goserelin", "Agonist", "goserelin"]],
    verbs: ["activates", "activates"], inward: true,
    text: "LH and FSH can initially rise. With sustained agonist exposure, pituitary cells become less responsive and release less LH and FSH. This explains the initial flare followed by suppression.",
  },
  {
    label: "Implant",
    steps: [["Implant", "Zoladex"], ["Goserelin", "Sustained release", "goserelin"], ["GnRHR", "Pituitary"]],
    verbs: ["releases", "activates"],
    text: "The biodegradable implant releases goserelin over time. The label describes a 28-day interval for the 3.6 mg implant. The reported 4.2-hour elimination half-life came from a separate solution study in people with normal renal function.",
  },
  {
    label: "Blockade",
    steps: [["GnRH", "Native hormone", "gnrh"], ["GnRHR", "Pituitary"], ["Cetrorelix", "Antagonist", "cetrorelix"]],
    verbs: ["activates", "inhibits"], inward: true,
    text: "Cetrorelix competes with GnRH for its receptor. It prevents a premature LH surge during controlled ovarian stimulation without the initial activation seen with agonists.",
  },
];

const thymosin: Route[] = [
  {
    label: "Parent chain",
    steps: [["Thymosin β4", "43 residues", "thymosin-beta-4"], ["LKKTETQ", "Positions 17–23"], ["TB-500", "Ac-LKKTETQ", "tb-500"]],
    verbs: ["contains", "acetylate"],
    text: "In thymosin β4, LKKTETQ lies within the actin-binding region. The seven-residue fragment has its own amino end. The TB-500 sample analyzed by mass spectrometry carried an acetyl group there.",
  },
  {
    label: "Cell study",
    steps: [["TB-500", "Ac-LKKTETQ", "tb-500"], ["Ac-LKKTE", "Shorter product"], ["Migration", "Fibroblast assay"]],
    verbs: ["loses TQ", "increased"],
    text: "Only the five-residue breakdown product significantly increased cell migration in the cited experiment. That endpoint does not establish tissue repair in humans.",
  },
];

export const analogGroups = {
  growthAnalogs: { title: "GHRH analogs", caption: "Different changes to the GHRH sequence.", routes: growth,
    sources: [["18031173", "Sermorelin"], ["18057338", "Tesamorelin"], ["15817669", "Albumin binding"], ["16352683", "CJC-1295"], ["9849822", "Ipamorelin"]] },
  secretagogues: { title: "Growth hormone release", caption: "Two receptors can stimulate GH release.", routes: secretagogues,
    sources: [["25905284", "GH physiology"], ["9849822", "Ipamorelin"], ["34417468", "Ghrelin receptor"]] },
  derivatives: { title: "GH and IGF-1", caption: "Two different starting sequences.", routes: derivatives,
    sources: [["25905284", "GH physiology"], ["19633297", "LR3 cell study"], ["11673763", "GH fragment"]] },
  gnrhDrugs: { title: "GnRH pharmacology", caption: "Pulses, sustained activation and blockade.", routes: gnrh,
    sources: [["17940457", "GnRH physiology"], ["1794035", "Leuprolide"],
      ["https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=294b168b-6e5f-4db9-bf70-d599271458b3", "Zoladex"],
      ["https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89f8f8ee-68ac-4ed0-a7e3-ffd6e0c1290a", "Cetrorelix"]] },
  thymosin: { title: "Thymosin fragments", caption: "A fragment and its breakdown product.", routes: thymosin,
    sources: [["25313062", "Actin binding"], ["22962027", "Sample analysis"], ["38382158", "Cell migration"]] },
};

export const analogInitial = {
  tesamorelin: ["growthAnalogs", 0], sermorelin: ["growthAnalogs", 0], "cjc-1295": ["growthAnalogs", 1],
  ipamorelin: ["secretagogues", 0], "igf-1-lr3": ["derivatives", 0], "aod-9604": ["derivatives", 1],
  leuprolide: ["gnrhDrugs", 1], goserelin: ["gnrhDrugs", 2], cetrorelix: ["gnrhDrugs", 3],
  "thymosin-beta-4": ["thymosin", 0], "tb-500": ["thymosin", 0],
} satisfies Partial<Record<RelatedSlug, [keyof typeof analogGroups, number]>>;

export type AnalogPathSlug = keyof typeof analogInitial;
