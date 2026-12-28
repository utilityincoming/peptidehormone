import type { Hormone } from "./hormones";
import { receptorAction, type ReceptorId, type ACTION_LABELS } from "./receptor-actions";

type SupportedAction = Exclude<keyof typeof ACTION_LABELS, "unknown">;
interface ReceptorSource {
  actions: Partial<Record<ReceptorId, SupportedAction>>;
  title: string;
  url: string;
  finding: string;
  negativeAssayNote?: string;
  /** Only when the record identifies the entire atlas target. */
  targetAccession?: string;
}

const label = (setId: string) => `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${setId}`;

function curated(target: ReceptorId, gene: string, accession: string): ReceptorSource {
  return {
    actions: { [target]: "agonist" },
    // CALCR is one component of the amylin receptor family.
    targetAccession: target === "AMY" ? undefined : accession,
    title: `UniProtKB · human ${gene} (${accession})`,
    url: `https://www.uniprot.org/uniprotkb/${accession}/entry#function`,
    finding: "The reviewed human receptor record describes the ligand and its signaling function.",
  };
}

const SIGNIFOR_BINDING = {
  title: "Signifor prescribing information, §12.1, Table 2",
  url: label("a09a25fc-a5a3-0c82-e053-2995a90a5d74"),
  finding: "Binding to human SSTR subtypes in the same assay. Values are mean IC50 in nM.",
};
// Attach a citation only when both the target and the reported direction match.
const nprClearance: ReceptorSource = {
  actions: { NPR3: "clearance" },
  targetAccession: "P17342",
  title: "UniProtKB · human NPR-C",
  url: "https://www.uniprot.org/uniprotkb/P17342/entry#function",
  finding: "NPR-C binds ANP, BNP and CNP and can help clear them from circulation. The binding measurements alone do not establish clearance rates.",
};

const petrelintideAssay = {
  title: "Fischer Munch et al., Journal of Medicinal Chemistry (2025), Table 3",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12670398/#tbl3",
};

const pramlintideAssay = {
  title: "Dahl et al., Journal of Medicinal Chemistry (2024), Table 3",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11284788/#tbl3",
};

export const RECEPTOR_SOURCES: Readonly<Record<string, readonly ReceptorSource[] | undefined>> = {
  tirzepatide: [{
    actions: { GIPR: "agonist", GLP1R: "agonist" },
    title: "Coskun et al., Molecular Metabolism (2018)",
    url: "https://pubmed.ncbi.nlm.nih.gov/30473097/",
    finding: "Tirzepatide activated both receptors in cell-based signaling assays.",
  }],
  "maridebart-cafraglutide": [{
    actions: { GIPR: "antagonist", GLP1R: "agonist" },
    title: "AMG 133 receptor study, Nature Metabolism (2024)",
    url: "https://pubmed.ncbi.nlm.nih.gov/38316982/",
    finding: "Cell-based assays confirmed GIP receptor antagonism and GLP-1 receptor agonism for the peptide–antibody conjugate.",
  }],
  retatrutide: [{
    actions: { GIPR: "agonist", GLP1R: "agonist", GCGR: "agonist" },
    title: "LY3437943 discovery study, Cell Metabolism (2022)",
    url: "https://pubmed.ncbi.nlm.nih.gov/35985340/",
    finding: "In vitro testing showed agonist activity at all three receptors, with different activity across targets.",
  }],
  semaglutide: [{
    actions: { GLP1R: "agonist" }, title: "Ozempic prescribing information, §12.1",
    url: label("27f15fac-7d98-4114-a2ec-92494a91da98"),
    finding: "The label identifies selective binding and activation of the GLP-1 receptor.",
  }],
  liraglutide: [{
    actions: { GLP1R: "agonist" }, title: "Liraglutide prescribing information, §12.1",
    url: label("0450d8a2-a88e-4849-9788-ed4f5246f223"),
    finding: "The label describes GLP-1 receptor activation and increased cyclic AMP in pancreatic beta cells.",
  }],
  exenatide: [{
    actions: { GLP1R: "agonist" }, title: "Byetta prescribing information, §12.1",
    url: label("53d03c03-ebf7-418d-88a8-533eabd2ee4f"),
    finding: "The label reports binding and activation of the human GLP-1 receptor in vitro.",
  }],
  leuprolide: [{
    actions: { GNRHR: "agonist" }, title: "Leuprolide prescribing information, §12.1",
    url: label("008776cc-83f1-4f8c-819b-6471425da15f"),
    finding: "GnRH agonism initially stimulates gonadotropin release. Continued exposure suppresses secretion.",
  }],
  cetrorelix: [{
    actions: { GNRHR: "antagonist" }, title: "Cetrorelix prescribing information, Clinical Pharmacology",
    url: label("89f8f8ee-68ac-4ed0-a7e3-ffd6e0c1290a"),
    finding: "Cetrorelix competes with GnRH at pituitary receptors and suppresses LH release.",
  }],
  tesamorelin: [{
    actions: { GHRHR: "agonist" }, title: "Egrifta SV prescribing information, §12.1",
    url: label("3d783378-b02d-4f19-99dd-0fc91a042224"),
    finding: "Tesamorelin bound and stimulated human growth hormone-releasing factor receptors in vitro.",
  }],
  "pt-141": [{
    actions: { MC1R: "agonist", MC4R: "agonist", MC3R: "agonist", MC5R: "agonist", MC2R: "agonist" },
    title: "Vyleesi prescribing information, §12.1",
    url: label("f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf"),
    finding: "The label reports activation of five melanocortin subtypes and identifies MC1R and MC4R as most relevant at therapeutic exposure.",
  }],
  "glp-1": [curated("GLP1R", "GLP1R", "P43220")],
  "gip": [curated("GIPR", "GIPR", "P48546")],
  "glucagon": [curated("GCGR", "GCGR", "P47871")],
  "amylin": [curated("AMY", "CALCR", "P30988"), {
    ...petrelintideAssay,
    actions: { AMY3: "cellActivation" },
    finding: "Zealand Pharma researchers tested human amylin as a comparator in a cAMP assay. EC50 was 0.51 nM at human AMY3.",
  }, {
    ...petrelintideAssay,
    actions: { CALCR: "cellActivation" },
    finding: "At the human calcitonin receptor, Zealand Pharma researchers measured a cAMP response to human amylin with an EC50 of 3.5 nM.",
  }],
  "insulin": [curated("INSR", "INSR", "P06213")],
  "growth-hormone": [curated("GHR", "GHR", "P10912")],
  "igf-1": [curated("IGF1R", "IGF1R", "P08069")],
  "ghrh": [curated("GHRHR", "GHRHR", "Q02643")],
  "ghrelin": [curated("GHSR", "GHSR", "Q92847")],
  "somatostatin": [curated("SSTR1", "SSTR1", "P30872"), curated("SSTR2", "SSTR2", "P30874"), curated("SSTR3", "SSTR3", "P32745"), curated("SSTR4", "SSTR4", "P31391"), curated("SSTR5", "SSTR5", "P35346")],
  "alpha-msh": [curated("MC1R", "MC1R", "Q01726"), curated("MC3R", "MC3R", "P41968"), curated("MC4R", "MC4R", "P32245"), curated("MC5R", "MC5R", "P33032")],
  "acth": [curated("MC2R", "MC2R", "Q01718")],
  "oxytocin": [curated("OXTR", "OXTR", "P30559")],
  "vasopressin": [curated("AVPR1A", "AVPR1A", "P37288"), curated("AVPR1B", "AVPR1B", "P47901"), curated("AVPR2", "AVPR2", "P30518")],
  "crh": [curated("CRHR1", "CRHR1", "P34998"), curated("CRHR2", "CRHR2", "Q13324")],
  "trh": [curated("TRHR", "TRHR", "P34981")],
  "pyy": [curated("NPY2R", "NPY2R", "P49146")],
  "cck": [curated("CCK1R", "CCKAR", "P32238"), curated("CCK2R", "CCKBR", "P32239")],
  "secretin": [curated("SCTR", "SCTR", "P47872")],
  "gnrh": [curated("GNRHR", "GNRHR", "P30968")],
  "fsh": [curated("FSHR", "FSHR", "P23945")],
  "kisspeptin": [curated("KISS1R", "KISS1R", "Q969F8")],
  "leptin": [curated("LEPR", "LEPR", "P48357")],
  "adiponectin": [curated("ADIPOR1", "ADIPOR1", "Q96A54"), curated("ADIPOR2", "ADIPOR2", "Q86V24")],
  "pth": [curated("PTH1R", "PTH1R", "Q03431")],
  "calcitonin": [curated("CALCR", "CALCR", "P30988"), {
    ...petrelintideAssay,
    actions: { AMY3: "cellActivation" },
    finding: "In Zealand Pharma’s cAMP assay, human calcitonin activated human AMY3 with an EC50 of 6.3 nM. The same assay gave 0.056 nM at the calcitonin receptor.",
  }],
  "pthrp": [curated("PTH1R", "PTH1R", "Q03431")],
  "anp": [curated("NPR1", "NPR1", "P16066"), nprClearance],
  "bnp": [curated("NPR1", "NPR1", "P16066"), nprClearance],
  "cnp": [curated("NPR2", "NPR2", "P20594"), nprClearance],
  "apelin": [curated("APLNR", "APLNR", "P35414")],
  "activin-a": [curated("ACVR2A", "ACVR2A", "P27037"), curated("ACVR2B", "ACVR2B", "Q13705")],
  humanin: [{
    actions: { HN_COMPLEX: "cellActivation" },
    title: "Humanin signaling in neuronal cell models",
    url: "https://pubmed.ncbi.nlm.nih.gov/19386761/",
    finding: "Loss-of-function and reconstitution experiments implicated a CNTFRα–WSX-1–gp130 complex in the neuronal response to humanin. Its role in human physiology remains uncertain.",
  }],
  "motilin": [{
    actions: { MLNR: "agonist" },
    title: "Human motilin receptor activation assay",
    url: "https://pubmed.ncbi.nlm.nih.gov/11779105/",
    finding: "Motilin produced a concentration-dependent response in cells expressing human MLNR.",
  }],
  "lh": [{
    actions: { LHCGR: "agonist" },
    title: "LH and hCG biased agonism study",
    url: "https://pubmed.ncbi.nlm.nih.gov/28424471/",
    finding: "Both hormones activated the shared LH/hCG receptor with different signaling profiles.",
  }],
  "hcg": [{
    actions: { LHCGR: "agonist" },
    title: "LH and hCG biased agonism study",
    url: "https://pubmed.ncbi.nlm.nih.gov/28424471/",
    finding: "Both hormones activated the shared LH/hCG receptor with different signaling profiles.",
  }],
  "elabela": [{
    actions: { APLNR: "agonist" },
    title: "Elabela and the human apelin receptor",
    url: "https://pubmed.ncbi.nlm.nih.gov/28137936/",
    finding: "The study identifies Elabela as an endogenous APJ agonist.",
  }],
  "igf-2": [{
    actions: { IGF1R: "agonist" },
    title: "IGF signaling in human preadipocytes",
    url: "https://pubmed.ncbi.nlm.nih.gov/21524684/",
    finding: "IGF-II activated IGF-IR in human preadipocytes.",
  }, {
    actions: { INSR_A: "agonist" },
    title: "IGF-II signaling through IR-A",
    url: "https://pubmed.ncbi.nlm.nih.gov/24389353/",
    finding: "IGF-II stimulated signaling in cells expressing the human A isoform of the insulin receptor.",
  }, {
    actions: { IGF2R: "clearance" },
    title: "IGF2R domain 11 and IGF-II clearance",
    url: "https://pubmed.ncbi.nlm.nih.gov/31388182/",
    finding: "Mouse genetic data connect impaired IGF-II clearance to loss of IGF2R function.",
  }],
  "survodutide": [{
    actions: { GCGR: "agonist", GLP1R: "agonist" },
    title: "BI 456906 preclinical pharmacology",
    url: "https://pubmed.ncbi.nlm.nih.gov/36356832/",
    finding: "Cell-based assays characterized functional agonism at both receptors.",
  }],
  "cagrilintide": [{
    actions: { AMY: "agonist", AMY1: "agonist", AMY2: "agonist", AMY3: "agonist", CALCR: "agonist" },
    title: "Cagrilintide receptor structures",
    url: "https://pubmed.ncbi.nlm.nih.gov/40204768/",
    finding: "The study resolved active, Gs-coupled amylin receptor complexes and calcitonin receptor bound to cagrilintide.",
  }],
  "pramlintide": [{
    actions: { AMY: "agonist" },
    title: "Fletcher et al., amylin receptor pharmacology",
    url: "https://pubmed.ncbi.nlm.nih.gov/33727283/",
    finding: "Fletcher and colleagues used pramlintide as an amylin receptor-selective agonist in their comparison of receptor binding and activation.",
  }, {
    actions: { AMY3: "cellActivation" },
    ...pramlintideAssay,
    finding: "Novo Nordisk researchers tested pramlintide as a comparator in a luciferase assay. EC50 was 5 pM at human AMY3.",
  }, {
    ...pramlintideAssay,
    actions: { CALCR: "cellActivation" },
    finding: "At the human calcitonin receptor, Novo Nordisk researchers measured an EC50 of 70 pM for pramlintide in a luciferase assay. Table 4 reports binding separately.",
  }, {
    actions: { AMY1: "cellActivation" },
    title: "Briere et al., human receptor functional activity, Table S1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/#mmc1",
    finding: "The eloralintide development group measured a cAMP response to pramlintide at human AMY1 with a geometric mean EC50 of 38.0 pM.",
  }],
  "eloralintide": [{
    actions: { AMY: "agonist", AMY1: "agonist", CALCR: "agonist" },
    title: "Eloralintide discovery and receptor pharmacology",
    url: "https://pubmed.ncbi.nlm.nih.gov/41109426/",
    finding: "Human receptor assays showed activation at AMY1 with higher potency than at the calcitonin receptor.",
  }, {
    actions: { AMY3: "cellActivation" },
    title: "Briere et al., human receptor functional activity, Table S1",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12640043/#mmc1",
    finding: "The eloralintide development group measured a cAMP response to eloralintide at human AMY3 with a geometric mean EC50 of 253.8 pM.",
  }],
  "amycretin": [{
    actions: { AMY: "agonist", GLP1R: "agonist", CALCR: "agonist" },
    title: "Amycretin receptor pharmacology",
    url: "https://pubmed.ncbi.nlm.nih.gov/40706446/",
    finding: "Amycretin activated human GLP-1, amylin and calcitonin receptors in cell-based assays.",
  }],
  "brenipatide": [{
    actions: { GIPR: "agonist", GLP1R: "agonist" },
    title: "Brenipatide phase 1 sponsor poster",
    url: "https://assets.ctfassets.net/mpejy6umgthp/1DBu0eLHcS9NjjpujOaamF/f0d57d38b14a73d659c3504020088e79/Brenipatide_a_GIP_GLP-1_Receptor_Agonist_DV-041369-MDD.pdf",
    finding: "The sponsor identifies brenipatide as a dual agonist. The poster reports clinical pharmacology.",
  }],
  "cjc-1295": [{
    actions: { GHRHR: "agonist" },
    title: "GRF receptor activation by albumin conjugates",
    url: "https://pubmed.ncbi.nlm.nih.gov/15817669/",
    finding: "The DAC form of CJC-1295 was studied in rat pituitary and growth hormone release experiments.",
  }],
  "ipamorelin": [{
    actions: { GHSR: "agonist" },
    title: "Ipamorelin clinical pharmacology",
    url: "https://pubmed.ncbi.nlm.nih.gov/25331030/",
    finding: "The investigators identify ipamorelin as a ghrelin receptor agonist in their phase 2 study.",
  }],
  "goserelin": [{
    actions: { GNRHR: "agonist" },
    title: "Goserelin systematic review",
    url: "https://pubmed.ncbi.nlm.nih.gov/39975513/",
    finding: "The review identifies goserelin as a GnRH agonist in ovarian suppression studies.",
  }],
  "octreotide": [{
    actions: { SSTR5: "agonist" },
    title: "Octreotide-bound active SSTR5",
    url: "https://pubmed.ncbi.nlm.nih.gov/38885377/",
    finding: "Cryo-EM and functional analysis characterized the octreotide–SSTR5–Gi complex.",
  }, {
    actions: { SSTR2: "agonist" },
    title: "Octreotide-bound active SSTR2",
    url: "https://pubmed.ncbi.nlm.nih.gov/35210615/",
    finding: "Cryo-EM resolved octreotide bound to active SSTR2 in a complex with Gi3.",
  }],
  "pasireotide": [{
    actions: { SSTR1: "agonist", SSTR2: "agonist", SSTR3: "agonist", SSTR5: "agonist" },
    ...SIGNIFOR_BINDING,
    finding: "The label describes SSTR activation and reports subtype-specific binding data. Affinity varies across subtypes.",
  }],
  "myostatin": [{
    actions: { ACVR2B: "agonist" },
    title: "Myostatin signal transduction study",
    url: "https://pubmed.ncbi.nlm.nih.gov/14517293/",
    finding: "Myostatin bound ActRIIB and recruited a type I receptor, leading to Smad2/3 phosphorylation.",
  }],
  "igf-1-lr3": [{
    actions: { IGF1R: "agonist" },
    title: "LR3-IGF-I signaling in epithelial cells",
    url: "https://pubmed.ncbi.nlm.nih.gov/19633297/",
    finding: "LR3-IGF-I stimulated IGF1R phosphorylation in MCF-10A cells.",
  }],
  "sermorelin": [{
    actions: { GHRHR: "agonist" },
    title: "PubChem · sermorelin mechanism of action",
    url: "https://pubchem.ncbi.nlm.nih.gov/compound/16132413#section=Mechanism-of-Action",
    finding: "The record describes GHRH receptor binding and stimulation of growth hormone secretion.",
  }],
  "lanreotide": [{
    actions: { SSTR2: "agonist", SSTR5: "agonist" },
    title: "Somatuline Depot prescribing information, §12.1",
    url: label("6e4a41fd-a753-4362-87ee-8cc56ed3660d"),
    finding: "The label reports high affinity for human SSTR2 and SSTR5 and links activity at these receptors to growth hormone inhibition.",
  }],
  "ara-290": [{
    actions: { IRR: "proposedAgonist" },
    title: "Cibinetide in a mouse islet transplantation study",
    url: "https://pubmed.ncbi.nlm.nih.gov/32345869/",
    finding: "The authors describe cibinetide as an innate repair receptor agonist. Their study examined graft function in mice.",
  }],
  "aod-9604": [{
    actions: { GHR: "inactive" },
    negativeAssayNote: "No binding competition detected in this assay.",
    title: "AOD-9604 and the human growth hormone receptor",
    url: "https://pubmed.ncbi.nlm.nih.gov/11673763/",
    finding: "In cells expressing human GHR, AOD-9604 did not compete for receptor binding or induce proliferation in the reported assays. Its lipolytic target remains unresolved.",
  }],
  "mgf": [{
    actions: { IGF1R: "inactive" },
    negativeAssayNote: "No verified measurement. The isolated E-peptide showed no activation in this assay.",
    title: "IGF-I receptor kinase activation bioassay",
    url: "https://pubmed.ncbi.nlm.nih.gov/26991004/",
    finding: "The isolated human MGF E-peptide showed no IGF1R activation in this assay. Full-length MGF was active. The direct receptor for the isolated peptide remains unidentified.",
  }],
};

export function sourceForAction(h: Hormone, target: ReceptorId) {
  const action = receptorAction(h.receptorActions, target);
  return RECEPTOR_SOURCES[h.slug]?.find(source => source.actions[target] === action);
}

// Both comparer views and the clipboard export use the same evidence boundary.
export function documentedAction(h: Hormone, target: ReceptorId) {
  return sourceForAction(h, target)?.actions[target] ?? "unknown";
}
