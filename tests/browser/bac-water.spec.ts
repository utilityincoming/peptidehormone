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

const guide = "https://www.bacteriostaticwater.com/pages/bacteriostatic-water-for-injection#numbers";

test("the recall distinguishes the package codes from the batch and links to the illustrated package guide", async ({ page }) => {
  await page.goto(route);
  await expect(page).toHaveTitle(/Hospira Bacteriostatic Water: Shortage, Labels & Lot Numbers/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + route);
  await expect(page.locator("h1")).toHaveText("The water that came back");
  const table = page.getByRole("table", { name: "Vial NDC, tray NDC and lot number" });
  await expect(table.locator("tbody th")).toHaveText(["Vial NDC", "Tray NDC", "Lot number"]);
  await expect(table.locator("tbody td:first-of-type")).toHaveText(["0409-3977-01", "0409-3977-03", "W20308"]);
  const link = page.getByRole("link", { name: "illustrated guide to Hospira’s bacteriostatic water label" });
  await expect(link).toHaveAttribute("href", guide);
  const codes = page.locator("#package-codes");
  await expect(codes.getByRole("link", { name: "Hospira’s label in DailyMed" })).toHaveAttribute(
    "href", "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=87d6e9dc-fe3b-4593-ac9a-d7493d1959c7",
  );
  await expect(codes.locator("a")).toHaveCount(2);
  await expect(table.locator("tbody td:last-child")).toHaveText([
    "One 30 mL plastic vial", "A tray of 25 vials", "The batch recalled in September 2019",
  ]);
});

test("the package reference works without scripts at narrow widths", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  try {
    await page.goto(route);
    await page.getByRole("link", { name: "Vial and tray codes" }).click();
    await expect(page).toHaveURL(/#package-codes$/);
    await expect(page.locator("#package-codes table")).toBeInViewport();
    expect(await page.locator("#package-codes").evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await expect(page.locator("#package-codes a").last()).toHaveAttribute("href", guide);
  } finally {
    await page.close();
  }
});

// Keep the three guide destinations exact and in reading order.
const guides = [
  "https://www.bacteriostaticwater.com/pages/what-does-09-mean#answer-1",
  "https://www.bacteriostaticwater.com/blogs/news/bacteriostatic-water-vs-sterile-water-the-differences-that-can-save-your-life#ingredients",
  guide,
];
const EVIDENCE_HOSTS = ["cdc.gov", "fda.gov", "nih.gov", "ashp.org"];

test("the article limits outbound links and keeps the two buying paths", async ({ page }) => {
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
  expect(external.length).toBeGreaterThan(1);
  expect(external.filter(url => url.protocol !== "https:"
    || !EVIDENCE_HOSTS.some(host => url.hostname === host || url.hostname.endsWith(`.${host}`))).map(String)).toEqual(guides);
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
