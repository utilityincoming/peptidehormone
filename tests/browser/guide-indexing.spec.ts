import { expect, test } from "@playwright/test";
import { primerDates } from "../../src/lib/primer";

test("guide sitemap matches canonical pages and the full sitemap", async ({ request }) => {
  const sitemap = await request.get("/sitemap-guides.xml");
  expect(sitemap.headers()["content-type"]).toContain("application/xml");
  const xml = await sitemap.text();
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  expect(new Set(urls).size).toBe(6);
  expect(urls).toHaveLength(6);
  const full = await (await request.get("/sitemap.xml")).text();
  for (const url of urls) {
    expect(full).toContain(`<loc>${url}</loc>`);
    const response = await request.get(new URL(url).pathname, { maxRedirects: 0 });
    expect(response.status(), url).toBe(200);
    const html = await response.text();
    expect(html).toContain(`rel="canonical" href="${url}"`);
    expect(html).not.toMatch(/name="robots" content="[^"]*noindex/i);
  }
});

test("primer dates agree in the byline and article markup", async ({ page }) => {
  await page.goto("/what-is-a-peptide-hormone");
  const nodes = await page.locator('script[type="application/ld+json"]').allTextContents();
  const article = nodes.flatMap(text => JSON.parse(text)["@graph"] ?? [])
    .find(node => node["@type"] === "Article");
  expect(article).toMatchObject(primerDates);
  for (const date of Object.values(primerDates)) {
    await expect(page.locator(`main time[datetime="${date}"]`)).toHaveText(date);
  }
});
