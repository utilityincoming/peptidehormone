import history from "./reference-history.json";
import { comparisonEditorial } from "./compare-editorials";

// First day in the public route registry, introducing commit, optional evidence revision.
// Keep this server-side. A regulatory check or template edit never dates an article.
const records: Record<string, string[]> = history;

export function referenceDates(path: string) {
  const [published, , revised] = records[path] ?? [];
  const [a,b] = path.slice("/compare/".length).split("-vs-");
  const editorial = path.startsWith("/compare/") && b ? comparisonEditorial(a,b)?.updated : undefined;
  const updated = [editorial, revised].filter((d): d is string => !!d && (!published || d > published)).sort().at(-1);
  return { published, updated };
}

export function referenceSchemaDates(path: string) {
  const { published, updated } = referenceDates(path);
  return { ...(published && {datePublished:published}), ...(updated && {dateModified:updated}) };
}
