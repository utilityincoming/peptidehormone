import { expect, test } from "@playwright/test";

const growth = "two-ways-to-ask-for-growth";
const fragment = "the-active-site-sold-as-the-whole";

for (const [slug, essay, canonical, finding, study, identity, advisory] of [
  ["cjc-1295", "the-clock-under-the-list", growth, "arginine 29", "15817669", "CJC-1295 with DAC (30 residues)", "three DAC forms"],
  ["ipamorelin", growth, growth, "two deaths", "10496658", "D-2-Nal", "one abstention"],
  ["tb-500", fragment, fragment, "only this shorter product", "38382158", "Ac-LKKTETQ", "wound healing"],
]) {
  test(`${slug} keeps the study molecule and endpoint together`, async ({ page }) => {
    await page.goto("/insights/" + essay);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com/insights/" + canonical);
    const article = page.locator("article");
    await expect(article.locator("table")).toHaveCount(1);
    await expect(article).toContainText(finding);
    await expect(article.locator(`a[href*="${study}"]`).first()).toBeVisible();
    await expect(article.getByText("Settled.", { exact: true })).toBeVisible();
    await expect(article.getByText("Open.", { exact: true })).toBeVisible();

    await page.goto("/hormones/" + slug);
    const main = page.locator("main");
    await expect(main).toContainText(identity);
    await expect(main).toContainText(advisory);
    await expect(main).toContainText("verified December 2026");
    await expect(main.locator("#pharmacokinetics")).toContainText("Preclinical");
    await expect(main.locator(`a[href="/insights/${canonical}"]`).first()).toBeVisible();
  });
}
