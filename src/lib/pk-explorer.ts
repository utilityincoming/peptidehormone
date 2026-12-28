import { HORMONES, type Hormone } from "./hormones";

export const PK_VERSION = "2026-12-28";
// Only map the cited product or study. Never infer route from a molecule's usual use.
const human: Record<string,string> = {
  "maridebart-cafraglutide": "Subcutaneous", bnp: "Intravenous", liraglutide: "Subcutaneous", exenatide: "Subcutaneous", "pt-141": "Subcutaneous",
  leuprolide: "Intravenous", oxytocin: "Unspecified", secretin: "Intravenous",
  semaglutide: "Subcutaneous", tirzepatide: "Subcutaneous", pramlintide: "Subcutaneous",
  retatrutide: "Subcutaneous", cagrilintide: "Subcutaneous", eloralintide: "Subcutaneous",
  brenipatide: "Unspecified", goserelin: "Unspecified", octreotide: "Unspecified",
  cetrorelix: "Subcutaneous", lanreotide: "Subcutaneous", pasireotide: "Subcutaneous",
  tesamorelin: "Subcutaneous", "cjc-1295": "Subcutaneous", ipamorelin: "Intravenous",
};
const other: Record<string,[string,string]> = {
  "growth-hormone": ["Human","Endogenous"], amylin: ["Human","Infusion"],
  pth: ["Human","Endogenous"], hcg: ["Human","Endogenous"],
  "tb-500": ["Horse","Unspecified"], "aod-9604": ["Pig","Intravenous"],
  humanin: ["Rodent analog","Unspecified"], "mots-c": ["Human","Endogenous"],
  "glp-1": ["Human","Infusion"],
  "gip": ["Human","Intravenous"],
  "insulin": ["Human","Intravenous"],
  "glucagon": ["Human","Infusion"],
  "somatostatin": ["Human","Intravenous"],
  "sermorelin": ["Human","Unspecified"],
  "igf-1": ["Human","Subcutaneous"],
  "ghrelin": ["Human","Infusion"],
  "acth": ["Human","Endogenous"],
  "trh": ["Human","Intravenous"],
  "cck": ["Human","Infusion"],
  "lh": ["Human","Endogenous"],
  "fsh": ["Human","Intravenous"],
  "leptin": ["Human","Endogenous"],
  "anp": ["Human","Intravenous"],
  "cnp": ["Sheep","Intravenous"],
  "motilin": ["Human","Endogenous"],
  "ghrh": ["Human","Intravenous"],
  "vasopressin": ["Human","Infusion"],
  "gnrh": ["Human","Intravenous"],
  "calcitonin": ["Human","Intravenous"],
  "kisspeptin": ["Human","Intravenous"],
  "ss-31": ["Unspecified","Subcutaneous"],
};

// Read only explicit durations. Never convert a dosing interval or a model preset.
function bounds(slug: string, text: string): number[] {
  if (slug === "tesamorelin") return []; // two products, not a range
  const match = text.match(/^~?(\d+(?:\.\d+)?)(?:[–-](\d+(?:\.\d+)?))? (min|h|days)\b/);
  if (!match) return [];
  // Use the more precise hours when both days and hours are given.
  const hours = text.match(/\(~?(\d+)(?:[–-](\d+))? h\)/);
  const [,lo,hi,unit] = hours ?? match;
  const factor = hours || unit === "h" ? 60 : unit === "days" ? 1440 : 1;
  return [Number(lo)*factor, Number(hi ?? lo)*factor].map(n => Number(n.toFixed(3)));
}

// Short reading cues distilled from each pkNote. Preserve the catalog value,
// study design and source links separately, including discordant measurements.
const limits: Record<string,string> = {
  "glp-1": "Background estimate for native GLP-1",
  gip: "Intact range absent from the abstract",
  glucagon: "Study mean falls within this range",
  amylin: "Study estimate was slightly shorter",
  insulin: "Tracer study resolved three phases",
  "growth-hormone": "Single-phase fit within this range",
  "igf-1": "Study did not isolate bound and free fractions",
  ghrh: "Distribution and elimination are distinct",
  ghrelin: "Abstract does not verify the acyl value",
  somatostatin: "Immunoassay estimate within this range",
  acth: "Background estimate in a recovery study",
  vasopressin: "Infusion study found a shorter half-life",
  trh: "Study mean just above this range",
  cck: "CCK-33 study found a longer half-life",
  motilin: "Rounded from two observations",
  gnrh: "Study overlaps only the upper endpoint",
  lh: "Single-phase estimate was longer",
  fsh: "Slower phase excluded",
  kisspeptin: "Duration varies by fragment",
  hcg: "Approximates the slower phase after delivery",
  leptin: "Study mean near the lower endpoint",
  pth: "Early clearance only",
  calcitonin: "First phase only",
  anp: "Two phases bracket this estimate",
  cnp: "Sheep measurement below this range",
  sermorelin: "Source cites a wider background interval",
  "ss-31": "No dedicated half-life citation",
};

export function pkRowFor(h: Hormone) {
  const { slug, name, halfLife, pkNote, pkSources } = h;
  const [species, route] = human[slug] ? ["Human", human[slug]] : other[slug] ?? ["Unspecified","Unspecified"];
  const times = bounds(slug, halfLife ?? "");
  const basis = !halfLife ? "Unavailable" : !human[slug] ? (pkSources?.length ? "Estimate with study context" : "Catalog estimate") :
    slug === "brenipatide" ? "Sponsor poster" :
    ["maridebart-cafraglutide","bnp","secretin","retatrutide","cagrilintide","eloralintide","cjc-1295","ipamorelin"].includes(slug) ? "Human study" : "Product label";
  return { slug, name, abbr: h.abbr !== name ? h.abbr : undefined, species, route, basis, times, value: halfLife ?? "Unavailable",
    limit: limits[slug], note: pkNote ?? "", sources: pkSources ?? [] };
}

export const pkRows = HORMONES.map(pkRowFor);
export type PKRow = typeof pkRows[number];

export function pkCsv() {
  const rows = [["version","molecule","catalog_half_life","lower_minutes","upper_minutes","basis","source_species","route","context","pk_sources","monograph"],
    ...pkRows.map(r => [PK_VERSION,r.name,r.value,r.times[0] ?? "",r.times[1] ?? "",r.basis,r.species,r.route,r.note,
      r.sources.map(s => s.url).join(" | "), "https://peptidehormone.com/hormones/"+r.slug])];
  return rows.map(row => row.map(v => '"' + String(v).replaceAll('"','""') + '"').join(",")).join("\r\n")+"\r\n";
}

const plotted = pkRows.filter(row => row.times.length);
export const pkDataset = {
  name: "Peptide half-lives and evidence",
  path: "/tools/half-life#pk",
  file: "/data/half-lives.csv",
  version: PK_VERSION,
  description: `One record per catalog molecule, including unavailable values. Of ${pkRows.length} records, ${plotted.length} have a plotted duration and ${plotted.filter(r => r.sources.length).length} of those link a PK source. Contextual citations do not verify the exact estimate.`,
  variables: ["Catalog half-life", "Lower endpoint in minutes", "Upper endpoint in minutes", "Evidence basis", "Source species", "Route"],
};
