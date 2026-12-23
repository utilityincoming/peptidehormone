import { expect, test } from "@playwright/test";

const route = "/insights/bacteriostatic-water-the-water-that-came-back";

test("the opening tray and the 2019 recall illustration load in their sections", async ({ page }) => {
  await page.goto(route);
  const hero = page.locator("article > figure:first-child");
  const recall = page.locator("article section").filter({
    has: page.getByRole("heading", { name: "What the lot number tells you" }),
  }).locator("figure");
  await expect(hero.getByRole("img")).toHaveAccessibleName(/red-capped vial/);
  await expect(recall.getByRole("img")).toHaveAccessibleName(/LOT W20308/);
  await expect(recall.locator("figcaption")).toContainText("September 2019");
  for (const figure of [hero, recall]) {
    await expect(figure.locator("figcaption")).toContainText("AI-generated illustration");
    const image = figure.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test("the article keeps four unpaid guide links and the two buying paths", async ({ page }) => {
  await page.goto(route);
  const links = page.locator('a[data-outbound="bacteriostaticwater"]');
  await expect(links).toHaveCount(4);
  for (const slot of ["inline", "card", "clinic", "sticky"]) {
    const link = links.and(page.locator(`[data-link-slot="${slot}"]`));
    await expect(link).toHaveAttribute("href", `https://www.bacteriostaticwater.com/?utm_source=peptidehormone&utm_medium=referral&utm_campaign=bac-water-came-back&utm_content=${slot}`);
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(await link.getAttribute("target")).toBe(slot === "sticky" ? "_blank" : null);
    if (slot === "card" || slot === "clinic") expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  const prices = page.locator('p:has-text("Rx only") + aside:has(#licence-path) + p');
  await expect(prices).toContainText("25 Hospira 30 mL vials");
  await expect(prices).toContainText("$272.95 at Medex Supply");
  await expect(prices).toContainText("$599 at Mountainside Medical");
  await expect(prices).toContainText("BacteriostaticWaters.us listed the same pack for $530.50");
  await expect(page.locator("aside:has(#in-spec) li")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Common questions" }).locator("..").locator("dt")).toHaveCount(4);
});

test("the mobile guide appears after the vial check and clears the footer", async ({ page }) => {
  await page.goto(route);
  const sticky = page.locator('[data-link-slot="sticky"]');
  await expect(sticky).toBeHidden();
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 840 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const scrollPastCheck = () => page.locator("#container-check").evaluate(el =>
      window.scrollBy(0, el.getBoundingClientRect().bottom + 5));
    await scrollPastCheck();
    if (width >= 768) {
      await expect(sticky).toBeHidden();
      continue;
    }
    await expect(sticky).toBeVisible();
    await page.locator(".site-colophon").scrollIntoViewIfNeeded();
    await expect(sticky).toBeHidden();
    await scrollPastCheck();
    await page.getByRole("button", { name: "Dismiss guide" }).click();
    await page.evaluate(() => window.scrollBy(0, 100));
    await expect(sticky).toBeHidden();
  }
});
