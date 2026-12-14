import { expect, test } from "@playwright/test";
import { homeReading } from "../../src/lib/home-reading";
import { getFamily } from "../../src/lib/families";
import { INDEX_ESSAYS, INSIGHTS } from "../../src/lib/insights";

test("Reading room and index use registry summaries and family names", async ({ page }) => {
  await page.goto("/");
  for (const post of homeReading()) {
    const link = page.locator(`#insights a[href="/insights/${post.slug}"]`);
    await expect(link).toContainText(post.summary);
    await expect(link).toContainText(getFamily(post.family)!.name);
  }
  await page.goto("/insights");
  await expect(page.locator("main")).toContainText(`${INDEX_ESSAYS.length} essays listed · ${INSIGHTS.length - INDEX_ESSAYS.length} more`);
  await expect(page.locator(".insight-card")).toHaveCount(INDEX_ESSAYS.length);
});

test("the style note leads to dated corrections with open records", async ({ page }) => {
  await page.goto("/methodology");
  await expect(page.getByRole("heading", {name: "Six devices"})).toBeVisible();
  await expect(page.getByRole("heading", {name: "Six devices"}).locator("..").locator("ol li")).toHaveCount(6);
  await page.getByRole("link", {name: /Dated corrections/}).click();
  await expect(page).toHaveURL(/\/corrections$/);
  await expect(page.locator("main time[datetime]")).toBeVisible();
  await expect(page.locator("main section a[href^=https]").first()).toBeVisible();
});

test("inline links and emphasis preserve spaces and scientific notation", async ({ page }) => {
  await page.goto("/insights/the-lizard-that-ate-twice-a-year");
  const article = page.locator("article");
  await expect(article).toContainText("liraglutide (Victoza, 2010)");
  await expect(article).toContainText("on (tirzepatide)");
  await page.goto("/insights/two-ways-to-bottle-a-gland");
  await expect(article).toContainText("preparation — thymosin fraction 5");
  await page.goto("/insights/read-by-the-brain");
  await expect(article).toContainText("maintenance dosing (Lilly");
  await page.goto("/insights/written-for-the-brain");
  await expect(article).toContainText("ACTH(4-10)");
});

test("GLP-4 has its own search destination and stays linked from GLP-1 signaling", async ({ page, request }) => {
  const path = "/insights/is-there-a-glp-4";
  const url = "https://peptidehormone.com" + path;
  await page.goto(path);
  await expect(page).toHaveTitle("Is There a GLP-4? Why the Next Incretin Isn't a Bigger Number");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.split(`<loc>${url}</loc>`)).toHaveLength(2);
  for (const source of ["/insights", "/insights/glp-1-signaling"]) {
    await page.goto(source);
    await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
  }
});
