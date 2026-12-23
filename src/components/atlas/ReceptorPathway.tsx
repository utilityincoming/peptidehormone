import { Fragment } from "react";
import { type AtlasEntry, type AtlasId } from "@/lib/atlas";
import { inkPairForFamily } from "@/lib/figure-palette";
import { RECEPTOR_AFFINITIES } from "@/lib/receptor-affinities";
import { FigurePlate } from "../figure/FigurePlate";
import { PathwayExplorer, type Route } from "../figure/PathwayExplorer";
import styles from "./atlas.module.css";

const routes: Record<AtlasId, { title: string; caption: string; sources: [string, string][]; views: Route[] }> = {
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
};

export function ReceptorPathway({ entry, n }: { entry: AtlasEntry; n: string }) {
  const { title, views, caption, sources } = routes[entry.id];
  return <section id="signaling">
    <h2>{title}</h2>
    <FigurePlate n={n} id="signal-pathway" label={entry.symbol} reference="Schematic"
      caption={caption} pair={inkPairForFamily(entry.family)}
      textVersion={<ol>{views.map(v => <li key={v.label}><strong>{v.label}. </strong>{v.text}</li>)}</ol>}
      credit={sources.map(([id, label], i) => <Fragment key={id}>{i > 0 && " · "}
        <a href={id.startsWith("10.") ? `https://doi.org/${id}` : id.startsWith("P")
          ? `https://www.uniprot.org/uniprotkb/${id}/entry#function` : `https://pubmed.ncbi.nlm.nih.gov/${id}/`}>{label}</a>
      </Fragment>)}>
      <PathwayExplorer routes={views} initial={0} slug={entry.id} />
    </FigurePlate>
    {entry.id === "SSTR2" && <SubtypeBinding />}
  </section>;
}

function SubtypeBinding() {
  const data = RECEPTOR_AFFINITIES.pasireotide!;
  return <section className={styles.subtypes}>
    <h3>Pasireotide across five subtypes</h3>
    <p>In one human receptor binding assay, a lower IC50 means less peptide displaced half the tracer. SSTR5 had the lowest value. These concentrations describe binding in that assay.</p>
    <dl>{(["SSTR1", "SSTR2", "SSTR3", "SSTR4", "SSTR5"] as const).map(id =>
      <div key={id}><dt>{id}</dt><dd>{data[id]!.value.replace("IC50 ", "")}</dd></div>)}</dl>
    <a href={data.SSTR2!.url}>Signifor prescribing information, Table 2</a>
  </section>;
}
