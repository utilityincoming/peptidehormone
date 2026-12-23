import { expect, test } from "@playwright/test";
import { join } from "node:path";

const pair = "/tools/compare?ids=semaglutide,tirzepatide";
const family = "/families/neuropeptides";
const article = "/compare/semaglutide-vs-tirzepatide";
test.use({ bypassCSP: true });

for (const [route, selector] of [["/catalog", ".catalog-index table"], [family, ".glance-table"],
  [pair, ".action-matrix"], [pair, ".pair-fields"]]) {
  test(`${selector} names every column`, async ({ page }) => {
    await page.goto(route);
    const table = page.locator(selector);
    const cells = table.locator("thead tr > *");
    await expect(cells.first()).toBeAttached();
    expect(await cells.count()).toBeGreaterThan(1);
    await expect(table.getByRole("columnheader")).toHaveCount(await cells.count());
    for (const cell of await cells.all()) {
      await expect(cell).toHaveAttribute("scope", "col");
      await expect(cell).toHaveText(/\S/);
      await expect(cell).toHaveAccessibleName(/\S/);
    }
    const sort = table.locator("thead button");
    if (selector === ".catalog-index table" || selector === ".glance-table") {
      expect(await sort.count()).toBeGreaterThan(1);
      await sort.last().click();
      await expect(table.locator("th[aria-sort=ascending] button")).toHaveText((await sort.last().textContent())!);
    }
  });
}

test("native alternatives and figure order without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto(family);
  expect(await page.locator("#family-emblem .instrument-header").textContent()).toBe("Family emblem");
  await expect(page.locator("#family-emblem svg")).toHaveAccessibleName(/emblem$/);
  await expect(page.locator("figure#family-emblem")).toHaveCount(0);
  expect(await page.locator(".glance-table [data-cell=halflife]").allTextContents()).toContain("~minutes (biphasic clearance)");
  const summaries = await page.locator("summary:has(span.ml-2)").allTextContents();
  expect(summaries.length).toBeGreaterThan(0);
  for (const label of summaries) expect(label).toMatch(/\S \d+ essays?(?: \S|$)/);
  await expect(page.locator("#family-emblem .figure-mark")).toHaveCount(0);
  await expect(page.locator(".figure-mark")).toHaveText(["Fig. 01"]);
  await page.goto(pair);
  await expect(page.locator(".figure-mark")).toHaveText(["Fig. 01", "Fig. 02"]);
  const matrix = page.locator("#molecular-comparison");
  expect(await matrix.locator(".matrix-values td").allTextContents()).toEqual(expect.arrayContaining([expect.stringContaining("Unknown Affinity")]));
  await matrix.locator(".figure-text summary").click();
  await expect(matrix.locator(".figure-text-body")).toContainText("GIP receptor: Semaglutide: Unknown. Affinity · Unknown");
  await expect(matrix.locator(".figure-text-body")).toContainText("Ki 0.135 nM");
  await expect(matrix.locator(".sequence-grid")).toContainText("difference: 8");
  await expect(page.locator(`main a[href="${article}"]`)).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Read the evidence for this pair" })).toHaveAttribute("href", article);
  await expect(page.locator("#comparison-scroll-hint")).toHaveCount(1);
  await expect(page.locator(".pair-fields")).not.toContainText("Receptor / target");
  await expect(page.locator("#selection-count + label select")).toHaveAccessibleDescription("2 of 8 selected");
  await page.close();
});

test("log decades stay legible at 320px and 200% zoom", async ({ page }) => {
  for (const zoom of [1, 2]) {
    await page.setViewportSize({ width: 320 * zoom, height: 800 });
    await page.goto(pair);
    await page.evaluate(scale => { document.documentElement.style.zoom = String(scale); }, zoom);
    await expect(page.locator(".log-axis")).toHaveCount(2);
    for (const axis of await page.locator(".log-axis").all()) {
      await expect(axis).toContainText("Log scale (min)");
      const labels = await axis.locator("[data-ticks] > span > span").evaluateAll(nodes =>
        nodes.map(n => n.getBoundingClientRect().toJSON()));
      expect(labels.length).toBeGreaterThanOrEqual(2);
      for (const [i, box] of labels.entries()) {
        expect(box.left).toBeGreaterThanOrEqual(0);
        expect(box.right).toBeLessThanOrEqual(320 * zoom);
        expect(box.height).toBeGreaterThanOrEqual(12 * zoom);
        for (const prev of labels.slice(0, i)) {
          expect(prev.right <= box.left || prev.bottom <= box.top || box.bottom <= prev.top).toBeTruthy();
        }
      }
    }
  }
});

for (const route of ["/", pair, family, "/catalog", article, "/hormones/oxytocin", "/hormones/retatrutide", "/hormones/tirzepatide",
  "/hormones/tesamorelin", "/hormones/sermorelin", "/hormones/cjc-1295", "/hormones/ipamorelin",
  "/hormones/igf-1-lr3", "/hormones/aod-9604", "/hormones/leuprolide", "/hormones/goserelin",
  "/hormones/cetrorelix", "/hormones/thymosin-beta-4", "/hormones/tb-500", "/hormones/bpc-157",
  "/hormones/pt-141", "/hormones/lanreotide", "/hormones/pasireotide", "/hormones/trh",
  "/hormones/kisspeptin", "/hormones/gnrh", "/hormones/fsh", "/hormones/lh", "/hormones/hcg",
  "/hormones/anp", "/hormones/bnp", "/hormones/cnp",
  "/hormones/pth", "/hormones/pthrp", "/hormones/calcitonin", "/hormones/cck",
  "/hormones/secretin", "/hormones/motilin", "/hormones/apelin", "/hormones/elabela",
  "/hormones/growth-hormone", "/hormones/ghrh", "/hormones/igf-1", "/hormones/igf-2",
  "/hormones/activin-a", "/hormones/follistatin", "/hormones/myostatin",
  "/hormones/crh", "/hormones/acth", "/hormones/alpha-msh",
  "/hormones/ghrelin", "/hormones/pyy", "/hormones/leptin",
  "/hormones/somatostatin", "/hormones/octreotide", "/hormones/vasopressin",
  "/hormones/cagrilintide", "/hormones/amylin", "/hormones/pramlintide",
  "/hormones/amycretin", "/hormones/survodutide", "/hormones/brenipatide",
  "/hormones/eloralintide", "/hormones/liraglutide", "/hormones/exenatide", "/hormones/insulin",
  "/hormones/gip", "/hormones/glucagon", "/hormones/glp-1", "/hormones/semaglutide", "/insights/glp-1-signaling", "/methodology"]) {
  test(`axe scans ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({ path: join(process.cwd(), "node_modules/axe-core/axe.min.js") });
    const violations = await page.evaluate(async () => {
      // @ts-expect-error axe is loaded into the browser above
      const result = await window.axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } });
      return result.violations.map((v: { id: string; nodes: { target: string[] }[] }) => [v.id, v.nodes.slice(0, 3).map(n => n.target)]);
    });
    expect(violations).toEqual([]);
  });
}
