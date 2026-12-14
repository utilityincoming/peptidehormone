import { expect, test } from "@playwright/test";

for (const [slug, essay, study, marker, status] of [
  ["tirzepatide", "not-two-drugs-in-one", "40353578", "751 adults", "December 20, 2024"],
  ["retatrutide", "the-triple-agonist", "42814954", "28.3%", "first quarter of 2027"],
  ["cagrilintide", "finished-sooner", "40544433", "2,108", "December 2025"],
]) {
  test(`${slug} keeps the trial, comparison and US status distinct`, async ({ page }) => {
    const path = "/insights/" + essay;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const article = page.locator("article");
    await expect(article.locator("table")).toHaveCount(1);
    await expect(article).toContainText(marker);
    await expect(article.locator(`a[href*="${study}"]`).first()).toBeVisible();
    await expect(article.getByText("Settled.", { exact: true })).toBeVisible();
    await expect(article.getByText("Open.", { exact: true })).toBeVisible();
    await page.goto("/hormones/" + slug);
    await expect(page.locator("main")).toContainText(status);
    await expect(page.locator("main")).toContainText("verified December 2026");
    await expect(page.locator("#pharmacokinetics")).toContainText("Preclinical");
    await expect(page.locator(`main a[href="${path}"]`).first()).toBeVisible();
  });
}
