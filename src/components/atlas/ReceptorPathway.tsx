import { ReceptorComparison, type ComparisonRow } from "./ReceptorComparison";
import { analogGroups } from "../figure/AnalogPathways";
import { Fragment } from "react";
import Link from "next/link";
import { atlasPath, type AtlasEntry, type AtlasId } from "@/lib/atlas";
import { inkPairForFamily } from "@/lib/figure-palette";
import { RECEPTOR_AFFINITIES } from "@/lib/receptor-affinities";
import { FigurePlate } from "../figure/FigurePlate";
import { PathwayExplorer, type Route } from "../figure/PathwayExplorer";
import styles from "./atlas.module.css";

const routes: Record<AtlasId, { title: string; caption: string; sources: string[][]; views: Route[] }> = {
  GLP1R: {
    title: "Glucose sets the context", caption: "The beta cell amplifies a meal signal.",
    sources: [["P43220", "GLP-1R"], ["30473097", "Dual agonism"], ["35985340", "Triple agonism"]],
    views: [
      { label: "After a meal", steps: [["GLP-1", "Gut L cell", "glp-1"], ["GLP-1R", "Beta cell"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "Nutrients stimulate GLP-1 release from the gut. In pancreatic beta cells, GLP-1R signals through Gs to raise cyclic AMP." },
      { label: "Insulin", steps: [["Glucose", "Nutrient"], ["Insulin release", "Beta cell", "insulin"], ["cAMP", "GLP-1R signal"]],
        verbs: ["triggers", "amplifies"], inward: true, text: "Rising glucose triggers insulin secretion. Cyclic AMP amplifies that response, so the insulin signal depends on the glucose concentration." },
      { label: "Co-agonists", steps: [["Tirzepatide", "Two targets", "tirzepatide"], ["GLP-1R", "Shared target"], ["Retatrutide", "Three targets", "retatrutide"]],
        verbs: ["activates", "activates"], inward: true, text: "Both peptides also activate GIPR. Retatrutide adds glucagon receptor activity. Counting targets tells us little about the strength of a response." },
    ],
  },
  GIPR: {
    title: "One target, two directions", caption: "Activation and blockade at GIPR.",
    sources: [["P48546", "GIPR"], ["30473097", "Tirzepatide"], ["38316982", "AMG 133"]],
    views: [
      { label: "GIP", steps: [["GIP", "Gut K cell", "gip"], ["GIPR", "Beta cell"], ["Insulin", "After a meal", "insulin"]],
        verbs: ["activates", "amplifies"], text: "Gut K cells release GIP in response to nutrients. GIPR signaling amplifies insulin secretion when blood glucose rises." },
      { label: "Tirzepatide", steps: [["GIPR", "Receptor"], ["Tirzepatide", "One peptide", "tirzepatide"], ["GLP-1R", "Receptor"]],
        verbs: ["activates", "activates"], outward: true, text: "Tirzepatide activates both receptors in cell assays. Each deposited structure captures one receptor at a time." },
      { label: "MariTide", steps: [["GIPR", "Antibody target"], ["MariTide", "Conjugate", "maridebart-cafraglutide"], ["GLP-1R", "Peptide target"]],
        verbs: ["inhibits", "activates"], outward: true, text: "The antibody blocks GIPR while the attached peptides activate GLP-1R. This schematic describes receptor assays. None of the three GIPR structures above contains MariTide." },
    ],
  },
  GCGR: {
    title: "How the liver supplies glucose", caption: "Two sources of glucose in the liver.",
    sources: [["P47871", "GCGR"], ["10.1038/nrendo.2017.80", "Hepatic glucose metabolism"], ["10.1126/science.aaz5346", "Glucagon binding"], ["35985340", "Retatrutide"]],
    views: [
      { label: "Fasting", steps: [["Glucagon", "Islet alpha cell", "glucagon"], ["GCGR", "Liver cell"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "As glucose falls, pancreatic alpha cells release glucagon. The glucagon receptor on liver cells signals through Gs and increases cyclic AMP." },
      { label: "Stored glucose", steps: [["cAMP", "Messenger"], ["PKA", "Protein kinase"], ["Glycogen", "Breakdown"]],
        verbs: ["activates", "mobilizes"], text: "Protein kinase A starts a cascade that activates glycogen breakdown. The liver can quickly release glucose from this stored supply." },
      { label: "New glucose", steps: [["Glucagon", "Hormone", "glucagon"], ["Gluconeogenesis", "Liver"], ["Glucose", "Blood"]],
        verbs: ["promotes", "supplies"], text: "The liver can also make glucose from smaller molecules such as lactate. Glucagon supports this pathway as the fast continues and glycogen stores decline." },
    ],
  },
  AMY1: {
    title: "What RAMP1 changes", caption: "The partner protein changes the target.",
    sources: [["10.1038/s41467-025-58680-y", "Cagrilintide complexes"], ["41109426", "Eloralintide assays"], ["10.1126/science.abm9609", "Amylin receptors"]],
    views: [
      { label: "Assembly", steps: [["CTR", "Receptor"], ["AMY1", "Complex"], ["RAMP1", "Partner"]],
        verbs: ["subunit", "subunit"], inward: true, text: "RAMP1 is a receptor activity-modifying protein. Pairing the calcitonin receptor with RAMP2 or RAMP3 instead gives AMY2 or AMY3." },
      { label: "Cagrilintide", steps: [["AMY1", "With RAMP1"], ["Cagrilintide", "Peptide", "cagrilintide"], ["CTR", "Alone"]],
        verbs: ["binds", "binds"], outward: true, text: "Researchers captured cagrilintide at both receptor assemblies. The structures show where the peptide sits in each complex." },
      { label: "Eloralintide", steps: [["AMY1", "Higher potency"], ["Eloralintide", "Cell assay", "eloralintide"], ["CTR", "Lower potency"]],
        verbs: ["activates", "activates"], outward: true, text: "Eloralintide activated human AMY1 at lower concentrations than CTR alone in the reported assay. Its binding pose remains unresolved here." },
    ],
  },
  SSTR2: {
    title: "A signal that limits secretion", caption: "Somatostatin and its analogs at SSTR2.",
    sources: [["P30874", "SSTR2"], ["35210615", "Somatostatin and octreotide"], ["10.1038/s41421-022-00405-2", "Lanreotide"]],
    views: [
      { label: "Pituitary", steps: [["SST-14", "Somatostatin", "somatostatin"], ["SSTR2", "Pituitary cell"], ["GH release", "Growth hormone", "growth-hormone"]],
        verbs: ["activates", "inhibits"], text: "Somatostatin activates inhibitory G proteins through SSTR2. This can reduce cyclic AMP and limit growth hormone secretion by the anterior pituitary." },
      { label: "Analogs", steps: [["Octreotide", "Eight residues", "octreotide"], ["SSTR2", "Shared target"], ["Lanreotide", "Eight residues", "lanreotide"]],
        verbs: ["activates", "activates"], inward: true, text: "Both cyclic analogs act at SSTR2 and SSTR5. Receptor binding and the amount of hormone a cell releases are separate measurements." },
    ],
  },
  OXTR: {
    title: "From a peptide to a contraction", caption: "Calcium links OXTR to contraction.",
    sources: [["P30559", "OXTR"], ["10.1038/s41467-022-31325-0", "G protein coupling"], ["P30518", "V2 receptor"]],
    views: [
      { label: "Calcium", steps: [["Oxytocin", "OXTR activation", "oxytocin"], ["PLC", "Via Gq"], ["Ca²⁺ release", "Via IP₃"]],
        verbs: ["activates", "promotes"], text: "Oxytocin can recruit Gq through OXTR. Phospholipase C generates IP₃, which opens channels that release calcium from intracellular stores. Other coupling routes also exist." },
      { label: "Tissues", steps: [["Uterus", "Smooth muscle"], ["Oxytocin", "OXTR signal", "oxytocin"], ["Breast", "Myoepithelial cells"]],
        verbs: ["contracts", "contracts"], outward: true, text: "Contraction of uterine smooth muscle contributes to labor. In the breast, myoepithelial cells contract around milk-producing structures and eject milk." },
      { label: "Vasopressin", steps: [["Vasopressin", "Related peptide", "vasopressin"], ["V2", "Kidney"], ["Water uptake", "Collecting duct"]],
        verbs: ["activates", "increases"], text: "Vasopressin differs from oxytocin at positions 3 and 8. Its V2 receptor signals through cyclic AMP to increase water reabsorption in the kidney." },
    ],
  },
  GHRHR: {
    title: "How a pulse reaches the pituitary", caption: "GHRH and three changes to its sequence.",
    sources: [["Q02643", "GHRHR"], ["25905284", "Growth hormone physiology"], ["18031173", "Sermorelin"], ["18057338", "Tesamorelin"], ["15817669", "Albumin binding"], ["16352683", "CJC-1295"]],
    views: [
      { label: "Signal", steps: [["GHRH", "Hypothalamus", "ghrh"], ["GHRHR", "Pituitary"], ["GH release", "Via cAMP", "growth-hormone"]],
        verbs: ["activates", "promotes"], text: "GHRH reaches pituitary cells through the portal circulation. The receptor activates Gs and raises cyclic AMP. This helps the cells release growth hormone." },
      ...analogGroups.growthAnalogs.routes.slice(0, 2),
    ],
  },
  IGF1R: {
    title: "From the receptor head to the cell", caption: "Two growth factors share a receptor.",
    sources: [["P08069", "IGF1R"], ["21524684", "IGF-2 signaling"], ["19633297", "LR3 cell study"], ["26991004", "MGF assay"]],
    views: [
      { label: "Binding", steps: [["IGF-1", "Growth factor", "igf-1"], ["IGF1R", "Cell surface"], ["IGF-2", "Growth factor", "igf-2"]],
        verbs: ["activates", "activates"], inward: true, text: "Both growth factors can activate IGF1R. The two binding sites visible in the IGF-1 crystal belong to one assembly. Other experiments can capture different numbers of bound molecules." },
      { label: "Kinase", steps: [["IGF1R", "Active kinase"], ["IRS proteins", "Adaptors"], ["PI3K", "Lipid kinase"]],
        verbs: ["modifies", "recruit"], text: "The receptor adds phosphate groups to tyrosines on its intracellular chains and on substrates such as IRS proteins. These proteins recruit PI3K, one route to growth and survival signals." },
      { label: "Cell assays", steps: [["LR3-IGF-1", "Analog", "igf-1-lr3"], ["IGF1R", "Receptor"], ["MGF fragment", "No activation", "mgf"]],
        verbs: ["activates", "tested at"], inward: true, text: "LR3-IGF-1 stimulated receptor phosphorylation in cultured cells. In a separate assay, the isolated MGF E-peptide showed no activation. That result applies to the fragment alone." },
    ],
  },
  CALCR: {
    title: "How a partner changes the receptor", caption: "The same receptor chain forms three amylin receptors.",
    sources: [["P30988", "Calcitonin receptor"], ["10519914", "Calcitonin physiology"], ["10.1126/science.abm9609", "Receptor complexes"], ["40204768", "Cagrilintide"]],
    views: [
      { label: "Bone", steps: [["Calcitonin", "Thyroid C cells", "calcitonin"], ["CTR", "Osteoclast"], ["Resorption", "Bone"]],
        verbs: ["activates", "inhibits"], text: "Calcitonin binds CTR on osteoclasts and slows the breakdown of bone. The gene that encodes CTR is called CALCR." },
      { label: "RAMPs", steps: [["RAMP1", "Partner"], ["CTR", "Shared chain"], ["RAMP2", "Partner"]],
        verbs: ["joins", "joins"], inward: true, text: "RAMP1 pairs with CTR to form the AMY1 receptor. RAMP2 gives AMY2 and RAMP3 gives AMY3. The partner can alter how a receptor responds to a peptide." },
      { label: "Cagrilintide", steps: [["CTR", "Alone"], ["Cagrilintide", "Analog", "cagrilintide"], ["AMY2", "CTR + RAMP2"]],
        verbs: ["binds", "binds"], outward: true, text: "The structures show the same 37-residue peptide in two assemblies. A separate assay is needed to compare the concentrations that activate them." },
    ],
  },
  GNRHR: {
    title: "Why timing matters", caption: "Pulses, sustained stimulation and blockade at GnRHR.",
    sources: analogGroups.gnrhDrugs.sources,
    views: analogGroups.gnrhDrugs.routes,
  },
  SSTR5: {
    title: "How SSTR5 limits secretion", caption: "SSTR5 and SSTR2 share several ligands.",
    sources: [["P35346", "SSTR5"], ["P30874", "SSTR2"], ["38885377", "Octreotide"], ["10.1038/s41401-024-01314-8", "Pasireotide"]],
    views: [
      { label: "Somatostatin", steps: [["SST-14", "Somatostatin", "somatostatin"], ["SSTR5", "Pituitary cell"], ["GH release", "Growth hormone", "growth-hormone"]],
        verbs: ["activates", "inhibits"], text: "SSTR5 couples to inhibitory G proteins. In the pituitary, signaling through somatostatin receptors helps limit growth hormone secretion." },
      { label: "Octreotide", steps: [["SSTR2", "Subtype 2"], ["Octreotide", "Eight residues", "octreotide"], ["SSTR5", "Subtype 5"]],
        verbs: ["activates", "activates"], outward: true, text: "Octreotide activates both receptors. The SSTR2 structure includes the terminal threoninol. The SSTR5 model substitutes threonine at the same position." },
      { label: "Pasireotide", steps: [["SSTR2", "Subtype 2"], ["Pasireotide", "Six residues", "pasireotide"], ["SSTR5", "Subtype 5"]],
        verbs: ["binds", "binds"], outward: true, text: "Pasireotide displaced half the tracer at a lower concentration at SSTR5 than at SSTR2 in the same assay. The values below describe binding. They cannot predict a clinical response." },
    ],
  },
  APLNR: {
    title: "Two signals in the circulation", caption: "Apelin and Elabela share APJ.",
    sources: [["P35414", "APJ"], ["28137936", "Elabela"], ["10.1016/j.cell.2024.02.004", "Apelin binding"], ["10.1038/s41594-022-00797-5", "Receptor assemblies"]],
    views: [
      { label: "Ligands", steps: [["Apelin", "APLN gene", "apelin"], ["APJ", "APLNR gene"], ["Elabela", "APELA gene", "elabela"]],
        verbs: ["activates", "activates"], inward: true, text: "Two different genes encode the precursors of apelin and Elabela. The structures show the ends of the peptides entering a shared pocket." },
      { label: "Gi signal", steps: [["Apelin", "Ligand", "apelin"], ["APJ", "Gi coupling"], ["Cyclase", "Adenylyl cyclase"]],
        verbs: ["activates", "inhibits"], text: "APJ can signal through Gi to inhibit adenylyl cyclase, lowering cyclic AMP. The pathway a cell uses depends in part on which signaling proteins it expresses." },
      { label: "Receptor pair", steps: [["ELA-32", "Peptide D", "elabela"], ["APJ pair", "Two receptors"], ["ELA-32 copy", "Peptide E"]],
        verbs: ["binds", "binds"], inward: true, text: "In the dimer structure, each receptor binds a separate Elabela molecule. The reconstruction alone cannot tell us how often these pairs form in a blood vessel." },
    ],
  },
  GHSR: {
    title: "How ghrelin reaches the pituitary and brain", caption: "Two responses to acylated ghrelin.",
    sources: [["Q92847", "GHSR"], ["10604470", "Ghrelin discovery"], ["34417468", "Acyl binding"], ["25905284", "GH physiology"], ["25331030", "Ipamorelin"], ["11739476", "Human food intake"]],
    views: [
      { label: "Growth hormone", steps: [["Ghrelin", "Stomach", "ghrelin"], ["GHSR", "Pituitary"], ["GH release", "Somatotroph", "growth-hormone"]],
        verbs: ["activates", "stimulates"], text: "The octanoyl group on Ser3 helps ghrelin activate GHSR. In pituitary cells, Gq signaling raises intracellular calcium and promotes growth hormone release." },
      { label: "Appetite", steps: [["Ghrelin", "Blood", "ghrelin"], ["GHSR", "Hypothalamus"], ["Hunger", "Brain circuits"]],
        verbs: ["activates", "promotes"], text: "Ghrelin also acts on neurons involved in feeding. In a controlled human study, participants ate more at a buffet after a ghrelin infusion than after saline." },
      { label: "Secretagogues", steps: [["Ghrelin", "Endogenous", "ghrelin"], ["GHSR", "Shared target"], ["Ipamorelin", "Synthetic", "ipamorelin"]],
        verbs: ["activates", "activates"], inward: true, text: "Ipamorelin can stimulate growth hormone release through GHSR. The structure above shows how ghrelin binds. It leaves the precise position of ipamorelin in the pocket open." },
    ],
  },
  GHR: {
    title: "From a receptor pair to the nucleus", caption: "Growth hormone signaling through JAK2 and STAT5.",
    sources: [["P10912", "GHR"], ["1549776", "Receptor pair"], ["25905284", "GH physiology"], ["11673763", "Fragment study"]],
    views: [
      { label: "At the membrane", steps: [["GH", "Pituitary", "growth-hormone"], ["GHR pair", "Cell surface"], ["JAK2", "Inside cell"]],
        verbs: ["binds", "activates"], text: "Growth hormone contacts two receptor chains. A change in their arrangement activates the associated kinase JAK2 inside the cell. The crystal contains only the outer domains of the receptors." },
      { label: "In the liver", steps: [["JAK2", "Kinase"], ["STAT5", "Transcription factor"], ["IGF-1", "Liver output", "igf-1"]],
        verbs: ["activates", "induces"], text: "JAK2 phosphorylates STAT5. Activated STAT5 enters the nucleus and helps turn on IGF1 transcription in liver cells. Circulating IGF-1 can then act through its own receptor." },
      { label: "GH fragment", steps: [["GH", "Parent protein", "growth-hormone"], ["AOD-9604", "Modified fragment", "aod-9604"], ["No activation", "GHR assay"]],
        verbs: ["inspired", "showed"], text: "AOD-9604 derives from a short region of growth hormone. Researchers found no activation of the human GH receptor in their cell assay, so the full hormone complex cannot serve as a binding model for this fragment." },
    ],
  },
  INSR: {
    title: "How insulin changes glucose uptake", caption: "Receptor phosphorylation and glucose transport in muscle.",
    sources: [["P06213", "Insulin receptor"], ["31727777", "Saturated receptor"], ["P14672", "GLUT4"], ["35066003", "Glucose metabolism"]],
    views: [
      { label: "Activation", steps: [["Insulin", "Beta cell", "insulin"], ["INSR", "Receptor pair"], ["IRS proteins", "Cell interior"]],
        verbs: ["activates", "modifies"], text: "Insulin binding changes the shape of a preassembled receptor. Inside the cell, its kinase domains phosphorylate each other and then insulin receptor substrate proteins. The structure above ends outside the membrane." },
      { label: "Glucose uptake", steps: [["PI3K", "IRS partner"], ["AKT", "Kinase"], ["GLUT4", "Cell surface"]],
        verbs: ["signals to", "mobilizes"], text: "In muscle and fat cells, the PI3K–AKT pathway helps vesicles carrying GLUT4 fuse with the cell membrane. With more transporters at the surface, glucose enters the cell more readily." },
      { label: "Occupancy", steps: [["E/F + G/H", "Two insulins"], ["INSR", "Saturated"], ["I/J + K/L", "Two insulins"]],
        verbs: ["bind", "bind"], inward: true, text: "Each insulin molecule has two chains. The eight chain letters therefore represent four hormones. A saturated preparation tells us how many fit under these conditions, while the number needed for a response depends on the assay." },
    ],
  },
  LEPR: {
    title: "How the brain reads energy stores", caption: "Leptin concentration and cellular response.",
    sources: [["P48357", "Leptin receptor"], ["36959263", "Receptor assembly"], ["8717038", "Fasting response"], ["34084149", "Leptin resistance"]],
    views: [
      { label: "Energy stores", steps: [["Leptin", "Fat cells", "leptin"], ["LEPR", "Hypothalamus"], ["STAT3", "Gene regulation"]],
        verbs: ["binds", "signals to"], text: "Fat cells release leptin into the blood. The long form of its receptor activates JAK2 and STAT3 in responsive neurons, changing the expression of genes involved in appetite." },
      { label: "Fasting", steps: [["Fasting", "Low intake"], ["Leptin", "Blood level", "leptin"], ["LEPR signal", "Brain"]],
        verbs: ["lowers", "regulates"], text: "Leptin levels can fall during fasting before much body fat is lost. Experiments in mice linked this drop to changes in endocrine activity that conserve energy." },
      { label: "Resistance", steps: [["High leptin", "Blood", "leptin"], ["Brain", "Target tissue"], ["Weak response", "Resistance"]],
        verbs: ["signals to", "can show"], text: "In leptin resistance, abundant circulating hormone produces less response than expected. Transport into the brain and signaling inside neurons can both limit the response. A purified receptor assembly cannot measure either process." },
    ],
  },
  MC4R: {
    title: "How a melanocortin signal affects feeding", caption: "Two routes to the same receptor pocket.",
    sources: [["P32245", "MC4R"], ["10.1038/s41422-021-00552-3", "Peptide recognition"]],
    views: [
      { label: "Appetite", steps: [["α-MSH", "POMC neurons", "alpha-msh"], ["MC4R", "Brain"], ["Satiety", "Feeding circuits"]],
        verbs: ["activates", "promotes"], text: "Neurons process the precursor POMC to make α-MSH. When α-MSH stimulates MC4R on downstream neurons, it helps limit food intake." },
      { label: "Cyclic peptide", steps: [["α-MSH", "Endogenous", "alpha-msh"], ["MC4R", "Shared pocket"], ["PT-141", "Bremelanotide", "pt-141"]],
        verbs: ["activates", "activates"], inward: true, text: "Bremelanotide contains a ring that constrains its shape. Both peptides activate MC4R and can signal through Gs to raise cyclic AMP. The structure shows the cyclic drug in the pocket." },
    ],
  },
  PTH1R: {
    title: "One receptor in kidney and developing bone", caption: "Circulating PTH and local PTHrP.",
    sources: [["Q03431", "PTH1R"], ["37148874", "Peptide structures"], ["8954021", "Calcium balance"], ["10.2215/CJN.09750913", "Kidney physiology"], ["34224692", "PTH peptides in bone"]],
    views: [
      { label: "Kidney", steps: [["PTH", "Parathyroid", "pth"], ["PTH1R", "Kidney tubule"], ["Calcium", "Reabsorption"]],
        verbs: ["activates", "conserves"], text: "A drop in blood calcium promotes PTH secretion. In the kidney, PTH increases calcium reabsorption in the distal nephron and reduces phosphate reabsorption in the proximal tubule." },
      { label: "Growth plate", steps: [["PTHrP", "Local signal", "pthrp"], ["PTH1R", "Chondrocyte"], ["Maturation", "Growth plate"]],
        verbs: ["activates", "delays"], text: "In developing bone, nearby cells supply PTHrP. Signaling through PTH1R delays the transition of growth plate chondrocytes into enlarged, mature cells." },
    ],
  },
  ACVR2B: {
    title: "Where activin and myostatin signals meet", caption: "Receptor recruitment and ligand capture.",
    sources: [["Q13705", "ActRIIB"], ["34520530", "Activin signaling"], ["14517293", "Myostatin"], ["9785474", "Follistatin"]],
    views: [
      { label: "Activin A", steps: [["Activin A", "Dimer", "activin-a"], ["ActRIIB", "Type II"], ["ALK4", "Type I"]],
        verbs: ["binds", "activates"], text: "Activin A brings type II and type I receptors together. ActRIIB phosphorylates the type I receptor ALK4, which can then activate SMAD2 and SMAD3. The crystal shows the first binding step." },
      { label: "Myostatin", steps: [["Myostatin", "Muscle", "myostatin"], ["ActRIIB", "Type II"], ["SMAD2/3", "Gene regulation"]],
        verbs: ["binds", "signals to"], text: "Myostatin can use ActRIIB and a type I partner to activate SMAD2 and SMAD3 in muscle cells. This pathway helps restrain skeletal muscle growth." },
      { label: "Follistatin", steps: [["Activin A", "Free ligand", "activin-a"], ["Follistatin", "Binding protein", "follistatin"], ["Myostatin", "Free ligand", "myostatin"]],
        verbs: ["captures", "captures"], outward: true, text: "Follistatin binds the ligands outside the cell. By covering surfaces they use to contact receptors, it reduces the amount of ligand available to signal." },
    ],
  },
  AVPR2: {
    title: "How the collecting duct saves water", caption: "The V2 receptor controls the location of water channels.",
    sources: [["P30518", "V2 receptor"], ["33742150", "Vasopressin binding"], ["P41181", "Aquaporin-2"], ["11091117", "Vasopressin receptors"]],
    views: [
      { label: "Blood side", steps: [["Vasopressin", "Blood", "vasopressin"], ["V2", "Principal cell"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "As blood becomes more concentrated, the posterior pituitary releases vasopressin. It reaches V2 receptors on the blood-facing side of collecting duct cells and raises cyclic AMP through Gs." },
      { label: "Urine side", steps: [["cAMP", "Messenger"], ["PKA", "Kinase"], ["AQP2", "Water channel"]],
        verbs: ["activates", "mobilizes"], text: "Protein kinase A helps move vesicles carrying aquaporin-2 to the surface facing the urine. Water can then enter the cell along an osmotic gradient and return to the circulation through other channels." },
    ],
  },
  CCK1R: {
    title: "How the gut responds to a meal", caption: "Two G protein partners for the same peptide.",
    sources: [["P32238", "CCK1R"], ["17940422", "Digestive physiology"], ["10.1371/journal.pbio.3001295", "G protein coupling"]],
    views: [
      { label: "After a meal", steps: [["CCK", "Intestinal I cell", "cck"], ["CCK1R", "Gallbladder"], ["Contraction", "Bile release"]],
        verbs: ["activates", "promotes"], text: "Fat and protein in the small intestine stimulate CCK release. CCK1R activation in gallbladder smooth muscle helps deliver bile to the intestine for fat digestion." },
      { label: "Gq", steps: [["CCK1R", "Receptor"], ["Gq", "G protein"], ["PLCβ", "Enzyme"]],
        verbs: ["activates", "activates"], text: "Phospholipase C produces a messenger that releases calcium from intracellular stores. Researchers used an engineered G protein to capture a model of the Gq interaction." },
      { label: "Gs", steps: [["CCK1R", "Receptor"], ["Gs", "G protein"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "CCK1R can also couple to Gs, which stimulates adenylyl cyclase. The two structures show possible partners. How often the receptor uses each one depends on the cell and its membrane." },
    ],
  },
  LHCGR: {
    title: "How two hormones time ovarian signals", caption: "An LH surge and sustained support from hCG.",
    sources: [["P22888", "LHCGR"], ["28424471", "LH and hCG"], ["34884539", "Follicle development"], ["35163303", "Early pregnancy"]],
    views: [
      { label: "Ovulation", steps: [["LH", "Pituitary", "lh"], ["LHCGR", "Mature follicle"], ["Ovulation", "Oocyte release"]],
        verbs: ["activates", "triggers"], text: "A surge of luteinizing hormone activates LHCGR on cells of the mature follicle. The signal triggers events leading to ovulation and formation of the progesterone-producing corpus luteum." },
      { label: "Early pregnancy", steps: [["hCG", "Trophoblast", "hcg"], ["LHCGR", "Corpus luteum"], ["Progesterone", "Ovary"]],
        verbs: ["activates", "sustains"], text: "After implantation, trophoblast cells produce hCG. By activating LHCGR, hCG supports progesterone secretion from the corpus luteum until the placenta takes over production." },
    ],
  },
  FSHR: {
    title: "Two cell types that respond to FSH", caption: "FSH signaling in the ovary and testis.",
    sources: [["P23945", "FSHR"], ["34884539", "FSH physiology"], ["10.1073/pnas.1206643109", "FSH recognition"]],
    views: [
      { label: "Ovary", steps: [["FSH", "Pituitary", "fsh"], ["FSHR", "Granulosa cell"], ["Aromatase", "Enzyme"]],
        verbs: ["activates", "induces"], text: "In ovarian granulosa cells, FSH stimulates cyclic AMP signaling and increases aromatase expression. Aromatase converts androgens supplied by nearby theca cells into estrogens as follicles grow." },
      { label: "Testis", steps: [["FSH", "Pituitary", "fsh"], ["FSHR", "Sertoli cell"], ["Germ cells", "Developing sperm"]],
        verbs: ["activates", "supports"], text: "In the testis, Sertoli cells receive the FSH signal. Together with androgen signaling, FSH helps these cells provide the environment developing germ cells need." },
    ],
  },
  NPR1: {
    title: "How the heart signals sodium balance", caption: "NPR-A makes its own messenger.",
    sources: [["P16066", "NPR-A"], ["33530911", "Natriuretic peptides"], ["15948107", "BNP and cardiac stress"]],
    views: [
      { label: "Heart", steps: [["ANP", "Mainly atria", "anp"], ["NPR-A", "Shared target"], ["BNP", "Heart muscle", "bnp"]],
        verbs: ["activates", "activates"], inward: true, text: "Stretch of the atria stimulates ANP release. Ventricular stress can increase BNP production. Both hormones activate NPR-A, the receptor encoded by NPR1." },
      { label: "Kidney", steps: [["NPR-A", "Guanylyl cyclase"], ["cGMP", "Messenger"], ["Sodium loss", "Urine"]],
        verbs: ["makes", "promotes"], text: "The intracellular part of NPR-A converts GTP to cyclic GMP. In the kidney, this signal helps increase sodium excretion. Water follows sodium, helping reduce circulating volume." },
    ],
  },
  NPY2R: {
    title: "From a meal to a Y2 signal", caption: "Processing changes which receptors respond to PYY.",
    sources: [["P49146", "Y2"], ["12167864", "Food intake"], ["36525977", "PYY binding"]],
    views: [
      { label: "Processing", steps: [["PYY(1–36)", "Gut L cell", "pyy"], ["DPP-4", "Enzyme"], ["PYY(3–36)", "Shorter form", "pyy"]],
        verbs: ["meets", "produces"], text: "After a meal, intestinal L cells release PYY. The enzyme DPP-4 removes two amino acids from its beginning. The shorter form preferentially activates Y2 receptors." },
      { label: "At a neuron", steps: [["PYY(3–36)", "Gut signal", "pyy"], ["Y2", "Gi coupling"], ["Cyclase", "Adenylyl cyclase"]],
        verbs: ["activates", "inhibits"], text: "Y2 can reduce cyclic AMP production through Gi. On nerve terminals, Y2 signaling can limit transmitter release. The effect on feeding depends on which neurons receive the signal." },
    ],
  },
  MC3R: {
    title: "How the brain senses energy availability", caption: "Melanocortin signals in the hypothalamus.",
    sources: [["P41968", "MC3R"], ["10.1038/s41586-021-04088-9", "Growth and puberty"]],
    views: [
      { label: "Signal", steps: [["α-MSH", "POMC peptide", "alpha-msh"], ["MC3R", "Neuron"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "Processing of POMC yields α-MSH. In a cell that expresses MC3R, the peptide can activate Gs and increase cyclic AMP production." },
      { label: "Development", steps: [["Energy stores", "Nutrient cues"], ["MC3R", "Brain circuits"], ["Growth", "Development"]],
        verbs: ["influence", "helps time"], text: "Human genetic studies link reduced MC3R function to later puberty and shorter stature. These observations help connect nutritional signals to the timing of development." },
    ],
  },
  MC1R: {
    title: "How melanocytes make pigment", caption: "A local signal from neighboring skin cells.",
    sources: [["Q01726", "MC1R"], ["21208604", "POMC processing"], ["10.1038/s41422-021-00557-y", "Ligand recognition"]],
    views: [
      { label: "Skin", steps: [["UV exposure", "Skin"], ["α-MSH", "Keratinocyte", "alpha-msh"], ["MC1R", "Melanocyte"]],
        verbs: ["promotes", "activates"], text: "Ultraviolet exposure can increase production of POMC-derived peptides in skin. α-MSH travels a short distance to melanocytes, where it activates MC1R." },
      { label: "Pigment", steps: [["MC1R", "Gs coupling"], ["cAMP", "Messenger"], ["Eumelanin", "Dark pigment"]],
        verbs: ["raises", "favors"], text: "Cyclic AMP helps turn on genes for pigment synthesis. Stronger MC1R signaling tends to favor brown-black eumelanin over red-yellow pheomelanin." },
    ],
  },
  MC2R: {
    title: "How the adrenal gland responds to ACTH", caption: "An accessory protein and a steroid response.",
    sources: [["Q01718", "MC2R"], ["10.1038/s41422-022-00751-6", "MRAP1"], ["32060528", "Cortisol secretion"]],
    views: [
      { label: "Assembly", steps: [["MRAP1", "Partner"], ["MC2R", "Adrenal cell"], ["ACTH", "Pituitary", "acth"]],
        verbs: ["supports", "activates"], inward: true, text: "MRAP1 helps MC2R reach the cell surface and recognize ACTH. The accessory protein contacts the receptor and the hormone in the structure above." },
      { label: "Cortisol", steps: [["MC2R", "Adrenal cortex"], ["cAMP", "Messenger"], ["Cortisol", "Steroid"]],
        verbs: ["raises", "promotes"], text: "Cyclic AMP activates protein kinase A. In adrenal cells this helps deliver cholesterol to mitochondria, where the first step in steroid synthesis takes place." },
    ],
  },
  CRHR1: {
    title: "How the pituitary relays a stress signal", caption: "CRH reaches corticotrophs through portal blood.",
    sources: [["P34998", "CRHR1"], ["3292914", "CRH"], ["29719288", "Stress axis"]],
    views: [
      { label: "Delivery", steps: [["CRH", "Hypothalamus", "crh"], ["Portal blood", "Vessels"], ["CRHR1", "Pituitary"]],
        verbs: ["enters", "delivers to"], text: "Hypothalamic nerve endings release CRH into a small vascular network. Portal vessels carry it directly to ACTH-producing cells in the anterior pituitary." },
      { label: "Secretion", steps: [["CRHR1", "Corticotroph"], ["cAMP", "Messenger"], ["ACTH", "Blood", "acth"]],
        verbs: ["raises", "promotes"], text: "CRHR1 activates Gs and increases cyclic AMP. Downstream calcium signals help ACTH-containing vesicles fuse with the cell membrane and release the hormone." },
    ],
  },
  KISS1R: {
    title: "How a pulse reaches the pituitary", caption: "Kisspeptin acts upstream of GnRH.",
    sources: [["Q969F8", "KISS1R"], ["35837314", "Reproductive control"], ["17940457", "GnRH physiology"]],
    views: [
      { label: "Brain", steps: [["Kisspeptin", "Neuron", "kisspeptin"], ["KISS1R", "GnRH neuron"], ["GnRH", "Portal blood", "gnrh"]],
        verbs: ["activates", "promotes"], text: "Kisspeptin excites GnRH neurons through KISS1R and Gq signaling. Their nerve endings release GnRH into the blood vessels that supply the pituitary." },
      { label: "Pituitary", steps: [["LH", "Gonadotropin", "lh"], ["GnRH", "Pulses", "gnrh"], ["FSH", "Gonadotropin", "fsh"]],
        verbs: ["promotes", "promotes"], outward: true, text: "Pituitary cells detect pulses through the GnRH receptor. The pattern of pulses helps regulate the release of LH and FSH, which act on the gonads." },
    ],
  },
  TRHR: {
    title: "How the pituitary controls the thyroid", caption: "A tripeptide initiates a feedback loop.",
    sources: [["P34981", "TRHR"], ["6798440", "TRH physiology"]],
    views: [
      { label: "Pituitary", steps: [["TRH", "Hypothalamus", "trh"], ["TRHR", "Thyrotroph"], ["TSH", "Pituitary"]],
        verbs: ["activates", "promotes"], text: "TRH activates Gq and phospholipase C in pituitary thyrotrophs. A rise in intracellular calcium helps release thyroid-stimulating hormone, or TSH." },
      { label: "Feedback", steps: [["TSH", "Pituitary"], ["Thyroid", "Gland"], ["T4 and T3", "Blood"]],
        verbs: ["stimulates", "secretes"], text: "TSH stimulates thyroid hormone production. Rising thyroid hormone levels feed back at the pituitary and hypothalamus to reduce TSH and TRH output." },
    ],
  },
  SSTR1: {
    title: "How SSTR1 slows a cell signal", caption: "Two ligands can activate the same inhibitory receptor.",
    sources: [["P30872", "SSTR1"], ["39116368", "Somatostatin physiology"], ["10.1073/pnas.2400298121", "Pasireotide"]],
    views: [
      { label: "Hormone", steps: [["SST-14", "Somatostatin", "somatostatin"], ["SSTR1", "Gi coupling"], ["Cyclase", "Adenylyl cyclase"]],
        verbs: ["activates", "inhibits"], text: "Somatostatin activates SSTR1. In cells that use cyclic AMP to promote secretion, inhibiting adenylyl cyclase can reduce that drive." },
      { label: "Analog", steps: [["SSTR1", "Subtype 1"], ["Pasireotide", "Analog", "pasireotide"], ["SSTR3", "Subtype 3"]],
        verbs: ["binds", "binds"], outward: true, text: "A six-residue ring can fit both pockets. In the same competition assay, SSTR1 required a higher pasireotide concentration than SSTR3 to displace half the tracer." },
    ],
  },
  SSTR3: {
    title: "Where a neuron receives somatostatin", caption: "Location and signaling at SSTR3.",
    sources: [["P32745", "SSTR3"], ["39116368", "Receptor biology"], ["10.1073/pnas.2400298121", "Pasireotide binding"]],
    views: [
      { label: "Cilium", steps: [["SST-14", "Local signal", "somatostatin"], ["SSTR3", "Ciliary membrane"], ["Gi", "G protein"]],
        verbs: ["binds", "activates"], text: "A primary cilium has a specialized membrane that extends from the cell. Concentrating receptors there lets a neuron detect signals in the space around that projection." },
      { label: "Inhibition", steps: [["Pasireotide", "Analog", "pasireotide"], ["SSTR3", "Gi coupling"], ["Cyclase", "Adenylyl cyclase"]],
        verbs: ["activates", "inhibits"], text: "SSTR3 can inhibit cyclic AMP production through Gi. Measuring the binding of pasireotide to isolated receptor preparations cannot establish how much cyclic AMP changes in a cilium." },
    ],
  },
  SSTR4: {
    title: "How neurons respond to somatostatin", caption: "The same endogenous peptide binds two subtypes.",
    sources: [["P31391", "SSTR4"], ["39116368", "Somatostatin receptors"], ["35210615", "SSTR2 structure"]],
    views: [
      { label: "Signal", steps: [["SST-14", "Somatostatin", "somatostatin"], ["SSTR4", "Neuron"], ["Gi", "G protein"]],
        verbs: ["activates", "engages"], text: "In neurons expressing SSTR4, somatostatin can activate inhibitory G proteins. These proteins regulate cyclic AMP production and can alter neuronal excitability." },
      { label: "Ring", steps: [["SSTR2", "14 visible"], ["SST-14", "One hormone", "somatostatin"], ["SSTR4", "12 visible"]],
        verbs: ["binds", "binds"], outward: true, text: "Both structures contain the same hormone. All 14 residues have coordinates at SSTR2. The SSTR4 model begins at Cys3, leaving the first two residues unresolved." },
    ],
  },
  SCTR: {
    title: "How the intestine neutralizes acid", caption: "Secretin connects two parts of the digestive tract.",
    sources: [["P47872", "SCTR"], ["38221598", "Bicarbonate balance"]],
    views: [
      { label: "Acid sensing", steps: [["Acid", "Duodenum"], ["S cells", "Gut lining"], ["Secretin", "Blood", "secretin"]],
        verbs: ["stimulates", "release"], text: "As stomach contents enter the duodenum, the pH falls. S cells in the lining respond by releasing secretin into the bloodstream." },
      { label: "Pancreas", steps: [["SCTR", "Duct cell"], ["cAMP", "Messenger"], ["Bicarbonate", "Duct fluid"]],
        verbs: ["raises", "mobilizes"], text: "Secretin activates Gs and increases cyclic AMP in pancreatic duct cells. Ion transport through channels and exchangers produces bicarbonate-rich fluid that neutralizes acid in the duodenum." },
    ],
  },
  MLNR: {
    title: "What moves through an empty stomach", caption: "Motilin and the fasting motor cycle.",
    sources: [["11779105", "MLNR activation"], ["34153172", "Fasting physiology"], ["10.1126/sciadv.ade9020", "Receptor coupling"]],
    views: [
      { label: "Fasting", steps: [["Motilin", "Small intestine", "motilin"], ["MLNR", "Stomach"], ["Contractions", "Phase III"]],
        verbs: ["activates", "promotes"], text: "Between meals, peaks in blood motilin coincide with strong contractions that begin in the stomach during phase III of the migrating motor complex. Eating interrupts this fasting pattern." },
      { label: "Muscle", steps: [["MLNR", "Gq coupling"], ["Calcium", "Cell interior"], ["Contraction", "Smooth muscle"]],
        verbs: ["raises", "promotes"], text: "MLNR can activate phospholipase C through Gq. Calcium released from internal stores helps smooth muscle contract. Enteric nerves also contribute to the coordinated wave." },
    ],
  },
  AMY3: {
    title: "What RAMP3 brings to the receptor", caption: "Two receptor components and one peptide signal.",
    sources: [["40204768", "Cagrilintide structures"], ["34288673", "Amylin analog pharmacology"]],
    views: [
      { label: "Assembly", steps: [["CTR", "Core receptor"], ["AMY3", "Receptor pair"], ["RAMP3", "Partner"]],
        verbs: ["forms", "joins"], inward: true, text: "A single membrane helix anchors RAMP3 beside the seven helices of CTR. On the outside of the cell, the two proteins form the surface that receives the peptide." },
      { label: "Activation", steps: [["Cagrilintide", "Analog", "cagrilintide"], ["AMY3", "Gs coupling"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "Researchers captured AMY3 with cagrilintide and Gs. Activated Gs can increase cyclic AMP through adenylyl cyclase. The figure omits Gs to show the receptor pair." },
    ],
  },
  AMY2: {
    title: "How RAMP2 changes a receptor", caption: "One core receptor can pair with different partners.",
    sources: [["40204768", "Cagrilintide"], ["10.1126/science.abm9609", "Calcitonin complexes"]],
    views: [
      { label: "Assembly", steps: [["CTR", "Core receptor"], ["AMY2", "Receptor pair"], ["RAMP2", "Partner"]],
        verbs: ["forms", "joins"], inward: true, text: "CTR can reach the cell surface on its own. When it pairs with RAMP2, the assembly is called AMY2. The same RAMP can also pair with other receptor proteins." },
      { label: "Peptides", steps: [["Calcitonin", "Thyroid", "calcitonin"], ["AMY2", "CTR + RAMP2"], ["Cagrilintide", "Analog", "cagrilintide"]],
        verbs: ["binds", "binds"], inward: true, text: "Structures show both peptides at AMY2. On the CTR page, switch RAMP2 in and out of the view for each peptide. The images alone cannot tell us which ligand is more potent." },
    ],
  },
  MC5R: {
    title: "A melanocortin signal in secretory glands", caption: "Receptor activation and evidence from mice.",
    sources: [["P33032", "MC5R"], ["37524700", "α-MSH binding"], ["9413988", "Mouse gland function"]],
    views: [
      { label: "Messenger", steps: [["α-MSH", "POMC peptide", "alpha-msh"], ["MC5R", "Gs coupling"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "MC5R recognizes the central sequence of α-MSH. Receptor activation can increase cyclic AMP, the same messenger used by several other melanocortin receptors." },
      { label: "Glands", steps: [["MC5R", "Mouse skin"], ["Sebum", "Gland output"], ["Coat", "Water resistance"]],
        verbs: ["supports", "protects"], text: "Mice lacking MC5R produced less sebum and had difficulty repelling water from their fur. The experiment connects this receptor to gland function in mice." },
    ],
  },
  AVPR1A: {
    title: "How vasopressin narrows a vessel", caption: "Calcium links V1a to vascular tone.",
    sources: [["P37288", "V1a"], ["11091117", "Vasopressin receptors"], ["10.1038/s41467-026-68331-5", "Antagonists"]],
    views: [
      { label: "Contraction", steps: [["Vasopressin", "Blood", "vasopressin"], ["V1a", "Smooth muscle"], ["Calcium", "Cell interior"]],
        verbs: ["activates", "raises"], text: "V1a activates phospholipase C through Gq. A messenger called IP3 releases calcium from intracellular stores. Calcium helps smooth muscle contract, narrowing the vessel." },
      { label: "Blockade", steps: [["Atosiban", "Antagonist"], ["V1a", "Binding pocket"], ["Vasopressin", "Agonist", "vasopressin"]],
        verbs: ["blocks", "activates"], inward: true, text: "The structure shows the antagonist atosiban occupying V1a. Its binding position helps explain competition with vasopressin. It cannot show the active vasopressin complex." },
    ],
  },
  AVPR1B: {
    title: "Two pituitary inputs to ACTH release", caption: "Vasopressin and CRH converge on corticotrophs.",
    sources: [["P47901", "V1b"], ["11091117", "Vasopressin receptors"], ["32060528", "ACTH and cortisol"]],
    views: [
      { label: "Inputs", steps: [["Vasopressin", "V1b", "vasopressin"], ["ACTH", "Corticotroph", "acth"], ["CRH", "CRHR1", "crh"]],
        verbs: ["promotes", "promotes"], inward: true, text: "Vasopressin signals through V1b and calcium. CRH signals largely through CRHR1 and cyclic AMP. In pituitary corticotrophs vasopressin can amplify the response to CRH." },
      { label: "Output", steps: [["ACTH", "Pituitary", "acth"], ["MC2R", "Adrenal cortex"], ["Cortisol", "Blood"]],
        verbs: ["activates", "promotes"], text: "ACTH travels from the pituitary to the adrenal cortex, where MC2R stimulates steroid synthesis. Cortisol then helps restrain signals from the hypothalamus and pituitary." },
    ],
  },
  CRHR2: {
    title: "How related stress peptides share receptors", caption: "Ligand recognition and signaling through Gs.",
    sources: [["Q13324", "CRHR2"], ["P34998", "CRHR1"], ["10.1016/j.molcel.2020.01.013", "Urocortin recognition"]],
    views: [
      { label: "Recognition", steps: [["CRH", "Hormone", "crh"], ["CRHR2", "Shared receptor"], ["Urocortin 1", "Related peptide"]],
        verbs: ["binds", "binds"], inward: true, text: "CRH can activate both CRH receptors. Urocortin 1 binds both with high affinity, while urocortins 2 and 3 preferentially activate CRHR2." },
      { label: "Signaling", steps: [["Urocortin 1", "Ligand"], ["CRHR2", "Gs coupling"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "The experiment captured CRHR2 coupled to Gs. This partner stimulates adenylyl cyclase. The effect of the resulting cyclic AMP signal depends on the tissue receiving it." },
    ],
  },
  CCK2R: {
    title: "How gastrin stimulates stomach acid", caption: "Two hormones share the same ending.",
    sources: [["P32239", "CCK2R"], ["35672283", "Peptide recognition"], ["17940422", "CCK physiology"]],
    views: [
      { label: "Recognition", steps: [["CCK-8", "Intestine", "cck"], ["CCK2R", "Shared target"], ["Gastrin", "Stomach"]],
        verbs: ["activates", "activates"], inward: true, text: "Both peptides end in Gly–Trp–Met–Asp–Phe amide. CCK2R tolerates differences in tyrosine sulfation more readily than CCK1R does." },
      { label: "Stomach", steps: [["Gastrin", "G cell"], ["Histamine", "ECL cell"], ["Acid", "Parietal cell"]],
        verbs: ["releases", "promotes"], text: "Gastrin binds CCK2R on enterochromaffin-like cells in the stomach. These cells release histamine, which activates H2 receptors on parietal cells and increases acid secretion." },
    ],
  },
  ADIPOR1: {
    title: "How muscle responds to adiponectin", caption: "Fuel use and the receptor’s zinc site.",
    sources: [["Q96A54", "AdipoR1"], ["12368907", "Muscle metabolism"], ["10.1038/nature21714", "Ceramidase activity"]],
    views: [
      { label: "Muscle", steps: [["Adiponectin", "Fat cells", "adiponectin"], ["AdipoR1", "Muscle"], ["AMPK", "Energy sensor"]],
        verbs: ["activates", "signals to"], text: "In muscle experiments, adiponectin increased AMPK activity, glucose uptake and fatty acid oxidation. AdipoR1 is abundant in muscle, although cells can express both receptor types." },
      { label: "Lipids", steps: [["Sphingosine", "Product"], ["Ceramide", "Substrate"], ["Fatty acid", "Product"]],
        verbs: ["yields", "yields"], outward: true, text: "Ceramidase activity splits a ceramide into sphingosine and a fatty acid. Biochemical assays support this activity in adiponectin receptors. The zinc site gives a structural clue to the chemistry." },
    ],
  },
  ADIPOR2: {
    title: "How liver cells process fatty acids", caption: "A transcriptional response and a lipid reaction.",
    sources: [["Q86V24", "AdipoR2"], ["12802337", "Adiponectin receptors"], ["10.1038/nature21714", "Lipid hydrolysis"]],
    views: [
      { label: "Liver", steps: [["Adiponectin", "Fat cells", "adiponectin"], ["AdipoR2", "Liver"], ["PPARα", "Gene regulation"]],
        verbs: ["activates", "signals to"], text: "In experimental models, AdipoR2 supports activity of the nuclear receptor PPARα. PPARα regulates genes that help cells oxidize fatty acids." },
      { label: "Cavity", steps: [["Ceramide", "Substrate"], ["AdipoR2", "Zinc site"], ["Fatty acid", "One product"]],
        verbs: ["meets", "releases"], text: "Purified receptor can hydrolyze ceramide, releasing sphingosine and a free fatty acid. A fatty acid in the cavity is consistent with this reaction, but the crystal cannot trace its origin." },
    ],
  },
  NPR2: {
    title: "How a local signal supports bone growth", caption: "CNP acts on cartilage cells in the growth plate.",
    sources: [["P20594", "NPR-B"], ["15146390", "Human growth genetics"]],
    views: [
      { label: "Cartilage", steps: [["CNP", "Local peptide", "cnp"], ["NPR-B", "Chondrocyte"], ["cGMP", "Messenger"]],
        verbs: ["activates", "makes"], text: "Nearby cells supply CNP to growth plate cartilage. The receptor itself converts GTP to cyclic GMP inside chondrocytes." },
      { label: "Growth", steps: [["cGMP", "Messenger"], ["PKG II", "Kinase"], ["Growth plate", "Cartilage"]],
        verbs: ["activates", "regulates"], text: "Cyclic GMP activates protein kinase G II. This pathway helps cartilage cells enlarge as bones lengthen. Loss of NPR2 function can severely impair skeletal growth." },
    ],
  },
  NPR3: {
    title: "How cells remove natriuretic peptides", caption: "Binding and clearance are separate measurements.",
    sources: [["P17342", "NPR-C"], ["10.1161/01.CIR.86.4.1081", "Binding assay"], ["10.1126/science.1062246", "CNP complex"]],
    views: [
      { label: "Capture", steps: [["ANP", "Atrial peptide", "anp"], ["NPR-C", "Cell surface"], ["BNP", "Heart muscle", "bnp"]],
        verbs: ["binds", "binds"], inward: true, text: "ANP, BNP and CNP bind NPR-C. Their shared ring fits between the extracellular domains. NPR-C has a short intracellular tail and lacks the cyclase domain found in NPR-A and NPR-B." },
      { label: "Clearance", steps: [["CNP", "Local signal", "cnp"], ["NPR-C", "Surface receptor"], ["Endosome", "Cell interior"]],
        verbs: ["binds", "enters"], text: "The cell can internalize a bound peptide and deliver it for degradation, reducing the amount available to nearby receptors. A binding constant alone cannot predict the speed of clearance." },
    ],
  },
  IGF2R: {
    title: "How cells limit IGF-2 availability", caption: "Clearance and enzyme delivery use different binding sites.",
    sources: [["P11717", "IGF2R"], ["10.1038/SJ.EMBOJ.7601938", "IGF-2 recognition"]],
    views: [
      { label: "Clearance", steps: [["IGF-2", "Outside cell", "igf-2"], ["IGF2R", "Domain 11"], ["Lysosome", "Degradation"]],
        verbs: ["binds", "routes to"], text: "IGF2R carries IGF-2 into the endosomal pathway for degradation. Less free hormone remains to activate IGF1R and insulin receptor isoform A." },
      { label: "Sorting", steps: [["Enzyme", "M6P tag"], ["IGF2R", "Golgi"], ["Endosome", "Delivery"]],
        verbs: ["binds", "routes to"], text: "The same receptor recognizes mannose 6-phosphate tags on lysosomal enzymes at other sites. It sorts these enzymes from the Golgi into carriers that deliver them to endosomes." },
    ],
  },
  AMY: {
    title: "What defines an amylin receptor?", caption: "Each partner gives CTR a different pharmacology.",
    sources: [["40204768", "Three receptor structures"], ["41109426", "Eloralintide assays"], ["33727283", "Pramlintide assays"]],
    views: [
      { label: "Assembly", steps: [["CTR", "Core receptor"], ["AMY", "Receptor family"], ["RAMP", "Partner 1, 2 or 3"]],
        verbs: ["joins", "joins"], inward: true, text: "AMY names a family. The number in AMY1, AMY2 or AMY3 identifies which receptor activity-modifying protein pairs with CTR." },
      { label: "Signaling", steps: [["Cagrilintide", "Analog", "cagrilintide"], ["AMY", "Gs coupling"], ["cAMP", "Messenger"]],
        verbs: ["activates", "raises"], text: "Cagrilintide can activate all three pairs. Through Gs, the receptor stimulates adenylyl cyclase to produce cyclic AMP." },
      { label: "Selectivity", steps: [["Eloralintide", "Analog", "eloralintide"], ["AMY1", "CTR + RAMP1"], ["cAMP", "Cell assay"]],
        verbs: ["activates", "raises"], text: "Eloralintide required a lower concentration at AMY1 than at CTR alone for a half-maximal response. This comparison comes from a cell assay. The images above show cagrilintide." },
    ],
  },
  INSR_A: {
    title: "How IGF-2 reaches an insulin receptor", caption: "Alternative splicing changes the extracellular receptor.",
    sources: [["24389353", "IGF-2 signaling"], ["10.1038/s41467-024-46990-6", "IGF-2 occupancy"]],
    views: [
      { label: "Splicing", steps: [["INSR", "Gene"], ["Exon 11", "Skipped"], ["IR-A", "Short isoform"]],
        verbs: ["splicing", "yields"], text: "When a cell skips exon 11 in the insulin receptor transcript, the resulting protein lacks twelve amino acids present in IR-B. This changes how the receptor recognizes IGF-2." },
      { label: "Signaling", steps: [["IGF-2", "Growth factor", "igf-2"], ["IR-A", "Cell surface"], ["Kinase", "Inside cell"]],
        verbs: ["binds", "activates"], text: "IGF-2 can stimulate tyrosine phosphorylation of IR-A. Counting the occupied sites in a reconstruction cannot tell us how strong that signal was in a cell." },
    ],
  },
  ACVR2A: {
    title: "How activin recruits a kinase partner", caption: "Two receptor types pass the signal into the cell.",
    sources: [["P27037", "ActRIIA"], ["10.1016/j.jbc.2022.102076", "Activin recognition"], ["34520530", "Activin signaling"]],
    views: [
      { label: "Recruitment", steps: [["Activin A", "Dimer", "activin-a"], ["ActRIIA", "Type II"], ["ALK4", "Type I"]],
        verbs: ["binds", "recruits"], text: "Activin A binds the extracellular domain of a type II receptor. The resulting complex recruits a type I receptor such as ALK4." },
      { label: "Phosphorylation", steps: [["ActRIIA", "Kinase"], ["ALK4", "Kinase"], ["SMAD2/3", "Effectors"]],
        verbs: ["activates", "modifies"], text: "ActRIIA phosphorylates ALK4. Activated ALK4 phosphorylates SMAD2 and SMAD3, which can join SMAD4 and regulate transcription in the nucleus." },
    ],
  },
  CDH13: {
    title: "Where adiponectin accumulates", caption: "A surface anchor and a binding assay answer different questions.",
    sources: [["https://pmc.ncbi.nlm.nih.gov/articles/PMC5427265/", "Adiponectin binding"], ["P55290", "Human T-cadherin"]],
    views: [
      { label: "Surface", steps: [["Adiponectin", "Multimers", "adiponectin"], ["T-cadherin", "Outer surface"], ["GPI", "Lipid anchor"]],
        verbs: ["binds", "tethers"], inward: true, text: "A glycosylphosphatidylinositol (GPI) anchor holds T-cadherin in the membrane. Larger forms of adiponectin can accumulate at that surface without a receptor tail extending into the cell." },
      { label: "Assay", steps: [["Multimers", "Adiponectin"], ["CDH13–Fc", "Mouse protein"], ["Apparent Kd", "1.0 nM"]],
        verbs: ["bind", "yields"], text: "The assay used purified multimeric adiponectin and mouse T-cadherin fused to Fc. The authors counted adiponectin in trimer equivalents. Several contacts can contribute to the apparent affinity." },
    ],
  },
  HN_COMPLEX: {
    title: "Testing a candidate humanin receptor", caption: "Two experiments test which proteins respond to humanin.",
    sources: [["19386761", "Cell experiments"]],
    views: [
      { label: "Loss of function", steps: [["Humanin", "Peptide", "humanin"], ["F11 cells", "Knockdown"], ["Protection", "Weaker"]],
        verbs: ["tested in", "show"], text: "Researchers reduced expression of individual candidate components in neuronal cells. The loss of protection implicated the proteins in the response to humanin." },
      { label: "Reconstitution", steps: [["Humanin", "Peptide", "humanin"], ["Subunits", "Three proteins"], ["Complex", "In vitro"]],
        verbs: ["added to", "assemble"], text: "In a separate binding assay, humanin promoted association of CNTFRα, WSX-1 and gp130. The experiment leaves open how much this complex contributes to protection in people." },
    ],
  },
  IRR: {
    title: "What did cibinetide studies measure?", caption: "A mouse graft and a human nerve study use different endpoints.",
    sources: [["32345869", "Islet grafts"], ["28475703", "Sarcoidosis trial"]],
    views: [
      { label: "Mouse grafts", steps: [["Cibinetide", "ARA-290", "ara-290"], ["Islet graft", "Mouse"], ["Function", "Graft outcome"]],
        verbs: ["tested in", "assess"], text: "The investigators studied pancreatic islet transplantation in mice. They proposed a role for EPOR and CD131, but graft function alone cannot demonstrate direct binding." },
      { label: "Human trial", steps: [["Cibinetide", "Study drug", "ara-290"], ["Sarcoidosis", "Trial"], ["Cornea", "Nerve fibers"]],
        verbs: ["tested in", "measured"], text: "A trial in people with sarcoidosis found a change in corneal nerve fiber area at one dose. The pain results were inconclusive. Neither endpoint identifies a receptor." },
    ],
  },
  VSIG4: {
    title: "What does CRIg recognize?", caption: "Complement recognition and peptide binding come from different experiments.",
    sources: [["Q9Y279", "CRIg function"], ["41467542", "Thymosin β4 binding"]],
    views: [
      { label: "Complement", steps: [["C3b", "Particle tag"], ["CRIg", "Macrophage"], ["Uptake", "Particle"]],
        verbs: ["binds", "supports"], text: "Complement fragments such as C3b coat particles. CRIg on macrophages recognizes those tags and helps the cells engulf the particles." },
      { label: "Thymosin β4", steps: [["Thymosin β4", "Full length", "thymosin-beta-4"], ["VSIG4", "Immobilized"], ["Kd", "3.56 µM"]],
        verbs: ["binds", "yields"], text: "Surface plasmon resonance detected binding to immobilized VSIG4. The experiment leaves open whether thymosin β4 changes complement recognition or uptake." },
    ],
  },
  IL22RA2: {
    title: "How a soluble receptor intercepts IL-22", caption: "A decoy can change how much cytokine reaches a cell.",
    sources: [["Q969J5", "IL-22 binding protein"], ["41467542", "Thymosin β4 binding"]],
    views: [
      { label: "Cytokine", steps: [["IL-22", "Cytokine"], ["IL-22BP", "Soluble decoy"], ["Free IL-22", "Less available"]],
        verbs: ["binds", "reduces"], text: "IL-22 binding protein captures IL-22 outside the cell. Bound cytokine is less available to activate IL-22 receptors on epithelial cells." },
      { label: "Thymosin β4", steps: [["Thymosin β4", "Full length", "thymosin-beta-4"], ["IL-22BP", "Immobilized"], ["Kd", "9.69 µM"]],
        verbs: ["binds", "yields"], text: "A separate assay measured binding of full-length thymosin β4. Whether it competes with IL-22 remains open. The assay gives no affinity for the shorter TB-500 fragment." },
    ],
  },
};

export function ReceptorPathway({ entry, n }: { entry: AtlasEntry; n: string }) {
  const { title, views, caption, sources } = routes[entry.id];
  return <section id="signaling">
    <h2>{title}</h2>
    <FigurePlate n={n} id="signal-pathway" label={entry.symbol} reference="Schematic"
      caption={caption} pair={inkPairForFamily(entry.family)}
      textVersion={<ol>{views.map(v => <li key={v.label}><strong>{v.label}. </strong>{v.text}</li>)}</ol>}
      credit={sources.map(([id, label], i) => <Fragment key={id}>{i > 0 && " · "}
        <a href={id.startsWith("https://") ? id : id.startsWith("10.") ? `https://doi.org/${id}` : /^[PQ]/.test(id)
          ? `https://www.uniprot.org/uniprotkb/${id}/entry#function` : `https://pubmed.ncbi.nlm.nih.gov/${id}/`}>{label}</a>
      </Fragment>)}>
      <PathwayExplorer routes={views} initial={0} slug={entry.id} />
    </FigurePlate>
    {(entry.id === "GHSR" || entry.id === "GHR") && <GrowthAxis current={entry.id} />}
    <Comparisons current={entry.id} />
  </section>;
}

function GrowthAxis({ current }: { current: "GHSR" | "GHR" }) {
  const signals = [
    ["GHRHR", "GHRH", "Pituitary GH release"],
    ["GHSR", "Ghrelin", "Pituitary GH release"],
    ["GHR", "GH", "Liver IGF-1 production"],
    ["IGF1R", "IGF-1", "Tissue growth"],
  ] as const;
  return <section className={styles.subtypes}>
    <h3>Four receptors in the growth hormone axis</h3>
    <p>GHRH and ghrelin act through separate receptors to stimulate GH release. GH then acts on the liver, where it promotes production of IGF-1.</p>
    <dl>{signals.map(([id, ligand, action]) =>
      <div key={id} data-current={id === current}>
        <dt>{id === current ? id : <Link href={atlasPath(id)}>{id}</Link>}</dt>
        <dd>{ligand} · {action}</dd>
      </div>)}</dl>
  </section>;
}

function Comparisons({ current }: { current: AtlasId }) {
  const somatostatin: ComparisonRow[] = [
    { id: "SSTR1", signal: "Subtype 1", text: "Pasireotide binds SSTR1. Its IC50 was higher here than at subtypes 2, 3 and 5." },
    { id: "SSTR2", signal: "Subtype 2", text: "At 1.0 nM, pasireotide displaced half the tracer. The SSTR2 page also compares octreotide and lanreotide structures." },
    { id: "SSTR3", signal: "Subtype 3", text: "The IC50 was close to that for SSTR2. These measurements cannot establish which tissues respond most strongly." },
    { id: "SSTR4", signal: "Subtype 4", text: "The label gives only a lower bound. The structure on the SSTR4 page shows native somatostatin, and the assay measures pasireotide." },
    { id: "SSTR5", signal: "Subtype 5", text: "SSTR5 had the lowest IC50 of the five. This measures tracer displacement in a binding experiment. Clinical effects depend on additional factors." },
  ];
  if (somatostatin.some(row => row.id === current)) {
    const data = RECEPTOR_AFFINITIES.pasireotide!;
    return <ReceptorComparison current={current} title="Pasireotide across five subtypes"
      rows={somatostatin.map(row => ({ ...row, measurement: data[row.id]!.value }))}
      source={data.SSTR2!.url} credit="Signifor prescribing information, Table 2" />;
  }
  const groups: { title: string; source: string; credit: string; rows: ComparisonRow[] }[] = [
    { title: "How RAMPs change the calcitonin receptor", source: "https://pubmed.ncbi.nlm.nih.gov/40204768/", credit: "Cagrilintide at four receptor assemblies", rows: [
      { id: "CALCR", signal: "CTR alone", text: "CTR binds calcitonin without a partner. The CTR page pairs the same ligands with and without RAMP2 while keeping the receptor frame fixed." },
      { id: "AMY1", signal: "CTR + RAMP1", text: "Eloralintide activated AMY1 more potently than CTR alone in cell assays. Its monograph separates those data from the structural examples here." },
      { id: "AMY2", signal: "CTR + RAMP2", text: "The AMY2 structure shows RAMP2 beside CTR. Both human calcitonin and cagrilintide have been captured with this pair." },
      { id: "AMY", signal: "Family overview", text: "AMY groups the three CTR and RAMP pairs. A family-level result can leave the specific partner unresolved." },
      { id: "AMY3", signal: "CTR + RAMP3", text: "The same core receptor pairs with RAMP3. Cagrilintide binds all four assemblies. Their structures alone cannot rank their contributions to appetite." },
    ] },
    { title: "Where vasopressin and oxytocin act", source: "https://pubmed.ncbi.nlm.nih.gov/11091117/", credit: "Vasopressin receptors", rows: [
      { id: "AVPR1A", signal: "V1a · Blood vessel", text: "Vasopressin can raise calcium in vascular smooth muscle and promote contraction." },
      { id: "AVPR1B", signal: "V1b · Pituitary", text: "In a pituitary corticotroph, vasopressin can reinforce the ACTH response to CRH." },
      { id: "AVPR2", signal: "V2 · Kidney", text: "In collecting ducts, cyclic AMP helps move aquaporin-2 to the urine-facing membrane, conserving water." },
      { id: "OXTR", signal: "OXTR · Uterus", text: "Oxytocin activates its own receptor on uterine smooth muscle. A calcium rise supports contraction." },
    ] },
    { title: "Three adiponectin binding proteins", source: "https://pubmed.ncbi.nlm.nih.gov/12802337/", credit: "Adiponectin receptor biology", rows: [
      { id: "ADIPOR1", signal: "Muscle · AMPK", text: "AdipoR1 is abundant in skeletal muscle. AMPK activation helps increase fuel use. Both receptor types can occur in the same tissue." },
      { id: "CDH13", signal: "Surface capture", text: "T-cadherin concentrates multimeric adiponectin at the membrane. Its lipid anchor leaves no intracellular tail." },
      { id: "ADIPOR2", signal: "Liver · PPARα", text: "AdipoR2 supports lipid metabolism in the liver. PPARα regulates the expression of fatty acid oxidation enzymes." },
    ] },
    { title: "Which receptors make cyclic GMP?", source: "https://pubmed.ncbi.nlm.nih.gov/33530911/", credit: "Natriuretic peptide physiology", rows: [
      { id: "NPR1", signal: "NPR-A · ANP and BNP", text: "NPR-A makes cyclic GMP in response to cardiac peptides and promotes sodium excretion." },
      { id: "NPR2", signal: "NPR-B · CNP", text: "NPR-B also makes cyclic GMP. Its response to local CNP supports cartilage growth." },
      { id: "NPR3", signal: "NPR-C · Clearance", text: "NPR-C binds all three peptides. It can internalize them and lacks a guanylyl cyclase domain." },
    ] },
    { title: "Two receptors for CRH", source: "https://www.uniprot.org/uniprotkb/Q13324/entry", credit: "CRHR2 ligand recognition", rows: [
      { id: "CRHR1", signal: "Pituitary · CRH", text: "CRHR1 helps corticotrophs convert a hypothalamic CRH signal into ACTH release." },
      { id: "CRHR2", signal: "Urocortin family", text: "CRHR2 recognizes CRH and several urocortins. Its structure here contains urocortin 1." },
    ] },
    { title: "Which peptide ending matters?", source: "https://pubmed.ncbi.nlm.nih.gov/35672283/", credit: "CCK receptor structures", rows: [
      { id: "CCK1R", signal: "Sulfated CCK", text: "CCK1R strongly favors sulfated CCK. Gallbladder smooth muscle uses this signal to help release bile." },
      { id: "CCK2R", signal: "CCK and gastrin", text: "CCK2R recognizes the shared carboxyl end of CCK and gastrin and depends less on sulfation." },
    ] },
    { title: "Three destinations for IGF-2", source: "https://www.uniprot.org/uniprotkb/P11717/entry", credit: "IGF2R function", rows: [
      { id: "IGF1R", signal: "Kinase signaling", text: "IGF-2 can activate IGF1R and initiate a growth signal through its intracellular tyrosine kinase." },
      { id: "INSR_A", signal: "IR-A signaling", text: "IGF-2 can also activate the short isoform of the insulin receptor, another receptor tyrosine kinase." },
      { id: "IGF2R", signal: "Capture and sorting", text: "IGF2R lacks that kinase. It can remove IGF-2 from the extracellular space and sort lysosomal enzymes." },
    ] },
    { title: "Two type II activin receptors", source: "https://doi.org/10.1016/j.jbc.2022.102076", credit: "Activin recognition", rows: [
      { id: "ACVR2A", signal: "ActRIIA", text: "The human structure here isolates a contact between one activin A chain and the extracellular domain of ActRIIA." },
      { id: "ACVR2B", signal: "ActRIIB", text: "The ActRIIB structure pairs mouse receptor domains with human activin A. Species and construct differences complicate direct comparisons." },
    ] },
    { title: "Evidence for proposed complexes", source: "https://pubmed.ncbi.nlm.nih.gov/19386761/", credit: "Humanin cell study", rows: [
      { id: "HN_COMPLEX", signal: "Humanin", text: "Researchers altered receptor components in cultured cells to test which proteins contributed to humanin responses." },
      { id: "IRR", signal: "Cibinetide", text: "The mouse study measured graft outcomes. Direct evidence of the proposed receptor arrangement would require a separate experiment." },
    ] },
    { title: "Full-length thymosin β4 in one binding study", source: "https://pubmed.ncbi.nlm.nih.gov/41467542/", credit: "Surface plasmon resonance · Fig. 9g", rows: [
      { id: "VSIG4", signal: "Kd 3.56 µM", text: "The lower dissociation constant indicates tighter binding to VSIG4 under these assay conditions. It cannot predict a cellular response." },
      { id: "IL22RA2", signal: "Kd 9.69 µM", text: "The soluble decoy bound the same peptide with lower affinity in this assay. The measurement leaves the binding site unresolved." },
    ] },
    { title: "Five melanocortin receptors", source: "https://pubmed.ncbi.nlm.nih.gov/21208604/", credit: "POMC processing and physiology", rows: [
      { id: "MC1R", signal: "Skin · α-MSH", text: "Melanocytes use MC1R to regulate pigment production. The signal can act locally within skin." },
      { id: "MC2R", signal: "Adrenal cortex · ACTH", text: "ACTH reaches adrenal cells through the blood. MC2R needs MRAP1 to respond normally and stimulate cortisol synthesis." },
      { id: "MC3R", signal: "Brain · α-MSH", text: "MC3R helps coordinate energy availability with growth and development." },
      { id: "MC5R", signal: "Glands · α-MSH", text: "In mice, loss of MC5R disrupts sebum production and water resistance of the coat." },
      { id: "MC4R", signal: "Brain · α-MSH", text: "MC4R signaling in feeding circuits helps limit food intake. Its effects depend on which neurons express the receptor." },
    ] },
    { title: "The stress response and its feedback loop", source: "https://pubmed.ncbi.nlm.nih.gov/32060528/", credit: "ACTH and cortisol dynamics", rows: [
      { id: "CRHR1", signal: "Pituitary · CRH", text: "The hypothalamus releases CRH into portal blood. Pituitary CRHR1 activation stimulates ACTH release into the circulation." },
      { id: "MC2R", signal: "Adrenal cortex · ACTH", text: "ACTH activates MC2R and promotes cortisol synthesis. Cortisol feeds back through glucocorticoid receptors to restrain CRH and ACTH release." },
    ] },
    { title: "Gut signals before and after eating", source: "https://pubmed.ncbi.nlm.nih.gov/34153172/", credit: "Gut signals in hunger and satiety", rows: [
      { id: "GHSR", signal: "Before a meal · Ghrelin", text: "Ghrelin often rises before meals. It acts on brain circuits that promote hunger." },
      { id: "CCK1R", signal: "During a meal · CCK", text: "Fat and protein stimulate CCK release. CCK1R on vagal sensory neurons helps convey fullness to the brainstem." },
      { id: "NPY2R", signal: "After a meal · PYY", text: "Gut L cells release PYY. Its shorter form acts at Y2 receptors in circuits that regulate food intake." },
      { id: "GLP1R", signal: "After a meal · GLP-1", text: "GLP-1 contributes to fullness and slows gastric emptying. It also amplifies glucose-dependent insulin release at the pancreas." },
    ] },
  ];
  return groups.filter(group => group.rows.some(row => row.id === current)).map(group =>
    <ReceptorComparison key={group.title} current={current} {...group} />);
}
