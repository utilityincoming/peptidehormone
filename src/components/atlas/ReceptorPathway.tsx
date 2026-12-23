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
    {(entry.id === "SSTR2" || entry.id === "SSTR5") && <SubtypeBinding current={entry.id} />}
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

function SubtypeBinding({ current }: { current: "SSTR2" | "SSTR5" }) {
  const data = RECEPTOR_AFFINITIES.pasireotide!;
  return <section className={styles.subtypes}>
    <h3>Pasireotide across five subtypes</h3>
    <p>In one human receptor binding assay, a lower IC50 means less peptide displaced half the tracer. SSTR5 had the lowest value. These concentrations describe binding in that assay.</p>
    <dl>{(["SSTR1", "SSTR2", "SSTR3", "SSTR4", "SSTR5"] as const).map(id =>
      <div key={id} data-current={id === current}><dt>{id}</dt><dd>{data[id]!.value.replace("IC50 ", "")}</dd></div>)}</dl>
    <a href={data.SSTR2!.url}>Signifor prescribing information, Table 2</a>
  </section>;
}
