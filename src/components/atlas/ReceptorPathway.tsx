import { analogGroups } from "../figure/AnalogPathways";
import { Fragment } from "react";
import { type AtlasEntry, type AtlasId } from "@/lib/atlas";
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
    {(entry.id === "SSTR2" || entry.id === "SSTR5") && <SubtypeBinding current={entry.id} />}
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
