import { expect, test } from "@playwright/test";

const guide = "/insights/how-to-reconstitute-peptides";
const water = "/insights/bacteriostatic-water-the-water-that-came-back";

test("label and calculation links reach the relevant passage without scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  try {
    await page.goto(water);
    for (const [path, id] of [
      [guide, "storage"], [water, "package-codes"], ["/tools", "concentration"], [guide, "concentration"],
    ]) {
      const href = path + "#" + id;
      await page.locator(`main a[href="${href}"]`).click();
      await expect(page).toHaveURL(href);
      await expect(page.locator("#" + id)).toBeInViewport();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    }
  } finally {
    await page.close();
  }
});

test("the formulation example opens the catalog mass and the FAQ matches its schema", async ({ page }) => {
  await page.goto(guide);
  await page.locator('article a[href="/hormones/tesamorelin"]').first().click();
  await page.locator('a[href="/tools?compound=tesamorelin#concentration"]').click();
  const bench = page.locator("#concentration");
  await expect(bench).toBeInViewport();
  await expect(bench.locator('a[href="/hormones/tesamorelin"]')).toBeVisible();
  await expect(bench.locator("output").filter({ hasText: "Molarity" })).toBeVisible();
  const question = page.locator("dt").filter({ hasText: "Which volume goes into" });
  const name = await question.innerText();
  const text = await question.locator("..").locator("dd").innerText();
  const faq = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.flatMap(script => JSON.parse(script.textContent ?? "{}")["@graph"] ?? [])
      .find(node => node["@type"] === "FAQPage"));
  expect(faq.mainEntity).toContainEqual(expect.objectContaining({
    name, acceptedAnswer: { "@type": "Answer", text },
  }));
});
