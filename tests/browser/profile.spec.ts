import { expect, test } from "@playwright/test";

for (const [slug, targets] of [
  ["oxytocin", ["Oxytocin receptor"]],
  ["tirzepatide", ["GLP-1 receptor", "GIP receptor"]],
  ["bpc-157", []],
] as const) {
  test(`${slug} profile links evidence and opens the selected peptide`, async ({ page }) => {
    await page.goto(`/hormones/${slug}`);
    const actions = page.getByRole("region", { name: "Direct receptor actions" });
    await expect(actions.locator("dt")).toHaveText([...targets]);
    if (targets.length) {
      await expect(actions.locator(".action-label")).toHaveText(targets.map(() => "Activates"));
      for (const link of await actions.getByRole("link").all()) {
        await expect(link).toHaveAttribute("href", /^https:\/\//);
      }
      await expect(actions.getByRole("link")).toHaveCount(targets.length);
    } else {
      await expect(actions.locator(".action-label")).toHaveText("Unknown");
      await expect(actions.getByRole("link")).toHaveCount(0);
    }
    await page.getByRole("navigation", { name: "Profile sections" }).getByText("Receptor actions").click();
    await expect(page).toHaveURL(/#receptor-actions$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
    await page.locator(".profile-compare").click();
    await expect(page).toHaveURL(new RegExp(`/tools/compare\\?ids=${slug}$`));
  });
}
