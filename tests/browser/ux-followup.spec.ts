import { expect, test } from "@playwright/test";
import { homeReading } from "../../src/lib/home-reading";
import { FAMILIES } from "../../src/lib/families";
import { INDEX_ESSAYS } from "../../src/lib/insights";

test("the heading, covers, emblems and plate alternatives ship without client JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.route("**/*.css*", route => route.abort());
    await page.goto("/");
    await expect(page.locator("h1")).toHaveText(["Peptide hormones and their functions"]);
    await expect(page.locator("h1 + p")).toContainText("Peptide hormones are chains of amino acids");
    for (const path of ["/what-is-a-peptide-hormone", "/glossary", "/hormones/insulin",
      "/hormones/glucagon", "/hormones/glp-1", "/compare/glp-1-vs-insulin"]) {
      await expect(page.locator(`#main section[aria-labelledby="atlas-title"] a[href="${path}"]`)).toBeVisible();
    }
    await expect(page.locator("main svg.family-emblem title")).toHaveCount(FAMILIES.length);
    await expect(page.locator(".insight-cover")).toHaveCount(homeReading().length);
    await expect(page.locator("figure:not(.figure-plate)")).toHaveCount(0);
    await expect(page.locator("#oxytocin-propagation .figure-text-body")).toContainText("7RYC");
    await page.goto("/insights");
    await expect(page.locator(".insight-card .insight-cover")).toHaveCount(INDEX_ESSAYS.length);
    await expect(page.locator(".insight-card .catalog-meta").filter({ hasText: /\d+ min/ })).toHaveCount(INDEX_ESSAYS.length);
  } finally {
    await page.close();
  }
});

test("catalog groups missing actions and opens the remaining targets on focus", async ({ page }) => {
  await page.goto("/catalog");
  await expect(page.getByRole("status").filter({ hasText: /Direct receptor action · Unknown \(\d+\)/ })).toHaveCount(1);
  const more = page.locator(".catalog-card", { hasText: "Somatostatin" }).locator(".receptor-more").first();
  await page.keyboard.press("Tab");
  await more.locator("summary").focus();
  await expect(more.locator("ul")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(more.locator("ul")).toBeHidden();
});
