import { expect, test } from "@playwright/test";

for (const [drug, essay, source, observation, limit] of [
  ["sermorelin", "keep-one-clause", "2013-04827", "leucine 44", "June 18, 2009"],
  ["tesamorelin", "two-ways-to-ask-for-growth", "18057338", "7.5-fold", "long-term cardiovascular safety"],
  ["semaglutide", "peptide-half-life-engineering", "26308095", "63.6 hours", "mini-pigs"],
]) {
  test(`${drug} keeps the clinical result separate from the mechanism`, async ({ page }) => {
    const path = "/insights/" + essay;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const article = page.locator("article");
    await expect(article.getByRole("table")).toHaveCount(1);
    await expect(article).toContainText(observation);
    await expect(article.locator(`a[href*="${source}"]`).first()).toBeAttached();
    await expect(article.getByText("Settled.", { exact: true })).toBeVisible();
    await expect(article.getByText("Open.", { exact: true })).toBeVisible();
    await page.goto("/hormones/" + drug);
    const main = page.locator("main");
    await expect(main).toContainText(limit);
    await expect(main.locator(`a[href*="${source}"]`).first()).toBeAttached();
    await expect(main.locator(`a[href="${path}"]`).first()).toBeVisible();
  });
}
