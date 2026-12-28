// Curated one-letter sequences for the sequence viewer.
// Source of truth is a public record named on each entry (UniProt accession or
// a prescribing-information description). Do not invent residues. A molecule
// with no entry simply renders no viewer.
//
// Indexes in `marks.at` are 1-based positions in `residues`. A pair is a
// bridge between two positions. Non-coded residues use X and a modification mark.

export type SequenceMarkKind = "disulfide" | "acylation" | "terminus" | "modification";

export interface SequenceMark {
  /** Chain id when the peptide is drawn as more than one chain. */
  chain?: string;
  /** 1-based index, or a pair of indexes on the same chain. */
  at: number | [number, number];
  /** Other end of a bridge that crosses chains. `at` is then a single index. */
  to?: { chain: string; at: number };
  kind: SequenceMarkKind;
  label: string;
  detail: string;
}

export interface SequenceChain {
  id: string;
  name: string;
  residues: string;
}

export interface PeptideSequence {
  slug: string;
  /** Which molecular form this string is. */
  form: string;
  /** Single-chain one-letter string. Omit when `chains` is set. */
  residues?: string;
  /** Two-chain hormones (insulin). Each chain is its own strip. */
  chains?: SequenceChain[];
  /** Where the string was taken from. */
  source: string;
  sourceUrl?: string;
  marks: SequenceMark[];
}

function termini(length: number, cNote: string): SequenceMark[] {
  return [
    { at: 1, kind: "terminus", label: "N-terminus", detail: "Start of the form drawn here." },
    { at: length, kind: "terminus", label: "C-terminus", detail: cNote },
  ];
}

export const SEQUENCES: PeptideSequence[] = [
  {
    slug: "glp-1",
    form: "GLP-1(7–36) amide",
    residues: "HAEGTFTSDVSSYLEGQAAKEFIAWLVKGR",
    source: "UniProt P01275, processed GLP-1(7–36) amide",
    marks: [
      ...termini(30, "C-terminal arginine amide in the 7–36 form."),
      { at: 2, kind: "modification", label: "Ala8", detail: "DPP-4 cuts after this alanine. Analogs often replace it." },
    ],
  },
  {
    slug: "semaglutide",
    form: "Backbone with Aib8 and Lys26 acylation",
    residues: "HXEGTFTSDVSSYLEGQAAKEFIAWLVRGRG",
    source: "US prescribing information: GLP-1(7–37) with Aib at position 8 and a C18 diacid on Lys26",
    marks: [
      ...termini(31, "C-terminal glycine of the 7–37 scaffold."),
      { at: 2, kind: "modification", label: "Aib8", detail: "X is aminoisobutyric acid, which blocks DPP-4 cleavage." },
      { at: 20, kind: "acylation", label: "Lys26", detail: "A C18 fatty diacid is attached here so the peptide binds albumin." },
    ],
  },
  {
    slug: "glucagon",
    form: "Glucagon (29 aa)",
    residues: "HSQGTFTSDYSKYLDSRRAQDFVQWLMNT",
    source: "UniProt P01275, glucagon peptide",
    marks: termini(29, "Unmodified C-terminus."),
  },
  {
    slug: "gip",
    form: "GIP (42 aa)",
    residues: "YAEGTFISDYSIAMDKIHQQDFVNWLLAQKGKKNDWKHNITQ",
    source: "UniProt P09681, mature GIP",
    marks: [
      ...termini(42, "Unmodified C-terminus."),
      { at: 2, kind: "modification", label: "Ala2", detail: "DPP-4 also cuts GIP after this alanine." },
    ],
  },
  {
    slug: "amylin",
    form: "Human amylin (37 aa)",
    residues: "KCNTATCATQRLANFLVHSSNNFGAILSSTNVGSNTY",
    source: "UniProt P10997",
    marks: [
      ...termini(37, "C-terminal tyrosine amide."),
      { at: [2, 7], kind: "disulfide", label: "Cys2–Cys7", detail: "The N-terminal disulfide that stabilizes the ring." },
    ],
  },
  {
    slug: "oxytocin",
    form: "Oxytocin",
    residues: "CYIQNCPLG",
    source: "UniProt P01178, mature oxytocin (precursor residues 20–28)",
    sourceUrl: "https://www.uniprot.org/uniprotkb/P01178/entry#ptm_processing",
    marks: [
      ...termini(9, "C-terminal glycine amide."),
      { at: [1, 6], kind: "disulfide", label: "Cys1–Cys6", detail: "The ring disulfide shared with vasopressin." },
    ],
  },
  {
    slug: "vasopressin",
    form: "Arginine vasopressin",
    residues: "CYFQNCPRG",
    source: "UniProt P01185",
    marks: [
      ...termini(9, "C-terminal glycine amide."),
      { at: [1, 6], kind: "disulfide", label: "Cys1–Cys6", detail: "Same ring as oxytocin; residues 3 and 8 differ." },
      { at: 3, kind: "modification", label: "Phe3", detail: "Phenylalanine here, isoleucine in oxytocin." },
      { at: 8, kind: "modification", label: "Arg8", detail: "Arginine here, leucine in oxytocin." },
    ],
  },
  {
    slug: "somatostatin",
    form: "Somatostatin-14",
    residues: "AGCKNFFWKTFTSC",
    source: "UniProt P61278, somatostatin-14",
    marks: [
      ...termini(14, "Cyclic C-terminus."),
      { at: [3, 14], kind: "disulfide", label: "Cys3–Cys14", detail: "The disulfide closes a 12-residue ring. Ala1 and Gly2 lie outside it." },
    ],
  },
  {
    slug: "liraglutide",
    form: "GLP-1(7–37) with Arg34 and a C16 chain on Lys26",
    residues: "HAEGTFTSDVSSYLEGQAAKEFIAWLVRGRG",
    source: "Victoza prescribing information: Lys34→Arg, palmitoyl-γ-Glu on Lys26",
    marks: [
      ...termini(31, "C-terminal glycine of the 7–37 scaffold."),
      { at: 20, kind: "acylation", label: "Lys26", detail: "A C16 fatty acid is attached through glutamic acid so the peptide binds albumin." },
      { at: 28, kind: "modification", label: "Arg34", detail: "Arginine replaces the native lysine so only Lys26 carries the fatty acid." },
    ],
  },
  {
    slug: "tirzepatide",
    form: "39-residue GIP/GLP-1 backbone",
    residues: "YXEGTFTSDYSIXLDKIAQKAFVQWLIAGGPSSGAPPPS",
    source: "Mounjaro prescribing information: Aib at positions 2 and 13, C20 diacid on Lys20",
    marks: [
      ...termini(39, "C-terminal serine."),
      { at: 2, kind: "modification", label: "Aib2", detail: "X is aminoisobutyric acid." },
      { at: 13, kind: "modification", label: "Aib13", detail: "X is a second aminoisobutyric acid." },
      { at: 20, kind: "acylation", label: "Lys20", detail: "A C20 fatty diacid is attached here." },
    ],
  },
  {
    slug: "retatrutide",
    form: "39-residue tri-agonist backbone",
    residues: "YXQGTFTSDYSIXLDKKAQXAFIEYLLEGGPSSGAPPPS",
    source: "USAN statement (2022): Aib at 2 and 20, α-methylleucine at 13, C20 diacid on Lys17, Ser39 amide",
    marks: [
      ...termini(39, "C-terminal serine amide."),
      { at: 2, kind: "modification", label: "Aib2", detail: "X is aminoisobutyric acid." },
      { at: 13, kind: "modification", label: "αMeLeu13", detail: "X is α-methyl-L-leucine." },
      { at: 17, kind: "acylation", label: "Lys17", detail: "A C20 fatty diacid is attached through one AEEA and γ-glutamate." },
      { at: 20, kind: "modification", label: "Aib20", detail: "X is aminoisobutyric acid." },
    ],
  },
  {
    slug: "insulin",
    form: "Human insulin, A and B chains",
    chains: [
      { id: "A", name: "A chain", residues: "GIVEQCCTSICSLYQLENYCN" },
      { id: "B", name: "B chain", residues: "FVNQHLCGSHLVEALYLVCGERGFFYTPKT" },
    ],
    source: "UniProt P01308, mature A chain (precursor residues 90–110) and B chain (25–54)",
    sourceUrl: "https://www.uniprot.org/uniprotkb/P01308/entry#ptm_processing",
    marks: [
      { chain: "A", at: 1, kind: "terminus", label: "A1", detail: "N-terminus of the A chain." },
      { chain: "A", at: 21, kind: "terminus", label: "A21", detail: "C-terminus of the A chain." },
      { chain: "B", at: 1, kind: "terminus", label: "B1", detail: "N-terminus of the B chain." },
      { chain: "B", at: 30, kind: "terminus", label: "B30", detail: "C-terminus of the B chain." },
      { chain: "A", at: [6, 11], kind: "disulfide", label: "A6–A11", detail: "Disulfide inside the A chain." },
      { chain: "A", at: 7, to: { chain: "B", at: 7 }, kind: "disulfide", label: "A7–B7", detail: "Disulfide linking the chains." },
      { chain: "A", at: 20, to: { chain: "B", at: 19 }, kind: "disulfide", label: "A20–B19", detail: "Disulfide linking the chains." },
    ],
  },
  {
    slug: "ghrh",
    form: "GHRH(1–44)",
    residues: "YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL",
    source: "UniProt P01286",
    marks: termini(44, "C-terminal leucine amide in the mature hormone."),
  },
  {
    slug: "sermorelin",
    form: "GHRH(1–29) amide",
    residues: "YADAIFTNSYRKVLGQLSARKLLQDIMSR",
    source: "The 1–29 fragment of UniProt P01286, the form formerly approved as sermorelin",
    marks: termini(29, "C-terminal arginine amide."),
  },
  {
    slug: "tesamorelin",
    form: "GHRH(1–44) with an N-terminal hexenoyl group",
    residues: "YADAIFTNSYRKVLGQLSARKLLQDIMSRQQGESNQERGARARL",
    source: "Egrifta prescribing information: trans-3-hexenoyl on Tyr1 of human GHRH(1–44)",
    marks: [
      ...termini(44, "C-terminal leucine amide."),
      { at: 1, kind: "acylation", label: "Tyr1", detail: "A trans-3-hexenoyl group is attached to the N-terminus." },
    ],
  },
  {
    slug: "cjc-1295",
    form: "CJC-1295 with DAC (30 residues)",
    residues: "YADAIFTQSYRKVLAQLSARKLLQDILSRK",
    source: "Jetté et al. (2005) and PubChem CID 91971820. The four substitutions are relative to GHRH(1–29).",
    marks: [
      ...termini(30, "C-terminal lysine amide."),
      { at: 30, kind: "modification", label: "DAC on Lys30", detail: "The added lysine carries the maleimidopropionyl group that binds albumin. The 29-residue analog ends at Arg29." },
      { at: 2, kind: "modification", label: "D-Ala2", detail: "D-alanine replaces L-alanine. The letter is still A." },
      { at: 8, kind: "modification", label: "Gln8", detail: "Glutamine replaces asparagine." },
      { at: 15, kind: "modification", label: "Ala15", detail: "Alanine replaces glycine." },
      { at: 27, kind: "modification", label: "Leu27", detail: "Leucine replaces methionine." },
    ],
  },
  {
    slug: "ghrelin",
    form: "Ghrelin (28 aa), octanoylated",
    residues: "GSSFLSPEHQRVQQRKESKKPPAKLQPR",
    source: "UniProt Q9UBU3, mature ghrelin",
    marks: [
      ...termini(28, "C-terminal arginine."),
      { at: 3, kind: "acylation", label: "Ser3", detail: "An n-octanoyl group on this serine is required for GHS-R activity." },
    ],
  },
  {
    slug: "ipamorelin",
    form: "Pentapeptide secretagogue",
    residues: "XHXXK",
    source: "Raun et al. 1998: Aib-His-D-2-Nal-D-Phe-Lys amide",
    marks: [
      ...termini(5, "C-terminal lysine amide."),
      { at: 1, kind: "modification", label: "Aib1", detail: "X is aminoisobutyric acid." },
      { at: 3, kind: "modification", label: "D-2-Nal3", detail: "X is D-2-naphthylalanine." },
      { at: 4, kind: "modification", label: "D-Phe4", detail: "X stands in for D-phenylalanine, not the L amino acid." },
    ],
  },
  {
    slug: "gnrh",
    form: "Gonadoliberin / GnRH-I decapeptide",
    residues: "QHWSYGLRPG",
    source: "UniProt P01148, Gonadoliberin-1 (residues 24–33)",
    marks: [
      ...termini(10, "C-terminal glycine amide (Gly10)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "N-terminal glutamine cyclized to pyroglutamate — blocks aminopeptidases." },
    ],
  },
  {
    slug: "trh",
    form: "TRH (pGlu-His-Pro amide)",
    residues: "QHP",
    source: "UniProt P20396, thyrotropin-releasing hormone (residues 84–86)",
    marks: [
      ...termini(3, "C-terminal proline amide (Pro3)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "N-terminal glutamine cyclized to pyroglutamate — the defining TRH modification." },
    ],
  },
  {
    slug: "secretin",
    form: "Secretin",
    residues: "HSDGTFTSELSRLREGARLQRLLQGLV",
    source: "UniProt P09683, secretin (residues 28–54)",
    marks: [
      ...termini(27, "C-terminal valine amide (Val27)."),
    ],
  },
  {
    slug: "motilin",
    form: "Motilin",
    residues: "FVPIFTYGELQRMQEKERNKGQ",
    source: "UniProt P12872, motilin (residues 26–47)",
    marks: [
      ...termini(22, "Unmodified C-terminus (Gln22)."),
    ],
  },
  {
    slug: "cnp",
    form: "CNP-22",
    residues: "GLSKGCFGLKLDRIGSMSGLGC",
    source: "UniProt P23582, CNP-22 (residues 105–126)",
    marks: [
      ...termini(22, "Cyclic C-terminus closed by the ring disulfide."),
      { at: [6, 22], kind: "disulfide", label: "Cys6–Cys22", detail: "The 17-residue ring shared across the natriuretic peptide family." },
    ],
  },
  {
    slug: "calcitonin",
    form: "Calcitonin",
    residues: "CGNLSTCMLGTYTQDFNKFHTFPQTAIGVGAP",
    source: "UniProt P01258, calcitonin (residues 85–116)",
    marks: [
      ...termini(32, "C-terminal proline amide (Pro32)."),
      { at: [1, 7], kind: "disulfide", label: "Cys1–Cys7", detail: "N-terminal ring required for receptor activity." },
    ],
  },
  {
    slug: "anp",
    form: "ANP-28",
    residues: "SLRRSSCFGGRMDRIGAQSGLGCNSFRY",
    source: "UniProt P01160, atrial natriuretic peptide (residues 124–151)",
    marks: [
      ...termini(28, "Unmodified C-terminal tyrosine (Tyr28)."),
      { at: [7, 23], kind: "disulfide", label: "Cys7–Cys23", detail: "The 17-residue ring that defines the natriuretic peptide family." },
    ],
  },
  {
    slug: "bnp",
    form: "BNP-32",
    residues: "SPKMVQGSGCFGRKMDRISSSSGLGCKVLRRH",
    source: "UniProt P16860, brain natriuretic peptide 32 (residues 103–134)",
    marks: [
      ...termini(32, "Unmodified C-terminus (His32)."),
      { at: [10, 26], kind: "disulfide", label: "Cys10–Cys26", detail: "The shared natriuretic-peptide ring, here within a longer chain." },
    ],
  },
  {
    slug: "alpha-msh",
    form: "α-MSH",
    residues: "SYSMEHFRWGKPV",
    source: "UniProt P01189, melanocyte-stimulating hormone alpha (residues 138–150)",
    marks: [
      ...termini(13, "C-terminal valine amide (Val13)."),
      { at: 1, kind: "modification", label: "N-acetyl-Ser1", detail: "N-terminal serine is acetylated — a hallmark of the mature α-MSH peptide." },
      { at: 6, kind: "modification", label: "His6-Phe-Arg-Trp9", detail: "The His-Phe-Arg-Trp message motif every melanocortin shares." },
    ],
  },
  {
    slug: "acth",
    form: "ACTH (1–39)",
    residues: "SYSMEHFRWGKPVGKKRRPVKVYPNGAEDESAEAFPLEF",
    source: "UniProt P01189, corticotropin (residues 138–176)",
    marks: [
      ...termini(39, "Unmodified C-terminus (Phe39)."),
      { at: 6, kind: "modification", label: "His6-Phe-Arg-Trp9", detail: "The melanocortin message motif; residues 1–13 are the α-MSH sequence." },
    ],
  },
  {
    slug: "kisspeptin",
    form: "Kisspeptin-10 (KISS1 112–121)",
    residues: "YNWNSFGLRF",
    source: "UniProt Q15726, kisspeptin-10 — the C-terminal receptor-active decapeptide",
    marks: [
      ...termini(10, "C-terminal phenylalanine amide (Phe10) — required for receptor activity."),
    ],
  },
  {
    slug: "apelin",
    form: "[Pyr1]apelin-13",
    residues: "QRPRLSHKGPMPF",
    source: "UniProt Q9ULZ1, apelin-13 (residues 65–77)",
    marks: [
      ...termini(13, "Unmodified C-terminal phenylalanine (Phe13)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "The dominant circulating form carries an N-terminal pyroglutamate ([Pyr1]apelin-13)." },
    ],
  },
  {
    slug: "elabela",
    form: "ELABELA / Toddler (ELA-32)",
    residues: "QRPVNLTMRRKLRKHNCLQRRCMPLHSRVPFP",
    source: "UniProt P0DMC3, apelin-receptor early endogenous ligand (residues 23–54)",
    marks: [
      ...termini(32, "Unmodified C-terminus (Pro32)."),
    ],
  },
  {
    slug: "pyy",
    form: "PYY(3–36)",
    residues: "IKPEAPREDASPEELNRYYASLRHYLNLVTRQRY",
    source: "UniProt P10082, peptide YY(3–36) — the DPP-4-truncated active form",
    marks: [
      ...termini(34, "C-terminal tyrosine amide (Tyr36 in full-length PYY, position 34 of this chain)."),
    ],
  },
  {
    slug: "thymosin-beta-4",
    form: "Thymosin β4",
    residues: "SDKPDMAEIEKFDKSKLKKTETQEKNPLPSKETIEQEKQAGES",
    source: "UniProt P62328, thymosin beta-4 (chain, residues 2–44)",
    marks: [
      ...termini(43, "Unmodified C-terminus (Ser43)."),
      { at: 1, kind: "modification", label: "N-acetyl-Ser1", detail: "N-terminal serine is acetylated after the initiator methionine is removed." },
      { at: 17, kind: "modification", label: "LKKTETQ (17–23)", detail: "Analysts identified the N-acetylated form of this stretch in a TB-500 sample." },
    ],
  },
  {
    slug: "exenatide",
    form: "Exenatide (exendin-4)",
    residues: "HGEGTFTSDLSKQMEEEAVRLFIEWLKNGGPSSGAPPPS",
    source: "UniProt P26349, exendin-4 (residues 48–86)",
    marks: [
      ...termini(39, "C-terminal serine amide (Ser39)."),
      { at: 2, kind: "modification", label: "Gly2", detail: "Glycine at position 2 (GLP-1 has alanine) resists DPP-4 — the basis of exendin-4's durability." },
    ],
  },
  {
    slug: "pramlintide",
    form: "Pramlintide",
    residues: "KCNTATCATQRLANFLVHSSNNFGPILPPTNVGSNTY",
    source: "PubChem CID 70691388; human amylin with Pro at 25, 28, 29",
    marks: [
      ...termini(37, "C-terminal tyrosine amide (Tyr37)."),
      { at: [2, 7], kind: "disulfide", label: "Cys2–Cys7", detail: "N-terminal ring inherited from amylin." },
      { at: 25, kind: "modification", label: "Pro25", detail: "One of three prolines (25, 28, 29) that block the aggregation native amylin undergoes." },
      { at: 28, kind: "modification", label: "Pro28", detail: "Proline replaces the native serine." },
      { at: 29, kind: "modification", label: "Pro29", detail: "Proline replaces the native serine." },
    ],
  },
  {
    slug: "bpc-157",
    form: "BPC-157 (pentadecapeptide)",
    residues: "GEPPPGKPADDAGLV",
    source: "PubChem CID 9941957 (formula C62H98N16O22); a partial sequence of gastric protein BPC",
    marks: [
      ...termini(15, "Unmodified C-terminus (Val15)."),
    ],
  },
  {
    slug: "tb-500",
    form: "TB-500 (Ac-LKKTETQ)",
    residues: "LKKTETQ",
    source: "FDA 2026 evaluation: Ac-LKKTETQ, thymosin β4 residues 17–23",
    marks: [
      ...termini(7, "Unmodified C-terminus (Gln7)."),
      { at: 1, kind: "modification", label: "N-acetyl-Leu1", detail: "N-terminal acetylation is what distinguishes TB-500 from the bare LKKTETQ fragment." },
    ],
  },
  {
    slug: "semax",
    form: "Semax (MEHFPGP)",
    residues: "MEHFPGP",
    source: "PubChem CID 122178; synthetic heptapeptide",
    marks: [
      ...termini(7, "Unmodified C-terminus (Pro7)."),
      { at: 1, kind: "modification", label: "MEHF (1–4)", detail: "Residues 1–4 are the ACTH(4–7) fragment; the Pro-Gly-Pro tail is added for stability." },
    ],
  },
  {
    slug: "dsip",
    form: "DSIP (nonapeptide)",
    residues: "WAGGDASGE",
    source: "PubChem CID 68816; delta sleep-inducing peptide",
    marks: [
      ...termini(9, "Unmodified C-terminus (Glu9)."),
    ],
  },
  {
    slug: "epitalon",
    form: "Epitalon (Ala-Glu-Asp-Gly)",
    residues: "AEDG",
    source: "ChEBI:230091; synthetic tetrapeptide",
    marks: [
      ...termini(4, "Unmodified C-terminus (Gly4)."),
    ],
  },
  {
    slug: "kpv",
    form: "KPV — α-MSH(11–13)",
    residues: "KPV",
    source: "ChEBI:160254; the C-terminal tripeptide of α-MSH",
    marks: [
      ...termini(3, "Unmodified C-terminus (Val3)."),
    ],
  },
  {
    slug: "ghk-cu",
    form: "GHK-Cu (Gly-His-Lys · Cu²⁺)",
    residues: "GHK",
    source: "DrugBank DB14683; copper-binding tripeptide",
    marks: [
      ...termini(3, "Unmodified C-terminus (Lys3)."),
      { at: 2, kind: "modification", label: "His2 · Cu²⁺", detail: "The histidine imidazole anchors the coordinated copper(II) ion." },
    ],
  },
  {
    slug: "growth-hormone",
    form: "Growth hormone (somatropin, 191 aa)",
    residues: "FPTIPLSRLFDNAMLRAHRLHQLAFDTYQEFEEAYIPKEQKYSFLQNPQTSLCFSESIPTPSNREETQQKSNLELLRISLLLIQSWLEPVQFLRSVFANSLVYGASDSNVYDLLKDLEEGIQTLMGRLEDGSPRTGQIFKQTYSKFDTNSHNDDALLKNYGLLYCFRKDMDKVETFLRIVQCRSVEGSCGF",
    source: "UniProt P01241, somatotropin (chain, residues 27–217)",
    marks: [
      ...termini(191, "Unmodified C-terminus (Phe191)."),
      { at: [53, 165], kind: "disulfide", label: "Cys53–Cys165", detail: "The large loop closing the four-helix bundle." },
      { at: [182, 189], kind: "disulfide", label: "Cys182–Cys189", detail: "The small C-terminal loop." },
    ],
  },
  {
    slug: "igf-1",
    form: "IGF-1 (70 aa)",
    residues: "GPETLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA",
    source: "UniProt P05019, insulin-like growth factor 1 (chain, residues 49–118)",
    marks: [
      ...termini(70, "Unmodified C-terminus (Ala70)."),
      { at: [6, 48], kind: "disulfide", label: "Cys6–Cys48", detail: "One of three disulfides holding the insulin-like fold." },
      { at: [18, 61], kind: "disulfide", label: "Cys18–Cys61", detail: "The interchain-equivalent bridge of the insulin fold." },
      { at: [47, 52], kind: "disulfide", label: "Cys47–Cys52", detail: "The intrachain A-domain bridge." },
    ],
  },
  {
    slug: "igf-2",
    form: "IGF-2 (67 aa)",
    residues: "AYRPSETLCGGELVDTLQFVCGDRGFYFSRPASRVSRRSRGIVEECCFRSCDLALLETYCATPAKSE",
    source: "UniProt P01344, insulin-like growth factor 2 (chain, residues 25–91)",
    marks: [
      ...termini(67, "Unmodified C-terminus (Glu67)."),
      { at: [9, 47], kind: "disulfide", label: "Cys9–Cys47", detail: "One of three disulfides of the insulin-like fold." },
      { at: [21, 60], kind: "disulfide", label: "Cys21–Cys60", detail: "The interchain-equivalent bridge of the insulin fold." },
      { at: [46, 51], kind: "disulfide", label: "Cys46–Cys51", detail: "The intrachain A-domain bridge." },
    ],
  },
  {
    slug: "pth",
    form: "PTH(1–84)",
    residues: "SVSEIQLMHNLGKHLNSMERVEWLRKKLQDVHNFVALGAPLAPRDAGSQRPRKKEDNVLVESHEKSLGEADKADVNVLTKAKSQ",
    source: "UniProt P01270, parathyroid hormone (chain, residues 32–115)",
    marks: [
      ...termini(84, "Unmodified C-terminus (Gln84)."),
      { at: 1, kind: "modification", label: "PTH(1–34)", detail: "The N-terminal 34 residues carry the full receptor-activating potency — the teriparatide fragment." },
    ],
  },
  {
    slug: "leptin",
    form: "Leptin (146 aa)",
    residues: "VPIQKVQDDTKTLIKTIVTRINDISHTQSVSSKQKVTGLDFIPGLHPILTLSKMDQTLAVYQQILTSMPSRNVIQISNDLENLRDLLHVLAFSKSCHLPWASGLETLDSLGGVLEASGYSTEVVALSRLQGSLQDMLWQLDLSPGC",
    source: "UniProt P41159, leptin (chain, residues 22–167)",
    marks: [
      ...termini(146, "Cys146 closes the single disulfide."),
      { at: [96, 146], kind: "disulfide", label: "Cys96–Cys146", detail: "The single disulfide required for the four-helix cytokine fold and receptor binding." },
    ],
  },
  {
    slug: "lh",
    form: "Luteinizing hormone (α/β heterodimer)",
    chains: [
      { id: "A", name: "α subunit (CGA — shared with FSH, hCG, TSH)", residues: "APDVQDCPECTLQENPFFSQPGAPILQCMGCCFSRAYPTPLRSKKTMLVQKNVTSESTCCVAKSYNRVTVMGGFKVENHTACHCSTCYYHKS" },
      { id: "B", name: "β subunit (LHB — confers LH identity)", residues: "SREPLRPWCHPINAILAVEKEGCPVCITVNTTICAGYCPTMMRVLQAVLPPLPQVVCTYRDVRFESIRLPGCPRGVDPVVSFPVALSCRCGPCRRSTSDCGGPKDHPLTCDHPQLSGLLFL" },
    ],
    source: "UniProt P01215 (α, CGA) + P01229 (β, LHB), mature chains",
    marks: [
      { chain: "A", at: 52, kind: "modification", label: "N-glyc Asn52", detail: "N-linked glycan on the shared α chain." },
      { chain: "A", at: 78, kind: "modification", label: "N-glyc Asn78", detail: "The second α-chain N-glycan." },
      { chain: "B", at: 30, kind: "modification", label: "N-glyc Asn30", detail: "The single N-glycan on the LH β chain." },
      { chain: "A", at: [7, 31], kind: "disulfide", label: "α cystine knot", detail: "One of five disulfides; the α chain is held in a cystine knot." },
      { chain: "B", at: [9, 57], kind: "disulfide", label: "β cystine knot", detail: "One of six disulfides; the β chain carries its own cystine knot." },
    ],
  },
  {
    slug: "fsh",
    form: "Follicle-stimulating hormone (α/β heterodimer)",
    chains: [
      { id: "A", name: "α subunit (CGA — shared with LH, hCG, TSH)", residues: "APDVQDCPECTLQENPFFSQPGAPILQCMGCCFSRAYPTPLRSKKTMLVQKNVTSESTCCVAKSYNRVTVMGGFKVENHTACHCSTCYYHKS" },
      { id: "B", name: "β subunit (FSHB — confers FSH identity)", residues: "NSCELTNITIAIEKEECRFCISINTTWCAGYCYTRDLVYKDPARPKIQKTCTFKELVYETVRVPGCAHHADSLYTYPVATQCHCGKCDSDSTDCTVRGLGPSYCSFGEMKE" },
    ],
    source: "UniProt P01215 (α, CGA) + P01225 (β, FSHB), mature chains",
    marks: [
      { chain: "A", at: 52, kind: "modification", label: "N-glyc Asn52", detail: "N-linked glycan on the shared α chain." },
      { chain: "A", at: 78, kind: "modification", label: "N-glyc Asn78", detail: "The second α-chain N-glycan." },
      { chain: "B", at: 7, kind: "modification", label: "N-glyc Asn7", detail: "One of two N-glycans on the FSH β chain." },
      { chain: "B", at: 24, kind: "modification", label: "N-glyc Asn24", detail: "The second FSH β-chain N-glycan." },
      { chain: "A", at: [7, 31], kind: "disulfide", label: "α cystine knot", detail: "One of five disulfides; the α chain is held in a cystine knot." },
      { chain: "B", at: [3, 51], kind: "disulfide", label: "β cystine knot", detail: "One of six disulfides; the β chain carries its own cystine knot." },
    ],
  },
  {
    slug: "hcg",
    form: "Human chorionic gonadotropin (α/β heterodimer)",
    chains: [
      { id: "A", name: "α subunit (CGA — shared with LH, FSH, TSH)", residues: "APDVQDCPECTLQENPFFSQPGAPILQCMGCCFSRAYPTPLRSKKTMLVQKNVTSESTCCVAKSYNRVTVMGGFKVENHTACHCSTCYYHKS" },
      { id: "B", name: "β subunit (CGB — adds the glycosylated C-terminal tail)", residues: "SKEPLRPRCRPINATLAVEKEGCPVCITVNTTICAGYCPTMTRVLQGVLPALPQVVCNYRDVRFESIRLPGCPRGVNPVVSYAVALSCQCALCRRSTTDCGGPKDHPLTCDDPRFQDSSSSKAPPPSLPSPSRLPGPSDTPILPQ" },
    ],
    source: "UniProt P01215 (α, CGA) + P0DN86 (β, CGB3), mature chains",
    marks: [
      { chain: "A", at: 52, kind: "modification", label: "N-glyc Asn52", detail: "N-linked glycan on the shared α chain." },
      { chain: "A", at: 78, kind: "modification", label: "N-glyc Asn78", detail: "The second α-chain N-glycan." },
      { chain: "B", at: 13, kind: "modification", label: "N-glyc Asn13", detail: "One of two N-glycans on the hCG β chain." },
      { chain: "B", at: 30, kind: "modification", label: "N-glyc Asn30", detail: "The second hCG β-chain N-glycan." },
      { chain: "B", at: 121, kind: "modification", label: "O-glyc CTP (121–165)", detail: "The O-glycosylated C-terminal peptide unique to hCG-β — it slows clearance and gives hCG its long half-life." },
      { chain: "A", at: [7, 31], kind: "disulfide", label: "α cystine knot", detail: "One of five disulfides; the α chain is held in a cystine knot." },
      { chain: "B", at: [9, 57], kind: "disulfide", label: "β cystine knot", detail: "One of six disulfides; the β chain carries its own cystine knot." },
    ],
  },
  {
    slug: "leuprolide",
    form: "Leuprolide (GnRH agonist)",
    residues: "QHWSYXLRP",
    source: "PubChem CID 657181; pGlu-His-Trp-Ser-Tyr-D-Leu-Leu-Arg-Pro-NHEt",
    marks: [
      ...termini(9, "C-terminal proline ethylamide — and des-Gly¹⁰ (one residue shorter than GnRH)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "N-terminal pyroglutamate, as in native GnRH." },
      { at: 6, kind: "modification", label: "D-Leu6 (X)", detail: "D-leucine replaces Gly6 — the substitution that resists cleavage and drives the agonist's potency." },
    ],
  },
  {
    slug: "goserelin",
    form: "Goserelin (GnRH agonist)",
    residues: "QHWSYXLRPX",
    source: "PubChem CID 5311128; pGlu-His-Trp-Ser-Tyr-D-Ser(tBu)-Leu-Arg-Pro-azaGly-NH₂",
    marks: [
      ...termini(10, "C-terminal aza-glycine semicarbazide (not the native Gly-amide)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "N-terminal pyroglutamate, as in native GnRH." },
      { at: 6, kind: "modification", label: "D-Ser(tBu)6 (X)", detail: "O-tert-butyl-D-serine replaces Gly6 — the modification that makes goserelin long-acting." },
      { at: 10, kind: "modification", label: "azaGly10 (X)", detail: "Position 10 is aza-glycine, forming a stable semicarbazide C-terminus." },
    ],
  },
  {
    slug: "cetrorelix",
    form: "Cetrorelix (GnRH antagonist)",
    residues: "XXXSYXLRPX",
    source: "PubChem CID 25074887; Ac-D-2Nal-D-4ClPhe-D-3Pal-Ser-Tyr-D-Cit-Leu-Arg-Pro-D-Ala-NH₂",
    marks: [
      ...termini(10, "C-terminal D-alanine amide."),
      { at: 1, kind: "modification", label: "Ac-D-2Nal1 (X)", detail: "N-acetyl-3-(2-naphthyl)-D-alanine — the first of five non-coded/D residues that make this an antagonist." },
      { at: 2, kind: "modification", label: "D-4ClPhe2 (X)", detail: "para-chloro-D-phenylalanine." },
      { at: 3, kind: "modification", label: "D-3Pal3 (X)", detail: "3-(3-pyridyl)-D-alanine." },
      { at: 6, kind: "modification", label: "D-Cit6 (X)", detail: "D-citrulline (N⁵-carbamoyl-D-ornithine)." },
      { at: 10, kind: "modification", label: "D-Ala10 (X)", detail: "D-alanine amide closes the chain." },
    ],
  },
  {
    slug: "octreotide",
    form: "Octreotide (cyclic octapeptide)",
    residues: "XCFXKTCX",
    source: "PubChem CID 448601; D-Phe-Cys-Phe-D-Trp-Lys-Thr-Cys-threoninol, (2→7) disulfide",
    marks: [
      ...termini(8, "C-terminus is threoninol, an amino alcohol rather than a carboxyl."),
      { at: 1, kind: "modification", label: "D-Phe1 (X)", detail: "D-phenylalanine." },
      { at: 4, kind: "modification", label: "D-Trp4 (X)", detail: "D-tryptophan — part of the β-turn that mimics somatostatin's active face." },
      { at: 8, kind: "modification", label: "Thr-ol8 (X)", detail: "Threoninol: the C-terminal threonine reduced to an amino alcohol." },
      { at: [2, 7], kind: "disulfide", label: "Cys2–Cys7", detail: "The disulfide that cyclizes the peptide, mimicking the somatostatin ring." },
    ],
  },
  {
    slug: "lanreotide",
    form: "Lanreotide (cyclic octapeptide)",
    residues: "XCYXKVCT",
    source: "PubChem CID 6918011; D-2Nal-Cys-Tyr-D-Trp-Lys-Val-Cys-Thr-NH₂, (2→7) disulfide",
    marks: [
      ...termini(8, "C-terminal threonine amide."),
      { at: 1, kind: "modification", label: "D-2Nal1 (X)", detail: "3-(2-naphthyl)-D-alanine." },
      { at: 4, kind: "modification", label: "D-Trp4 (X)", detail: "D-tryptophan — the conserved residue of the somatostatin β-turn." },
      { at: [2, 7], kind: "disulfide", label: "Cys2–Cys7", detail: "The disulfide ring shared with octreotide." },
    ],
  },
  {
    slug: "pasireotide",
    form: "Pasireotide (cyclic hexapeptide)",
    residues: "XXXKXF",
    source: "PubChem CID 9941444; head-to-tail cyclo(Hyp(carbamate)-Phg-D-Trp-Lys-Tyr(Bzl)-Phe)",
    marks: [
      { at: 1, kind: "modification", label: "Hyp1 carbamate (X)", detail: "(4R)-hydroxyproline bearing a 2-aminoethyl-carbamate; the ring is head-to-tail cyclic (no open termini)." },
      { at: 2, kind: "modification", label: "Phg2 (X)", detail: "L-phenylglycine." },
      { at: 3, kind: "modification", label: "D-Trp3 (X)", detail: "D-tryptophan — the somatostatin β-turn residue." },
      { at: 5, kind: "modification", label: "Tyr(Bzl)5 (X)", detail: "O-benzyl-L-tyrosine. The broad receptor coverage comes from this unnatural set." },
    ],
  },
  {
    slug: "pt-141",
    form: "Bremelanotide / PT-141 (cyclic lactam)",
    residues: "XDHXRWK",
    source: "PubChem CID 9941379; Ac-Nle-cyclo(Asp-His-D-Phe-Arg-Trp-Lys)",
    marks: [
      ...termini(7, "C-terminal lysine carboxylic acid."),
      { at: 1, kind: "modification", label: "Ac-Nle1 (X)", detail: "N-acetyl-norleucine." },
      { at: 4, kind: "modification", label: "D-Phe4 (X)", detail: "D-phenylalanine — inverting this residue of the His-Phe-Arg-Trp melanocortin motif boosts potency." },
      { at: 2, kind: "modification", label: "Asp2 ⇄ Lys7 lactam", detail: "A side-chain lactam from Asp2 to Lys7 cyclizes the peptide." },
      { at: 7, kind: "modification", label: "Lys7 ⇄ Asp2 lactam", detail: "The lysine ε-amine closes the lactam ring with Asp2." },
    ],
  },
  {
    slug: "ss-31",
    form: "Elamipretide / SS-31 (tetrapeptide)",
    residues: "XXKF",
    source: "PubChem CID 11764719; D-Arg-Dmt-Lys-Phe-NH₂",
    marks: [
      ...termini(4, "C-terminal phenylalanine amide."),
      { at: 1, kind: "modification", label: "D-Arg1 (X)", detail: "D-arginine — the alternating cationic/aromatic design that targets the inner mitochondrial membrane." },
      { at: 2, kind: "modification", label: "Dmt2 (X)", detail: "2′,6′-dimethyl-L-tyrosine." },
    ],
  },
  {
    slug: "crh",
    form: "CRH / corticoliberin (41 aa)",
    residues: "SEEPPISLDLTFHLLREVLEMARAEQLAQQAHSNRKLMEII",
    source: "UniProt P06850, corticotropin-releasing hormone (residues 154–194)",
    marks: [
      ...termini(41, "C-terminal isoleucine amide (Ile41)."),
    ],
  },
  {
    slug: "cck",
    form: "CCK-8 (sulfated)",
    residues: "DYMGWMDF",
    source: "UniProt P06307, cholecystokinin-8 (residues 96–103)",
    marks: [
      ...termini(8, "C-terminal phenylalanine amide (Phe8)."),
      { at: 2, kind: "modification", label: "sulfo-Tyr2", detail: "Tyrosine O-sulfation is required for high-affinity CCK1-receptor binding." },
    ],
  },
  {
    slug: "pthrp",
    form: "PTHrP(1–34)",
    residues: "AVSEHQLLHDKGKSIQDLRRRFFLHHLIAEIHTA",
    source: "UniProt P12272, parathyroid hormone-related protein (chain residues 37–70)",
    marks: [
      ...termini(34, "The bioactive N-terminal region (the full protein runs ~139–173 aa)."),
      { at: 1, kind: "modification", label: "PTH-like (1–34)", detail: "Residues 1–34 share PTH's receptor-activating fold — the region abaloparatide is built on." },
    ],
  },
  {
    slug: "myostatin",
    form: "Myostatin / GDF-8 (mature, 109 aa)",
    residues: "DFGLDCDEHSTESRCCRYPLTVDFEAFGWDWIIAPKRYKANYCSGECEFVFLQKYPHTHLVHQANPRGSAGPCCTPTKMSPINMLYFNGKEQIIYGKIPAMVVDRCGCS",
    source: "UniProt O14793, growth/differentiation factor 8 (chain, residues 267–375)",
    marks: [
      ...termini(109, "Unmodified C-terminus (Ser109)."),
      { at: [6, 16], kind: "disulfide", label: "Cys6–Cys16", detail: "One of four intramolecular disulfides forming the TGF-β cystine knot." },
      { at: [15, 74], kind: "disulfide", label: "Cys15–Cys74", detail: "The knot-threading disulfide." },
      { at: 73, kind: "disulfide", label: "Cys73 (interchain)", detail: "Links to the second monomer — myostatin circulates as a disulfide-bonded homodimer." },
    ],
  },
  {
    slug: "activin-a",
    form: "Activin A — inhibin βA (mature, 116 aa)",
    residues: "GLECDGKVNICCKKQFFVSFKDIGWNDWIIAPSGYHANYCEGECPSHIAGTSGSSLSFHSTVINHYRMRGHSPFANLKSCCVPTKLRPMSMLYYDDGQNIIKKDIQNMIVEECGCS",
    source: "UniProt P08476, inhibin beta A chain (residues 311–426)",
    marks: [
      ...termini(116, "Unmodified C-terminus (Ser116)."),
      { at: [4, 12], kind: "disulfide", label: "Cys4–Cys12", detail: "One of four intramolecular disulfides of the TGF-β cystine knot." },
      { at: [11, 81], kind: "disulfide", label: "Cys11–Cys81", detail: "The knot-threading disulfide." },
      { at: 80, kind: "disulfide", label: "Cys80 (interchain)", detail: "Links two βA chains — activin A is the βA–βA homodimer." },
    ],
  },
  {
    slug: "mots-c",
    form: "MOTS-c (16 aa)",
    residues: "MRWQEMGYIFYPRKLR",
    source: "PubChem CID 146675088; mitochondrial-derived peptide (12S rRNA ORF)",
    marks: [
      ...termini(16, "Unmodified C-terminus (Arg16)."),
    ],
  },
  {
    slug: "humanin",
    form: "Humanin (24 aa)",
    residues: "MAPRGFSCLLLLTSEIDLPVKRRA",
    source: "PubChem CID 16131438; mitochondrial-derived peptide (16S rRNA ORF)",
    marks: [
      ...termini(24, "Unmodified C-terminus (Ala24)."),
    ],
  },
  {
    slug: "selank",
    form: "Selank (tuftsin analog)",
    residues: "TKPRPGP",
    source: "PubChem CID 11765600; Thr-Lys-Pro-Arg-Pro-Gly-Pro",
    marks: [
      ...termini(7, "Unmodified C-terminus (Pro7)."),
      { at: 1, kind: "modification", label: "TKPR (1–4)", detail: "Residues 1–4 are tuftsin; the Pro-Gly-Pro tail is added for stability." },
    ],
  },
  {
    slug: "ara-290",
    form: "Cibinetide / ARA-290 (11 aa)",
    residues: "QEQLERALNSS",
    source: "PubChem CID 91810664; pyroGlu-Glu-Gln-Leu-Glu-Arg-Ala-Leu-Asn-Ser-Ser",
    marks: [
      ...termini(11, "Unmodified C-terminus (Ser11)."),
      { at: 1, kind: "modification", label: "pGlu1", detail: "N-terminal pyroglutamate; the 11-mer copies erythropoietin's helix-B face." },
    ],
  },
  {
    slug: "aod-9604",
    form: "AOD-9604 (Tyr-hGH 177–191)",
    residues: "YLRIVQCRSVEGSCGF",
    source: "PubChem CID 71300630; an N-terminal Tyr on human growth hormone residues 177–191 (UniProt P01241)",
    marks: [
      ...termini(16, "Unmodified C-terminus (Phe16)."),
      { at: 1, kind: "modification", label: "Tyr1 (added)", detail: "A tyrosine prepended to the hGH C-terminal fragment; residues 2–16 are hGH(177–191)." },
      { at: [7, 14], kind: "disulfide", label: "Cys7–Cys14", detail: "The same small loop that closes the C-terminus of growth hormone (its Cys182–Cys189)." },
    ],
  },
  {
    slug: "glutathione",
    form: "Glutathione (γ-Glu-Cys-Gly)",
    residues: "ECG",
    source: "PubChem CID 124886; γ-L-glutamyl-L-cysteinylglycine",
    marks: [
      ...termini(3, "Unmodified C-terminus (Gly3)."),
      { at: 1, kind: "modification", label: "γ-Glu1", detail: "The glutamate links through its side-chain (γ) carboxyl, not the usual α — which is why peptidases can't cleave it." },
    ],
  },
  {
    slug: "cagrilintide",
    form: "Cagrilintide (37 aa)",
    residues: "KCNTATCATQRLAEFLRHSSNNFGPILPPTNVGSNTP",
    source: "FDA G-SRS (UNII AO43BIF1U8) and Cayman 41329: N-terminal Lys acylated with γ-Glu–C20 diacid, Cys2–Cys7 disulfide, Pro37 amide",
    marks: [
      ...termini(37, "C-terminal proline amide."),
      { at: 1, kind: "acylation", label: "Lys1", detail: "The N-terminal lysine carries a γ-glutamyl C20 fatty diacid." },
      { at: [2, 7], kind: "disulfide", label: "Cys2–Cys7", detail: "The amylin-style N-terminal disulfide." },
    ],
  },
  {
    slug: "survodutide",
    form: "Survodutide (29 aa)",
    residues: "HXQGTFTSDYSKYLDERAAKDFIKWLESA",
    source: "USAN statement (28 Feb 2024): Ac4c at position 2, C18 diacid on Lys24 through a Gly–Ser linker, Ala29 amide",
    marks: [
      ...termini(29, "C-terminal alanine amide."),
      { at: 2, kind: "modification", label: "Ac4c2", detail: "X is 1-aminocyclobutane-1-carboxylic acid, not aminoisobutyric acid." },
      { at: 24, kind: "acylation", label: "Lys24", detail: "A C18 fatty diacid is attached through a γ-Glu–Gly–Ser–Gly–Ser–Gly–Gly linker." },
    ],
  },
  {
    slug: "eloralintide",
    form: "Eloralintide (37 aa)",
    residues: "XCNTATCATGXLAEXLVRSSNXFGPKLPPTEVGSNTY",
    source: "USAN statement (31 Jan 2024): γ-Glu1, ornithine 11, α-methylphenylalanine 15, N-methylasparagine 22, methylene thioacetal between positions 2 and 7, C20 diacid on Lys26, Tyr37 amide",
    marks: [
      ...termini(37, "C-terminal tyrosine amide."),
      { at: 1, kind: "modification", label: "γ-Glu1", detail: "X is an N-terminal γ-glutamate, not α-linked glutamic acid." },
      { at: [2, 7], kind: "modification", label: "Cys2–Cys7", detail: "A methylene thioacetal (S–CH2–S), not a disulfide." },
      { at: 11, kind: "modification", label: "Orn11", detail: "X is ornithine." },
      { at: 15, kind: "modification", label: "αMePhe15", detail: "X is α-methylphenylalanine." },
      { at: 22, kind: "modification", label: "NMeAsn22", detail: "X is N-methylasparagine." },
      { at: 26, kind: "acylation", label: "Lys26", detail: "A C20 fatty diacid is attached through two γ-glutamates." },
    ],
  },
  {
    slug: "brenipatide",
    form: "Brenipatide (39 aa)",
    residues: "YXEGTFTSDYSIXLDKKAQXEFIEXLIAGGPSSGAPPPS",
    source: "USAN statement (28 May 2025): D-Tyr1, Aib at 2 and 20, α-methylleucine 13, α-methyltyrosine 25, C20 diacid on Lys17, Ser39 amide",
    marks: [
      ...termini(39, "C-terminal serine amide."),
      { at: 1, kind: "modification", label: "D-Tyr1", detail: "The letter is tyrosine, in the D configuration." },
      { at: 2, kind: "modification", label: "Aib2", detail: "X is aminoisobutyric acid." },
      { at: 13, kind: "modification", label: "αMeLeu13", detail: "X is α-methylleucine." },
      { at: 17, kind: "acylation", label: "Lys17", detail: "A C20 fatty diacid is attached through γ-Glu and two AEEA units." },
      { at: 20, kind: "modification", label: "Aib20", detail: "X is aminoisobutyric acid." },
      { at: 25, kind: "modification", label: "αMeTyr25", detail: "X is α-methyltyrosine." },
    ],
  },
  {
    slug: "amycretin",
    form: "Amycretin / zenagamtide (68 aa)",
    residues: "HXEGTFTSDVSSYLEEQAAREFIAWLVRGRKGGGGEASELSTAALGRLSAELHELATLPRTETGSGSP",
    source: "WHO Proposed INN List 133, zenagamtide, p. 707 (68-residue sequence, linker and modifications)",
    sourceUrl: "https://cdn.who.int/media/docs/default-source/international-nonproprietary-names-(inn)/pl133.pdf#page=257",
    marks: [
      ...termini(68, "C-terminal proline amide."),
      { at: 2, kind: "modification", label: "Aib2", detail: "X is aminoisobutyric acid, in place of Ala8 of GLP-1(7–37)." },
      { at: 31, kind: "acylation", label: "Lys31", detail: "A C18 fatty diacid is attached through γ-Glu and two AEEA units. This is Lys37 in GLP-1(7–37) numbering." },
      { at: 32, kind: "modification", label: "Linker 32–35", detail: "Four glycines join the GLP-1 half to the amylin-receptor half." },
      { at: 36, kind: "modification", label: "Amylin-receptor half", detail: "Residues 36–68 form the amylin-receptor moiety, which carries no disulfide bond." },
    ],
  },
  {
    slug: "thymosin-alpha-1",
    form: "Thymosin α1 / thymalfasin (28 aa)",
    residues: "SDAAVDTSSEITTKDLKEKKEVVEEAEN",
    source: "UniProt P06454 residues 2–29; PubChem CID 16130571 (N-acetylated)",
    marks: [
      ...termini(28, "Unmodified C-terminus (Asn28)."),
      { at: 1, kind: "modification", label: "Ac-Ser1", detail: "The N-terminal serine is acetylated, as in the processed prothymosin α peptide." },
    ],
  },
  {
    slug: "igf-1-lr3",
    form: "Long R3 IGF-1 (83 aa)",
    residues: "MFPAMPLSSLFVNGPRTLCGAELVDALQFVCGDRGFYFNKPTGYGSSSRRAPQTGIVDECCFRSCDLRRLEMYCAPLKPAKSA",
    source: "Mature IGF-1 (UniProt P05019, residues 49–118) with Arg in place of Glu3 and the 13-residue N-terminal extension of Long R3 IGF-I",
    marks: [
      ...termini(83, "Unmodified C-terminus (Ala83)."),
      { at: 1, kind: "modification", label: "Extension 1–13", detail: "Met-Phe-Pro-Ala-Met-Pro-Leu-Ser-Ser-Leu-Phe-Val-Asn, ahead of the IGF-1 chain." },
      { at: 16, kind: "modification", label: "Arg16", detail: "Arginine replaces Glu3 of mature IGF-1. Together with the extension, this weakens IGF-binding-protein capture." },
      { at: [19, 61], kind: "disulfide", label: "Cys19–Cys61", detail: "The IGF-1 Cys6–Cys48 bridge, shifted by the 13-residue extension." },
      { at: [31, 74], kind: "disulfide", label: "Cys31–Cys74", detail: "The IGF-1 Cys18–Cys61 bridge." },
      { at: [60, 65], kind: "disulfide", label: "Cys60–Cys65", detail: "The IGF-1 Cys47–Cys52 bridge." },
    ],
  },
  {
    slug: "mgf",
    form: "MGF E-peptide (24 aa)",
    residues: "YQPPSTNKNTKSQRRKGSTFEERK",
    source: "UniProt P05019 isoform 4 (IGF-1Ec): the C-terminal 24 residues of the Ec E-domain, the peptide sold as MGF",
    marks: [
      ...termini(24, "Unmodified C-terminus (Lys24)."),
      { at: 1, kind: "modification", label: "Ec E-peptide", detail: "This is the C-terminal E-domain peptide, not the 70-residue IGF-1 core." },
    ],
  },
  {
    slug: "adiponectin",
    form: "Adiponectin, mature (226 aa)",
    residues: "ETTTQGPGVLLPLPKGACTGWMAGIPGHPGHNGAPGRDGRDGTPGEKGEKGDPGLIGPKGDIGETGVPGAEGPRGFPGIQGRKGEPGEGAYVYRSAFSVGLETYVTIPNMPIRFTKIFYNQQNHYDGSTGKFHCNIPGLYYFAYHITVYMKDVKVSLFKKDKAMLFTYDQYQENNVDQASGSVLLHLEVGDQVWLQVYGEGERNGLYADNDNDSTFTGFLLYHDTN",
    source: "UniProt Q15848, adiponectin chain (residues 19–244)",
    marks: [
      ...termini(226, "Unmodified C-terminus (Asn226)."),
      { at: 18, kind: "modification", label: "Cys18", detail: "Interchain disulfide (precursor Cys36) that holds the hexamer and the high-molecular-weight form." },
    ],
  },
  {
    slug: "follistatin",
    form: "Follistatin, mature (315 aa)",
    residues: "GNCWLRQAKNGRCQVLYKTELSKEECCSTGRLSTSWTEEDVNDNTLFKWMIFNGGAPNCIPCKETCENVDCGPGKKCRMNKKNKPRCVCAPDCSNITWKGPVCGLDGKTYRNECALLKARCKEQPELEVQYQGRCKKTCRDVFCPGSSTCVVDQTNNAYCVTCNRICPEPASSEQYLCGNDGVTYSSACHLRKATCLLGRSIGLAYEGKCIKAKSCEDIQCTGGKKCLWDFKVGRGRCSLCDELCPDSKSDEPVCASDNATYASECAMKEAACSSGVLLEVKHSGSCNSISEDTEEEEEDEDQDYSFPISSILEW",
    source: "UniProt P19883, follistatin chain (residues 30–344), the 315-residue form",
    marks: [
      ...termini(315, "Unmodified C-terminus (Trp315)."),
      { at: [3, 26], kind: "disulfide", label: "Cys3–Cys26", detail: "A disulfide of the follistatin domains." },
      { at: [13, 59], kind: "disulfide", label: "Cys13–Cys59", detail: "A disulfide of the follistatin domains." },
      { at: [27, 62], kind: "disulfide", label: "Cys27–Cys62", detail: "A disulfide of the follistatin domains." },
      { at: [66, 77], kind: "disulfide", label: "Cys66–Cys77", detail: "A disulfide of the follistatin domains." },
      { at: [71, 87], kind: "disulfide", label: "Cys71–Cys87", detail: "A disulfide of the follistatin domains." },
      { at: [89, 121], kind: "disulfide", label: "Cys89–Cys121", detail: "A disulfide of the follistatin domains." },
      { at: [93, 114], kind: "disulfide", label: "Cys93–Cys114", detail: "A disulfide of the follistatin domains." },
      { at: [103, 135], kind: "disulfide", label: "Cys103–Cys135", detail: "A disulfide of the follistatin domains." },
      { at: [139, 150], kind: "disulfide", label: "Cys139–Cys150", detail: "A disulfide of the follistatin domains." },
      { at: [144, 160], kind: "disulfide", label: "Cys144–Cys160", detail: "A disulfide of the follistatin domains." },
      { at: [163, 196], kind: "disulfide", label: "Cys163–Cys196", detail: "A disulfide of the follistatin domains." },
      { at: [167, 189], kind: "disulfide", label: "Cys167–Cys189", detail: "A disulfide of the follistatin domains." },
      { at: [178, 210], kind: "disulfide", label: "Cys178–Cys210", detail: "A disulfide of the follistatin domains." },
      { at: [216, 227], kind: "disulfide", label: "Cys216–Cys227", detail: "A disulfide of the follistatin domains." },
      { at: [221, 238], kind: "disulfide", label: "Cys221–Cys238", detail: "A disulfide of the follistatin domains." },
      { at: [241, 273], kind: "disulfide", label: "Cys241–Cys273", detail: "A disulfide of the follistatin domains." },
      { at: [245, 266], kind: "disulfide", label: "Cys245–Cys266", detail: "A disulfide of the follistatin domains." },
      { at: [255, 287], kind: "disulfide", label: "Cys255–Cys287", detail: "A disulfide of the follistatin domains." },
    ],
  },
];

export function sequenceFor(slug: string): PeptideSequence | undefined {
  return SEQUENCES.find((s) => s.slug === slug);
}

// A register names a documented coordinate system, not a sequence-similarity guess.
const registers = [
  { name: "GLP-1", start: 7, forms: ["glp-1","semaglutide","liraglutide"] },
  { name: "Amylin", start: 1, forms: ["amylin","pramlintide","cagrilintide"] },
  { name: "Neurohypophyseal nonapeptide", start: 1, forms: ["oxytocin","vasopressin"] },
];

export function registerFor(slug: string) {
  return registers.find(group=>group.forms.includes(slug));
}

export function sequenceDifferences(a: PeptideSequence, b: PeptideSequence) {
  const group = registerFor(a.slug);
  if (!group || group !== registerFor(b.slug) || !a.residues || !b.residues) return null;
  const changes: string[] = [];
  for (let i=0; i<Math.max(a.residues.length,b.residues.length); i++) {
    const from = a.residues[i], to = b.residues[i];
    if (from !== to) changes.push(`${i+group.start} · ${from ?? "absent"} → ${to ?? "absent"}`);
  }
  return {group,changes};
}

export function backboneFasta(seq: PeptideSequence) {
  const chains = seq.chains ?? [{id:"",residues:seq.residues ?? ""}];
  if (["cjc-1295","glutathione"].includes(seq.slug)) return null; // D-Ala and a nonstandard linkage
  if (!chains.length || chains.some(c=>!/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(c.residues))) return null;
  return chains.map(c=> {
    const id = seq.slug + (c.id ? "_"+c.id : "");
    const lines = c.residues.match(/.{1,60}/g)!;
    return [`>${id} ${seq.form} | backbone only | ${seq.source}`,...lines].join("\n");
  }).join("\n")+"\n";
}
