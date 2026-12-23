import type { AtlasId } from "./atlas";

type FamilyMap = {
  title: string;
  caption: string;
  lead: string;
  receptors: AtlasId[];
  views: [label: string, slug: string, explanation: string][];
  sources: [label: string, url: string][];
};

const paper = (id: number) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const protein = (id: string) => `https://www.uniprot.org/uniprotkb/${id}/entry`;

export const FAMILY_MAPS = {
  "incretins-metabolic": {
    title: "Receptor network", caption: "One peptide can reach several receptors.",
    lead: "GLP-1 and GIP carry news of a meal from the gut to the pancreas. Some drugs combine their signals in one molecule. Others add glucagon activity or block GIP signaling.",
    receptors: ["GLP1R", "GIPR", "GCGR", "AMY1"],
    views: [
      ["Native", "glp-1", "GLP-1, GIP and glucagon each activate their own receptor in this comparison. Glucagon acts on the liver to raise blood glucose."],
      ["Single", "semaglutide", "Semaglutide activates GLP-1R. Its longer duration changes how long the signal lasts."],
      ["Dual", "tirzepatide", "Tirzepatide activates GLP-1R and GIPR. The two branches show which receptors respond, without assigning equal strength to them."],
      ["Triple", "retatrutide", "Retatrutide adds the glucagon receptor to GLP-1R and GIPR. Separate structures capture the peptide at each target."],
      ["Blockade", "maridebart-cafraglutide", "MariTide pairs two GLP-1 analogs with an antibody that blocks GIPR. The flat end marks blockade."],
    ],
    sources: [["GLP-1R", protein("P43220")], ["Semaglutide", paper(34260945)], ["GIPR", protein("P48546")], ["GCGR", protein("P47871")],
      ["Dual agonism", paper(30473097)], ["Triple agonism", paper(35985340)], ["MariTide", paper(38316982)]],
  },
  "growth-repair": {
    title: "Growth hormone axis", caption: "Feedback shapes growth hormone pulses.",
    lead: "Growth hormone rises in pulses. Signals from the brain and stomach help set the timing. IGF-1 feeds back from the liver and other tissues to limit further release.",
    receptors: ["SSTR2"],
    views: [
      ["Release", "ghrh", "The hypothalamus releases GHRH. It stimulates the anterior pituitary to secrete GH, which promotes IGF-1 production in the liver and other tissues."],
      ["Ghrelin", "ghrelin", "Ghrelin from the stomach can increase growth hormone release through GHS-R1a. GHRH uses a different receptor."],
      ["Inhibition", "somatostatin", "Somatostatin from the hypothalamus acts through receptors including SSTR2 to restrain pituitary GH release. The flat end marks inhibition."],
      ["Feedback", "igf-1", "Rising IGF-1 feeds back to the pituitary and hypothalamus to reduce GH release. The return path shows the pituitary part of that loop."],
    ],
    sources: [["Growth hormone physiology", paper(25905284)], ["Ghrelin receptor", paper(34417468)], ["SSTR2", paper(35210615)], ["IGF receptors", paper(39930003)]],
  },
  "reproductive-gonadal": {
    title: "Reproductive axis", caption: "The timing of GnRH changes the response.",
    lead: "The hypothalamus sends short pulses of GnRH to the pituitary. Repeated pulses, sustained stimulation and receptor blockade produce different patterns of LH and FSH release.",
    receptors: [],
    views: [
      ["Pulses", "gnrh", "Pulses of GnRH stimulate the pituitary to release LH and FSH. Both hormones act on the ovaries or testes. The trace illustrates timing without specifying a pulse interval."],
      ["Sustained", "leuprolide", "Continuous exposure to a GnRH agonist such as leuprolide initially raises LH and FSH. As the pituitary becomes less responsive, both fall."],
      ["Blockade", "cetrorelix", "Cetrorelix competes with GnRH at the pituitary receptor. It can suppress LH release without the initial stimulation seen with a sustained agonist."],
    ],
    sources: [["GnRH physiology", paper(17940457)], ["FSH and LH", paper(34884539)], ["Leuprolide", paper(1794035)],
      ["Cetrorelix label", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89f8f8ee-68ac-4ed0-a7e3-ffd6e0c1290a"]],
  },
  neuropeptides: {
    title: "Sequence and tissue", caption: "Two positions distinguish nine residues.",
    lead: "Oxytocin and vasopressin differ at just two positions. Follow their signals to the uterus, breast, kidney and blood vessels.",
    receptors: ["OXTR"],
    views: [
      ["Sequence", "oxytocin", "Oxytocin has Ile3 and Leu8 where vasopressin has Phe3 and Arg8. Both peptides have a Cys1–Cys6 disulfide ring and an amidated tail."],
      ["Oxytocin", "oxytocin", "Oxytocin activates OXTR. Increased calcium in contractile cells supports uterine contractions and milk ejection."],
      ["Vasopressin", "vasopressin", "Vasopressin acts through V2 to increase water reabsorption in the kidney. V1a signaling can contract vascular smooth muscle."],
    ],
    sources: [["Oxytocin", protein("P01178")], ["Vasopressin", protein("P01185")], ["OXTR", "https://doi.org/10.1038/s41594-022-00728-4"],
      ["V2 complex", paper(33742150)], ["V1a", protein("P37288")]],
  },
  melanocortins: {
    title: "POMC processing", caption: "A precursor gives rise to distinct signals.",
    lead: "Cells cut the same precursor, POMC, into different peptides. ACTH and α-MSH share a stretch of sequence. Which cells respond depends on the receptors they carry.",
    receptors: [],
    views: [
      ["α-MSH", "alpha-msh", "Further processing of ACTH in some tissues yields α-MSH from its first 13 residues. α-MSH activates MC1R, MC3R, MC4R and MC5R."],
      ["ACTH", "acth", "Pituitary cells cleave POMC to release ACTH. The highlighted adrenal pathway uses MC2R with the accessory protein MRAP1 to stimulate cortisol production."],
      ["PT-141", "pt-141", "Bremelanotide is a synthetic cyclic analog, separate from POMC processing. Its label reports activation of all five subtypes and highlights MC1R and MC4R at therapeutic exposure."],
    ],
    sources: [["POMC processing", paper(21208604)], ["MC4R binding", paper(34433901)], ["MC1R", protein("Q01726")], ["MC3R", protein("P41968")], ["MC5R", protein("P33032")], ["ACTH with MC2R", "https://www.rcsb.org/structure/8GY7"],
      ["Bremelanotide label", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf"]],
  },
  "calcium-bone": {
    title: "Calcium balance", caption: "Three tissues regulate blood calcium.",
    lead: "When blood calcium falls, parathyroid hormone helps the kidneys conserve calcium. It also changes how bone releases calcium and how much the intestine absorbs.",
    receptors: ["AMY1"],
    views: [
      ["Kidney", "pth", "Low blood calcium stimulates parathyroid hormone (PTH) release. PTH acts through PTH1R to increase renal calcium reabsorption and promote calcitriol production."],
      ["Intestine", "pth", "Calcitriol, the active form of vitamin D made in the kidney, increases calcium absorption from the intestine. This is an indirect effect of PTH."],
      ["Bone", "pth", "Sustained PTH signaling in bone-forming cells promotes signals that increase osteoclast activity. Bone resorption releases calcium into the blood."],
      ["Calcitonin", "calcitonin", "Calcitonin binds CTR on osteoclasts and inhibits bone resorption. Its role in everyday adult calcium regulation is smaller than that of PTH."],
    ],
    sources: [["PTH1R", paper(37148874)], ["Calcium clamp", paper(8954021)], ["Calcium homeostasis", "https://doi.org/10.2215/CJN.09750913"],
      ["Calcitonin physiology", paper(10519914)], ["Calcitonin complexes", "https://doi.org/10.1126/science.abm9609"]],
  },
} satisfies Record<string, FamilyMap>;

export type MapSlug = keyof typeof FAMILY_MAPS;
export function hasFamilyMap(slug: string): slug is MapSlug {
  return Object.hasOwn(FAMILY_MAPS, slug);
}
