import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { ATLAS_DATE, ATLAS_METHOD, ATLAS_VERSION, atlasCsv, atlasDownloads } from "../../src/lib/atlas-export";

test.use({ javaScriptEnabled: false });

test("atlas CSV downloads and citation guidance work without scripts", async ({ page, request }) => {
  await page.goto("/receptors/glp1r");
  await expect(page.locator(`time[datetime="${ATLAS_DATE}"]`).filter({ hasText: ATLAS_VERSION })).toHaveCount(1);
  for (const { file, rows } of atlasDownloads) {
    const href = "/data/receptor-atlas/" + file;
    const response = await request.get(href);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("text/csv");
    expect(response.headers()["x-robots-tag"]).toBe("noindex");
    const pending = page.waitForEvent("download");
    await page.locator(`a[download][href="${href}"]`).click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe(`peptide-hormone-${ATLAS_VERSION}-${file}`);
    expect(await readFile(await download.path(), "utf8")).toBe(atlasCsv(rows));
  }
  await page.locator(`a[href="${ATLAS_METHOD}"]`).click();
  await expect(page.locator("#receptor-binding:target")).toBeInViewport();
  await expect(page.locator("#receptor-binding a[download]")).toHaveCount(2);
  expect((await request.get("/data/receptor-atlas/unknown.csv")).status()).toBe(404);
});

test("CSV links focus the same pairing in both references without scripts", async ({ page }) => {
  const rows = atlasDownloads.find(d => d.file === "evidence.csv")!.rows;
  for (const status of ["measured", "unavailable", "negative_assay", "family_level"]) {
    const row = rows.find(r => r.binding_status === status)!;
    for (const [url, overview] of [
      [row.atlas_entry_url, row.receptor_url],
      [row.monograph_entry_url, row.molecule_url],
    ]) {
      const { pathname, hash } = new URL(url);
      await page.goto(pathname + hash);
      const target = page.locator(":target");
      await expect(target).toBeFocused();
      await expect(target).toBeInViewport();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", overview);
    }
  }
});

test("atlas dataset matches the visible methodology downloads without scripts", async ({ page }) => {
  await page.goto(ATLAS_METHOD);
  const graph = () => page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.flatMap(script => JSON.parse(script.textContent!)["@graph"] ?? []));
  const nodes = await graph();
  const datasets = nodes.filter(node => node["@type"] === "Dataset");
  expect(datasets).toHaveLength(1);
  const [dataset] = datasets;
  const canonical = "https://peptidehormone.com/methodology";
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
  expect(nodes.find(node => node["@type"] === "AboutPage")).toMatchObject({
    "@id": canonical, hasPart: { "@id": dataset["@id"] },
  });
  expect(dataset["@id"]).toBe("https://peptidehormone.com" + ATLAS_METHOD);
  expect(dataset.url).toBe(dataset["@id"]);
  const section = page.locator("#receptor-binding:target");
  await expect(section.locator("time")).toHaveText(dataset.version);
  await expect(section.locator("time")).toHaveAttribute("datetime", dataset.dateModified);
  const downloads = await section.locator("a[download]").evaluateAll(links => links.map(link => ({
    "@type": "DataDownload",
    name: link.textContent!.trim(),
    contentUrl: new URL(link.getAttribute("href")!, "https://peptidehormone.com").href,
    encodingFormat: "text/csv",
  })));
  expect(downloads).toHaveLength(2);
  expect(dataset.distribution).toEqual(downloads);
  for (const path of ["/receptors/glp1r", "/why-peptides"]) {
    await page.goto(path);
    expect((await graph()).filter(node => node["@type"] === "Dataset")).toHaveLength(0);
  }
});

test("the atlas directory leads to both CSVs without scripts", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/search?q=receptor+atlas");
  await page.locator("main li a").first().press("Enter");
  const directory = page.locator("#receptors:target");
  await expect(directory.locator("h2")).toBeInViewport();
  const methods = directory.locator(`a[href="${ATLAS_METHOD}"]`);
  await expect(methods).toBeInViewport();
  expect(await methods.evaluate(a => a.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44);
  await methods.press("Enter");
  await expect(page.locator("#receptor-binding:target")).toBeInViewport();
  await expect(page.locator("#receptor-binding a[download]")).toHaveCount(2);
});
