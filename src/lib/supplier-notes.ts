import { productUrl, vendorsFor } from "@/lib/affiliate";
import type { Hormone } from "@/lib/hormones";

const REPORT = "See the current lot report →";
const BATCH = "Check what this batch actually is →";
const LABEL = "Read the lot before the label →";
const SEQUENCE = "See the sequence and content figures →";

interface Note {
  bridge: string;
  gap: string;
  check: string;
  anchor: string;
}

// Each entry describes the molecule on its monograph. The commercial destination
// comes from the same product map as the availability index.
const notes: Partial<Record<string, Note>> = {
  "bpc-157": {
    bridge: "The published reports come from one clinic and concern different conditions, so their outcomes cannot be pooled.",
    gap: "The controlled trial is due in 2027, and the question a lot report can settle now is identity.",
    check: "Match the lot number to the identity result for the fifteen-residue gastric fragment.",
    anchor: REPORT,
  },
  retatrutide: {
    bridge: "The three notes travel together in the trial and under a single name on the label.",
    gap: "Phase 3 has reported, but the planned US filing in the first quarter of 2027 still leaves approval open.",
    check: "Look for the mass of the 39-residue chain with its C20 tether attached.",
    anchor: BATCH,
  },
  survodutide: {
    bridge: "The trial ledger follows two receptor signals carried on a single chain.",
    gap: "The cardiovascular safety trial reported in November 2026, and the regulatory submission still lay ahead at that readout.",
    check: "Match the lot number to the identity assay for acylated survodutide and the measured content to the amount on the vial.",
    anchor: BATCH,
  },
  oxytocin: {
    bridge: "Two residues separate the uterine signal from its neighbor vasopressin.",
    gap: "The pharmacology is settled and the open question is the lot.",
    check: "Match the oxytocin identity result to the lot number and compare the measured content with the vial label.",
    anchor: REPORT,
  },
  dsip: {
    bridge: "The name preserves a sleep effect that later studies struggled to reproduce.",
    gap: "With the receptor still unknown, the report can identify the material while the sleep question stays open.",
    check: "Match the DSIP lot to the assay and compare the measured content in each vial with the label claim.",
    anchor: LABEL,
  },
  "thymosin-beta-4": {
    bridge: "Seven of the parent’s 43 residues also circulate under a name used for the whole chain.",
    gap: "The actin-binding role is settled, but the name on the vial leaves the length open.",
    check: "Check the LC-MS identity against thymosin β4, the analyte reported for lot TB5-10-006.",
    anchor: BATCH,
  },
  "ghk-cu": {
    bridge: "Three residues name the peptide, but the name on the complex carries a fourth piece of information.",
    gap: "The skin literature leaves the copper content of any particular batch an open question.",
    check: "Check whether the report identifies copper bound to Gly-His-Lys and gives the content of that complex.",
    anchor: BATCH,
  },
  semaglutide: {
    bridge: "The single note lasts a week on the strength of a change to the chain.",
    gap: "The remaining question is whether this lot carries that modification.",
    check: "Match the identity result to the 31-residue peptide with its C18 chain.",
    anchor: SEQUENCE,
  },
  tirzepatide: {
    bridge: "Two receptor signals depend on the identity of one chain.",
    gap: "The clinical record is settled enough to leave a narrower question about the vial.",
    check: "Match the measured mass to the acylated 39-residue chain and read the content for that lot.",
    anchor: REPORT,
  },
  "mots-c": {
    bridge: "The mitochondrial sequence is known more precisely than its role in human metabolism.",
    gap: "The animal exercise findings still lack a corresponding account in humans.",
    check: "Compare the identity result with the 16-residue mitochondrial peptide.",
    anchor: REPORT,
  },
  kisspeptin: {
    bridge: "The pulse has one name, although more than one length of peptide can carry it.",
    gap: "The upstream signal is established and the remaining question is which form the lot contains.",
    check: "The library lists kisspeptin-10, so check whether the assay itself identifies the ten-residue form.",
    anchor: LABEL,
  },
  ipamorelin: {
    bridge: "The ghrelin receptor explains the growth hormone pulse more fully than it explains a clinical outcome.",
    gap: "The human ileus program ended, leaving the rodent findings without a further readout here.",
    check: "Read the ipamorelin identity result alongside the measured content for each vial in the lot.",
    anchor: REPORT,
  },
  "igf-1-lr3": {
    bridge: "The extension changes how much of the signal reaches the receptor.",
    gap: "The binding data leave the human consequences of that free signal unresolved.",
    check: "Check for the 13-residue extension and the arginine at position three of the IGF-1 sequence.",
    anchor: LABEL,
  },
  cagrilintide: {
    bridge: "The 26-week result belongs to one drug and the 68-week result to a pair.",
    gap: "The phase 2 readout at 26 weeks leaves approval of cagrilintide alone open.",
    check: "Look for the acylated amylin analog alone in the identity and content figures.",
    anchor: BATCH,
  },
  "aod-9604": {
    bridge: "Isolating the tail of growth hormone proved easier than isolating a weight effect in people.",
    gap: "The obesity trials found no significant benefit, leaving the lot report to answer the narrower question of identity.",
    check: "Check for the added tyrosine on the fragment corresponding to growth hormone residues 176–191.",
    anchor: SEQUENCE,
  },
  kpv: {
    bridge: "The anti-inflammatory argument comes down to the last three residues of a longer hormone.",
    gap: "A lot can establish the identity of that fragment while its effects in humans remain unresolved.",
    check: "Check which reference standard the assay uses to identify KPV and how much tripeptide it reports per vial.",
    anchor: REPORT,
  },
  epitalon: {
    bridge: "Four residues make a short entry in the ledger for a claim measured in years.",
    gap: "Independent human evidence for longevity is thin, and a lot report reaches only as far as the four residues.",
    check: "Match the lot under the supplier’s spelling, Epithalon, to the measured tetrapeptide content.",
    anchor: BATCH,
  },
  semax: {
    bridge: "The ACTH fragment is only part of the chain under discussion.",
    gap: "The limited clinical record leaves a separate question about the material carrying the name.",
    check: "Check which standard the assay uses for Semax and compare the content figures across the tested vials.",
    anchor: BATCH,
  },
  selank: {
    bridge: "The tuftsin ancestry is clearer than the receptor through which the proposed effect travels.",
    gap: "Independent human evidence is limited, and the lot report can settle only the identity and content of the material.",
    check: "Check the lot number against the Selank assay and read the content measured in each vial.",
    anchor: REPORT,
  },
  "ara-290": {
    bridge: "The phase 2 record concerns tissue protection from a fragment of the red-cell hormone.",
    gap: "Human neuropathy studies reached phase 2 and approval remains open.",
    check: "Match the identity result to the eleven-residue helix-B fragment of erythropoietin.",
    anchor: LABEL,
  },
  glutathione: {
    bridge: "The cell keeps its redox ledger with a tripeptide that can change state.",
    gap: "The chemistry is established and the lot still needs a stated form.",
    check: "Check which redox form the assay measures and read the content for that form.",
    anchor: BATCH,
  },
  "cjc-1295": {
    bridge: "The week-long signal belongs to just one of the two forms sold under the name.",
    gap: "The small human record for the DAC form leaves the identity of a no-DAC lot to its own report.",
    check: "Check the mass against the stated no-DAC form of the 29-residue analog.",
    anchor: LABEL,
  },
  tesamorelin: {
    bridge: "The labeled use is a daily GHRH analog aimed at visceral fat.",
    gap: "The approval names one modified chain, and a lot report is what shows whether the vial carries it.",
    check: "Match the identity result to the 44-residue analog with the hexenoyl group on Tyr1.",
    anchor: LABEL,
  },
  sermorelin: {
    bridge: "Full growth-hormone release fits in the first 29 residues of GHRH.",
    gap: "The old approval was withdrawn, so the length of material under the name is a lot question.",
    check: "Check the assay against the 29-residue GHRH fragment.",
    anchor: REPORT,
  },
  "pt-141": {
    bridge: "The labeled melanocortin is one cyclic heptapeptide.",
    gap: "Approval covers that sequence, and the lot report is where a vial is matched to it.",
    check: "Match the identity result to cyclic bremelanotide.",
    anchor: BATCH,
  },
  "ss-31": {
    bridge: "The mitochondria-targeting peptide that reached approval is four residues long.",
    gap: "The label names elamipretide. The lot still has to show that tetrapeptide.",
    check: "Match the identity result to D-Arg, dimethyltyrosine, Lys, and Phe.",
    anchor: REPORT,
  },
};

// Exact headings on the first page of AminoClub’s public certificate library.
// The heading stays with the compound as individual lots turn over.
export const aminoReportHeadings: Readonly<Partial<Record<string, string>>> = {
  "aod-9604": "AOD-9604",
  "ara-290": "ARA-290",
  "bpc-157": "BPC-157",
  cagrilintide: "Cagrilintide",
  retatrutide: "AMP-3 (RT)",
  semaglutide: "AMP-1 (SM)",
  tirzepatide: "AMP-2 (TR)",
};

// These exact card headings are available through the library’s compound search.
export const aminoReportSearchTerms: Readonly<Partial<Record<string, string>>> = {
  dsip: "DSIP",
  epitalon: "Epithalon",
  "ghk-cu": "GHK-Cu",
  glutathione: "Glutathione",
  "igf-1-lr3": "IGF-1 LR3",
  ipamorelin: "Ipamorelin",
  "pt-141": "PT-141",
  sermorelin: "Sermorelin",
  tesamorelin: "Tesamorelin",
  kisspeptin: "Kisspeptin-10",
  kpv: "KPV",
  "mots-c": "MOTS-C",
  selank: "Selank",
  semax: "Semax",
};

// These anchors identify product rows, which include the current and historical lots.
export const peptiraReports: Readonly<Partial<Record<string, { id: string; title: string }>>> = {
  "cjc-1295": { id: "coa-121486", title: "CJC-1295 (NoDAC) Vial · 10 mg" },
  oxytocin: { id: "coa-121594", title: "Oxytocin Vial · 2 mg" },
  survodutide: { id: "coa-121454", title: "Survo Vial · 10 mg" },
  "ss-31": { id: "coa-121631", title: "SS-31 Vial · 10 mg" },
  "thymosin-beta-4": { id: "coa-121659", title: "TB-500 Vial · 10 mg" },
};

export function supplierNote(h: Hormone) {
  const note = notes[h.slug];
  const supplier = vendorsFor(h.slug)[0];
  if (!note || !supplier) return;
  const url = new URL(productUrl(supplier, h.slug));
  let destination = [supplier.name, "product page", supplier.gate].filter(Boolean).join(" · ");
  if (supplier.key === "aminoclub") {
    const heading = aminoReportHeadings[h.slug];
    const searchTerm = aminoReportSearchTerms[h.slug];
    if (heading || searchTerm) {
      url.pathname = "/us/coa";
      const instruction = heading ? `listed as ${heading}` : `search for ${searchTerm}`;
      destination = `${supplier.name} · public lot reports · ${instruction}`;
    }
    if (heading) {
      // Hyphens are delimiters in text fragments, including inside compound names.
      url.hash = `:~:text=${encodeURIComponent(heading).replaceAll("-", "%2D")}`;
    }
  }
  if (supplier.key === "peptira") {
    const report = peptiraReports[h.slug];
    if (report) {
      url.pathname = "/coa-library";
      url.hash = report.id;
      destination = `${supplier.name} · public lot reports · listed as ${report.title}`;
    }
  }
  url.searchParams.set("utm_content", `supplier-${h.slug}`);
  return { ...note, href: url.href, destination };
}
