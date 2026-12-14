import { expect, test } from "@playwright/test";

const records = [
  ["the-four-letter-peptide", ["14501183"], "no change in total spontaneous tumor incidence"],
  ["the-clock-you-cant-audit", ["1025114230714"], "overall spontaneous tumor incidence were unchanged"],
  ["the-touch-deficit", ["12851303", "15740822"], "Molinoff"],
  ["when-the-mix-goes-solid", ["11437952", "8019699", "23075118"], "deamidation"],
  ["four-ways-to-hear-a-hormone", ["8343952"], "JAK2"],
  ["when-the-drug-works-too-well", ["35441470", "38078870"], "STEP 1 extension"],
  ["the-half-that-did-nothing", ["11713213", "PMC3130908", "jem157w", "07021963.pdf", "183584"], "502 adults"],
  ["the-rest-of-the-cascade", ["15713727"], "intratesticular testosterone"],
  ["where-the-powder-comes-from", ["morganlewis.com"], "two numbers"],
  ["the-complexity-ladder", ["/media/71510/download"], "biological activity from protein quantity"],
] as const;

for (const [slug, sources, finding] of records) {
  test(`${slug} keeps the corrected finding and source links`, async ({ page }) => {
    await page.goto(`/insights/${slug}`);
    const main = page.locator("main");
    await expect(main.getByText("Correction · 13 December 2026.", { exact: true })).toHaveCount(1);
    await expect(main).toContainText(finding, { ignoreCase: true });
    for (const source of sources) {
      await expect(main.locator(`a[href*="${source}"]`).first()).toBeAttached();
    }
  });
}

test("the extract studies describe allocation consistently across essays", async ({ page }) => {
  for (const slug of [
    "the-four-letter-peptide",
    "the-clock-you-cant-audit",
    "the-packet-and-the-peptide",
    "two-ways-to-bottle-a-gland",
  ]) {
    await page.goto(`/insights/${slug}`);
    const article = page.locator("article");
    await expect(article).toContainText("stratified randomization", { ignoreCase: true });
    await expect(article.locator('a[href*="2003-khavinson_morozov1.pdf"]').first()).toBeAttached();
    await expect(article).not.toContainText(/non-randomized mortality|observational human cohort/i);
  }
});

test("trial comparisons keep their source and endpoint", async ({ page }) => {
  for (const [slug, result, source] of [
    ["the-famine-without-the-slowdown", "0.81", "39217559"],
    ["the-trial-that-hasnt-reported", "30 enrollments", "34324435"],
    ["epo-without-the-blood", "Brief Pain Inventory", "23168581"],
    ["the-antibiotic-that-kept-time", "63% after placebo", "2320062"],
    ["glp-1-muscle-preservation", "−7.4%", "s41591-026-04204-0"],
  ]) {
    await page.goto(`/insights/${slug}`);
    const article = page.locator("article");
    await expect(article).toContainText(result);
    await expect(article.locator(`a[href*="${source}"]`).first()).toBeAttached();
  }
});
