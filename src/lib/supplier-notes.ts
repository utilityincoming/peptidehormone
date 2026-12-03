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
    bridge: "Thirty people enter the human record without a single placebo comparison.",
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
    check: "Match the identity result to cyclic oxytocin and the measured content to the amount on the label.",
    anchor: SEQUENCE,
  },
  dsip: {
    bridge: "The name preserves a sleep effect that later studies struggled to reproduce.",
    gap: "With the receptor still unknown, the report can identify the material while the sleep question stays open.",
    check: "Read the nine-residue sequence from the opening tryptophan to the terminal glutamate.",
    anchor: LABEL,
  },
  "tb-500": {
    bridge: "The fragment and its parent share seven residues and very different bodies of evidence.",
    gap: "The repair record for the fragment still lacks controlled human evidence.",
    check: "Look for the acetylated seven-residue fragment Ac-LKKTETQ in the identity result.",
    anchor: BATCH,
  },
  "ghk-cu": {
    bridge: "Three residues name the peptide, but the name on the complex carries a fourth piece of information.",
    gap: "The skin literature leaves the copper content of any particular batch an open question.",
    check: "Check whether the report identifies copper bound to Gly-His-Lys and gives the content of that complex.",
    anchor: SEQUENCE,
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
    anchor: SEQUENCE,
  },
  kisspeptin: {
    bridge: "The pulse has one name, although more than one length of peptide can carry it.",
    gap: "The upstream signal is established and the remaining question is which form the lot contains.",
    check: "Check the reported sequence length against the stated kisspeptin form.",
    anchor: LABEL,
  },
  ipamorelin: {
    bridge: "The ghrelin receptor explains the growth hormone pulse more fully than it explains a clinical outcome.",
    gap: "The human ileus program ended, leaving the rodent findings without a further readout here.",
    check: "Compare the measured mass with the stated identity of the synthetic pentapeptide.",
    anchor: REPORT,
  },
  "igf-1-lr3": {
    bridge: "The extension changes how much of the signal reaches the receptor.",
    gap: "The binding data leave the human consequences of that free signal unresolved.",
    check: "Check for the 13-residue extension and the arginine at position three of the IGF-1 sequence.",
    anchor: SEQUENCE,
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
    check: "Read the sequence in order from lysine through proline to valine.",
    anchor: REPORT,
  },
  epitalon: {
    bridge: "Four residues make a short entry in the ledger for a claim measured in years.",
    gap: "Independent human evidence for longevity is thin, and a lot report reaches only as far as the four residues.",
    check: "Compare the sequence with Ala-Glu-Asp-Gly and read the content recorded for that lot.",
    anchor: BATCH,
  },
  semax: {
    bridge: "The ACTH fragment is only part of the chain under discussion.",
    gap: "The limited clinical record leaves a separate question about the material carrying the name.",
    check: "Look for the Pro-Gly-Pro extension on the ACTH fragment in the reported sequence.",
    anchor: SEQUENCE,
  },
  selank: {
    bridge: "The tuftsin ancestry is clearer than the receptor through which the proposed effect travels.",
    gap: "Independent human evidence is limited, and the lot report can settle only the identity and content of the material.",
    check: "Match the measured mass to the seven-residue tuftsin analog.",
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
};

// Exact headings on the first page of AminoClub’s public certificate library.
// The heading stays with the compound as individual lots turn over.
const aminoReportHeadings: Readonly<Partial<Record<string, string>>> = {
  "aod-9604": "AOD-9604",
  "ara-290": "ARA-290",
  "bpc-157": "BPC-157",
  cagrilintide: "Cagrilintide",
  retatrutide: "AMP-3 (RT)",
  semaglutide: "AMP-1 (SM)",
  tirzepatide: "AMP-2 (TR)",
};

export function supplierNote(h: Hormone) {
  const note = notes[h.slug];
  const supplier = vendorsFor(h.slug)[0];
  if (!note || !supplier || h.evidence === "Clinical") return;
  const url = new URL(productUrl(supplier, h.slug));
  const heading = supplier.key === "aminoclub" && aminoReportHeadings[h.slug];
  if (heading) {
    url.pathname = "/us/coa";
    // Hyphens are delimiters in text fragments, including inside compound names.
    url.hash = `:~:text=${encodeURIComponent(heading).replaceAll("-", "%2D")}`;
  }
  url.searchParams.set("utm_content", `supplier-${h.slug}`);
  const destination = heading
    ? `${supplier.name} · public lot reports · listed as ${heading}`
    : [supplier.name, "product page", supplier.gate].filter(Boolean).join(" · ");
  return { ...note, href: url.href, destination };
}
