import type { InkPair } from "@/lib/figure-palette";
import records from "@/lib/structures/analogs.json";
import { EndocrineViewer, type Complex, type Solution } from "./EndocrineViewer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

type Slug = "leuprolide" | "thymosin-beta-4";
const nmr = records["1YY2"];
const path = "/artwork/analogs";
const solution: Solution = {
  id: nmr.id, models: nmr.models, title: "Leuprolide in solution",
  preview: `${path}/1yy2-monomer`, ligand: "Leuprolide", receptor: "D-Leu6 and cap",
  views: [
    { label: "Model", image: `${path}/1yy2-monomer-1440.webp`,
      alt: "Leuprolide with D-leucine and the terminal ethylamide in teal.",
      description: "Model 1 is the representative solution NMR structure. Leuprolide has D-leucine at position 6, where native GnRH has glycine. This experiment contains no receptor." },
    { label: "Side", image: `${path}/1yy2-side-1440.webp`,
      alt: "A second angle on the nine-residue leuprolide chain.",
      description: "The amino end starts with pyroglutamate. An ethylamide caps Pro9. The deposit labels this group NEH 10, but it is a chemical cap on the ninth residue." },
    { label: "Ensemble", image: `${path}/1yy2-ensemble-1440.webp`,
      alt: "Twenty teal backbone traces overlap the representative amber trace.",
      description: "All 21 models align on the nine alpha carbons. Amber marks model 1. Teal marks the other 20 backbones. These are alternative structures consistent with the NMR data, shown without side chains." },
  ],
};

function actin(id: "4PL7" | "4PL8"): Complex {
  const { first, last, resolution, chain, start } = records[id];
  const base = `${path}/${id.toLowerCase()}`;
  const yeast = id === "4PL7";
  const label = yeast ? "Yeast" : "Rabbit";
  return {
    id, resolution, title: `Thymosin β4 and ${label.toLowerCase()} actin`,
    receptor: "Actin", ligand: "Tβ4", accessory: "17–23", label, preview: `${base}-complex`,
    views: [
      { label: "Complex", image: `${base}-complex-1440.webp`,
        alt: `A segment of human thymosin β4 in amber on ${label.toLowerCase()} actin in teal. Purple marks residues 17–23.`,
        description: yeast
          ? "Researchers fused human thymosin β4 to yeast actin. Both parts appear in chain A. The image shows one copy of this engineered construct."
          : "Rabbit skeletal muscle actin binds a hybrid peptide containing thymosin β4 and a segment from Cordon-Bleu. The view follows the part of chain H that contacts actin A." },
      { label: "Site", image: `${base}-site-1440.webp`,
        alt: "The seven residues LKKTETQ within the longer actin-bound chain.",
        description: "Purple marks LKKTETQ, residues 17–23 of mature thymosin β4. The sequence lies within a longer chain here. This experiment did not test isolated, acetylated TB-500." },
      { label: "Peptide", image: `${base}-peptide-1440.webp`,
        alt: `Residues ${first}–${last} of thymosin β4 with actin removed.`,
        description: `Chain ${chain} positions ${start}–${start + last - first} correspond to residues ${first}–${last} of the 43-residue hormone.` +
          (yeast ? " The ends lack coordinates." : " A separate short stretch of chain H contacts a different actin molecule and is omitted.") },
    ],
  };
}

export function AnalogStructures({ slug, pair, n }: { slug: Slug; pair: InkPair; n: string }) {
  const drug = slug === "leuprolide";
  const name = drug ? "Leuprolide" : "Thymosin β4";
  const complexes = drug ? [solution] : [actin("4PL7"), actin("4PL8")];
  return (
    <FigurePlate n={n} id={`${slug}-structure`} pair={pair} className={`${styles.structure} ${styles.comparison}`}
      label={drug ? "NMR · Leuprolide" : "X-ray · Thymosin β4"} reference={drug ? "Solution" : "2 constructs"}
      caption={drug ? "Leuprolide in solution, model 1." : "The same seven residues in two constructs."}
      requiredTerms={complexes.map(c => c.id)}
      credit={drug ? <a href={nmr.citation}>Spyroulias et al., PDB deposition</a>
        : <a href={records["4PL7"].citation}>Xue et al., PNAS (2014)</a>}
      textVersion={complexes.map(c => (
        <div key={c.id}>
          <strong>{"models" in c ? "Solution NMR" : `${c.label} actin`}</strong>{" · "}
          <a href={`https://www.rcsb.org/structure/${c.id}`}>PDB {c.id}</a>,{" "}
          {"models" in c ? `${c.models} models` : `${c.resolution.toFixed(2)} Å`}.
          <ul>{c.views.map(v => <li key={v.image}><a href={v.image}>{c.id} · {v.label}</a>. {v.description}</li>)}</ul>
        </div>
      ))}>
      <EndocrineViewer name={name} complexes={complexes} switchLabel="Actin source" />
    </FigurePlate>
  );
}
