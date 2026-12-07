// These sources describe what was observed. They cannot supply a matrix action.
interface MechanismSource {
  title: string;
  finding: string;
  url: string;
}

function paper(pmid: string, title: string, finding: string): MechanismSource {
  return { title, finding, url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` };
}

export const MECHANISM_SOURCES: Readonly<Record<string, MechanismSource | undefined>> = {
  follistatin: paper("9785474", "Follistatin review",
    "Follistatin binds and neutralizes extracellular ligands in the TGF-β family. This can reduce downstream signaling through their receptors."),
  "thymosin-alpha-1": paper("14982877", "Dendritic-cell signaling study",
    "Dendritic-cell maturation depended on a pathway involving Toll-like receptors and MyD88. The experiment identifies pathway involvement; direct peptide–receptor binding remains unresolved."),
  "thymosin-beta-4": paper("17468232", "Beta-thymosins review",
    "Full-length thymosin β4 sequesters monomeric actin inside cells. Actin is a cytoskeletal protein."),
  "ghk-cu": paper("29986520", "GHK-Cu and gene expression review",
    "The review describes the copper-binding peptide and changes in gene expression across several pathways. These findings leave its direct receptor action unresolved."),
  glutathione: paper("18796312", "Glutathione biochemistry review",
    "Glutathione participates in redox reactions and conjugation of electrophiles. These chemical reactions account for its role in cellular antioxidant defenses."),
  "bpc-157": paper("30915550", "Review of BPC-157 in soft-tissue injury models",
    "The reviewed studies largely measured tissue healing in small animals. The authors identify the precise mechanism as an open question."),
  "tb-500": paper("22962027", "Mass-spectrometric identification of the TB-500 fragment",
    "The investigators identified acetylated thymosin β4 residues 17–23 in the tested product. The analysis establishes fragment identity and leaves receptor activity unmeasured."),
  "mots-c": paper("36761202", "MOTS-c physiology review",
    "The review describes nuclear translocation during metabolic stress and effects on glucose metabolism. A direct cell-surface receptor remains unresolved in this record."),
  epitalon: paper("12937682", "Epithalon in cultured human fibroblasts",
    "The study reported telomerase activity and telomere elongation in treated cultures. These cellular endpoints leave the initiating receptor unknown."),
  selank: paper("26924987", "Selank and gene expression in rat frontal cortex",
    "The investigators measured expression of genes involved in neurotransmission after Selank exposure. The transcriptional response leaves direct GABA receptor activity unresolved."),
  "ss-31": paper("39940712", "Elamipretide mechanism review",
    "Elamipretide binds cardiolipin, a lipid in the inner mitochondrial membrane. The review relates this interaction to mitochondrial membrane structure."),
  kpv: paper("18061177", "PepT1-mediated uptake of KPV",
    "Experiments examined PepT1 transport of KPV into cells and inflammatory responses. PepT1 is a peptide transporter."),
  dsip: paper("16539679", "Delta sleep-inducing peptide review",
    "The authors identify the proposed receptor and the peptide’s physiological role in sleep as unresolved."),
  semax: paper("19633950", "Semax and neurotrophin transcription in rats",
    "Investigators measured neurotrophin and receptor gene expression after experimental cerebral ischemia. The transcription measurements leave direct receptor activation unresolved."),
};
