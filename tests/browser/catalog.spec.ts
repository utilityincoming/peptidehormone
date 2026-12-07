import { expect, test } from "@playwright/test";

test("catalog matches evidence and action on the selected receptor", async ({ page }) => {
  await page.goto("/catalog");
  const main = page.getByRole("main");
  await main.getByRole("combobox", { name: "Receptor", exact: true }).selectOption("GIPR");
  await main.getByRole("combobox", { name: "Action", exact: true }).selectOption("antagonist");
  await main.getByRole("combobox", { name: "Receptor evidence" }).selectOption("documented");
  await expect(main.locator('a[href="/hormones/maridebart-cafraglutide"]')).toContainText("GIP receptor · Blocks");
  await expect(main.locator('a[href="/hormones/tirzepatide"]')).toHaveCount(0);
  await main.getByRole("combobox", { name: "Action", exact: true }).selectOption("unknown");
  await expect(main.getByRole("status")).toHaveText("0 molecules");
  await main.getByRole("combobox", { name: "Receptor evidence" }).selectOption("missing");
  await main.getByRole("searchbox").fill("bpc-157");
  await expect(main.locator('a[href="/hormones/bpc-157"]')).toContainText("GIP receptor · Unknown");
  await main.getByRole("button", { name: "Clear filters" }).click();
  await expect(main.getByRole("combobox", { name: "Receptor", exact: true })).toHaveValue("all");
  await expect(main.getByRole("searchbox")).toHaveValue("");
});

test("homepage lookup opens a shareable search result", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Look up a molecule" }).fill("oxytocin");
  await page.getByRole("search", { name: "Molecule lookup" }).getByRole("button").click();
  await expect(page).toHaveURL(/search\?q=oxytocin$/);
  await expect(page.getByRole("main").locator('a[href="/hormones/oxytocin"]')).toBeVisible();
  await page.getByRole("searchbox", { name: "Search the reference" }).fill("tirzepatide");
  await expect(page.getByRole("main").locator('a[href="/hormones/tirzepatide"]')).toBeVisible();
});
