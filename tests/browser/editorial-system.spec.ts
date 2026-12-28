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
  await expect(page.locator('main time[datetime="2026-12-15"]')).toBeVisible();
  await expect(page.locator('main time[datetime="2026-12-13"]')).toBeVisible();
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

for (const { slug, title, collection } of [
  {
    slug: "is-there-a-glp-4",
    title: "Is There a GLP-4? Why the Next Incretin Isn't a Bigger Number",
    collection: "glp-1-signaling",
  },
  {
    slug: "glp-1-muscle-preservation",
    title: "Muscle Loss on GLP-1: Myostatin Inhibition and the Trials",
    collection: "peptide-half-life-engineering",
  },
  {
    slug: "the-famine-without-the-slowdown",
    title: "Calorie Restriction, Semaglutide and Longevity in Old Mice",
    collection: "peptide-half-life-engineering",
  },
  {
    slug: "when-the-mix-goes-solid",
    title: "When a Peptide Mix Goes Solid: Gelling and Degradation",
    collection: "the-hormone-we-tried-to-block",
  },
]) {
  test(`${slug} has its own canonical and stays linked from ${collection}`, async ({ page, request }) => {
    const path = `/insights/${slug}`;
    const url = "https://peptidehormone.com" + path;
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);

    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap.split(`<loc>${url}</loc>`)).toHaveLength(2);
    for (const source of ["/insights", `/insights/${collection}`]) {
      await page.goto(source);
      await expect(page.locator(`main a[href="${path}"]`)).toBeVisible();
    }
  });
}

test("Insights cards show their subject, full summary and family emblem without clipping", async ({ page }) => {
  await page.goto("/insights");
  const cards = page.locator(".insight-card");
  await expect(cards).toHaveCount(INDEX_ESSAYS.length);
  const entries = await cards.evaluateAll(nodes => nodes.map(node => ({
    url: node.querySelector("a")?.getAttribute("href"),
    family: node.querySelector(".family-emblem")?.getAttribute("data-family"),
    summary: node.querySelector("h2 + p")?.textContent,
    dates: Array.from(node.querySelectorAll("time"), time => time.dateTime),
  })));
  for (const post of INDEX_ESSAYS) {
    const dates = [post.published];
    if (post.updated && post.updated > post.published) dates.push(post.updated);
    expect(entries.find(entry => entry.url === "/insights/" + post.slug)).toMatchObject({
      family: post.family, summary: post.summary, dates,
    });
  }
  await expect(cards.filter({ hasText: "The first word" }).locator("h2")).toContainText("SECRETIN /");
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    expect(await cards.evaluateAll(nodes => nodes.filter(node => {
      const summary = node.querySelector("h2 + p")!;
      return node.scrollWidth > node.clientWidth + 1 || summary.scrollHeight > summary.clientHeight + 1;
    }).map(node => node.querySelector("h2")?.textContent))).toEqual([]);
  }
});
