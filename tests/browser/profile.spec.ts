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
      const citations = actions.locator(".profile-finding a");
      await expect(citations).toHaveCount(targets.length);
      for (const link of await citations.all()) {
        await expect(link).toHaveAttribute("href", /^https:\/\//);
      }
      await expect(actions.locator('dt a[href^="/receptors/"]')).toHaveText([...targets]);
      await expect(actions.getByRole("link")).toHaveCount(2 * targets.length);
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

test("research outlooks link named trials and distinguish readout estimates from reported results and missing dates", async ({ page }) => {
  const outlook = page.getByRole("region", { name: "Where this is going" });
  const readout = outlook.locator("dt", { hasText: "Results and timing" }).locator("+ dd");
  await page.goto("/hormones/retatrutide");
  for (const [name, id] of [["TRIUMPH-1", "NCT05929066"], ["TRIUMPH-2", "NCT05929079"], ["TRANSCEND-T2D-2", "NCT06260722"], ["TRIUMPH-5", "NCT06662383"]]) {
    await expect(outlook.getByRole("link", { name, exact: true })).toHaveAttribute("href", `https://clinicaltrials.gov/study/${id}`);
  }
  await expect(readout).toHaveText("Investigators reported TRIUMPH results. The sponsor announced TRANSCEND-T2D-2 topline results in October 2026 and TRIUMPH-5 topline results in December 2026.");
  await page.goto("/hormones/brenipatide");
  await expect(readout).toContainText("primary completion in 2028");
  await expect(outlook.locator('a[href^="https://clinicaltrials.gov/study/"]')).toHaveCount(4);
  await page.goto("/hormones/bpc-157");
  await expect(readout).toContainText("February 2027 is estimated primary completion");
  await page.goto("/hormones/tb-500");
  await expect(outlook).toContainText("No verified intervention trial");
  await expect(readout).toHaveText("Results date not tracked.");
  await expect(outlook.locator('a[href^="https://clinicaltrials.gov/study/"]')).toHaveCount(0);
});
