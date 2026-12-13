import { expect, test } from "@playwright/test";

const pair = "/compare/sermorelin-vs-tesamorelin";
for (const [slug, question] of [
  ["tesamorelin", "Does tesamorelin cause weight loss?"],
  ["sermorelin", "Why was Geref discontinued?"],
  ["ghk-cu", "What is the difference between GHK and GHK-Cu?"],
]) {
  test(`${slug} keeps a single canonical profile with a visible, structured FAQ`, async ({ page }) => {
    const path = "/hormones/" + slug;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toMatch(/^[^…]+\.$/);
    expect(description!.length).toBeLessThanOrEqual(158);
    await expect(page.getByText(question, { exact: true }).first()).toBeVisible();
    expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join("")).toContain(question);
    const href = slug === "ghk-cu" ? "/insights/a-switch-not-a-supply" : pair;
    await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  });
}

test("the existing comparison cites the clinical trial", async ({ page }) => {
  await page.goto(pair);
  await expect(page.locator('main a[href*="18057338"]').first()).toBeVisible();
});

for (const [slug, reports, context] of [
  ["liraglutide-vs-semaglutide", [
    ["STEP 8", "35015037", /68.*15\.8% with semaglutide and 6\.4% with liraglutide/],
  ], "without diabetes"],
  ["exenatide-vs-semaglutide", [
    ["SUSTAIN 3", "29246950", /56.*1\.5 percentage points with semaglutide and 0\.9 with exenatide/],
  ], "immediate-release exenatide"],
  ["exenatide-vs-liraglutide", [
    ["LEAD-6", "19515413", /twice-daily immediate-release.*1\.12 percentage points with liraglutide and 0\.79 with exenatide/],
    ["DURATION-6", "23141817", /weekly extended-release.*1\.48 percentage points with liraglutide and 1\.28 with exenatide/],
  ], "did not establish noninferiority"],
] as const) {
  test(`${slug} links each result to the matching trial and structured citation`, async ({ page }) => {
    const path = "/compare/" + slug;
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
    const section = page.locator('section[aria-labelledby="trial-evidence"]');
    await expect(section).toContainText(context);
    await expect(section.locator("article")).toHaveCount(reports.length);
    const graph = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .flatMap(text => JSON.parse(text)["@graph"] ?? []);
    const citations = graph.find(node => node["@type"] === "MedicalWebPage").citation;
    for (const [name, pmid, result] of reports) {
      const url = `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
      const link = section.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", url);
      await expect(section.locator("article").filter({ has: page.getByRole("link", { name, exact: true }) })).toContainText(result);
      expect(citations).toContainEqual(expect.objectContaining({ "@type": "ScholarlyArticle", url }));
    }
  });
}
