import { expect, test } from "@playwright/test";

test("narrow a search and reopen the same result type", async ({ page }) => {
  await page.goto("/search?q=GLP-1");
  const main = page.getByRole("main");
  for (const [label, path] of [
    ["Families", "/families/"],
    ["Articles", "/insights/"],
    ["Molecules", "/hormones/"],
  ] as const) {
    const button = main.getByRole("button", { name: label, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const hits = main.locator("li a");
    await expect(hits.first()).toBeVisible();
    expect(await hits.evaluateAll((links, prefix) => links.every(a => a.getAttribute("href")?.startsWith(prefix)), path)).toBe(true);
  }
  await main.getByRole("searchbox").fill("oxytocin");
  await expect(page).toHaveURL(/q=oxytocin&type=molecule$/);
  await page.reload();
  await expect(main.getByRole("button", { name: "Molecules", exact: true })).toHaveAttribute("aria-pressed", "true");
  await main.getByRole("button", { name: "All", exact: true }).click();
  await expect(page).toHaveURL(/search\?q=oxytocin$/);
});

test("quick search carries the article filter into full results", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search the reference" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Articles", exact: true }).click();
  await dialog.getByRole("searchbox").fill("GLP-1");
  await expect(dialog.locator("li").first()).toContainText("Article");
  await dialog.getByRole("link", { name: "View full results" }).click();
  await expect(page).toHaveURL(/q=GLP-1&type=article$/);
  await expect(page.getByRole("button", { name: "Articles", exact: true })).toHaveAttribute("aria-pressed", "true");
});
