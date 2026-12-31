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

for (const [slug, reports, context, registration] of [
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
  ["cagrilintide-vs-liraglutide", [
    ["Cagrilintide dose-finding trial", "34798060", /706 adults.*10\.8% with cagrilintide 4\.5 mg and 9\.0% with liraglutide 3 mg/],
  ], "Assuming participants stayed on treatment", "NCT03856047"],
  ["insulin-vs-semaglutide", [
    ["SUSTAIN 4", "28344112", /1,089 adults.*week 30.*1\.21 percentage points.*1\.64 points.*0\.83 points with insulin glargine/],
  ], "mealtime insulin", "NCT02128932"],
  ["insulin-vs-tirzepatide", [
    ["SURPASS-4", "34672967", /2,002 adults.*2\.43 percentage points.*2\.58 points.*1\.44 points with insulin glargine/],
  ], "heart attacks or strokes", "NCT03730662"],
  ["octreotide-vs-pasireotide", [
    ["Long-acting pasireotide versus octreotide", "24423324", /358 people.*31\.3%.*19\.2%.*57\.3%.*21\.7%/],
  ], "biochemical control", "NCT00600886"],
  ["semaglutide-vs-survodutide", [
    ["Survodutide phase 2 dose-response trial", "38095657", /413 adults.*open-label.*1\.46 percentage points.*1\.47 points.*8\.7%.*different survodutide group.*5\.3%/],
  ], "do not establish equivalence", "NCT04153929"],
  ["retatrutide-vs-semaglutide", [
    ["TRANSCEND-T2D-2", "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-delivered-greater-a1c-reduction-and-more",
      /type 2 diabetes.*2\.2 percentage points.*1\.8 points.*secondary endpoint.*19\.5%.*20\.9%.*9\.4% with semaglutide 2 mg/],
  ], "Eli Lilly sponsor disclosure", "NCT06260722"],
  ["retatrutide-vs-tirzepatide", [
    ["TRIUMPH-5", "https://investor.lilly.com/news-releases/news-release-details/lillys-retatrutide-first-therapy-deliver-superior-weight-loss-vs",
      /863 adults.*25\.7% with retatrutide and 20\.3% with tirzepatide.*7\.9% with retatrutide and 3\.9% with tirzepatide.*9\.1% with retatrutide and 2\.6% with tirzepatide/],
    ["TRIUMPH-1", "42814954", /2,339 adults.*week 80.*25\.0%.*3\.9% with placebo/],
    ["SURMOUNT-1", "35658024", /2,539 adults.*week 72.*20\.9%.*3\.1% with placebo/],
  ], "efficacy estimand", "NCT06662383"],
  ["cagrilintide-vs-eloralintide", [
    ["Cagrilintide at 26 weeks", "34798060", /706 adults.*6\.0% to 10\.8%.*3\.0% with placebo/],
    ["Eloralintide at 48 weeks", "41207310", /263 adults.*20% in the 9 mg group.*0\.4% with placebo/],
  ], "22 extra weeks", "NCT03856047"],
  ["cagrilintide-vs-semaglutide", [
    ["REDEFINE 1", "40544433", /cagrilintide alone.*semaglutide alone.*week 68.*20\.4% with CagriSema and 3\.0% with placebo/],
  ], "primary endpoints compared the combination with placebo", "NCT05567796"],
  ["eloralintide-vs-tirzepatide", [
    ["EloraTZP phase 2b", "https://investor.lilly.com/news-releases/news-release-details/lillys-eloratzp-combination-eloralintide-and-tirzepatide",
      /EloraTZP versus placebo at 48 weeks.*23\.3% with eloralintide 9 mg plus tirzepatide 15 mg.*11\.1% with eloralintide 9 mg alone.*14\.8% with tirzepatide 15 mg alone/],
  ], "Eli Lilly sponsor disclosure", "NCT06603571"],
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
    if (registration) {
      const url = `https://clinicaltrials.gov/study/${registration}`;
      await expect(section.locator(`a[href="${url}"]`)).toHaveText(`Trial registration · ${registration}`);
      expect(citations).toContainEqual(expect.objectContaining({
        url, about: { "@type": "MedicalTrial", identifier: registration },
      }));
    }
    for (const [name, source, result] of reports) {
      const disclosure = source.startsWith("https://");
      const url = disclosure ? source : `https://pubmed.ncbi.nlm.nih.gov/${source}/`;
      const link = section.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", url);
      await expect(section.locator("article").filter({ has: page.getByRole("link", { name, exact: true }) })).toContainText(result);
      expect(citations.filter((item: { url: string }) => item.url === url)).toEqual([
        expect.objectContaining({ "@type": disclosure ? "WebPage" : "ScholarlyArticle", url }),
      ]);
    }
  });
}

for (const [slug, count] of [
  ["semaglutide-vs-tirzepatide", 9],
  ["bpc-157-vs-tb-500", 11],
] as const) {
  test(`${slug} includes its visible bibliography and FAQ in structured data`, async ({ page }) => {
    await page.goto("/compare/" + slug);
    const graph = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .flatMap(text => JSON.parse(text)["@graph"] ?? []);
    const citations = graph.find(node => node["@type"] === "MedicalWebPage").citation;
    const sources = page.locator("#sources a[href^=https]");
    await expect(sources).toHaveCount(count);
    for (const link of await sources.all()) {
      const url = await link.getAttribute("href");
      expect(citations.filter((item: { url: string }) => item.url === url)).toHaveLength(1);
    }
    const faq = graph.find(node => node["@type"] === "FAQPage").mainEntity;
    await expect(page.locator("main dd")).toHaveText(
      faq.map((item: { acceptedAnswer: { text: string } }) => item.acceptedAnswer.text),
    );
  });
}

test("exenatide and semaglutide keep brand labels beside the profile links", async ({ page }) => {
  await page.goto("/compare/exenatide-vs-semaglutide");
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  expect(description).toMatch(/^SUSTAIN 3 .*HbA1c.*\?$/);
  for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    await expect(page.locator(selector)).toHaveAttribute("content", description!);
  }
  for (const [slug, names] of [["exenatide", "Byetta, Bydureon"], ["semaglutide", "Ozempic, Wegovy, Rybelsus"]]) {
    const profile = page.locator(`h3 a[href="/hormones/${slug}"]`);
    await expect(profile).toBeVisible();
    await expect(page.locator("article").filter({ has: profile })).toContainText(names);
  }
  await expect(page.locator("main dl").filter({ hasText: /Byetta|Ozempic/ })).toHaveCount(0);
  await page.goto("/hormones/exenatide");
  await expect(page.getByText("Is Exenatide the same as Byetta or Bydureon?", { exact: true })).toBeVisible();
});
