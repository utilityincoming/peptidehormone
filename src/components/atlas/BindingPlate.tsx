import { ReceptorDiagram, ProposedComplex } from "./ReceptorDiagram";
import { Fragment } from "react";
import { type AtlasEntry, type AtlasId, atlasImage } from "@/lib/atlas";
import { MODELS } from "@/lib/atlas-structures";
import { inkPairForFamily } from "@/lib/figure-palette";
import { FigurePlate } from "../figure/FigurePlate";
import { BindingViewer } from "./BindingViewer";
import styles from "./atlas.module.css";

const captions: Partial<Record<AtlasId, string>> = {
  AMY: "Cagrilintide at three amylin receptor subtypes.",
  INSR_A: "IGF-2 at two levels of receptor occupancy.",
  ACVR2A: "A single ActRIIA contact with activin A.",
  CDH13: "The first repeat of human T-cadherin.",
  VSIG4: "The extracellular domain of CRIg.",
  IL22RA2: "IL-22 bound to its soluble decoy.",
  AMY1: "Cagrilintide with and without RAMP1.",
  OXTR: "Oxytocin in the receptor pocket.",
  GHRHR: "The amino end of GHRH enters the receptor.",
  IGF1R: "Two ligands at the IGF-1 receptor head.",
  CALCR: "Two peptides with and without RAMP2.",
  GNRHR: "Mammalian GnRH-I at the porcine receptor.",
  APLNR: "Apelin and Elabela at APJ.",
  AMY3: "Cagrilintide at the CTR–RAMP3 pair.",
  AMY2: "Cagrilintide at the CTR–RAMP2 pair.",
  MC5R: "α-MSH in the MC5R pocket.",
  AVPR1A: "An antagonist occupies the V1a pocket.",
  CRHR2: "Urocortin 1 at CRHR2.",
  CCK2R: "Sulfated CCK-8 at CCK2R.",
  ADIPOR1: "The zinc site of AdipoR1.",
  ADIPOR2: "Zinc and a fatty acid inside AdipoR2.",
  NPR3: "Three peptides at the NPR-C binding site.",
  IGF2R: "IGF-2 at extracellular domains 11–13.",
  NPY2R: "Two visible segments of PYY at Y2.",
  MC3R: "All 13 residues of α-MSH at MC3R.",
  MC1R: "α-MSH at the pigment cell receptor.",
  MC2R: "An accessory protein helps MC2R recognize ACTH.",
  CRHR1: "A hypothalamic signal at CRHR1.",
  KISS1R: "The ten-residue end of kisspeptin at KISS1R.",
  TRHR: "A complete tripeptide inside TRHR.",
  SSTR1: "A six-residue ring at SSTR1.",
  SSTR3: "Pasireotide bound to SSTR3.",
  SSTR4: "The disulfide ring of somatostatin at SSTR4.",
  SCTR: "A full secretin chain at its receptor.",
  MLNR: "The amino end of motilin enters MLNR.",
  GHSR: "Two branches of ghrelin in one receptor.",
  GHR: "One hormone bridges two receptor chains.",
  INSR: "Four insulins at a saturated receptor.",
  LEPR: "An engineered three-to-three assembly.",
  MC4R: "Bremelanotide in the MC4R pocket.",
  PTH1R: "Two peptide fragments at PTH1R.",
  ACVR2B: "Human activin A at mouse ActRIIB.",
  AVPR2: "A nine-residue hormone at V2.",
  CCK1R: "CCK-8 and two G protein partners.",
  LHCGR: "Two hCG subunits on one receptor.",
  FSHR: "FSH at the receptor ectodomain.",
  NPR1: "ANP between two receptor chains.",
};

export function BindingPlate({ entry, n }: { entry: AtlasEntry; n: string }) {
  if (entry.id === "HN_COMPLEX" || entry.id === "IRR") {
    const humanin = entry.id === "HN_COMPLEX";
    const stages = humanin ? [
      ["Humanin", "Researchers tested how humanin protected cultured neuronal cells from injury."],
      ["Partners", "A lipid anchors CNTFRα outside the cell. WSX-1 and gp130 cross the membrane and can carry a signal inside."],
      ["Response", "Reducing individual components weakened the response. The drawing leaves the binding site and number of copies open."],
    ] as const : [
      ["Cibinetide", "Researchers designed cibinetide from part of erythropoietin and studied its effects on transplanted islets in mice."],
      ["Partners", "The hypothesis pairs the erythropoietin receptor (EPOR) with the common beta chain CD131. The geometry and number of copies remain open."],
      ["Response", "A change in graft function can reveal a biological effect. It cannot by itself identify the receptor that carried the signal."],
    ] as const;
    return <FigurePlate id="receptor-structures" n={n} pair={inkPairForFamily(entry.family)} className={styles.plate}
      label="Proposed complex" reference="Schematic" caption={humanin ? "Three candidate components at the cell surface." : "Two receptor chains in the repair hypothesis."}
      credit={<a href={`https://pubmed.ncbi.nlm.nih.gov/${humanin ? "19386761" : "32345869"}/`}>{humanin ? "Neuronal cell study" : "Mouse graft study"}</a>}
      textVersion={<ol>{stages.map(([label, text]) => <li key={label}><strong>{label}. </strong>{text}</li>)}</ol>}>
      <ProposedComplex humanin={humanin} stages={stages} />
    </FigurePlate>;
  }
  if (entry.id === "AVPR1B" || entry.id === "NPR2") {
    const cyclase = entry.id === "NPR2";
    const stages = cyclase ? [
      ["CNP", "CNP binds the outer domains of a receptor pair on the surface of a growth plate cell."],
      ["NPR-B", "Each NPR-B chain crosses the membrane once. A change in the arrangement of the pair transmits the signal."],
      ["Cyclase", "Inside the cell, the paired catalytic domains convert GTP to cyclic GMP."],
    ] as const : [
      ["Hormone", "Vasopressin arrives from the hypothalamus through the portal blood supply of the anterior pituitary."],
      ["V1b", "Seven helices cross the membrane of a corticotroph. Vasopressin binding changes how the receptor couples to G proteins inside."],
      ["Gq", "Gq activates phospholipase C. The resulting rise in intracellular calcium promotes ACTH release."],
    ] as const;
    return <FigurePlate id="receptor-structures" n={n} pair={inkPairForFamily(entry.family)} className={styles.plate}
      label="Schematic" reference="Not to scale" caption={cyclase ? "One membrane crossing per NPR-B chain." : "Seven helices connect vasopressin to Gq."}
      credit={<a href={`https://www.uniprot.org/uniprotkb/${cyclase ? "P20594" : "P47901"}/entry`}>UniProt · {entry.symbol}</a>}
      textVersion={<ol>{stages.map(([label, text]) => <li key={label}><strong>{label}. </strong>{text}</li>)}</ol>}>
      <ReceptorDiagram cyclase={cyclase} stages={stages} />
    </FigurePlate>;
  }
  const models = MODELS[entry.id];
  const domain = entry.id === "CDH13" || entry.id === "VSIG4";
  const studies = [...new Set(models.map(m => m.study))];
  return <FigurePlate id="receptor-structures" n={n} pair={inkPairForFamily(entry.family)} className={styles.plate}
    label={[...new Set(models.map(m => m.method))].join(" · ")} reference={domain ? "Isolated domain" : entry.id.startsWith("ADIPOR") ? "Receptor structure" : models.length === 1 ? "Bound complex" : `${models.length} complexes`}
    caption={captions[entry.id] ?? `Peptides bound to ${entry.symbol}.`}
    requiredTerms={models.map(m => m.id)}
    credit={studies.map((url, i) => <Fragment key={url}>{i > 0 && " · "}<a href={url}>{url.startsWith("https://pubmed.") ? (url.includes("37524700") ? "MC5R study" : "de Vos et al. (1992)") : url.replace("https://doi.org/", "")}</a></Fragment>)}
    textVersion={<>
      <p>{entry.id === "CCK1R" ? "Amber marks CCK-8, teal the receptor and purple the G protein partner." : models[0].colors} The links below open the other views of the same experiment.</p>
      {entry.id === "INSR_A" || entry.id === "AMY" ? <p>Each reconstruction has its own orientation and scale.</p> : entry.id === "NPR3" ? <p>Each crystal has its own orientation and scale. Residue ranges follow mature hormone numbering.</p> : models.length > 1 && <p>Matching receptor backbone positions set the orientation. Each angle keeps a fixed scale across the structures. Independent experiments can differ in their constructs and resolution.</p>}
      {entry.id === "IGF1R" && <p>The views align the first 235 receptor positions where both sequence and coordinates match. The crystal assembly includes a second symmetry-related copy. The two cryo-EM models cover only the head. None shows the intracellular kinase.</p>}
      <p>{entry.id.startsWith("ADIPOR") ? "These crystals contain no adiponectin." : entry.id === "ACVR2B" ? "B and D identify the activin chains." : ""} {entry.id === "CCK1R" ? "Only the alpha subunit of each G protein appears here." : "The drawings omit G proteins."} These structures alone cannot establish potency or clinical benefit.</p>
      <ol>{models.map(m => <li key={m.id}>
        <strong>{m.ligand} · {m.span}</strong> · {m.method} · <a href={`https://www.rcsb.org/structure/${m.id}`}>PDB {m.id}</a> · {m.scale}.
        {" "}{m.note} <a href={atlasImage(m.id, "complex", 1440, m.folder)}>{domain ? "Domain" : "Complex"}</a>
        <ul>{m.details.map(view => <li key={view.image}><a href={view.image}>{view.label}</a>. {view.description}</li>)}</ul>
      </li>)}</ol>
    </>}>
    <BindingViewer entry={entry} models={models} />
  </FigurePlate>;
}
