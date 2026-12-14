import { expect, test } from "@playwright/test";

for (const [slug, essay, source, outcome] of [
  ["bpc-157", "the-trial-that-hasnt-reported", "34324435", "days to unrestricted sport"],
  ["epitalon", "the-four-letter-peptide", "15455129", "incident cancers"],
  ["ghk-cu", "a-switch-not-a-supply", "11045606", "wrinkle depth"],
]) {
  test(`${slug} keeps the experiment, open comparison and clearance gap distinct`, async ({ page }) => {
    await page.goto("/insights/" + essay);
    const article = page.locator("article");
    await expect(article.getByRole("table")).toHaveCount(1);
    await expect(article.locator("a[href*='" + source + "']").first()).toBeVisible();
    await expect(article.getByText("Settled.", { exact: true })).toBeVisible();
    await expect(article.locator("p").filter({ hasText: "Open." })).toContainText(outcome);
    await page.goto("/hormones/" + slug);
    const properties = page.locator("#pharmacokinetics");
    await expect(properties).toContainText("Preclinical");
    await expect(properties.locator("[data-profile-washout-empty]")).toContainText("Without a reliable human half-life");
    await expect(page.locator("main a[href*='" + source + "']").first()).toBeAttached();
    if (slug === "bpc-157") {
      await expect(page.locator("dd").filter({ hasText: "8–6" })).toContainText("left the list unchanged");
    }
  });
}
