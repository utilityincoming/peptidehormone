import type { Route } from "./PathwayExplorer";

type Panel = { title: string; caption: string; routes: Route[]; sources: string[][] };

export const researchGroups = {
  conjugate: {
    title: "Incretin targets", caption: "The drugs differ at the GIP receptor.",
    routes: [
      {
        label: "GIPR", inward: true, verbs: ["activates", "inhibits"],
        steps: [["Tirzepatide", "Peptide", "tirzepatide"], ["GIPR", "GIP receptor", "gip"], ["MariTide", "Antibody arm", "maridebart-cafraglutide"]],
        text: "Tirzepatide activates the GIP receptor. MariTide uses an antibody to block it. A weight change alone cannot tell us what each receptor contributed.",
      },
      {
        label: "GLP-1R", inward: true, verbs: ["activates", "activates"],
        steps: [["Tirzepatide", "Peptide", "tirzepatide"], ["GLP-1R", "GLP-1 receptor", "glp-1"], ["MariTide", "Peptide arms", "maridebart-cafraglutide"]],
        text: "Both drugs activate GLP-1 receptors. Tirzepatide uses a single chain for both targets. MariTide carries two copies of a GLP-1 analog.",
      },
    ],
    sources: [["38316982", "MariTide"], ["30473097", "Tirzepatide"]],
  },
  adiponectin: {
    title: "Adiponectin", caption: "From a single chain to larger assemblies.",
    routes: [
      {
        label: "Assembly", verbs: ["assemble", "associate"],
        steps: [["3 chains", "Full length"], ["Trimer", "Three heads"], ["Larger forms", "Six or more chains"]],
        text: "Three chains make a trimer. Trimers can associate into hexamers and larger complexes. The crystal above shows only the globular portion of a trimer.",
      },
      {
        label: "Muscle", verbs: ["activates", "promotes"],
        steps: [["Adiponectin", "Fat cells", "adiponectin"], ["AMPK", "Muscle signaling"], ["Glucose uptake", "Muscle cells"]],
        text: "AdipoR1 and AdipoR2 mediate adiponectin signaling. In experiments with muscle cells, activating the enzyme AMPK helped increase glucose uptake and fatty acid oxidation.",
      },
    ],
    sources: [["12878598", "Assembly"], ["12802337", "Receptors"], ["12368907", "Muscle experiments"]],
  },
  mitochondrial: {
    title: "Mitochondrial DNA", caption: "Two peptides from different RNA genes.",
    routes: [
      {
        label: "MOTS-c", verbs: ["encodes", "studied in"],
        steps: [["12S rRNA", "Mitochondrial gene"], ["MOTS-c", "16 residues", "mots-c"], ["Muscle", "Exercise study"]],
        text: "The DNA for MOTS-c overlaps the mitochondrial 12S rRNA gene. Ten men took part in a cycling study. The investigators measured naturally occurring MOTS-c in muscle and blood.",
      },
      {
        label: "Humanin", verbs: ["encodes", "tested in"],
        steps: [["16S rRNA", "Mitochondrial gene"], ["Humanin", "24-residue form", "humanin"], ["Cell survival", "Neuronal model"]],
        text: "The humanin sequence maps to the 16S rRNA gene. Neuronal experiments implicated a cytokine receptor complex. A separate structural study examined formylated humanin bound to FPR2.",
      },
    ],
    sources: [["25738459", "MOTS-c"], ["33473109", "Exercise study"], ["19386761", "Neuronal response"], ["35365641", "FPR2"]],
  },
  thymic: {
    title: "Thymosin α1", caption: "Two studies asked different questions.",
    routes: [
      {
        label: "Immune cells", verbs: ["exposed to", "measured"],
        steps: [["Dendritic cells", "Cell experiment"], ["Thymosin α1", "Peptide", "thymosin-alpha-1"], ["IL-12", "Immune signal"]],
        text: "Dendritic cells exposed to fungal material produced interleukin-12 in response to thymosin α1. The study implicated Toll-like receptor signaling. Direct binding to TLR9 remains unproven.",
      },
      {
        label: "Sepsis", verbs: ["compared", "assessed"],
        steps: [["Adults", "Sepsis trial"], ["Two groups", "Thymosin α1 or placebo"], ["Mortality", "Day 28"]],
        text: "The TESTS trial analyzed 1,089 adults with sepsis. The investigators found no statistically significant difference in 28-day mortality between groups.",
      },
    ],
    sources: [["14982877", "Dendritic cells"], ["39814420", "TESTS trial"]],
  },
  fragment: {
    title: "KPV uptake", caption: "From a hormone fragment to a cell assay.",
    routes: [
      {
        label: "Origin", verbs: ["contains", "forms"],
        steps: [["α-MSH", "13 residues", "alpha-msh"], ["Lys–Pro–Val", "Positions 11–13"], ["KPV", "Isolated sequence", "kpv"]],
        text: "The three letters identify the last segment of α-MSH. Experiments with the isolated segment cannot establish that it shares the parent hormone’s effects on appetite or pigmentation.",
      },
      {
        label: "Transport", verbs: ["enters via", "carries into"],
        steps: [["KPV", "Tripeptide", "kpv"], ["PepT1", "Transporter"], ["Intestinal cell", "Culture study"]],
        text: "PepT1 moved the tripeptide into cells. Researchers measured lower inflammatory signaling in cell cultures and separately studied colitis in mice. Transport alone does not identify a signaling receptor.",
      },
    ],
    sources: [["18061177", "Uptake and inflammation"]],
  },
  splice: {
    title: "IGF-1 splicing", caption: "Two forms tested in the same assay.",
    routes: [
      {
        label: "Precursor", verbs: ["produces", "activated"],
        steps: [["IGF-1 gene", "Alternative splicing", "igf-1"], ["IGF-1Ec", "Full-length MGF", "mgf"], ["IGF1R", "Receptor assay"]],
        text: "The full-length form includes the IGF-1 core and an E-domain. At high concentrations it activated IGF1R in the laboratory assay.",
      },
      {
        label: "Fragment", verbs: ["contains", "tested for"],
        steps: [["E-domain", "IGF-1Ec"], ["24 residues", "Isolated end", "mgf"], ["IGF1R activity", "None detected"]],
        text: "The isolated human E-peptide produced no detectable IGF1R activation in the same assay. A separate receptor for the fragment remains hypothetical.",
      },
    ],
    sources: [["https://www.uniprot.org/uniprotkb/P05019/entry", "IGF-1 isoforms"], ["26991004", "Receptor assay"]],
  },
  neuro: {
    title: "Peptide origins", caption: "Two seven-residue analogs share a tail.",
    routes: [
      {
        label: "Semax", verbs: ["take 4–7", "add PGP"],
        steps: [["ACTH", "39 residues", "acth"], ["MEHF", "Four residues"], ["Semax", "MEHFPGP", "semax"]],
        text: "Semax starts with ACTH residues 4–7. In rats, researchers measured higher levels of brain-derived neurotrophic factor in the basal forebrain. That measurement leaves effects on human cognition open.",
      },
      {
        label: "Selank", verbs: ["sequence", "add PGP"],
        steps: [["Tuftsin", "Four residues"], ["TKPR", "Thr–Lys–Pro–Arg"], ["Selank", "TKPRPGP", "selank"]],
        text: "Selank extends tuftsin by three residues. A rat study measured the expression of 84 genes in the frontal cortex. Gene expression cannot establish direct binding to a GABA receptor.",
      },
    ],
    sources: [["16635254", "Semax"], ["36322304", "Tuftsin analog"], ["26924987", "Gene expression"]],
  },
} satisfies Record<string, Panel>;

export const researchInitial = {
  "maridebart-cafraglutide": ["conjugate", 0], adiponectin: ["adiponectin", 0],
  "mots-c": ["mitochondrial", 0], humanin: ["mitochondrial", 1], "thymosin-alpha-1": ["thymic", 0],
  kpv: ["fragment", 1], mgf: ["splice", 0], semax: ["neuro", 0], selank: ["neuro", 1],
} satisfies Record<string, [keyof typeof researchGroups, number]>;

export type ResearchPathSlug = keyof typeof researchInitial;
