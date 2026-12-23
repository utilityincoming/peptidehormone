import type { InkPair } from "@/lib/figure-palette";
import { comparisonFor, type MapSlug } from "@/lib/peptide-comparisons";
import { FigurePlate } from "./FigurePlate";
import { SequenceExplorer } from "./SequenceExplorer";
import styles from "./structure.module.css";

export function PeptideComparison({ slug, n, pair }: { slug: MapSlug; n: string; pair: InkPair }) {
  const { comparison, name, residues, features, caption, credit, source } = comparisonFor(slug);
  return (
    <FigurePlate n={n} pair={pair} id={`${slug}-map`} className={`${styles.structure} ${styles.comparison}`}
      label={comparison ? "Sequence comparison" : "Sequence map"} reference={`${residues.length} residues`}
      caption={caption} credit={<a href={source}>{credit}</a>} requiredTerms={features.map(f => f.label)}
      textVersion={<>
        {comparison ? <>
          <p>The bars locate the displayed positions in each chain. Dashes mark positions outside the comparison.</p>
          <p className="break-all">{comparison.parent} · {comparison.reference}</p>
        </> : <p>Follow the numbers in order. The map shows a sequence, without a three-dimensional binding pose.</p>}
        <p className="break-all">{name} · {residues}</p>
        <ul>{features.map(f => <li key={f.label}><strong>{f.label}</strong> · {f.detail}</li>)}</ul>
      </>}>
      <SequenceExplorer residues={residues} comparison={comparison} features={features} />
    </FigurePlate>
  );
}
