import type { InkPair } from "@/lib/figure-palette";
import records from "@/lib/structures/peptide-states.json";
import { EndocrineViewer, type Complex, type Solution } from "./EndocrineViewer";
import { FigurePlate } from "./FigurePlate";
import styles from "./structure.module.css";

type Id = keyof typeof records;
const base = (id: Id) => "/artwork/peptide-states/" + id.toLowerCase() + "-";
function view(id: Id, label: string, alt: string, description: string, file = label.toLowerCase()) {
  return { label, alt, description, image: base(id) + file + "-1440.webp" };
}

function solution(id: "1Y32" | "2GD3" | "2L9I" | "2MNQ", label: string, title: string, feature: string,
  description: string, detail: string): Solution {
  const { models, slug } = records[id];
  const peptide = slug === "humanin" ? "Humanin" : "Thymosin α1";
  return {
    id, models, label, title, recordLabel: title, preview: base(id) + "monomer", ligand: peptide, receptor: feature,
    views: [
      view(id, "Model", title + " with " + feature + " in teal.", description, "monomer"),
      view(id, "Side", "Side chains of " + title + " shown as sticks.", detail),
      view(id, "Ensemble", "Amber model 1 among the other backbones in teal.",
        "The overlay aligns all " + models + " models on the alpha carbons. Amber marks the representative model. The spread shows how the deposited models differ. It does not measure motion over time."),
    ],
  };
}

function reductase(id: "1GRA" | "1GRE"): Complex {
  const pair = id === "1GRA";
  const title = pair ? "Glutathione disulfide" : "Mixed disulfide";
  return {
    id, title, resolution: records[id].resolution, label: pair ? "GSSG" : "Mixed", recordLabel: title,
    preview: base(id) + "complex", ligand: "Glutathione", receptor: "Reductase", accessory: "Sulfur",
    views: [
      view(id, "Site", title + " at human glutathione reductase. Purple spheres mark sulfur.",
        pair ? "Two glutathione molecules share a disulfide bond in the active site of human glutathione reductase."
          : "One glutathione molecule forms a disulfide with the enzyme. The other has a separate sulfur atom. This crystal captures a distinct bond arrangement.", "complex"),
      view(id, "Bond", pair ? "The two amber molecules connect through sulfur." : "A sulfur connects glutathione to teal Cys58.",
        pair ? "In chain A the sulfur atoms of glutathione 481 and 482 sit 2.05 Å apart. The teal sticks show enzyme residue Cys58."
          : "The sulfur of glutathione 481 lies 2.07 Å from the sulfur of Cys58. The second glutathione molecule occupies the neighboring site."),
      view(id, "Enzyme", "A single protein chain surrounding the two glutathione molecules.",
        "This view locates the site on one crystallographic chain of the human enzyme. The partner subunit, cofactors, solvent and ions are omitted."),
    ],
  };
}

const profiles = {
  adiponectin: {
    name: "Adiponectin", label: "X-ray diffraction", reference: "Globular domain", caption: "Three globular domains form a trimer.",
    complexes: [{
      id: "6U66", title: "Human adiponectin trimer", label: "Adiponectin", recordLabel: "Human trimer",
      resolution: records["6U66"].resolution, preview: base("6U66") + "complex",
      ligand: "Chain A", receptor: "Chain B", accessory: "Chain C",
      views: [
        view("6U66", "Trimer", "Three differently colored adiponectin domains around a common axis.",
          "The crystal contains three human globular domains. Each view uses precursor residues 109–244, the region common to chains A, B and C. The collagen-like stalks are outside this view.", "complex"),
        view("6U66", "Side", "The trimer viewed edge-on.", "The side view shows the depth of the assembly. The three colors identify copies of the same domain. Ions and water are omitted."),
        view("6U66", "Domain", "The beta sheets in one adiponectin head.", "The isolated amber domain contains 136 residues. They correspond to positions 91–226 of mature adiponectin."),
      ],
    }],
  },
  humanin: {
    name: "Humanin", label: "NMR and cryo-EM", reference: "3 forms", caption: "Humanin and two modified forms.",
    complexes: [
      solution("1Y32", "Humanin", "Humanin in solution", "Ser14",
        "Model 1 shows the 24-residue peptide in 30% trifluoroethanol (TFE). Teal marks serine at position 14.",
        "The side view shows Ser14 in its local environment. The solvent can influence the fold. This experiment contains no receptor."),
      solution("2GD3", "S14G", "S14G in solution", "Gly14",
        "In the S14G analog, glycine replaces serine at position 14. Researchers measured this peptide in 30% TFE.",
        "Gly14 lacks the side chain of Ser14. The HNGF6A analog in the rat glucose experiment also has a change at position 6."),
      {
        id: "7WVX", label: "FPR2", title: "Formylated humanin and FPR2", recordLabel: "Formylated peptide",
        resolution: records["7WVX"].resolution, preview: base("7WVX") + "complex",
        ligand: "Formylated humanin", receptor: "FPR2", accessory: "fMet1",
        views: [
          view("7WVX", "Complex", "Formylated humanin enters the teal receptor with formylmethionine in purple.",
            "This cryo-EM experiment used N-formylated humanin. Chain L binds human formyl peptide receptor 2 (FPR2), chain R. The view omits the G protein."),
          view("7WVX", "Pocket", "The modified amino end in the FPR2 pocket.",
            "The view isolates residues 1–6 and receptor residues within 4 Å of the first four. Purple marks formylmethionine at position 1."),
          view("7WVX", "Peptide", "The portion of formylated humanin with coordinates.",
            "The model resolves residues 1–15 of the 24-residue peptide. Residues 16–24 have no coordinates here."),
        ],
      },
    ],
  },
  "thymosin-alpha-1": {
    name: "Thymosin α1", label: "Solution NMR", reference: "2 environments", caption: "One peptide in two different solutions.",
    complexes: [
      solution("2L9I", "40% TFE", "Thymosin α1 in TFE", "Acetyl-Ser1",
        "The first model is an average structure. Researchers used a solution containing 40% trifluoroethanol (TFE). Teal marks the acetylated first serine.",
        "The deposit assigns number 1 to the acetyl group. Chain A residues 2–29 form the 28-residue peptide."),
      solution("2MNQ", "SDS", "Thymosin α1 in SDS", "Acetyl-Ser1",
        "Researchers measured thymosin α1 in a solution containing sodium dodecyl sulfate (SDS), a detergent that forms micelles. Model 1 has the lowest energy in the deposited set.",
        "The acetyl group is numbered 0 here. Ser1 begins the same 28-residue sequence. Neither experiment contains an immune receptor."),
    ],
  },
  glutathione: {
    name: "Glutathione", label: "X-ray diffraction", reference: "2 states", caption: "The sulfur bond changes partners.",
    complexes: [reductase("1GRA"), reductase("1GRE")],
  },
} satisfies Record<string, { name: string; label: string; reference: string; caption: string; complexes: (Complex | Solution)[] }>;

export const adiponectinTrimer = profiles.adiponectin.complexes[0];

export type StateSlug = keyof typeof profiles;
export function hasPeptideStates(slug: string): slug is StateSlug {
  return Object.hasOwn(profiles, slug);
}

export function PeptideStates({ slug, n, pair }: { slug: StateSlug; n: string; pair: InkPair }) {
  const { name, label, reference, caption } = profiles[slug];
  const complexes: (Complex | Solution)[] = profiles[slug].complexes;
  const citations = new Map(complexes.map(c => [records[c.id as Id].citation, c.id]));
  return (
    <FigurePlate id={slug + "-structure"} n={n} pair={pair} label={label} reference={reference} caption={caption}
      className={styles.structure + " " + styles.comparison} requiredTerms={complexes.map(c => c.id)}
      credit={Array.from(citations, ([url, id], i) => <span key={url}>{i > 0 && " · "}<a href={url}>{slug === "glutathione" ? "Karplus & Schulz (1989)" : id + " study"}</a></span>)}
      textVersion={complexes.map(c => <div key={c.id}>
        <strong>{c.title}</strong> · <a href={"https://www.rcsb.org/structure/" + c.id}>PDB {c.id}</a> · {"models" in c ? c.models + " models" : c.resolution.toFixed(2) + " Å"}
        <ul>{c.views.map(v => <li key={v.image}><a href={v.image}>{c.id} · {v.label}</a>. {v.description}</li>)}</ul>
      </div>)}>
      <EndocrineViewer name={name} complexes={complexes} switchLabel={name + " structures"} />
    </FigurePlate>
  );
}
