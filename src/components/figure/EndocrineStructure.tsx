import { Fragment } from "react";
import type { InkPair } from "@/lib/figure-palette";
import ghrelin from "@/lib/structures/ghrelin.json";
import leptin from "@/lib/structures/leptin.json";
import octreotide from "@/lib/structures/octreotide.json";
import pyy from "@/lib/structures/pyy.json";
import somatostatin from "@/lib/structures/somatostatin.json";
import vasopressin from "@/lib/structures/vasopressin.json";
import { EndocrineViewer, type Complex } from "./EndocrineViewer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

const plates = {
  ghrelin: { name: "Ghrelin", caption: "Ser3 carries an eight-carbon chain.", ...ghrelin },
  pyy: { name: "PYY variant", caption: "PYY variant · 25 of 34 residues modeled.", ...pyy },
  leptin: { name: "Leptin", caption: "Three leptins in an engineered assembly.", ...leptin },
  somatostatin: { name: "Somatostatin-14", caption: "One hormone at two of its five receptors.", ...somatostatin },
  octreotide: { name: "Octreotide", caption: "Octreotide at SSTR2 and SSTR5.", ...octreotide },
  vasopressin: { name: "Vasopressin", caption: "A six-residue ring and a three-residue tail.", ...vasopressin },
};
type Slug = keyof typeof plates;

export function hasEndocrineStructure(slug: string): slug is Slug {
  return Object.hasOwn(plates, slug);
}

export function endocrineComplexes(slug: Slug) {
  const { name, structures } = plates[slug];
  const assembly = slug === "leptin";
  return structures.map(({ id, receptor, resolution, complex, detail, isolated }): Complex => {
    const path = `/artwork/${slug}/${id.toLowerCase()}`;
    return {
      id, receptor, resolution, preview: `${path}-complex`,
      views: [
        { label: "Complex", image: `${path}-complex-1440.webp`, description: complex,
          alt: assembly ? "Three amber leptin molecules around a teal receptor assembly."
            : `${name} in amber sits in the extracellular pocket of ${receptor} in teal.` },
        { label: assembly ? "Top" : "Pocket", image: `${path}-${assembly ? "top" : "pocket"}-1440.webp`,
          description: detail, alt: assembly ? "Leptin assembly along its threefold axis."
            : `${receptor} helices surrounding ${name} as seen from outside the cell.` },
        { label: assembly ? "Hormone" : "Peptide", image: `${path}-${assembly ? "hormone" : "peptide"}-1440.webp`,
          description: isolated, alt: `${name} alone in its ${receptor}-bound shape.` },
      ],
    };
  });
}

export function EndocrineStructure({ slug, pair, n }: { slug: Slug; pair: InkPair; n: string }) {
  const { name, structures, caption } = plates[slug];
  const assembly = slug === "leptin";
  const complexes = endocrineComplexes(slug);

  return (
    <FigurePlate n={n} id={`${slug}-structure`} pair={pair} className={`${styles.structure} ${styles.comparison}`}
      label={`Cryo-EM · ${name}`} reference={structures.length > 1 ? "2 receptors" : "Human receptor"}
      caption={caption} requiredTerms={structures.flatMap(s => [s.id, s.receptor])}
      credit={structures.map((s, index) => (
        <Fragment key={s.id}>{index > 0 && " · "}<a href={`https://doi.org/${s.doi}`}>{s.credit} ({s.year})</a></Fragment>
      ))}
      textVersion={<>
        <p>{assembly
          ? "Amber marks leptin and teal marks the extracellular regions of the leptin receptor (LEPR). The engineered assembly shows one possible arrangement. Other arrangements may occur in cells."
          : "Amber marks the peptide and teal marks the human receptor (chain R). These views omit the G protein and other experimental components."}</p>
        {complexes.map(({ id, receptor, resolution, views }) => (
          <div key={id}>
            <strong>{receptor}</strong>{" · "}<a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a>, {resolution.toFixed(2)} Å.
            <ul>{views.map(view => (
              <li key={view.image}><a href={view.image}>{receptor} · {view.label}</a>. {view.description}</li>
            ))}</ul>
          </div>
        ))}
      </>}
    >
      <EndocrineViewer name={name} complexes={complexes} lipid={slug === "ghrelin"} />
    </FigurePlate>
  );
}
