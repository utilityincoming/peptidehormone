import { sequenceFor } from "./sequences";

type Feature = { label: string; start?: number; sites: number[]; detail: string };
type MapSpec = {
  name: string;
  caption: string;
  credit: string;
  source: string;
  against?: { slug: string; parent: string; offset: number; first: number; last: number };
  features: Feature[];
};

const ghrh = { slug: "ghrh", parent: "GHRH", offset: 0, first: 1, last: 44 };
const gnrh = { slug: "gnrh", parent: "GnRH", offset: 0, first: 1, last: 10 };

const maps = {
  "mots-c": {
    name: "MOTS-c", caption: "A 16-residue mitochondrial peptide.",
    credit: "Lee et al. (2015)", source: "https://pubmed.ncbi.nlm.nih.gov/25738459/",
    features: [
      { label: "Origin", sites: [1, 2, 3, 4], detail: "The mitochondrial DNA sequence for MOTS-c lies within the gene for 12S ribosomal RNA. Its first four amino acids read Met–Arg–Trp–Gln." },
      { label: "Aromatic", sites: [3, 8, 10, 11], detail: "Tryptophan (W), tyrosine (Y) and phenylalanine (F) contain aromatic rings. Follow the turn from Phe10 to Tyr11." },
      { label: "Tail", sites: [13, 14, 15, 16], detail: "The last four residues are Arg–Lys–Leu–Arg. The three basic side chains carry positive charge near physiological pH." },
    ],
  },
  epitalon: {
    name: "Epitalon", caption: "Four letters identify synthetic Epitalon.",
    credit: "ChEBI 230091", source: "https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:230091",
    features: [
      { label: "AEDG", sites: [1, 2, 3, 4], detail: "AEDG stands for alanine, glutamate, aspartate and glycine. The same four letters appear in papers using the spelling Epithalon." },
      { label: "Center", sites: [2, 3], detail: "Glutamate and aspartate have acidic side chains. The glutamate side chain contains one more carbon than the aspartate side chain." },
      { label: "Ends", sites: [1, 4], detail: "Alanine starts the chain and glycine ends it. The composition of the pineal extract Epithalamin cannot be described by this single sequence." },
    ],
  },
  kpv: {
    name: "KPV", caption: "The final three residues of α-MSH.",
    against: { slug: "alpha-msh", parent: "α-MSH", offset: 10, first: -6, last: 3 },
    credit: "UniProt P01189 · α-MSH", source: "https://www.uniprot.org/uniprotkb/P01189/entry",
    features: [
      { label: "11–13", start: -6, sites: [1, 2, 3], detail: "Lysine, proline and valine occupy positions 11–13 in α-MSH. The isolated fragment starts its own numbering at Lys1." },
      { label: "Lys1", start: -6, sites: [1], detail: "Lysine has a free amino end in the isolated peptide. In α-MSH it follows Gly10." },
      { label: "Val3", start: -6, sites: [3], detail: "The final letter V is shared. The KPV form shown here ends in a free carboxyl group. Mature α-MSH ends in an amide." },
    ],
  },
  mgf: {
    name: "MGF E-peptide", caption: "The 24-residue end of IGF-1Ec.",
    credit: "UniProt P05019 · isoform 4", source: "https://www.uniprot.org/uniprotkb/P05019/entry",
    features: [
      { label: "E-domain", sites: [1, 2, 3, 4], detail: "The map starts at Tyr1 of the isolated E-peptide. The IGF-1Ec precursor also contains the 70-residue sequence of mature IGF-1, outside this view." },
      { label: "Arg pair", sites: [14, 15], detail: "Two arginines sit side by side at positions 14 and 15. These numbers count from the beginning of the 24-residue fragment." },
      { label: "End", sites: [20, 21, 22, 23, 24], detail: "Phe–Glu–Glu–Arg–Lys ends the sequence. The map shows the isolated peptide without a polyethylene glycol attachment." },
    ],
  },
  "ara-290": {
    name: "Cibinetide", caption: "A peptide based on one face of a helix.",
    credit: "PubChem CID 91810664", source: "https://pubchem.ncbi.nlm.nih.gov/compound/91810664",
    features: [
      { label: "pGlu1", sites: [1], detail: "Q marks the glutamine that forms a ring at the amino end. The mature first residue is pyroglutamate." },
      { label: "Helix B", sites: [2, 3, 4, 5, 6, 7, 8], detail: "The designers selected residues exposed on the surface of erythropoietin’s B helix. Their order here follows the surface of the folded protein." },
      { label: "Ser pair", sites: [10, 11], detail: "Two serines finish the chain. The line turns down between them to keep the positions legible. It does not indicate a fold." },
    ],
  },
  semax: {
    name: "Semax", caption: "Four ACTH residues and a new tail.",
    against: { slug: "acth", parent: "ACTH", offset: 3, first: -2, last: 4 },
    credit: "PubChem CID 122178", source: "https://pubchem.ncbi.nlm.nih.gov/compound/122178",
    features: [
      { label: "ACTH", start: -2, sites: [1, 2, 3, 4], detail: "Met–Glu–His–Phe begins Semax. These four residues occupy positions 4–7 of ACTH. The comparison stops at Phe7 of the 39-residue hormone." },
      { label: "Junction", start: -2, sites: [4, 5], detail: "Proline follows Phe4 in Semax. In intact ACTH, the next residue after Phe7 is arginine." },
      { label: "PGP", start: -2, sites: [5, 6, 7], detail: "The added Pro–Gly–Pro sequence also ends Selank. The two peptides have different first halves." },
    ],
  },
  selank: {
    name: "Selank", caption: "Two different starts and a shared tail.",
    against: { slug: "semax", parent: "Semax", offset: 0, first: 1, last: 7 },
    credit: "PubChem CID 11765600 · Selank", source: "https://pubchem.ncbi.nlm.nih.gov/compound/11765600",
    features: [
      { label: "Tuftsin", sites: [1, 2, 3, 4], detail: "Selank begins with the tuftsin sequence Thr–Lys–Pro–Arg. Semax begins with a segment of ACTH." },
      { label: "Arg4", sites: [4], detail: "The final residue of tuftsin, arginine, sits in the middle of Selank. In Semax the same position contains phenylalanine." },
      { label: "PGP", sites: [5, 6, 7], detail: "Pro–Gly–Pro extends the tuftsin sequence. The shared tail alone cannot establish a common receptor or clinical effect." },
    ],
  },
  dsip: {
    name: "DSIP", caption: "The nine residues of synthetic DSIP.",
    credit: "PubChem CID 68816", source: "https://pubchem.ncbi.nlm.nih.gov/compound/68816",
    features: [
      { label: "Trp1", sites: [1], detail: "W stands for tryptophan. This sequence identifies synthetic delta sleep-inducing peptide. Researchers have also detected material that reacts with antibodies to DSIP." },
      { label: "Glycine", sites: [3, 4, 8], detail: "Three of the nine residues are glycines. Two sit together near the beginning of the chain, and one precedes the final glutamate." },
      { label: "Acidic", sites: [5, 9], detail: "Aspartate at position 5 and glutamate at position 9 have acidic side chains. The sequence alone cannot explain an effect on sleep." },
    ],
  },
  tesamorelin: {
    name: "Tesamorelin", caption: "A new group on the first residue.", against: ghrh,
    credit: "Egrifta WR, section 11", source: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf",
    features: [
      { label: "Tyr1", sites: [1], detail: "Both chains start with tyrosine (Y). A trans-3-hexenoyl group attaches to the amino end of tesamorelin. The residue letter stays the same." },
      { label: "Arg29", start: 25, sites: [29, 30], detail: "Sermorelin ends at Arg29. Tesamorelin continues through Gln30 and retains all 44 amino acids of human GHRH." },
      { label: "Leu44", start: 35, sites: [44], detail: "Both chains end with amidated leucine at position 44. Tesamorelin differs from GHRH at the opposite end." },
    ],
  },
  sermorelin: {
    name: "Sermorelin", caption: "The first 29 residues of human GHRH.", against: ghrh,
    credit: "UniProt P01286", source: "https://www.uniprot.org/uniprotkb/P01286/entry",
    features: [
      { label: "Endpoint", start: 25, sites: [29], detail: "Sermorelin ends at Arg29 with an amide. The 44-residue form of GHRH continues for another 15 residues." },
      { label: "Start", sites: [1, 2], detail: "The two sequences begin with the same Tyr-Ala pair. The duration of a hormone response requires separate measurements." },
      { label: "GHRH tail", start: 35, sites: [44], detail: "Leu44 marks the end of GHRH. Dashes show where sermorelin has no corresponding amino acid." },
    ],
  },
  "cjc-1295": {
    name: "CJC-1295", caption: "Four substitutions and a terminal lysine.", against: { ...ghrh, last: 29 },
    credit: "Jetté et al. (2005)", source: "https://pubmed.ncbi.nlm.nih.gov/15817669/",
    features: [
      { label: "2 and 8", sites: [2, 8], detail: "D-alanine replaces L-alanine at position 2. Both read A. At position 8, glutamine (Q) replaces asparagine (N)." },
      { label: "Ala15", start: 11, sites: [15], detail: "Ala15 replaces glycine. The last substitution, leucine for methionine at position 27, appears in the DAC view." },
      { label: "DAC", start: 21, sites: [27, 30], detail: "After Leu27 and Arg29, the extra Lys30 carries a group that binds albumin. The comparison uses GHRH residues 1–29. The shorter product lacks this lysine." },
    ],
  },
  ipamorelin: {
    name: "Ipamorelin", caption: "Five residues with three unusual groups.",
    credit: "Raun et al. (1998)", source: "https://pubmed.ncbi.nlm.nih.gov/9849822/",
    features: [
      { label: "Aib1", sites: [1], detail: "The first X is aminoisobutyric acid (Aib). Histidine (H) follows at position 2." },
      { label: "D residues", sites: [3, 4], detail: "The next two X symbols stand for different amino acids. Position 3 is D-2-naphthylalanine and position 4 is D-phenylalanine." },
      { label: "Lys5", sites: [5], detail: "The chain ends in lysine (K) with a terminal amide. All five positions belong to ipamorelin." },
    ],
  },
  "igf-1-lr3": {
    name: "IGF-1 LR3", caption: "Thirteen extra residues shift the numbers.",
    against: { slug: "igf-1", parent: "IGF-1", offset: -13, first: 14, last: 83 },
    credit: "Human IGF-1 · UniProt P05019", source: "https://www.uniprot.org/uniprotkb/P05019/entry",
    features: [
      { label: "Arg16", start: 12, sites: [16], detail: "Arginine (R) at LR3 position 16 replaces glutamate (E) at position 3 of mature IGF-1. The name R3 uses the original numbering." },
      { label: "Extension", start: 7, sites: [7, 8, 9, 10, 11, 12, 13], detail: "LR3 has 13 extra residues at the amino end. The last seven appear here. Native Gly1 aligns with Gly14 in LR3." },
      { label: "End", start: 74, sites: [83], detail: "The final alanine is position 70 in IGF-1 and 83 in LR3. The added sequence shifts the numbering of all three disulfide bonds." },
    ],
  },
  "aod-9604": {
    name: "AOD-9604", caption: "A tyrosine precedes the GH fragment.",
    against: { slug: "growth-hormone", parent: "Human GH", offset: 175, first: 2, last: 16 },
    credit: "PubChem CID 71300630", source: "https://pubchem.ncbi.nlm.nih.gov/compound/71300630",
    features: [
      { label: "Tyr1", sites: [1, 2], detail: "AOD-9604 starts with an added tyrosine (Y). The remaining 15 residues match human growth hormone positions 177–191." },
      { label: "Disulfide", start: 7, sites: [7, 14], detail: "A disulfide joins Cys7 and Cys14. These positions correspond to Cys182 and Cys189 of human GH." },
      { label: "Phe16", start: 7, sites: [16], detail: "Phe16 matches the last amino acid of growth hormone, Phe191. The shared sequence alone cannot establish receptor activity." },
    ],
  },
  goserelin: {
    name: "Goserelin", caption: "Two changes in a ten-residue chain.", against: gnrh,
    credit: "PubChem CID 5311128", source: "https://pubchem.ncbi.nlm.nih.gov/compound/5311128",
    features: [
      { label: "Position 6", sites: [6], detail: "The X at position 6 stands for O-tert-butyl-D-serine. Native GnRH has glycine (G) here." },
      { label: "Position 10", sites: [10], detail: "The last X marks aza-glycine in goserelin. Native GnRH ends in glycine amide." },
      { label: "Shared end", sites: [1, 2, 3], detail: "Both sequences start with pyroglutamate, histidine and tryptophan. Q represents the glutamine that forms pyroglutamate." },
    ],
  },
  cetrorelix: {
    name: "Cetrorelix", caption: "Five changes relative to human GnRH.", against: gnrh,
    credit: "PubChem CID 25074887", source: "https://pubchem.ncbi.nlm.nih.gov/compound/25074887",
    features: [
      { label: "Start", sites: [1, 2, 3], detail: "The first three X symbols mark acetylated D-2-Nal, D-4-chlorophenylalanine and D-3-pyridylalanine. All three differ from GnRH." },
      { label: "D-Cit6", sites: [6], detail: "D-citrulline replaces Gly6. Goserelin also differs at this position, but it activates the receptor. Cetrorelix blocks it." },
      { label: "D-Ala10", sites: [10], detail: "The last X represents D-alanine amide. Both chains contain Leu7, Arg8 and Pro9 immediately before the final residue." },
    ],
  },
  "tb-500": {
    name: "TB-500", caption: "Seven residues within thymosin β4.",
    against: { slug: "thymosin-beta-4", parent: "Thymosin β4", offset: 16, first: 0, last: 9 },
    credit: "Sample analysis · Esposito et al. (2012)", source: "https://pubmed.ncbi.nlm.nih.gov/22962027/",
    features: [
      { label: "17–23", start: 0, sites: [1, 2, 3, 4, 5, 6, 7], detail: "The seven letters LKKTETQ match positions 17–23 in thymosin β4. The longer peptide continues on both sides." },
      { label: "Acetyl", start: 0, sites: [1], detail: "TB-500 here means Ac-LKKTETQ. Its first leucine carries an acetyl group. Leu17 sits inside the full-length chain." },
      { label: "Fragment", start: 0, sites: [6, 7], detail: "Removing Thr6 and Gln7 yields Ac-LKKTE. A cell study found different results for that five-residue breakdown product." },
    ],
  },
  "bpc-157": {
    name: "BPC-157", caption: "The 15 residues of BPC-157.",
    credit: "PubChem CID 9941957", source: "https://pubchem.ncbi.nlm.nih.gov/compound/9941957",
    features: [
      { label: "Proline", sites: [3, 4, 5, 8], detail: "Three consecutive prolines (P) occupy positions 3–5. The fourth occurs at position 8. No receptor has been established for this sequence." },
      { label: "Acidic", sites: [2, 10, 11], detail: "Glutamate (E) at position 2 and the adjacent aspartates (D) at positions 10 and 11 have acidic side chains." },
      { label: "Ends", sites: [1, 15], detail: "The sequence begins with glycine (G) and ends with valine (V). The turns in this diagram indicate reading order only." },
    ],
  },
} satisfies Record<string, MapSpec>;

export type MapSlug = keyof typeof maps;
export type RelatedSlug = MapSlug | "leuprolide" | "thymosin-beta-4";
export function hasRelatedProfile(slug: string): slug is RelatedSlug {
  return slug === "leuprolide" || slug === "thymosin-beta-4" || Object.hasOwn(maps, slug);
}

export function comparisonFor(slug: MapSlug) {
  const map: MapSpec = maps[slug];
  const { against, name } = map;
  const comparison = against && { ...against, name, reference: sequenceFor(against.slug)!.residues! };
  return { ...map, comparison, residues: sequenceFor(slug)!.residues! };
}
