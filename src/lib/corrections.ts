export const corrections = [
  {
    path: "/hormones/insulin", title: "Which registry records count as trials", date: "2026-12-15",
    change: "We counted every study type as an interventional trial. Of 6,374 insulin matches on December 15, 5,407 were interventional trials, 962 were observational studies and five were expanded-access records. Monographs now separate the three counts. The pipeline counts interventional trials only.",
    source: "ClinicalTrials.gov insulin search across all study types", url: "https://clinicaltrials.gov/search?intr=EXPANSION%5BNone%5DInsulin",
  },
  {
    path: "/hormones/cck", title: "Cholecystokinin and the CCK-8 assay", date: "2026-12-15",
    change: "Our PubMed search counted papers that used CCK-8 to measure cell viability. Requiring context for the initials reduced the December 15 count from 48,315 to 16,181. Some relevant papers that use only the abbreviation will also fall outside this search.",
    source: "An excluded record that used Cell Counting Kit-8", url: "https://pubmed.ncbi.nlm.nih.gov/43190423/",
  },
  {
    date: "2026-12-13", path: "/insights/the-half-that-did-nothing", title: "Two counts in the AOD-9604 trial",
    change: "The essay left the counts unresolved. OPTIONS enrolled 536 adults and randomized 502. The primary weight comparison was at 12 weeks, with a secondary one at 24 weeks.",
    source: "FDA review of the sponsor filing, pages 21–22", url: "https://www.fda.gov/media/183584/download",
  },
  {
    date: "2026-12-13", path: "/hormones/humanin", title: "Humanin half-life",
    change: "The monograph assigned a half-life of minutes to native humanin. The pharmacokinetic paper followed modified peptides in rodents. We removed the estimate.",
    source: "Chin and colleagues, Endocrinology, 2013", url: "https://pubmed.ncbi.nlm.nih.gov/23836030/",
  },
  {
    date: "2026-12-13", path: "/insights/the-peptide-exercise-writes", title: "The exercise experiment",
    change: "The earlier diagram presented a pathway in cells as a sequence established in exercising people. The revised figure describes the cell experiment. The cycling study measured changes in endogenous MOTS-c.",
    source: "Reynolds and colleagues, Figure 1, 2021", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7817689/",
  },
  {
    date: "2026-12-13", path: "/hormones/cjc-1295", title: "CJC-1295 and the extra lysine",
    change: "The sequence and chemical identifiers described a 29-residue analog beside a half-life for the 30-residue DAC form. The sequence, PubChem record and CAS number now identify the albumin-binding molecule.",
    source: "FDA comparison of CJC-1295 forms, December 2024", url: "https://www.fda.gov/media/183819/download",
  },
  {
    date: "2026-12-13", path: "/insights/the-clock-under-the-list", title: "Which two peptides were tested together",
    change: "The essay extended a rat experiment to CJC-1295 and ipamorelin. Bowers and colleagues tested a different releasing peptide with GHRH. The revised essay also removes a duration assigned to the no-DAC form without a matching human measurement.",
    source: "Bowers and colleagues, Endocrinology, 1991", url: "https://pubmed.ncbi.nlm.nih.gov/2004615/",
  },
  {
    date: "2026-12-13", path: "/insights/the-active-site-sold-as-the-whole", title: "The mouse wound experiment",
    change: "The figure credited TB-500 with a result from aged mice. The mice received unacetylated LKKTETQ. The figure now separates that molecule from Ac-LKKTETQ and its shorter breakdown product.",
    source: "FDA review of fragment pharmacology, July 2026", url: "https://www.fda.gov/media/193349/download",
  },
  {
    date: "2026-12-13", path: "/pipeline", title: "Cibinetide trial results",
    change: "The pipeline showed no registered readout for cibinetide. The phase 2 sarcoidosis trial has posted results. The pipeline now separates posted results from estimated primary completion and missing registry coverage.",
    source: "ClinicalTrials.gov results for NCT02039687",
    url: "https://clinicaltrials.gov/study/NCT02039687?tab=results",
  },
  {
    date: "2026-12-13", path: "/what-is-a-peptide-hormone", title: "Growth hormone and chain length",
    change: "The primer suggested an upper limit near 50 residues while including growth hormone. The main human form has 191 residues. The primer now distinguishes longer protein hormones.",
    source: "UniProt sequence record P01241, residues 27–217", url: "https://www.uniprot.org/uniprotkb/P01241/entry#sequence",
  },
  {
    date: "2026-12-13", path: "/glossary#preprohormone", title: "Preprohormone and prohormone",
    change: "The glossary listed the two terms as synonyms. They now have separate entries. Removing the 24-residue signal peptide from human preproinsulin leaves proinsulin.",
    source: "UniProt precursor record P01308", url: "https://www.uniprot.org/uniprotkb/P01308/entry#sequence",
  },
  {
    date: "2026-12-13", path: "/insights/keep-one-clause", title: "Where the GHRH chain ends",
    change: "The essay grouped tesamorelin with sermorelin as a 29-residue fragment. Sermorelin ends at residue 29. Tesamorelin retains all 44 residues and carries a hexenoyl group at the first.",
    source: "Egrifta WR prescribing information, section 11", url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/022505s020lbl.pdf",
  },
  {
    date: "2026-12-13", path: "/insights/two-ways-to-ask-for-growth", title: "Growth hormone pulses after CJC-1295",
    change: "The essay attributed preserved pulses to a short-acting fragment. Ionescu and Frohman tested long-acting, albumin-binding CJC-1295. One week later, trough levels rose while pulse frequency and magnitude remained unchanged.",
    source: "Ionescu and Frohman, overnight blood sampling, 2006", url: "https://pubmed.ncbi.nlm.nih.gov/17018654/",
  },
].map(item => ({...item, id: item.path.slice(1).replace(/[/#]/g, "-")}));
