import { Fragment } from "react";
import Link from "next/link";
import { ATLAS, ATLAS_DIRECTORY, atlasPath, type AtlasId } from "@/lib/atlas";
import { FAMILY_MAPS, type MapSlug } from "@/lib/family-maps";
import { getFamily } from "@/lib/families";
import { inkPairForFamily } from "@/lib/figure-palette";
import { getHormone } from "@/lib/hormones";
import { comparedReceptors } from "@/lib/receptor-actions";
import { documentedAction } from "@/lib/receptor-sources";
import { sequenceFor } from "@/lib/sequences";
import { entries } from "@/lib/structures/axes.json";
import { complexFor, type AxisSlug } from "../figure/AxisStructure";
import { EndocrineStructure, endocrineComplexes } from "../figure/EndocrineStructure";
import { EndocrineViewer, type Complex } from "../figure/EndocrineViewer";
import leptin from "@/lib/structures/leptin.json";
import pyy from "@/lib/structures/pyy.json";
import states from "@/lib/structures/peptide-states.json";
import { adiponectinTrimer, PeptideStates } from "../figure/PeptideStates";
import { FigurePlate } from "../figure/FigurePlate";
import { RetatrutidePropagation } from "../figure/RetatrutidePropagation";
import { Container } from "../site";
import { FamilyExplorer } from "./FamilyExplorer";
import styles from "./atlas.module.css";

export function FamilyHero({ slug, count, n }: { slug: MapSlug; count: number; n: string }) {
  const family = getFamily(slug)!;
  const { title, lead, receptors, views, caption, sources } = FAMILY_MAPS[slug];
  const sequences = slug === "neuropeptides" ? ["oxytocin", "vasopressin"].map(s => sequenceFor(s)!.residues!) : [];
  const options = views.map(([label, target, text]) => {
    const hormone = getHormone(target)!;
    const targets = comparedReceptors([hormone.receptorActions]).filter(id => documentedAction(hormone, id) === "agonist");
    return { label, slug: target, text, name: hormone.name, targets };
  });
  return <section className={styles.hero}>
    <Container>
      <nav aria-label="Breadcrumb" className={styles.crumbs}>
        <Link href="/families">Families</Link><span aria-hidden>/</span>{family.name}
      </nav>
      <div className={styles.spread}>
        <div className={styles.heading}>
          <p className={styles.kicker}>Signaling family · {count} molecules</p>
          <h1>{slug === "muscle-tgfb" ? <>Muscle &amp; <span className="whitespace-nowrap">TGF-β</span> signaling</> : family.name}</h1>
          <p className={styles.lead}>{lead}</p>
        </div>
        <FigurePlate n={n} id="family-map" className={styles.plate} label={title} reference="Schematic"
          pair={inkPairForFamily(slug)} caption={caption}
          credit={sources.map(([label, url], i) => <Fragment key={url}>
            {i > 0 && " · "}<a href={url}>{label}</a></Fragment>)}
          textVersion={<>
            {sequences.length > 0 && <p>Oxytocin, {sequences[0]}. Arginine vasopressin, {sequences[1]}.</p>}
            <ol>{options.map(v => <li key={v.label}><strong>{v.label}. </strong>{v.text}{" "}
              <Link href={`/hormones/${v.slug}`}>{v.name}</Link></li>)}</ol>
          </>}>
          <FamilyExplorer slug={slug} views={options} sequences={sequences} />
        </FigurePlate>
        <div className={styles.context}>
          <p>{family.examples}</p>
          <nav aria-label="Family sections"><a href="#family-structures">Structures</a><a href="#family-glance">At a glance</a>
            <a href="#signals">Key signals</a></nav>
        </div>
      </div>
    </Container>
    <nav className={styles.strip} aria-label="Receptor atlas">
      <Container>
        <Link href={ATLAS_DIRECTORY}>Receptor atlas <span aria-hidden>→</span></Link>
        {ATLAS.filter(r => (receptors as AtlasId[]).includes(r.id)).map(r =>
          <Link key={r.id} href={atlasPath(r.id)}>{r.symbol}</Link>)}
      </Container>
    </nav>
  </section>;
}

type Series = { caption: string; ids: [keyof typeof entries, AxisSlug, string][] };
const series: Record<Exclude<MapSlug, "incretins-metabolic" | "neuropeptides" | "repair" | "mitochondrial" | "adipokines">, Series> = {
  "gut-appetite": {
    caption: "Four gut peptides at their receptors. The Y2 model uses a PYY variant.",
    ids: [["7MBX", "cck", "CCK-8"], ["6WI9", "secretin", "Secretin"], ["8IBV", "motilin", "Motilin"]],
  },
  "muscle-tgfb": {
    caption: "Receptor binding and capture by follistatin.",
    ids: [["1S4Y", "activin-a", "ActRIIB"], ["2P6A", "activin-a", "FST315"], ["3HH2", "myostatin", "FST288"]],
  },
  cardiovascular: {
    caption: "ANP at NPR-A, BNP and CNP at NPR-C, and apelin at APJ.",
    ids: [["9BCQ", "anp", "ANP"], ["1YK1", "bnp", "BNP"], ["1JDP", "cnp", "CNP"], ["8XZG", "apelin", "Apelin"]],
  },
  "growth-repair": {
    caption: "Three steps in the growth axis.",
    ids: [["7CZ5", "ghrh", "GHRH"], ["3HHR", "growth-hormone", "GH"], ["5U8Q", "igf-1", "IGF-1"]],
  },
  "reproductive-gonadal": {
    caption: "Pituitary and gonadal receptors.",
    ids: [["9U4W", "gnrh", "GnRH"], ["4AY9", "fsh", "FSH"], ["7FII", "hcg", "hCG"]],
  },
  melanocortins: {
    caption: "Four melanocortin binding sites.",
    ids: [["7F4D", "alpha-msh", "MC1R"], ["8GY7", "acth", "MC2R"], ["8W8W", "alpha-msh", "MC3R"], ["7F55", "pt-141", "MC4R"]],
  },
  "calcium-bone": {
    caption: "PTH1R and the calcitonin receptor.",
    ids: [["8FLQ", "pth", "PTH"], ["8FLR", "pthrp", "PTHrP"], ["7TYO", "calcitonin", "Calcitonin"]],
  },
};

export function FamilyStructures({ slug, n }: { slug: MapSlug; n: string }) {
  const pair = inkPairForFamily(slug);
  if (slug === "incretins-metabolic") return <RetatrutidePropagation n={n} />;
  if (slug === "mitochondrial") return <PeptideStates slug="humanin" n={n} pair={pair} />;
  if (slug === "repair") return <PeptideStates slug="glutathione" n={n} pair={pair} />;
  if (slug === "neuropeptides") return <EndocrineStructure slug="vasopressin" n={n} pair={pair} />;
  const { caption, models } = structuralSeries(slug);
  return <FigurePlate n={n} pair={pair} id="family-complexes" label="Selected structures"
    reference={`${models.length} models`} caption={caption} className={styles.series}
    requiredTerms={models.map(m => m.id)}
    credit={models.map(({ id, url, credit }, i) => <Fragment key={id}>{i > 0 && " · "}
      <a href={url}>{credit}</a></Fragment>)}
    textVersion={<>
      <p>{slug === "adipokines"
        ? "Amber marks leptin and teal marks its receptor in an engineered assembly. The three colors in the adiponectin crystal identify copies of its globular domain."
        : "Amber marks the ligand and teal marks the receptor or binding protein. Purple identifies an additional subunit where present."} Each structure has its own scale.</p>
      {models.map(({ id, label, resolution, views }) => <div key={id}>
        <strong>{label}</strong> · <a href={`https://www.rcsb.org/structure/${id}`}>PDB {id}</a> · {resolution.toFixed(2)} Å
        <ul>{views.map(v => <li key={v.image}><a href={v.image}>{v.label}</a>. {v.description}</li>)}</ul>
      </div>)}
    </>}>
    <EndocrineViewer name={getFamily(slug)!.name} complexes={models} switchLabel="Family structures" />
    <p className={styles.scale}>Each structure has its own scale.</p>
  </FigurePlate>;
}

type CitedModel = Complex & { credit: string; url: string };
function fromEndocrine(slug: "pyy" | "leptin", label: string): CitedModel {
  const [model] = endocrineComplexes(slug);
  const [source] = (slug === "pyy" ? pyy : leptin).structures;
  return { ...model, label, ligand: label, recordLabel: `${label} · ${model.receptor} · Cryo-EM`,
    credit: `${source.credit} (${source.year})`, url: `https://doi.org/${source.doi}` };
}

function structuralSeries(slug: keyof typeof series | "adipokines"): { caption: string; models: CitedModel[] } {
  if (slug === "adipokines") return {
    caption: "Leptin at its receptor and the globular domains of an adiponectin trimer.",
    models: [
      fromEndocrine("leptin", "Leptin"),
      { ...adiponectinTrimer, recordLabel: "Human trimer · X-ray", credit: "Adiponectin study", url: states["6U66"].citation },
    ],
  };
  const { ids, caption } = series[slug];
  const models: CitedModel[] = ids.map(([id, hormone, label]) => {
    const complex = complexFor(id, hormone);
    const source = entries[id];
    const method = source.method === "X-RAY DIFFRACTION" ? "X-ray" : "Cryo-EM";
    return { ...complex, label, recordLabel: `${complex.ligand} · ${complex.receptor} · ${method}`,
      credit: `${source.credit} (${source.year})`, url: source.citation };
  });
  if (slug === "gut-appetite") models.splice(2, 0, fromEndocrine("pyy", "PYY variant"));
  return { caption, models };
}
