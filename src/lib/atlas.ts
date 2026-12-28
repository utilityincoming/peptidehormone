import type { ReceptorId } from "./receptor-actions";

export const ATLAS_DIRECTORY = "/families#receptors";
export const ATLAS_METHOD = "/methodology#receptor-binding";

// Keep this small. The search palette and sitemap need titles and paths,
// whereas the route loads the full coordinate records and pathway text.
export const ATLAS = [
  { id: "GLP1R", symbol: "GLP-1R", name: "GLP-1 receptor", family: "incretins-metabolic",
    lead: "Five peptides reach the same pocket. In pancreatic beta cells, activating this receptor amplifies insulin release when glucose rises." },
  { id: "GIPR", symbol: "GIPR", name: "GIP receptor", family: "incretins-metabolic",
    lead: "The gut hormone GIP helps the pancreas respond to a meal. Tirzepatide and retatrutide activate its receptor. The antibody in MariTide blocks it." },
  { id: "GCGR", symbol: "GCGR", name: "Glucagon receptor", family: "incretins-metabolic",
    lead: "Between meals, glucagon signals the liver to release glucose. Retatrutide engages this receptor alongside the receptors for GLP-1 and GIP." },
  { id: "AMY1", symbol: "AMY1", name: "Amylin receptor 1", family: "incretins-metabolic",
    lead: "A partner protein called RAMP1 joins the calcitonin receptor to form AMY1. Compare how the same peptide, cagrilintide, binds with and without that partner." },
  { id: "SSTR2", symbol: "SSTR2", name: "Somatostatin receptor 2", family: "growth-repair",
    lead: "Somatostatin helps limit growth hormone release. Two shorter analogs, octreotide and lanreotide, fit a turn of their peptide ring into the same receptor." },
  { id: "OXTR", symbol: "OXTR", name: "Oxytocin receptor", family: "neuropeptides",
    lead: "Nine amino acids carry a signal from the brain to the uterus and breast. The action of oxytocin depends on which cells receive it." },
  { id: "GHRHR", symbol: "GHRHR", name: "GHRH receptor", family: "growth-repair",
    lead: "A pulse of growth hormone-releasing hormone reaches the pituitary. Its first few residues enter the receptor and help trigger growth hormone release." },
  { id: "IGF1R", symbol: "IGF1R", name: "IGF-1 receptor", family: "growth-repair",
    lead: "Both IGF-1 and IGF-2 bind the extracellular head of this receptor. Two views of IGF-2 show how the surrounding domains can change position." },
  { id: "CALCR", symbol: "CALCR", name: "Calcitonin receptor", family: "calcium-bone",
    lead: "The calcitonin receptor can work alone or pair with a partner protein. Compare how calcitonin and cagrilintide bind with and without RAMP2." },
  { id: "GNRHR", symbol: "GnRHR", name: "GnRH receptor", family: "reproductive-gonadal",
    lead: "Brief pulses of GnRH prompt the pituitary to release LH and FSH. Sustained stimulation can reverse that response. The structure shows the porcine receptor." },
  { id: "SSTR5", symbol: "SSTR5", name: "Somatostatin receptor 5", family: "growth-repair",
    lead: "Somatostatin helps regulate hormone secretion. Two cyclic analogs, octreotide and pasireotide, fit into the same pocket of SSTR5." },
  { id: "APLNR", symbol: "APLNR", name: "Apelin receptor", family: "cardiovascular",
    lead: "Apelin and Elabela activate the same receptor, also called APJ. Researchers captured Elabela bound to a single receptor and to a receptor pair." },
  { id: "GHSR", symbol: "GHSR", name: "Ghrelin receptor", family: "growth-repair",
    lead: "Ghrelin carries an eight-carbon chain on its third amino acid. This small branch fits into a second pocket in the receptor, also called GHS-R1a." },
  { id: "GHR", symbol: "GHR", name: "Growth hormone receptor", family: "growth-repair",
    lead: "One molecule of growth hormone touches two copies of its receptor. Follow each contact from the outside of the cell to the signal that reaches the nucleus." },
  { id: "INSR", symbol: "INSR", name: "Insulin receptor", family: "incretins-metabolic",
    lead: "A saturated insulin receptor can hold four insulin molecules. Inspect the two pairs of binding sites, then trace the signal that helps muscle take up glucose." },
  { id: "LEPR", symbol: "LEPR", name: "Leptin receptor", family: "adipokines",
    lead: "Leptin carries information about energy stores from fat cells to the brain. Three copies of leptin sit around this engineered receptor assembly." },
  { id: "MC4R", symbol: "MC4R", name: "Melanocortin 4 receptor", family: "melanocortins",
    lead: "In the brain, α-MSH activates MC4R and helps limit food intake. The cyclic drug bremelanotide binds the same receptor." },
  { id: "PTH1R", symbol: "PTH1R", name: "PTH type 1 receptor", family: "calcium-bone",
    lead: "Parathyroid hormone and PTH-related protein share a receptor. Compare how the amino end of each peptide fits between its membrane-spanning helices." },
  { id: "ACVR2B", symbol: "ACVR2B", name: "Activin receptor IIB", family: "muscle-tgfb",
    lead: "Activin A and myostatin can both signal through ActRIIB. Follistatin can intercept either protein before it reaches the receptor." },
  { id: "AVPR2", symbol: "AVPR2", name: "Vasopressin V2 receptor", family: "neuropeptides",
    lead: "Vasopressin helps the kidney conserve water. V2 receptors tell collecting duct cells when to move water channels to the surface facing the urine." },
  { id: "CCK1R", symbol: "CCK1R", name: "CCK type 1 receptor", family: "gut-appetite",
    lead: "Cholecystokinin signals that food has reached the intestine. Compare the same eight-residue peptide bound to CCK1R with two different G protein partners." },
  { id: "LHCGR", symbol: "LHCGR", name: "LH and hCG receptor", family: "reproductive-gonadal",
    lead: "Pituitary LH and placental hCG activate the same receptor. Their sources and timing distinguish an ovulatory signal from the signal of early pregnancy." },
  { id: "FSHR", symbol: "FSHR", name: "FSH receptor", family: "reproductive-gonadal",
    lead: "Follicle-stimulating hormone rests on the curved outer surface of its receptor. The response depends on whether the receiving cell is in an ovary or a testis." },
  { id: "NPR1", symbol: "NPR1", name: "Natriuretic peptide receptor A", family: "cardiovascular",
    lead: "ANP and BNP carry signals from the heart. Their receptor, also called NPR-A, makes cyclic GMP inside the cell and helps the kidneys excrete sodium." },
  { id: "NPY2R", symbol: "NPY2R", name: "Neuropeptide Y2 receptor", family: "gut-appetite",
    lead: "A meal prompts the gut to release peptide YY. One form, PYY(3–36), activates Y2 receptors on neurons that help regulate food intake." },
  { id: "MC3R", symbol: "MC3R", name: "Melanocortin 3 receptor", family: "melanocortins",
    lead: "MC3R helps the brain coordinate feeding with energy needs. The same hormone also reaches receptors in skin, where it controls pigment production." },
  { id: "MC1R", symbol: "MC1R", name: "Melanocortin 1 receptor", family: "melanocortins",
    lead: "Skin cells release α-MSH in response to ultraviolet light. MC1R on nearby melanocytes helps determine which pigments they make." },
  { id: "MC2R", symbol: "MC2R", name: "Melanocortin 2 receptor", family: "melanocortins",
    lead: "Adrenal cells use MC2R and its partner MRAP1 to recognize ACTH. Together they connect a pituitary signal to cortisol production." },
  { id: "CRHR1", symbol: "CRHR1", name: "CRH receptor 1", family: "neuropeptides",
    lead: "The hypothalamus sends corticotropin-releasing hormone to the pituitary. CRHR1 receives that signal and helps set the timing of ACTH release." },
  { id: "KISS1R", symbol: "KISS1R", name: "Kisspeptin receptor", family: "reproductive-gonadal",
    lead: "Kisspeptin activates KISS1R on neurons that release GnRH. This connection helps initiate puberty and sustain reproductive hormone pulses." },
  { id: "TRHR", symbol: "TRHR", name: "TRH receptor", family: "neuropeptides",
    lead: "Just three amino acids carry a signal from the hypothalamus to the pituitary. TRH binding starts a sequence that regulates thyroid hormone production." },
  { id: "SSTR1", symbol: "SSTR1", name: "Somatostatin receptor 1", family: "growth-repair",
    lead: "Somatostatin can slow secretion through five receptor subtypes. At SSTR1, the cyclic drug pasireotide occupies a pocket between the receptor helices." },
  { id: "SSTR3", symbol: "SSTR3", name: "Somatostatin receptor 3", family: "growth-repair",
    lead: "Some neurons concentrate SSTR3 on a tiny projection called a primary cilium. Its location helps determine where a cell can detect somatostatin." },
  { id: "SSTR4", symbol: "SSTR4", name: "Somatostatin receptor 4", family: "growth-repair",
    lead: "The two cysteines of somatostatin close a ring. At SSTR4, this ring carries the part of the hormone that reaches deep into the receptor." },
  { id: "SCTR", symbol: "SCTR", name: "Secretin receptor", family: "gut-appetite",
    lead: "When stomach acid enters the small intestine, secretin signals the pancreatic ducts to release bicarbonate. This helps neutralize the acid." },
  { id: "MLNR", symbol: "MLNR", name: "Motilin receptor", family: "gut-appetite",
    lead: "Between meals, waves of contractions sweep through the stomach and small intestine. Motilin helps time the strongest phase of this cycle." },
  { id: "AMY3", symbol: "AMY3", name: "Amylin receptor 3", family: "incretins-metabolic",
    lead: "RAMP3 pairs with the calcitonin receptor to make AMY3. Compare the way cagrilintide sits alongside this two-protein receptor with its position at AMY2." },
  { id: "AMY2", symbol: "AMY2", name: "Amylin receptor 2", family: "incretins-metabolic",
    lead: "Adding RAMP2 to the calcitonin receptor changes how the assembly recognizes peptides. Cagrilintide binds across its outer domain and membrane pocket." },
  { id: "MC5R", symbol: "MC5R", name: "Melanocortin 5 receptor", family: "melanocortins",
    lead: "MC5R responds to the same peptide that activates pigment cells and feeding circuits. In secretory glands, researchers have linked it to the release of lipids." },
  { id: "AVPR1A", symbol: "AVPR1A", name: "Vasopressin V1a receptor", family: "neuropeptides",
    lead: "Vasopressin activates V1a on vascular smooth muscle. A rise in calcium helps the muscle contract and narrow the vessel." },
  { id: "AVPR1B", symbol: "AVPR1B", name: "Vasopressin V1b receptor", family: "neuropeptides",
    lead: "Vasopressin reaches the anterior pituitary through portal blood. There it works with CRH to stimulate ACTH release during stress." },
  { id: "CRHR2", symbol: "CRHR2", name: "CRH receptor 2", family: "neuropeptides",
    lead: "CRHR2 recognizes several members of the corticotropin-releasing hormone family. Urocortin 1 shows how a long peptide reaches from the outer domain into the membrane." },
  { id: "CCK2R", symbol: "CCK2R", name: "CCK type 2 receptor", family: "gut-appetite",
    lead: "Cholecystokinin and gastrin share a short sequence at their ends. CCK2R recognizes both peptides and helps regulate acid secretion in the stomach." },
  { id: "ADIPOR1", symbol: "ADIPOR1", name: "Adiponectin receptor 1", family: "adipokines",
    lead: "AdipoR1 spans the membrane seven times. Its amino end faces the cell interior, reversing the orientation familiar from G protein-coupled receptors." },
  { id: "ADIPOR2", symbol: "ADIPOR2", name: "Adiponectin receptor 2", family: "adipokines",
    lead: "AdipoR2 contains a cavity that can accommodate a fatty acid. In the liver, adiponectin signaling helps coordinate how cells process lipids." },
  { id: "NPR2", symbol: "NPR2", name: "Natriuretic peptide receptor B", family: "cardiovascular",
    lead: "In the growth plate, C-type natriuretic peptide activates NPR-B. An enzyme on the inside of this receptor makes the messenger cyclic GMP." },
  { id: "NPR3", symbol: "NPR3", name: "Natriuretic peptide receptor C", family: "cardiovascular",
    lead: "NPR-C captures natriuretic peptides at the cell surface and helps remove them from circulation. Compare how three peptide rings fit between its outer domains." },
  { id: "IGF2R", symbol: "IGF2R", name: "IGF-2 receptor", family: "growth-repair",
    lead: "IGF2R captures IGF-2 and carries it into cells for degradation. By removing IGF-2, this receptor limits how much reaches growth-promoting receptors." },
  { id: "AMY", symbol: "AMY", name: "Amylin receptors", family: "incretins-metabolic",
    lead: "A single calcitonin receptor can pair with three different partners. Switch between them to see how each accommodates cagrilintide." },
  { id: "INSR_A", symbol: "IR-A", name: "Insulin receptor isoform A", family: "growth-repair",
    lead: "IGF-2 can activate the shorter form of the insulin receptor. Two structures capture different numbers of growth factor molecules on the same receptor type." },
  { id: "ACVR2A", symbol: "ACVR2A", name: "Activin receptor type IIA", family: "muscle-tgfb",
    lead: "Activin A brings two types of receptor together. ActRIIA binds the growth factor and phosphorylates a type I partner that carries the signal onward." },
  { id: "CDH13", symbol: "CDH13", name: "T-cadherin", family: "adipokines",
    lead: "A lipid anchor holds T-cadherin on the outer face of the cell. It captures large assemblies of adiponectin despite lacking a tail inside the cell." },
  { id: "HN_COMPLEX", symbol: "Humanin", name: "Proposed humanin receptor", family: "mitochondrial",
    lead: "Which proteins help neurons respond to humanin? Cell experiments implicate three surface proteins in a protective response to this mitochondrial peptide." },
  { id: "IRR", symbol: "IRR", name: "Innate repair receptor", family: "repair",
    lead: "Researchers have proposed that two cytokine receptor chains work together in tissue protection. Experiments with cibinetide and clinical measurements address different parts of that hypothesis." },
  { id: "VSIG4", symbol: "VSIG4", name: "Complement receptor CRIg", family: "repair",
    lead: "Macrophages use CRIg to recognize particles tagged by complement. A separate experiment measured how full-length thymosin β4 binds to this protein." },
  { id: "IL22RA2", symbol: "IL22RA2", name: "Interleukin-22 binding protein", family: "repair",
    lead: "This soluble protein captures IL-22 before it can reach a cell surface receptor. Researchers have also measured binding to thymosin β4, with the functional consequences still open." },
] as const satisfies readonly { id: ReceptorId; symbol: string; name: string; family: string; lead: string }[];

export type AtlasEntry = (typeof ATLAS)[number];
export type AtlasId = AtlasEntry["id"];
export function receptorClass(id: AtlasId) {
  switch (id) {
    case "AMY": return "Class B1 GPCR with RAMP";
    case "INSR_A": return "Receptor tyrosine kinase";
    case "CDH13": return "GPI-anchored cadherin";
    case "HN_COMPLEX": return "Proposed cytokine receptor complex";
    case "IRR": return "Proposed cytokine receptor complex";
    case "VSIG4": return "Complement receptor";
    case "IL22RA2": return "Soluble cytokine binding protein";
    case "GHR": case "LEPR": return "Class I cytokine receptor";
    case "ACVR2A": case "ACVR2B": return "Receptor serine/threonine kinase";
    case "IGF2R": return "Mannose 6-phosphate receptor";
    case "NPR3": return "Natriuretic peptide clearance receptor";
    case "ADIPOR1": case "ADIPOR2": return "Adiponectin receptor · PAQR family";
    case "AMY2": return "Class B1 GPCR with RAMP2";
    case "AMY3": return "Class B1 GPCR with RAMP3";
    case "NPR2": case "NPR1": return "Receptor guanylyl cyclase";
    case "INSR": case "IGF1R": return "Receptor tyrosine kinase";
    case "AMY1": return "Class B1 GPCR with RAMP1";
    case "NPY2R": case "MC1R": case "MC2R": case "MC3R": case "KISS1R": case "TRHR":
    case "SSTR1": case "SSTR3": case "SSTR4": case "MLNR":
    case "AVPR1A": case "AVPR1B": case "MC5R": case "CCK2R":
    case "GHSR": case "MC4R": case "AVPR2": case "CCK1R": case "LHCGR": case "FSHR":
    case "SSTR2": case "SSTR5": case "OXTR": case "GNRHR": case "APLNR":
      return "Class A G protein-coupled receptor";
    case "CRHR2": case "SCTR": case "CRHR1": case "GLP1R": case "GCGR": case "GIPR": case "CALCR": case "GHRHR": case "PTH1R":
      return "Class B1 G protein-coupled receptor";
  }
}

export function receptorRowId(id: AtlasId) {
  return `receptor-${id.toLowerCase()}`;
}

export function atlasPath(id: AtlasId) {
  return `/receptors/${id.toLowerCase()}`;
}
export function ligandRowId(slug: string) {
  return `ligand-${slug}`;
}

export function atlasEntry(slug: string) {
  return ATLAS.find(entry => entry.id.toLowerCase() === slug);
}

export function atlasImage(id: string, view: string, width = 1440, folder = "atlas") {
  return `/artwork/${folder}/${id.toLowerCase()}-${view}-${width}.webp`;
}
