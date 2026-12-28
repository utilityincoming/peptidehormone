import { expect, test } from "@playwright/test";
import { readingPaths } from "../../src/lib/reading-paths";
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
      const container = source === "/insights" ? ".insight-card" : "main";
      await expect(page.locator(`${container} a[href="${path}"]`)).toBeVisible();
      if (source === "/insights" && readingPaths.some(p => p.essays.some(post => post.slug === slug))) {
        const step = page.locator(`#reading-paths a[href="${path}"]`);
        await expect(step).toHaveCount(1);
        await expect(step).toBeHidden();
      }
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

test("reading paths link to indexed essays in order without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  try {
    await page.goto("/insights");
    const paths = page.locator("#reading-paths");
    await paths.locator(":scope > summary").press("Enter");
    await expect(paths.locator("ol")).toHaveCount(readingPaths.length);
    await page.keyboard.press("Tab");
    await expect(paths.locator("a").first()).toBeFocused();
    for (const summary of await paths.locator("details > summary").all()) {
      await summary.press("Enter");
    }
    const visited = new Set<string>();
    for (const track of await paths.locator("section").all()) {
      const links = track.locator("a");
      await expect(links).toHaveCount(3);
      let minutes = 0;
      for (const link of await links.all()) {
        await expect(link).toBeVisible();
        const href = await link.getAttribute("href");
        const essay = INDEX_ESSAYS.find(post => href === "/insights/" + post.slug)!;
        await expect(link).toContainText(essay.title);
        visited.add(essay.slug);
        minutes += essay.readingMinutes;
      }
      await expect(track.locator("p")).toContainText(minutes + " min");
    }
    expect(visited.size).toBe(readingPaths.length * 3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await page.close();
  }
});

test("reading paths leave search and family results uncluttered", async ({ page }) => {
  await page.goto("/insights");
  const paths = page.locator("#reading-paths");
  const search = page.getByLabel("Search deep-dives");
  await search.fill("secretin");
  await expect(paths).toHaveCount(0);
  await search.clear();
  await expect(paths).toBeVisible();
  const family = page.getByLabel("Filter by signaling family");
  await family.selectOption("gut-appetite");
  await expect(paths).toHaveCount(0);
  await family.selectOption("all");
  await expect(paths).toBeVisible();
});

test.describe("server-rendered essay links", () => {
  test.use({ javaScriptEnabled: false });

  for (const group of new Set(readingPaths.map(path => path.group))) {
    test(`reading paths in ${group} follow index order and stop at the last essay`, async ({ page }) => {
      await page.goto("/insights");
      const tracks = page.locator("#reading-paths ol");
      await expect(tracks).toHaveCount(readingPaths.length);
      const paths = await tracks.evaluateAll(lists => lists.map(list =>
        Array.from(list.querySelectorAll("a"), a => a.pathname)));
      const continuation = page.locator('aside[aria-label="Continue reading"]');
      const ending = page.getByRole("link", { name: "Explore reading paths" });
      for (const [index, path] of paths.entries()) {
        if (readingPaths[index].group !== group) continue;
        expect(path).toEqual(readingPaths[index].essays.map(post => "/insights/" + post.slug));
        await page.goto(path[0]);
        for (const [i, url] of path.entries()) {
          expect(new URL(page.url()).pathname).toBe(url);
          await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + url);
          await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
          if (i === path.length - 1) {
            await expect(continuation).toHaveCount(0);
            await expect(ending).toHaveAttribute("href", "/insights#reading-path-options");
            await ending.press("Enter");
            await expect(page.locator("#reading-paths")).toHaveAttribute("open", "");
            await expect(tracks.first()).toBeInViewport();
            continue;
          }
          await expect(ending).toHaveCount(0);
          const target = INDEX_ESSAYS.find(post => "/insights/" + post.slug === path[i + 1])!;
          const link = continuation.getByRole("link");
          await expect(continuation).toContainText(`${i + 2} of ${path.length}`);
          await expect(link).toContainText(target.title);
          await expect(link).toContainText(target.readingMinutes + " min");
          await expect(link).toHaveAttribute("href", path[i + 1]);
          await link.press("Enter");
          await page.waitForURL("**" + path[i + 1]);
        }
      }
    });
  }

  test("reading paths leave standalone essays alone", async ({ page }) => {
    const ending = page.getByRole("link", { name: "Explore reading paths" });
    const continuation = page.locator('aside[aria-label="Continue reading"]');
    const assigned = new Set(readingPaths.flatMap(path => path.essays.map(post => post.slug)));
    const standalone = INDEX_ESSAYS.filter(post => !assigned.has(post.slug));
    expect(standalone.length).toBeGreaterThan(0);
    for (const post of standalone) {
      const response = await page.goto("/insights/" + post.slug);
      expect(response?.ok()).toBe(true);
      await expect(ending).toHaveCount(0);
      await expect(continuation).toHaveCount(0);
    }
  });
});

test("reading paths open from the last essay and remain closed on a plain index visit", async ({ page }) => {
  await page.goto("/insights");
  const chooser = page.locator("#reading-paths");
  await expect(chooser).not.toHaveAttribute("open", "");
  await page.goto("/insights/peptide-half-life-engineering");
  await page.getByRole("link", { name: "Explore reading paths" }).click();
  await expect(chooser).toHaveAttribute("open", "");
  await expect(chooser.locator(":scope > summary")).toBeInViewport();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com/insights");
  await chooser.locator(":scope > summary").click();
  await expect(chooser).not.toHaveAttribute("open", "");
});
