import { join } from "node:path";
import { expect, test, type Page } from "@playwright/test";

// The dark theme follows the reader's system setting. Every route here must
// render on a dark ground, pass axe's contrast rules, and keep each plate's
// three inks (inset, ligand, receptor) at 3:1 against one another.
const ROUTES = [
  "/", "/catalog", "/insights", "/search", "/methodology", "/pipeline", "/why-peptides", "/what-is-a-peptide-hormone",
  "/hormones/oxytocin", "/hormones/retatrutide", "/hormones/tirzepatide", "/families/neuropeptides",
  "/tools/half-life", "/tools/compare?ids=oxytocin,vasopressin", "/tools/compare?ids=semaglutide,tirzepatide", "/compare/semaglutide-vs-tirzepatide",
  "/insights/the-rest-of-the-cascade", "/insights/the-triple-agonist",
];
const axePath = join(process.cwd(), "node_modules/axe-core/axe.min.js");

// The production CSP forbids injected scripts; axe needs one.
test.use({ colorScheme: "dark", bypassCSP: true });

function luminance(rgb: string): number {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g)!.slice(0, 3).map(Number).map((c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a: string, b: string) => {
  const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (hi + 0.05) / (lo + 0.05);
};

async function contrastViolations(page: Page) {
  await page.addScriptTag({ path: axePath });
  return page.evaluate(async () => {
    // @ts-expect-error axe is injected above
    const result = await window.axe.run(document, { runOnly: { type: "rule", values: ["color-contrast"] } });
    return result.violations.flatMap((v: { nodes: { target: string[]; any: { message: string }[] }[] }) =>
      v.nodes.map((n) => `${n.target.join(" ")}: ${n.any[0]?.message ?? ""}`));
  });
}

for (const route of ROUTES) {
  test(`${route} reads on a dark ground`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const ground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(luminance(ground), "body ground").toBeLessThan(0.05);
    expect(await contrastViolations(page)).toEqual([]);
    for (const plate of await page.locator("figure.figure-plate").all()) {
      const id = await plate.getAttribute("id");
      const inks = await plate.evaluate((el) => {
        const probe = (prop: string) => {
          const s = document.createElement("span");
          s.style.color = `var(${prop})`;
          el.append(s);
          const c = getComputedStyle(s).color;
          s.remove();
          return c;
        };
        return { ligand: probe("--plate-ligand"), receptor: probe("--plate-receptor"), inset: probe("--plate-inset") };
      });
      expect(ratio(inks.ligand, inks.inset), `${id} ligand/inset`).toBeGreaterThanOrEqual(3);
      expect(ratio(inks.receptor, inks.inset), `${id} receptor/inset`).toBeGreaterThanOrEqual(3);
      expect(ratio(inks.ligand, inks.receptor), `${id} ligand/receptor`).toBeGreaterThanOrEqual(3);
    }
  });
}

test("oxytocin uses the dark receptor ink in both inline plates", async ({ page }) => {
  await page.goto("/hormones/oxytocin");
  for (const selector of ["#oxytocin-propagation [data-coords]", "#oxytocin-relay [data-node=receptor] path"]) {
    await expect(page.locator(selector).first()).toHaveCSS("stroke", "rgb(97, 109, 173)");
  }
});

test("selected search counts keep contrast in both themes", async ({ page }) => {
  for (const colorScheme of ["dark", "light"] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto("/search?q=receptor+atlas");
    await expect(page.locator('.search-masthead [aria-pressed="true"] .search-count')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await contrastViolations(page), colorScheme).toEqual([]);
  }
});
