import { sequenceFor } from "@/lib/sequences";
import { FigurePlate } from "./FigurePlate";
import { SequenceExplorer } from "./SequenceExplorer";
import styles from "./structure.module.css";

const maps = {
  pramlintide: {
    caption: "Three substitutions in a 37-residue chain.",
    reference: "Residues 23–31",
    source: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff",
    credit: "Symlin prescribing information, section 11",
    features: [
      { label: "All three", sites: [25, 28, 29], detail: "The two chains differ at three positions. Pramlintide has proline (P) at each one." },
      { label: "Pro25", sites: [25], detail: "At position 25, proline replaces the alanine (A) in human amylin." },
      { label: "Pro28", sites: [28], detail: "At position 28, proline replaces the first of two consecutive serines (S)." },
      { label: "Pro29", sites: [29], detail: "At position 29, proline replaces the second serine, forming a Pro–Pro pair." },
    ],
  },
  amycretin: {
    caption: "Four glycines join two active regions.",
    reference: "68 residues",
    features: [
      { label: "Linker", sites: [32, 33, 34, 35], detail: "Gly32 through Gly35 join the two regions in a single continuous peptide." },
      { label: "GLP-1", sites: range(1, 31), detail: "Residues 1–31 form the GLP-1 receptor region. X at position 2 represents aminoisobutyric acid (Aib)." },
      { label: "Amylin", sites: range(36, 68), detail: "Residues 36–68 form the amylin receptor region. This segment has no disulfide bridge." },
      { label: "Lys31", sites: [31], detail: "Lys31 carries a C18 fatty diacid through a linker. The four glycines follow this site." },
    ],
  },
  survodutide: {
    caption: "A C18 fatty diacid branches from Lys24.",
    reference: "29 residues",
    source: "https://pubchem.ncbi.nlm.nih.gov/compound/171378821",
    credit: "PubChem CID 171378821 · See also USAN statement, 28 February 2024",
    features: [
      { label: "Lys24", sites: [24], detail: "A linker containing glutamate, glycine and serine joins Lys24 to a C18 fatty diacid." },
      { label: "Ac4c2", sites: [2], detail: "X marks 1-aminocyclobutane-1-carboxylic acid (Ac4c) at position 2." },
      { label: "Ala29", sites: [29], detail: "The peptide ends at position 29 with an amidated alanine." },
    ],
  },
  brenipatide: {
    caption: "A C20 fatty diacid branches from Lys17.",
    reference: "39 residues",
    features: [
      { label: "Lys17", sites: [17], detail: "A linker joins a C20 fatty diacid to the lysine at position 17." },
      { label: "D-Tyr1", sites: [1], detail: "The first Y is tyrosine in the D configuration. The letter alone does not show its stereochemistry." },
      { label: "Aib", sites: [2, 20], detail: "The X symbols at positions 2 and 20 represent aminoisobutyric acid (Aib)." },
      { label: "Methyl", sites: [13, 25], detail: "The other two X symbols represent α-methylleucine at 13 and α-methyltyrosine at 25." },
    ],
  },
};

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}

export function AnalogMap({ n, slug }: { n: string; slug: keyof typeof maps }) {
  const map = maps[slug];
  const sequence = sequenceFor(slug)!;
  const native = slug === "pramlintide" ? sequenceFor("amylin")?.residues : undefined;
  const source = "source" in map ? map.source : sequence.sourceUrl;
  const credit = "credit" in map ? map.credit : sequence.source;
  return (
    <FigurePlate n={n} id={`${slug}-map`} pair="metabolic" className={`${styles.structure} ${styles.comparison}`}
      label={native ? "Sequence comparison" : "Sequence map"} reference={map.reference}
      caption={map.caption} credit={source ? <a href={source}>{credit}</a> : credit}
      requiredTerms={map.features.map(feature => feature.label)}
      textVersion={<>
        <p>{sequence.form}. {native
          ? "The upper row shows human amylin and the lower row shows pramlintide at positions 23–31. The arrows mark substitutions."
          : "Read the numbered rows in alternating directions. The turns indicate sequence order only. The map shows no binding pose."}</p>
        {native && <p>Human amylin · {native.slice(22, 31)}</p>}
        <p className="break-all">{native ? "Pramlintide · " + sequence.residues!.slice(22, 31) : sequence.residues}</p>
        <ul>{map.features.map(feature => <li key={feature.label}><strong>{feature.label}</strong> · {feature.detail}</li>)}</ul>
      </>}
    >
      <SequenceExplorer residues={sequence.residues!} native={native} features={map.features} />
    </FigurePlate>
  );
}
