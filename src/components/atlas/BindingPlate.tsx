import { Fragment } from "react";
import { type AtlasEntry, type AtlasId, type Angle, atlasImage, viewNames } from "@/lib/atlas";
import { MODELS } from "@/lib/atlas-structures";
import { inkPairForFamily } from "@/lib/figure-palette";
import { FigurePlate } from "../figure/FigurePlate";
import { BindingViewer } from "./BindingViewer";
import styles from "./atlas.module.css";

const captions: Partial<Record<AtlasId, string>> = {
  AMY1: "Cagrilintide with and without RAMP1.",
  OXTR: "Oxytocin in the receptor pocket.",
  GHRHR: "The amino end of GHRH enters the receptor.",
  IGF1R: "Two ligands at the IGF-1 receptor head.",
  CALCR: "Two peptides with and without RAMP2.",
  GNRHR: "Mammalian GnRH-I at the porcine receptor.",
  APLNR: "Apelin and Elabela at APJ.",
};

export function BindingPlate({ entry, n }: { entry: AtlasEntry; n: string }) {
  const models = MODELS[entry.id];
  const studies = [...new Set(models.map(m => m.doi))];
  return <FigurePlate id="receptor-structures" n={n} pair={inkPairForFamily(entry.family)} className={styles.plate}
    label={[...new Set(models.map(m => m.method))].join(" · ")} reference={models.length === 1 ? "Bound complex" : `${models.length} complexes`}
    caption={captions[entry.id] ?? `Peptides bound to ${entry.symbol}.`}
    requiredTerms={models.map(m => m.id)}
    credit={studies.map((doi, i) => <Fragment key={doi}>{i > 0 && " · "}<a href={`https://doi.org/${doi}`}>{doi}</a></Fragment>)}
    textVersion={<>
      <p>Amber marks the peptide and teal the receptor. Each pair shows the whole complex and a close-up of the binding site. The side view turns the complex a quarter turn.</p>
      {models.length > 1 && <p>Matching receptor backbone positions set the orientation. Each angle keeps a fixed scale across the structures. Independent experiments can differ in their constructs and resolution.</p>}
      {entry.id === "IGF1R" && <p>The views align the first 235 receptor positions where both sequence and coordinates match. The crystal assembly includes a second symmetry-related copy. The two cryo-EM models cover only the head. None shows the intracellular kinase.</p>}
      <p>Numbers beside the peptide identify modeled residues. The drawings omit G proteins, lipids and stabilizers. These structures alone cannot establish potency or clinical benefit.</p>
      <ol>{models.map(m => <li key={m.id}>
        <strong>{m.ligand} · {m.span}</strong> · {m.method} · <a href={`https://www.rcsb.org/structure/${m.id}`}>PDB {m.id}</a> · {m.resolution.toFixed(2)} Å.
        {" "}{m.note} {m.ramp && `${m.ramp} appears in purple. `}
        {(Object.keys(viewNames) as Angle[]).map(a => <Fragment key={a}> <a href={atlasImage(m.id, a)}>{entry.id === "IGF1R" && a === "pocket" ? "Binding site" : viewNames[a]}</a></Fragment>)}
      </li>)}</ol>
    </>}>
    <BindingViewer entry={entry} models={models} />
  </FigurePlate>;
}
