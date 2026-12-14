import { expect, test } from "@playwright/test";

for (const [slug, essay, finding, source, limit] of [
  ["aod-9604", "the-half-that-did-nothing", "502", "183584", "intravenous administration in pigs"],
  ["mots-c", "the-peptide-exercise-writes", "11.9-fold", "NCT07505745", "body’s own production"],
  ["humanin", "asking-the-cells-that-didnt-die", "diabetic rats", "0006334", "native humanin in people"],
]) {
  test(`${slug} distinguishes the experiment from human efficacy`, async ({ page }) => {
    const path = "/insights/" + essay;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const article = page.locator("article");
    await expect(article.locator("table")).toContainText(finding);
    await expect(article.locator(`a[href*="${source}"]`).first()).toBeVisible();
    await expect(article.getByText("Settled.", { exact: true })).toBeVisible();
    await expect(article.getByText("Open.", { exact: true })).toBeVisible();
    await page.goto("/hormones/" + slug);
    const properties = page.locator("#pharmacokinetics");
    await expect(properties).toContainText(limit);
    await expect(properties).toContainText("Preclinical");
    await expect(page.locator(`main a[href*="${source}"]`).first()).toBeAttached();
    await expect(page.locator(`main a[href="${path}"]`).first()).toBeVisible();
  });
}
