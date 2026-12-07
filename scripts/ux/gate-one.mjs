import { readFile } from "node:fs/promises";

const directory = process.env.AUDIT_OUT || "test-results/ux";
const origin = process.env.AUDIT_URL || "http://127.0.0.1:3100";
const response = await fetch(new URL("/sitemap.xml", origin));
if (!response.ok) throw Error("Sitemap returned " + response.status);
const paths = new Set(
  Array.from(
    (await response.text()).matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  ),
);
if (!paths.has("/")) throw Error("Sitemap is missing its homepage");
paths.add("/search");
paths.add("/research/pass");
const rows = JSON.parse(await readFile(directory + "/routes.json", "utf8"));
const issues = [];
for (const row of rows) {
  if (!paths.delete(row.path))
    issues.push("Unexpected or repeated route " + row.path);
  if (
    row.error ||
    !Array.isArray(row.axe) ||
    row.axe.length ||
    !Array.isArray(row.focus) ||
    row.focus.length ||
    row.indeterminate !== 0 ||
    !(row.stops > 0)
  ) {
    issues.push(JSON.stringify(row));
  }
}
if (paths.size || issues.length) throw Error([...paths, ...issues].join("\n"));
console.log(
  rows.length +
    " routes passed serious/critical axe and keyboard focus checks.",
);
