import Link from "next/link";
import { researchGroups, researchInitial, type ResearchPathSlug } from "./ResearchPathways";
import { analogGroups, analogInitial, type AnalogPathSlug } from "./AnalogPathways";
import type { InkPair } from "@/lib/figure-palette";
import type { AxisSlug } from "./AxisStructure";
import { FigurePlate } from "./FigurePlate";
import { PathwayExplorer, type Route } from "./PathwayExplorer";

const growth: Route[] = [
  {
    label: "GH release",
    steps: [["GHRH", "Hypothalamus", "ghrh"], ["GH", "Pituitary", "growth-hormone"], ["IGF-1", "Liver and tissues", "igf-1"]],
    verbs: ["stimulates", "increases"],
    text: "GHRH stimulates pituitary cells to release growth hormone. GH then promotes IGF-1 production in the liver and other tissues. IGF-1 feeds back to limit further GH release.",
  },
  {
    label: "GH control",
    steps: [["Ghrelin", "Stomach", "ghrelin"], ["GH release", "Pituitary", "growth-hormone"], ["Somatostatin", "Hypothalamus", "somatostatin"]],
    verbs: ["stimulates", "inhibits"],
    inward: true,
    text: "Ghrelin can stimulate growth hormone release. Somatostatin restrains it. Together with GHRH, these signals help shape pulses of GH.",
  },
  {
    label: "IGF binding",
    steps: [["IGF-1", "Growth signal", "igf-1"], ["IGF-1R", "Shared receptor"], ["IGF-2", "Fetal growth", "igf-2"]],
    verbs: ["activates", "activates"],
    inward: true,
    text: "Both IGF-1 and IGF-2 activate IGF-1R. IGF-2 also binds a distinct receptor, IGF-2R, that helps clear it from circulation.",
  },
];
const muscle: Route[] = [
  {
    label: "Receptors",
    steps: [["Myostatin", "GDF-8", "myostatin"], ["ActRIIB", "Type II receptor"], ["Activin A", "βA dimer", "activin-a"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "Myostatin and activin A can each bind the type II receptor ActRIIB. The receptor recruits a type I receptor to transmit the signal. Blocking a shared receptor can affect both ligands.",
  },
  {
    label: "Follistatin",
    steps: [["Myostatin", "Ligand", "myostatin"], ["Follistatin", "Binding protein", "follistatin"], ["Activin A", "Ligand", "activin-a"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "Follistatin can bind either ligand before it reaches the receptor. The two structures show separate complexes. They do not measure which ligand binds more tightly.",
  },
];
const stress: Route[] = [
  {
    label: "Cortisol",
    steps: [["CRH", "Hypothalamus", "crh"], ["ACTH", "Pituitary", "acth"], ["Cortisol", "Adrenal cortex"]],
    verbs: ["stimulates", "stimulates"],
    text: "CRH prompts pituitary cells to release ACTH. ACTH activates MC2R in the adrenal cortex, increasing cortisol production. Rising cortisol reduces CRH and ACTH release.",
  },
  {
    label: "POMC processing",
    steps: [["ACTH", "39 residues", "acth"], ["POMC", "Shared precursor"], ["α-MSH", "13 residues", "alpha-msh"]],
    verbs: ["yields", "yields"],
    outward: true,
    text: "Cells process the precursor POMC differently across tissues. Some release ACTH. Others further process the ACTH region to produce α-MSH, which shares its first 13 amino acids with ACTH.",
  },
];
const calcium: Route[] = [
  {
    label: "Shared receptor",
    steps: [["PTH", "Parathyroid", "pth"], ["PTH1R", "Bone and kidney"], ["PTHrP", "Many tissues", "pthrp"]],
    verbs: ["activates", "activates"],
    inward: true,
    text: "PTH travels in the bloodstream. PTHrP usually acts close to where cells release it. Both activate PTH1R. Some tumors release enough PTHrP into the blood to raise calcium levels.",
  },
  {
    label: "Blood calcium",
    steps: [["PTH", "Parathyroid", "pth"], ["Calcium", "In blood"], ["Calcitonin", "Thyroid C cells", "calcitonin"]],
    verbs: ["raises", "can lower"],
    inward: true,
    text: "When blood calcium falls, the parathyroid glands release more PTH. Calcitonin can slow calcium release from bone by reducing osteoclast activity. It plays a smaller role in day-to-day calcium control in adults.",
  },
];
const digestion: Route[] = [
  {
    label: "Digestion",
    steps: [["CCK", "Fat and protein", "cck"], ["Pancreas", "Secretions"], ["Secretin", "Acid", "secretin"]],
    verbs: ["enzymes", "bicarbonate"],
    inward: true,
    text: "CCK stimulates the pancreas to release digestive enzymes. Acid entering the small intestine triggers secretin release. Secretin stimulates pancreatic ducts to secrete bicarbonate, which helps neutralize the acid.",
  },
  {
    label: "Fasting",
    steps: [["Motilin", "Gut contractions", "motilin"], ["Fasting", "Between meals"], ["Ghrelin", "Hunger", "ghrelin"]],
    verbs: ["pulses of", "rise in"],
    outward: true,
    text: "Between meals, motilin peaks accompany recurring waves of contractions in the stomach and small intestine. Ghrelin often rises before meals and can increase hunger. The two hormones act through different receptors.",
  },
  {
    label: "After meals",
    steps: [["GLP-1", "Insulin response", "glp-1"], ["Intestine", "After a meal"], ["PYY", "Satiety", "pyy"]],
    verbs: ["releases", "releases"],
    outward: true,
    text: "After a meal, intestinal L cells release GLP-1 and PYY. GLP-1 helps the pancreas release insulin when glucose rises. Both signals can reduce food intake.",
  },
];
const apj: Route[] = [
  {
    label: "Ligands",
    steps: [["Apelin", "APLN gene", "apelin"], ["APJ", "APLNR gene"], ["Elabela", "APELA gene", "elabela"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "Apelin and Elabela come from different genes. Both bind APJ, the apelin receptor. The structures show apelin-13 and ELA-32 in separate experiments.",
  },
  {
    label: "Assemblies",
    steps: [["APJ monomer", "PDB 7W0O"], ["ELA-32", "Bound peptide", "elabela"], ["APJ dimer", "PDB 7W0N"]],
    verbs: ["seen in", "seen in"],
    outward: true,
    text: "Each receptor binds its own ELA-32 molecule. The dimer contains two peptides and one Gi protein. These snapshots cannot tell us how often receptors pair up in living tissues.",
  },
];
const melanocortin: Route[] = [
  {
    label: "MC4R",
    steps: [["α-MSH", "Native peptide", "alpha-msh"], ["MC4R", "Shared receptor"], ["PT-141", "Bremelanotide", "pt-141"]],
    verbs: ["activates", "activates"],
    inward: true,
    text: "Both peptides can activate MC4R. Bremelanotide contains D-phenylalanine in place of the L-phenylalanine in the shared receptor-binding motif. Its clinical mechanism in hypoactive sexual desire disorder remains unknown.",
  },
  {
    label: "Native peptides",
    steps: [["ACTH", "Adrenal signaling", "acth"], ["POMC", "Precursor"], ["α-MSH", "Melanocortin", "alpha-msh"]],
    verbs: ["yields", "yields"],
    outward: true,
    text: "Cells can process the first 13 amino acids of ACTH to form α-MSH. Both come from POMC. Bremelanotide is a synthetic cyclic drug.",
  },
];
const analogs: Route[] = [
  {
    label: "SSTR2",
    steps: [["Lanreotide", "Cyclic peptide", "lanreotide"], ["SSTR2", "Receptor"], ["Octreotide", "Cyclic peptide", "octreotide"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "Lanreotide and octreotide both bind SSTR2 and can suppress growth hormone release. A binding study measures how tightly a drug binds. A depot formulation controls how quickly the drug enters circulation.",
  },
  {
    label: "SSTR5",
    steps: [["Pasireotide", "Drug", "pasireotide"], ["SSTR5", "Receptor"], ["Somatostatin", "Native hormone", "somatostatin"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "Somatostatin acts at all five receptor subtypes. Pasireotide binds SSTR1, SSTR2, SSTR3 and SSTR5. Of the subtypes tested in the Signifor label, SSTR5 showed the highest affinity.",
  },
  {
    label: "Cortisol",
    steps: [["Pasireotide", "Pituitary action", "pasireotide"], ["ACTH", "Pituitary", "acth"], ["Cortisol", "Adrenal cortex"]],
    verbs: ["inhibits", "stimulates"],
    text: "Pasireotide can reduce ACTH secretion. With less ACTH stimulation, the adrenal glands can make less cortisol. Clinical studies in Cushing disease measured urinary free cortisol.",
  },
];
const thyroid: Route[] = [
  {
    label: "Thyroid axis",
    steps: [["TRH", "Hypothalamus", "trh"], ["TSH", "Pituitary"], ["T4 and T3", "Thyroid"]],
    verbs: ["stimulates", "stimulates"],
    text: "TRH stimulates the pituitary to release thyroid-stimulating hormone (TSH). TSH acts on the thyroid gland. Rising thyroid hormone levels feed back to reduce TRH and TSH release.",
  },
  {
    label: "TSH control",
    steps: [["TRH", "Hypothalamus", "trh"], ["TSH release", "Pituitary"], ["Somatostatin", "Hypothalamus", "somatostatin"]],
    verbs: ["stimulates", "inhibits"],
    inward: true,
    text: "TRH promotes TSH release and somatostatin inhibits it. TRH can also stimulate prolactin release from a different population of pituitary cells.",
  },
];
const reproductive: Route[] = [
  {
    label: "Pulses",
    steps: [["Kisspeptin", "Hypothalamus", "kisspeptin"], ["GnRH", "Pulse signal", "gnrh"], ["LH", "Pituitary", "lh"]],
    verbs: ["stimulates", "stimulates"],
    text: "Kisspeptin stimulates neurons that release GnRH. Pulses of GnRH sustain pituitary LH and FSH secretion. Continuous exposure to a GnRH agonist can suppress both hormones after an initial rise.",
  },
  {
    label: "Pituitary",
    steps: [["FSH", "Follicle growth", "fsh"], ["GnRH", "Hypothalamus", "gnrh"], ["LH", "Ovulation", "lh"]],
    verbs: ["stimulates", "stimulates"],
    outward: true,
    text: "The anterior pituitary releases both FSH and LH in response to GnRH. FSH supports follicle growth and the LH surge triggers ovulation. In the testes, FSH acts on Sertoli cells and LH acts on Leydig cells.",
  },
  {
    label: "Pregnancy",
    steps: [["LH", "Pituitary", "lh"], ["LHCGR", "Shared receptor"], ["hCG", "Placenta", "hcg"]],
    verbs: ["activates", "activates"],
    inward: true,
    text: "After implantation, placental tissue releases hCG. It acts through the same receptor as LH to maintain progesterone production by the corpus luteum in early pregnancy.",
  },
];
const natriuretic: Route[] = [
  {
    label: "Heart",
    steps: [["ANP", "Mainly atria", "anp"], ["NPR-A", "Raises cGMP"], ["BNP", "Ventricular stress", "bnp"]],
    verbs: ["activates", "activates"],
    inward: true,
    text: "ANP and BNP activate NPR-A. The receptor makes cyclic GMP, a signal that promotes sodium excretion and blood vessel relaxation. NT-proBNP is a separate fragment used in blood tests.",
  },
  {
    label: "Cartilage",
    steps: [["CNP", "Local signal", "cnp"], ["NPR-B", "Raises cGMP"], ["Bone growth", "Growth plate"]],
    verbs: ["activates", "supports"],
    text: "CNP acts through NPR-B in growth plate cartilage. Mouse studies show that loss of CNP impairs the process by which growing bone replaces cartilage.",
  },
  {
    label: "Clearance",
    steps: [["ANP", "Heart", "anp"], ["NPR-C", "Clearance"], ["CNP", "Local tissues", "cnp"]],
    verbs: ["binds", "binds"],
    inward: true,
    text: "NPR-C binds ANP, BNP and CNP and helps remove them from circulation. Its short intracellular tail lacks the enzyme domain that lets NPR-A and NPR-B make cyclic GMP.",
  },
];
const groups = {
  ...analogGroups,
  ...researchGroups,
  melanocortin: { title: "Melanocortins", caption: "A drug and a hormone share MC4R.", routes: melanocortin,
    sources: [["34433901", "MC4R binding"], ["21208604", "POMC processing"]] },
  analogs: { title: "Somatostatin analogs", caption: "Receptor binding and hormone release.", routes: analogs,
    sources: [["39116368", "Somatostatin receptors"], ["35595746", "SSTR2"], ["38926478", "SSTR5"]] },
  thyroid: { title: "Thyroid signals", caption: "Pituitary control of the thyroid gland.", routes: thyroid,
    sources: [["16472189", "TRH physiology"], ["8796337", "TSH and prolactin"], ["39116368", "Somatostatin receptors"]] },
  reproductive: { title: "Reproductive signals", caption: "GnRH pulses, gonadotropins and hCG.", routes: reproductive,
    sources: [["14573733", "KISS1R"], ["17940457", "GnRH physiology"], ["34884539", "FSH and LH"], ["34552239", "hCG binding"]] },
  natriuretic: { title: "Natriuretic peptides", caption: "Signaling and clearance receptors.", routes: natriuretic,
    sources: [["33530911", "ANP physiology"], ["11259675", "CNP and growth"], ["16870210", "Clearance receptor"]] },
  calcium: { title: "Calcium balance", caption: "Calcium signals in bone and blood.", routes: calcium,
    sources: [["37148874", "PTH1R binding"], ["35953108", "PTHrP and cancer"], ["10519914", "Calcitonin physiology"]] },
  digestion: { title: "Digestive signals", caption: "Gut signals during and between meals.", routes: digestion,
    sources: [["17940422", "CCK"], ["38221598", "Secretin"], ["34153172", "Motilin"], ["11739476", "Ghrelin"], ["12167864", "PYY"]] },
  apj: { title: "Apelin receptor", caption: "Two peptides bind the apelin receptor.", routes: apj,
    sources: [["38428423", "Apelin binding"], ["35817871", "APJ assemblies"]] },
  growth: { title: "Growth signals", caption: "Growth signals and their control.", routes: growth,
    sources: [["25905284", "Growth hormone physiology"], ["39930003", "Insulin and IGF receptors"]] },
  muscle: { title: "Muscle signaling", caption: "Two ligands share binding partners.", routes: muscle,
    sources: [["34520530", "Myostatin and activin receptors"], ["19644449", "Myostatin and follistatin"], ["17409095", "Activin and follistatin"]] },
  stress: { title: "Stress and melanocortins", caption: "ACTH links two pathways.", routes: stress,
    sources: [["29719288", "Adrenal feedback"], ["21208604", "POMC processing"]] },
};
const initial: Record<AxisSlug | AnalogPathSlug | ResearchPathSlug, [keyof typeof groups, number]> = {
  ...analogInitial,
  ...researchInitial,
  "pt-141": ["melanocortin", 0], lanreotide: ["analogs", 0], pasireotide: ["analogs", 1], trh: ["thyroid", 0],
  kisspeptin: ["reproductive", 0], gnrh: ["reproductive", 0], fsh: ["reproductive", 1],
  lh: ["reproductive", 1], hcg: ["reproductive", 2],
  anp: ["natriuretic", 0], bnp: ["natriuretic", 0], cnp: ["natriuretic", 1],
  pth: ["calcium", 0], pthrp: ["calcium", 0], calcitonin: ["calcium", 1],
  cck: ["digestion", 0], secretin: ["digestion", 0], motilin: ["digestion", 1],
  apelin: ["apj", 0], elabela: ["apj", 0],
  "growth-hormone": ["growth", 0], ghrh: ["growth", 0], "igf-1": ["growth", 0], "igf-2": ["growth", 2],
  myostatin: ["muscle", 0], "activin-a": ["muscle", 0], follistatin: ["muscle", 1],
  crh: ["stress", 0], acth: ["stress", 0], "alpha-msh": ["stress", 1],
};

export function hasAxisPathway(slug: string): slug is keyof typeof initial {
  return Object.hasOwn(initial, slug);
}

export function AxisPathway({ slug, pair, n }: { slug: keyof typeof initial; pair: InkPair; n: string }) {
  const [group, index] = initial[slug];
  const { title, caption, routes, sources } = groups[group];
  const related = new Map(routes.flatMap(route => route.steps.flatMap(([name, , target]) =>
    target && target !== slug ? [[target, name] as const] : [])));
  return (
    <FigurePlate id="axis-pathway" label={title} reference="Schematic" pair={pair} n={n} caption={caption}
      credit={sources.map(([pmid, label], i) => (
        <span key={pmid}>{i > 0 && " · "}<a href={pmid.startsWith("https://") ? pmid : `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`}>{label}</a></span>
      ))}
      textVersion={<>
        {routes.map(route => <p key={route.label}><strong>{route.label}.</strong> {route.text}</p>)}
        <ul>{Array.from(related, ([target, name]) => <li key={target}><Link href={`/hormones/${target}`}>{name}</Link></li>)}</ul>
      </>}>
      <PathwayExplorer key={slug} routes={routes} initial={index} slug={slug} />
    </FigurePlate>
  );
}
