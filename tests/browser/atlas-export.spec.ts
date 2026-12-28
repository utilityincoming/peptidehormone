import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { ATLAS_METHOD, ATLAS_VERSION, atlasCsv, atlasDownloads } from "../../src/lib/atlas-export";

test.use({ javaScriptEnabled: false });

test("atlas CSV downloads and citation guidance work without scripts", async ({ page, request }) => {
  await page.goto("/receptors/glp1r");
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
