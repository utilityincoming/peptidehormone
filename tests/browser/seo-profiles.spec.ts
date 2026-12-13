import { expect, test } from "@playwright/test";

const pair = "/compare/sermorelin-vs-tesamorelin";
for (const [slug, question] of [
  ["tesamorelin", "Does tesamorelin cause weight loss?"],
  ["sermorelin", "Why was Geref discontinued?"],
  ["ghk-cu", "What is the difference between GHK and GHK-Cu?"],
]) {
  test(`${slug} keeps a single canonical profile with a visible, structured FAQ`, async ({ page }) => {
    const path = "/hormones/" + slug;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toMatch(/^[^…]+\.$/);
    expect(description!.length).toBeLessThanOrEqual(158);
    await expect(page.getByText(question, { exact: true }).first()).toBeVisible();
    expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join("")).toContain(question);
    const href = slug === "ghk-cu" ? "/insights/a-switch-not-a-supply" : pair;
    await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  });
}

test("the existing comparison cites the clinical trial", async ({ page }) => {
  await page.goto(pair);
  await expect(page.locator('main a[href*="18057338"]').first()).toBeVisible();
});
