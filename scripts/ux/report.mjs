import budgets from "./lighthouserc.cjs";
import { readFileSync, readdirSync, existsSync } from "node:fs";
const dir = process.env.AUDIT_OUT || "test-results/ux";
const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const routes = json(dir + "/routes.json");
const contracts = json(dir + "/contracts.json");
const reports = new Map();
const budgetRoutes = new Set(
  budgets.ci.collect.url.map((url) => new URL(url).pathname),
);
const [lcpLimit, clsLimit] = ["largest-contentful-paint", "cumulative-layout-shift"].map(
  (k) => budgets.ci.assert.assertions[k][1].maxNumericValue,
);
for (const file of existsSync(".lighthouseci")
  ? readdirSync(".lighthouseci")
  : []) {
  if (!/^lhr-.*\.json$/.test(file)) continue;
  const lhr = json(".lighthouseci/" + file),
    p = new URL(lhr.finalDisplayedUrl || lhr.finalUrl).pathname;
  const samples = reports.get(p) || [];
  samples.push(
    ["largest-contentful-paint", "cumulative-layout-shift"].map(
      (k) => lhr.audits[k].numericValue,
    ),
  );
  reports.set(p, samples);
}
console.log("# Phase 0 · observed local build\n");
console.log(
  "| ID | Route | Axe serious/critical rules | Failed focus stops | Unverified rings | Changed viewport pixels | Median LCP ms / CLS | Outbound vendor links |\n|---|---|---:|---:|---:|---:|---|---:|",
);
for (const [i, r] of routes.entries()) {
  const samples = reports.get(r.path);
  const values =
    samples?.length === budgets.ci.collect.numberOfRuns &&
    samples.every((pair) => pair.every(Number.isFinite))
      ? [0, 1].map((k) => samples.map((s) => s[k]).sort((a, b) => a - b)[1])
      : null;
  const perf = values
    ? (values[0] > lcpLimit || values[1] > clsLimit ? "RED " : "GREEN ") +
      values[0].toFixed(0) +
      " / " +
      values[1].toFixed(3)
    : budgetRoutes.has(r.path)
      ? "UNVERIFIED"
      : "—";
  const red =
    r.error ||
    r.axe?.length ||
    r.focus?.length ||
    r.indeterminate ||
    r.image !== 0 ||
    perf.startsWith("RED") ||
    perf === "UNVERIFIED";
  console.log(
    "| R" +
      String(i + 1).padStart(3, "0") +
      " " +
      (red ? "RED" : "GREEN") +
      " | " +
      [
        r.path,
        r.axe?.length ?? "unverified",
        r.focus?.length,
        r.indeterminate,
        r.image ?? "unverified",
        perf,
        r.vendorLinks?.length ?? "unverified",
      ].join(" | ") +
      " |",
  );
}
console.log(
  "\n## Component API baseline\n\n| File | Component | Interaction owner | Missing declared states |\n|---|---|---|---|",
);
for (const c of contracts)
  console.log(
    "| " + [c.file, c.name, c.owner ?? c.kind ?? c.name, c.missing.join(", ") || "—"].join(" | ") + " |",
  );
