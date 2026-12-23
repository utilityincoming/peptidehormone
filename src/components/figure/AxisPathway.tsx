import Link from "next/link";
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
const groups = {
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
const initial: Record<AxisSlug, [keyof typeof groups, number]> = {
  pth: ["calcium", 0], pthrp: ["calcium", 0], calcitonin: ["calcium", 1],
  cck: ["digestion", 0], secretin: ["digestion", 0], motilin: ["digestion", 1],
  apelin: ["apj", 0], elabela: ["apj", 0],
  "growth-hormone": ["growth", 0], ghrh: ["growth", 0], "igf-1": ["growth", 0], "igf-2": ["growth", 2],
  myostatin: ["muscle", 0], "activin-a": ["muscle", 0], follistatin: ["muscle", 1],
  crh: ["stress", 0], acth: ["stress", 0], "alpha-msh": ["stress", 1],
};

export function AxisPathway({ slug, pair, n }: { slug: AxisSlug; pair: InkPair; n: string }) {
  const [group, index] = initial[slug];
  const { title, caption, routes, sources } = groups[group];
  const related = new Map(routes.flatMap(route => route.steps.flatMap(([name, , target]) =>
    target && target !== slug ? [[target, name] as const] : [])));
  return (
    <FigurePlate id="axis-pathway" label={title} reference="Schematic" pair={pair} n={n} caption={caption}
      credit={sources.map(([pmid, label], i) => (
        <span key={pmid}>{i > 0 && " · "}<a href={`https://pubmed.ncbi.nlm.nih.gov/${pmid}/`}>{label}</a></span>
      ))}
      textVersion={<>
        {routes.map(route => <p key={route.label}><strong>{route.label}.</strong> {route.text}</p>)}
        <ul>{Array.from(related, ([target, name]) => <li key={target}><Link href={`/hormones/${target}`}>{name}</Link></li>)}</ul>
      </>}>
      <PathwayExplorer key={slug} routes={routes} initial={index} slug={slug} />
    </FigurePlate>
  );
}
