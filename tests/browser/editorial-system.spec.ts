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
