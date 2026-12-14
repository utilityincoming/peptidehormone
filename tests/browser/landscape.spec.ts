import { expect, test } from "@playwright/test";

test("the fixed landscape remains independent of ladder filters and exposes its sources", async ({ page, request }) => {
  await page.goto("/pipeline");
  const edition = page.locator("#q4-2026");
  await page.locator('#pipeline-family').selectOption({ label: "Neuropeptides" });
  await page.getByLabel("Sort by").selectOption("Readout");
  await page.locator('a[href="#q4-2026"]').click();
  await expect(edition).toBeInViewport();
  await expect(edition).toContainText("51 of 60");
  await expect(edition.locator("figure")).toHaveCount(2);
  const files = await edition.locator("a[download]").evaluateAll(links => links.map(link => link.getAttribute("href")!));
  expect(files).toHaveLength(4);
  for (const file of files) {
    const response = await request.get(file);
    expect(response.status()).toBe(200);
    const text = await response.text();
    if (file.endsWith(".svg")) {
      expect(text).toContain("<svg");
      expect(text).toContain("ClinicalTrials.gov");
    } else if (file.endsWith("trials.csv")) {
      expect(new Set(text.match(/^NCT\d{8}/gm)).size).toBe(60);
      expect(text.match(/https:\/\/clinicaltrials.gov\/study\/NCT\d{8}/g)).toHaveLength(60);
    } else {
      expect(text.trim().split("\n")).toHaveLength(81);
    }
  }
  await edition.locator('a[href="#phase-ladder"]').click();
  await expect(page.locator("#phase-ladder")).toBeInViewport();
  await expect(page.locator("#pipeline-family")).toHaveValue("Neuropeptides");
  await expect(page.getByLabel("Sort by")).toHaveValue("Readout");
});
