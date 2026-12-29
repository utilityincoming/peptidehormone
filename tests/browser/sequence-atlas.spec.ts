import { test, expect } from "@playwright/test";

const atlas = "/tools/compare?view=sequences";

test("inspect two chains and download the documented insulin backbone", async ({ page }) => {
  await page.goto(atlas);
  await page.getByLabel("Molecule", { exact: true }).selectOption("insulin");
  await page.getByRole("button", { name: "View sequence" }).click();
  await expect(page.locator(".residue-strip")).toHaveCount(2);
  const first = page.locator(".residue-strip").first().getByRole("button").first();
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".residue-strip").first().getByRole("button").nth(1)).toBeFocused();
  const download = page.waitForEvent("download");
  await page.getByText("Download backbone FASTA").click();
  expect((await download).suggestedFilename()).toBe("insulin.fasta");
  await expect(page.getByRole("link", { name: "Source record" })).toHaveAttribute("href", /P01308/);
});

test("share an aligned pair and reject incompatible comparisons", async ({ page }) => {
  await page.goto(atlas + "&molecule=glp-1&partner=semaglutide");
  await expect(page.getByText("37 · absent → G")).toBeVisible();
  await expect(page.getByText(/FASTA withheld/)).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto(atlas + "&molecule=glp-1&partner=tirzepatide");
  await expect(page.getByText("This pair has no supported alignment.")).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(1);
});
