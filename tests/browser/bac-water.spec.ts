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

// Evidence may leave the site. Sellers, makers, newsletters and companion guides may not.
const EVIDENCE_HOSTS = ["cdc.gov", "fda.gov", "nih.gov", "ashp.org"];

test("the article links out only to evidence and keeps the two buying paths", async ({ page }) => {
  await page.goto(route);
  const hrefs = await page.locator("main a[href]").evaluateAll(links => links.map(a => (a as HTMLAnchorElement).href));
  const origin = new URL(page.url()).origin;
  const citations = page.locator("main [data-page-citation] a[download]");
  await expect(citations).toHaveText(["BibTeX", "RIS"]);
  const downloads = await citations.evaluateAll(links => links.map(a => (a as HTMLAnchorElement).href));
  expect(downloads[0]).toMatch(/^data:application\/x-bibtex;charset=utf-8,/);
  expect(downloads[1]).toMatch(/^data:application\/x-research-info-systems;charset=utf-8,/);
  for (const href of downloads) expect(decodeURIComponent(href)).toContain("https://peptidehormone.com" + route);
  const external = hrefs.filter(href => !downloads.includes(href)).map(href => new URL(href)).filter(url => url.origin !== origin);
  expect(external.length).toBeGreaterThan(0);
  expect(external.filter(url => url.protocol !== "https:"
    || !EVIDENCE_HOSTS.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`))).map(String)).toEqual([]);
  await expect(page.locator("#one-vial")).toBeVisible();
  await expect(page.locator("#a-case")).toBeVisible();
  const prices = page.locator('p:has-text("Rx only") + aside:has(#licence-path) + p');
  await expect(prices).toContainText("25 Hospira 30 mL vials");
  await expect(prices).toContainText("$272.95 at Medex Supply");
  await expect(prices).toContainText("$599 at Mountainside Medical");
  await expect(prices).toContainText("A third US seller listed the same pack for $530.50");
  await expect(page.locator("aside:has(#in-spec) li")).toHaveCount(6);
  await expect(page.getByRole("heading", { name: "Common questions" }).locator("..").locator("dt")).toHaveCount(4);
});
