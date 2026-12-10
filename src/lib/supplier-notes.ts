import type { Hormone } from "@/lib/hormones";

interface Note {
  bridge: string;
  gap: string;
  /** What the lot report should show. Omitted where the check is obvious. */
  check?: string;
}

// Each entry describes, on the molecule's monograph, what a lot report would have
// to show. Editorial only: the site links to no supplier, so a note carries no
// outbound destination, product URL or attribution.
const notes: Partial<Record<string, Note>> = {
  "bpc-157": {
    bridge: "The published reports come from one clinic and concern different conditions, so their outcomes cannot be pooled.",
    gap: "The controlled trial is due in 2027, and the question a lot report can settle now is identity.",
    check: "Match the lot number to the identity result for the fifteen-residue gastric fragment.",
  },
  retatrutide: {
    bridge: "The three notes travel together in the trial and under a single name on the label.",
    gap: "Phase 3 has reported, but the planned US filing in the first quarter of 2027 still leaves approval open.",
    check: "Look for the mass of the 39-residue chain with its C20 tether attached.",
  },
  survodutide: {
    bridge: "The trial ledger follows two receptor signals carried on a single chain.",
    gap: "The cardiovascular safety trial reported in November 2026, and the regulatory submission still lay ahead at that readout.",
    check: "Match the lot number to the identity assay for acylated survodutide, and the measured content to the vial.",
  },
  oxytocin: {
    bridge: "Two residues separate the uterine signal from its neighbor vasopressin.",
    gap: "The pharmacology is settled and the open question is the lot.",
    check: "Confirm the oxytocin identity for the lot number, and compare the measured content with the vial label.",
  },
  dsip: {
    bridge: "The name preserves a sleep effect that later studies struggled to reproduce.",
    gap: "With the receptor still unknown, the report can identify the material while the sleep question stays open.",
    check: "Match the lot to the assay, then compare the measured content in each vial with the label claim.",
  },
  "thymosin-beta-4": {
    bridge: "Seven of the parent’s 43 residues also circulate under a name used for the whole chain.",
    gap: "The actin-binding role is settled, but the name on the vial leaves the length open.",
    check: "Confirm that the LC-MS identity names full-length thymosin β4 rather than a fragment.",
  },
  "ghk-cu": {
    bridge: "Three residues name the peptide, but the name on the complex carries a fourth piece of information.",
    gap: "The skin literature leaves the copper content of any particular batch an open question.",
    check: "The report should identify copper bound to Gly-His-Lys and give the content of that complex.",
  },
  semaglutide: {
    bridge: "The single note lasts a week on the strength of a change to the chain.",
    gap: "The remaining question is whether this lot carries that modification.",
    check: "The identity result should match the 31-residue peptide with its C18 chain.",
  },
  tirzepatide: {
    bridge: "Two receptor signals depend on the identity of one chain.",
    gap: "The clinical record is settled enough to leave a narrower question about the vial.",
    check: "Match the measured mass to the acylated 39-residue chain, and read the content for that lot.",
  },
  "mots-c": {
    bridge: "The mitochondrial sequence is known more precisely than its role in human metabolism.",
    gap: "The animal exercise findings still lack a corresponding account in humans.",
    check: "Match the identity result to the 16-residue mitochondrial peptide.",
  },
  kisspeptin: {
    bridge: "The pulse has one name, although more than one length of peptide can carry it.",
    gap: "The upstream signal is established and the remaining question is which form the lot contains.",
    check: "Confirm that the assay identifies the ten-residue kisspeptin-10, not only the product name.",
  },
  ipamorelin: {
    bridge: "The ghrelin receptor explains the growth hormone pulse more fully than it explains a clinical outcome.",
    gap: "The human ileus program ended, leaving the rodent findings without a further readout here.",
  },
  "igf-1-lr3": {
    bridge: "The extension changes how much of the signal reaches the receptor.",
    gap: "The binding data leave the human consequences of that free signal unresolved.",
    check: "The 13-residue extension and the arginine at position three are what separate LR3 from IGF-1 on the report.",
  },
  cagrilintide: {
    bridge: "The 26-week result belongs to one drug and the 68-week result to a pair.",
    gap: "The phase 2 readout at 26 weeks leaves approval of cagrilintide alone open.",
    check: "Confirm that the identity and content figures describe the acylated amylin analog alone.",
  },
  "aod-9604": {
    bridge: "Isolating the tail of growth hormone proved easier than isolating a weight effect in people.",
    gap: "The obesity trials found no significant benefit, leaving the lot report to answer the narrower question of identity.",
    check: "Look for the added tyrosine on the fragment of growth hormone residues 176–191.",
  },
  kpv: {
    bridge: "The anti-inflammatory argument comes down to the last three residues of a longer hormone.",
    gap: "A lot can establish the identity of that fragment while its effects in humans remain unresolved.",
    check: "Look for the reference standard used to identify KPV and the tripeptide content per vial.",
  },
  epitalon: {
    bridge: "Four residues make a short entry in the ledger for a claim measured in years.",
    gap: "Independent human evidence for longevity is thin, and a lot report reaches only as far as the four residues.",
    check: "Confirm the tetrapeptide content for the lot, which may be labeled under the spelling Epithalon.",
  },
  semax: {
    bridge: "The ACTH fragment is only part of the chain under discussion.",
    gap: "The limited clinical record leaves a separate question about the material carrying the name.",
    check: "Confirm which standard the assay uses for Semax, and compare content across the tested vials.",
  },
  selank: {
    bridge: "The tuftsin ancestry is clearer than the receptor through which the proposed effect travels.",
    gap: "Independent human evidence is limited, and the lot report can settle only the identity and content of the material.",
  },
  "ara-290": {
    bridge: "The phase 2 record concerns tissue protection from a fragment of the red-cell hormone.",
    gap: "Human neuropathy studies reached phase 2 and approval remains open.",
    check: "The report should identify the eleven-residue helix-B fragment of erythropoietin.",
  },
  glutathione: {
    bridge: "The cell keeps its redox ledger with a tripeptide that can change state.",
    gap: "The chemistry is established and the lot still needs a stated form.",
    check: "Confirm which redox form the assay measures, then read the content for that form.",
  },
  "cjc-1295": {
    bridge: "The week-long signal belongs to just one of the two forms sold under the name.",
    gap: "The small human record for the DAC form leaves the identity of a no-DAC lot to its own report.",
    check: "The mass should match the form the label names, the 29-residue analog with or without DAC.",
  },
  tesamorelin: {
    bridge: "The labeled use is a daily GHRH analog aimed at visceral fat.",
    gap: "The approval names one modified chain, and a lot report is what shows whether the vial carries it.",
    check: "Look for the 44-residue analog with the hexenoyl group on Tyr1.",
  },
  sermorelin: {
    bridge: "Full growth-hormone release fits in the first 29 residues of GHRH.",
    gap: "The old approval was withdrawn, so the length of material under the name is a lot question.",
  },
  "pt-141": {
    bridge: "The labeled melanocortin is one cyclic heptapeptide.",
    gap: "Approval covers that sequence, and the lot report is where a vial is matched to it.",
  },
  "ss-31": {
    bridge: "The mitochondria-targeting peptide that reached approval is four residues long.",
    gap: "The label names elamipretide. The lot still has to show that tetrapeptide.",
    check: "Look for D-Arg, dimethyltyrosine, Lys and Phe in the identity result.",
  },
};

/** Slugs with a lot-check note — the molecules the /available status index lists. */
export const NOTED_SLUGS: readonly string[] = Object.keys(notes);

export function supplierNote(h: Pick<Hormone, "slug">): Note | undefined {
  return notes[h.slug];
}
