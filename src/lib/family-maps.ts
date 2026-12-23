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
    receptors: ["GLP1R", "GIPR", "GCGR", "AMY1", "CALCR", "INSR", "AMY3", "AMY2", "AMY"],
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
    receptors: ["GHRHR", "IGF1R", "SSTR2", "SSTR5", "GHSR", "GHR", "SSTR1", "SSTR3", "SSTR4", "IGF2R", "INSR_A"],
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
    receptors: ["GNRHR", "LHCGR", "FSHR", "KISS1R"],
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
    receptors: ["OXTR", "AVPR2", "CRHR1", "TRHR", "AVPR1A", "AVPR1B", "CRHR2"],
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
    receptors: ["MC4R", "MC3R", "MC1R", "MC2R", "MC5R"],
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
    receptors: ["CALCR", "AMY1", "PTH1R"],
    views: [
      ["Kidney", "pth", "Low blood calcium stimulates parathyroid hormone (PTH) release. PTH acts through PTH1R to increase renal calcium reabsorption and promote calcitriol production."],
      ["Intestine", "pth", "Calcitriol, the active form of vitamin D made in the kidney, increases calcium absorption from the intestine. This is an indirect effect of PTH."],
      ["Bone", "pth", "Sustained PTH signaling in bone-forming cells promotes signals that increase osteoclast activity. Bone resorption releases calcium into the blood."],
      ["Calcitonin", "calcitonin", "Calcitonin binds CTR on osteoclasts and inhibits bone resorption. Its role in everyday adult calcium regulation is smaller than that of PTH."],
    ],
    sources: [["PTH1R", paper(37148874)], ["Calcium clamp", paper(8954021)], ["Calcium homeostasis", "https://doi.org/10.2215/CJN.09750913"],
      ["Calcitonin physiology", paper(10519914)], ["Calcitonin complexes", "https://doi.org/10.1126/science.abm9609"]],
  },
  "gut-appetite": {
    title: "Gut hormone release", caption: "Where a meal triggers a signal and where fasting takes over.",
    lead: "As food moves through the gut, different cells release signals for digestion and fullness. Between meals, motilin helps coordinate a wave of contractions.",
    receptors: ["CCK1R", "GHSR", "NPY2R", "SCTR", "MLNR", "CCK2R"],
    views: [
      ["CCK", "cck", "Fat and protein stimulate I cells in the upper small intestine. Cholecystokinin prompts the gallbladder to contract and the pancreas to release digestive enzymes."],
      ["Secretin", "secretin", "Acid from the stomach reaches S cells in the duodenum. Secretin signals the pancreatic ducts to release bicarbonate, which helps neutralize the acid."],
      ["PYY", "pyy", "After a meal, L cells in the distal small intestine and colon release peptide YY. The PYY(3–36) form acts at Y2 receptors and contributes to fullness."],
      ["Motilin", "motilin", "Between meals, motilin levels rise and fall. Peaks coincide with strong waves of contraction that start in the stomach and travel into the small intestine."],
    ],
    sources: [["CCK", paper(17940422)], ["Bicarbonate", paper(38221598)], ["PYY", paper(12167864)], ["Motilin", paper(34153172)]],
  },
  adipokines: {
    title: "Signals from fat cells", caption: "Leptin and adiponectin reach different tissues.",
    lead: "Fat cells release leptin and adiponectin into the blood. Follow leptin to the brain and adiponectin to the liver and skeletal muscle.",
    receptors: ["LEPR", "ADIPOR1", "ADIPOR2", "CDH13"],
    views: [
      ["Brain", "leptin", "Leptin reaches the hypothalamus, where its receptor helps regulate appetite. A fall in circulating leptin during fasting signals a decline in available energy."],
      ["Muscle", "adiponectin", "In muscle cell experiments, adiponectin activated AMPK and increased glucose uptake and fatty acid oxidation. AdipoR1 is abundant in skeletal muscle."],
      ["Liver", "adiponectin", "Liver cells express adiponectin receptors, including AdipoR2. In experimental models, adiponectin signaling can reduce glucose production by the liver."],
    ],
    sources: [["Leptin receptor", protein("P48357")], ["Fasting", paper(8717038)], ["Adiponectin receptors", paper(12802337)], ["Muscle and liver", paper(12368907)]],
  },
  "muscle-tgfb": {
    title: "Ligand access", caption: "Follistatin covers the receptor-binding surfaces.",
    lead: "Myostatin limits muscle growth. Activin A uses some of the same receptors. A soluble protein called follistatin can capture either signal before it reaches the cell.",
    receptors: ["ACVR2B", "ACVR2A"],
    views: [
      ["Myostatin", "myostatin", "Mature myostatin forms a dimer. Binding to a type II receptor such as ActRIIB helps recruit a type I receptor. The resulting signal limits muscle growth."],
      ["Activin A", "activin-a", "Activin A can bind ActRIIA or ActRIIB. The type II receptor activates a type I partner, which passes the signal to SMAD2 and SMAD3 inside the cell."],
      ["Follistatin", "follistatin", "Two follistatin molecules wrap around a ligand dimer. They cover surfaces that would otherwise contact receptors. The structures below show both activin A and myostatin in this arrangement."],
    ],
    sources: [["Myostatin", paper(9139826)], ["Receptor signaling", paper(34520530)], ["Follistatin", paper(9785474)],
      ["Activin complex", "https://www.rcsb.org/structure/2P6A"], ["Myostatin complex", "https://www.rcsb.org/structure/3HH2"]],
  },
  cardiovascular: {
    title: "Circulating signals", caption: "Two receptor systems influence the circulation.",
    lead: "The heart releases peptides that help the kidneys excrete sodium and water. Blood vessels also produce signals that change their own tone.",
    receptors: ["APLNR", "NPR1", "NPR2", "NPR3"],
    views: [
      ["ANP", "anp", "When the atria stretch, they release ANP. It activates NPR-A, which makes cyclic GMP. In the kidney, the response promotes sodium and water excretion."],
      ["BNP", "bnp", "The heart releases more BNP during ventricular wall stress. BNP also activates NPR-A. The related blood marker NT-proBNP comes from the same precursor and lacks this receptor activity."],
      ["CNP", "cnp", "Endothelial cells release CNP. It can act locally through NPR-B to raise cyclic GMP in the vessel wall. NPR-C also binds CNP and helps clear it."],
      ["Apelin", "apelin", "Apelin activates APJ, a G protein-coupled receptor. In human infusion studies, apelin increased blood flow in the forearm. The receptor also binds Elabela."],
    ],
    sources: [["ANP", paper(33530911)], ["BNP markers", paper(15948107)], ["NPR-B", protein("P20594")], ["NPR-C", protein("P17342")],
      ["Apelin", paper(20385929)], ["Elabela", paper(28137936)]],
  },
  repair: {
    title: "Evidence by study", caption: "The experiment sets the limit of each conclusion.",
    lead: "A chemical reaction, a cell experiment and a clinical trial answer different questions. Explore what researchers measured for four peptides in this group.",
    receptors: ["IRR", "VSIG4", "IL22RA2"],
    views: [
      ["Glutathione", "glutathione", "Glutathione helps cells manage oxidation. The enzyme glutathione reductase converts oxidized glutathione back to its reduced form. This reaction alone says little about tissue healing."],
      ["TB-500", "tb-500", "In a cell migration experiment, a five-residue breakdown product increased migration. The tested seven-residue fragment did not show the same effect. The study did not measure healing in people."],
      ["BPC-157", "bpc-157", "A retrospective knee pain report had no control group. It cannot establish that BPC-157 caused improvement. The catalog has no confirmed direct receptor for this peptide."],
      ["ARA-290", "ara-290", "A randomized trial of cibinetide in sarcoidosis measured corneal nerve fibers. A change in a nerve measurement and a change in pain are separate outcomes. The proposed receptor remains under study."],
    ],
    sources: [["Redox chemistry", paper(18796312)], ["Fragment experiment", paper(38382158)], ["Knee series", paper(34324435)], ["Cibinetide trial", paper(28475703)]],
  },
  mitochondrial: {
    title: "Mitochondrial DNA", caption: "Two short sequences overlap different ribosomal RNA genes.",
    lead: "The sequences for MOTS-c and humanin map to mitochondrial DNA. Researchers have studied their effects in cells and animals and measured endogenous peptides in people.",
    receptors: ["HN_COMPLEX"],
    views: [
      ["MOTS-c", "mots-c", "The 12S ribosomal RNA gene contains the sequence for the 16-residue peptide MOTS-c. Researchers linked it to AMPK activity in cells and studied insulin sensitivity in mice."],
      ["Humanin", "humanin", "The 24-residue form of humanin maps to the 16S ribosomal RNA gene. In neuronal cell models, researchers implicated a receptor complex containing CNTFRα, WSX-1 and gp130."],
      ["Exercise", "mots-c", "Researchers measured naturally occurring MOTS-c in blood and muscle from ten men who cycled. A separate experiment tested whether giving MOTS-c to mice changed running performance."],
    ],
    sources: [["MOTS-c", paper(25738459)], ["Humanin", "https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/"], ["Neuronal models", paper(19386761)], ["Exercise", paper(33473109)]],
  },
} satisfies Record<string, FamilyMap>;

export type MapSlug = keyof typeof FAMILY_MAPS;
export function hasFamilyMap(slug: string): slug is MapSlug {
  return Object.hasOwn(FAMILY_MAPS, slug);
}
