import { expect, test } from "@playwright/test";

test("a new-tab citation returns focus to the exact occurrence", async ({ page, context }) => {
  await context.route("https://doi.org/**", route => route.fulfill({ body: "Source" }));
  const response = await page.goto("/insights/glp-1-signaling");
  expect(await response!.text()).toContain("<!-- 360° · Every claim should lead back to its source. -->");
  const back = page.getByRole("button", { name: "Back to passage" });
  await expect(back).toHaveCount(0);
  const link = page.locator('main a[href^="https://doi.org/"][target="_blank"]').first();
  await link.evaluate(node => node.before(node.cloneNode(true)));
  const second = page.locator('main a[href^="https://doi.org/"][target="_blank"]').nth(1);
  const opened = page.waitForEvent("popup");
  await second.click();
  await (await opened).close();
  await back.click();
  await expect(second).toBeFocused();
  await expect(second).toBeInViewport();
  await expect(back).toHaveCount(0);
});

test("the same-tab citation survives browser Back", async ({ page }) => {
  await page.route("https://pubmed.ncbi.nlm.nih.gov/**", route => route.fulfill({ body: "Source" }));
  await page.goto("/insights/keep-one-clause");
  const link = page.locator('main a[href*="/11346808/"]').first();
  await link.click();
  await page.waitForURL("https://pubmed.ncbi.nlm.nih.gov/**");
  await page.goBack();
  await page.getByRole("button", { name: "Back to passage" }).click();
  await expect(link).toBeFocused();
});
