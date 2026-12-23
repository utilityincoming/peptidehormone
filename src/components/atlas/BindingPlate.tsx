import { Fragment } from "react";
import { type AtlasEntry, type Angle, atlasImage, viewNames } from "@/lib/atlas";
import { MODELS } from "@/lib/atlas-structures";
import { inkPairForFamily } from "@/lib/figure-palette";
import { FigurePlate } from "../figure/FigurePlate";
import { BindingViewer } from "./BindingViewer";
import styles from "./atlas.module.css";

export function BindingPlate({ entry, n }: { entry: AtlasEntry; n: string }) {
  const models = MODELS[entry.id];
  const studies = [...new Set(models.map(m => m.doi))];
  return <FigurePlate id="receptor-structures" n={n} pair={inkPairForFamily(entry.family)} className={styles.plate}
    label="Cryo-EM" reference={models.length === 1 ? "Bound complex" : `${models.length} complexes`}
    caption={entry.id === "AMY1" ? "Cagrilintide with and without RAMP1." : entry.id === "OXTR"
      ? "Oxytocin in the receptor pocket." : `Peptides bound to ${entry.symbol}.`}
    requiredTerms={models.map(m => m.id)}
    credit={studies.map((doi, i) => <Fragment key={doi}>{i > 0 && " · "}<a href={`https://doi.org/${doi}`}>{doi}</a></Fragment>)}
    textVersion={<>
      <p>Amber marks the peptide and teal the receptor. Each pair shows the whole complex and a closer view into the pocket from outside the cell. The side view turns the complex a quarter turn.</p>
      {models.length > 1 && <p>Matching receptor backbone positions set the orientation. Each angle keeps a fixed scale across the structures. Independent experiments can differ in their constructs and resolution.</p>}
      <p>Numbers beside the peptide identify modeled residues. The drawings omit G proteins, lipids and stabilizers. These structures alone cannot establish potency or clinical benefit.</p>
      <ol>{models.map(m => <li key={m.id}>
        <strong>{m.ligand} · {m.span}</strong> · <a href={`https://www.rcsb.org/structure/${m.id}`}>PDB {m.id}</a> · {m.resolution.toFixed(2)} Å.
        {" "}{m.note} {m.id === "9BP3" && "RAMP1 appears in purple. "}
        {(Object.keys(viewNames) as Angle[]).map(a => <Fragment key={a}> <a href={atlasImage(m.id, a)}>{viewNames[a]}</a></Fragment>)}
      </li>)}</ol>
    </>}>
    <BindingViewer entry={entry} models={models} />
  </FigurePlate>;
}
