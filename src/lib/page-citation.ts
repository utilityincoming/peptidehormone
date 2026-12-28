export type CitationRecord = {
  title: string;
  url: string;
  canonical: string;
  published?: string;
  updated?: string;
  version?: string;
};

const publisher = "Peptide Hormone";
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export function citationFormats({title, url, published, updated, version}: CitationRecord) {
  const key = "ph-" + new URL(url).pathname.slice(1).replaceAll("/", "-") + (version ? "-data" : "");
  const [year, month, day] = published?.split("-") ?? [];
  const date = year ? `${year}, ${months[Number(month)-1]} ${Number(day)}` : "n.d.";
  const suffix = version ? ` (Version ${version}) [Data set]` : "";
  const name = title + suffix;
  const stop = /[.!?]$/.test(name) ? "" : ".";
  const bibTitle = name.replace(/[&#%_{}$]/g, "\\$&");
  return {
    key,
    vancouver: `${publisher}. ${name} [Internet]. ${published ?? "[date unknown]"}${updated ? ` [updated ${updated}]` : ""}. Available from: ${url}`,
    apa: `${publisher}. (${date}). ${name}${stop} ${url}`,
    bib: [
      `@misc{${key},`, '  author = {{Peptide Hormone}},', `  title = {{${bibTitle}}},`,
      ...(year ? [`  year = {${year}},`, `  date = {${published}},`] : []),
      ...(updated ? [`  note = {Updated ${updated}},`] : []),
      `  url = {${url}}`, "}",
    ].join("\n"),
    ris: [
      "TY  - " + (version ? "DATA" : "ELEC"), "AU  - Peptide Hormone,", "TI  - " + title,
      ...(year ? ["PY  - " + year, "DA  - " + published!.replaceAll("-", "/")] : []),
      ...(updated ? ["N1  - Updated " + updated] : []),
      ...(version ? ["ET  - " + version] : []), "UR  - " + url, "ER  - ", "",
    ].join("\r\n"),
  };
}
