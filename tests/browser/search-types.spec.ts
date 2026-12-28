import { expect, test } from "@playwright/test";
// A static import: Playwright maps the "@/" alias inside src/lib/search only
// when the module is loaded with the spec, not through a dynamic import().
import { SEARCH_INDEX, searchRecords } from "../../src/lib/search";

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
  await page.goto("/catalog");
  await page.getByRole("button", { name: "Search the reference" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Articles", exact: true }).click();
  await dialog.getByRole("searchbox").fill("GLP-1");
  await expect(dialog.locator("li").first()).toContainText("Article");
  await dialog.getByRole("link", { name: "View full results" }).click();
  await expect(page).toHaveURL(/q=GLP-1&type=article$/);
  await expect(page.getByRole("button", { name: "Articles", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("counts cover every match and stay consistent across search surfaces", async ({ page }) => {
  const query = "the";
  const matches = searchRecords(query, SEARCH_INDEX, { limit: SEARCH_INDEX.length });
  expect(matches.length).toBeGreaterThan(50);
  const totals = [matches.length, ...["Hormone", "Family", "Insight"].map(kind =>
    matches.filter(record => record.kind === kind).length)];
  const labels = ["All", "Molecules", "Families", "Articles"];
  await page.goto("/catalog");
  await page.getByRole("button", { name: "Search the reference" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill(query);
  for (const [i, label] of labels.entries()) {
    const button = dialog.getByRole("button", { name: label, exact: true });
    await expect(button.locator(".search-count")).toHaveText(String(totals[i]));
    await expect(button).toHaveAccessibleDescription(`${totals[i]} ${totals[i] === 1 ? "match" : "matches"}`);
  }
  await dialog.getByRole("button", { name: "Families", exact: true }).click();
  await dialog.getByRole("link", { name: "View full results" }).click();
  const filters = page.getByRole("group", { name: "Result type" });
  await expect(filters.locator(".search-count")).toHaveText(totals.map(String));
  await page.getByRole("searchbox").fill("zzzznomatches");
  await expect(filters.locator(".search-count")).toHaveText(["0", "0", "0", "0"]);
});

test("empty filters offer one-tap switches on both search surfaces", async ({ page }) => {
  await page.goto("/search?q=tirzepatide&type=family");
  const alternatives = page.getByRole("group", { name: "Filters with matches" });
  await expect(alternatives.getByRole("link", { name: /^Articles/ })).toBeVisible();
  await expect(alternatives.getByRole("link", { name: /^Families/ })).toHaveCount(0);
  await alternatives.getByRole("link", { name: /^Molecules/ }).click();
  await expect(page).toHaveURL(/q=tirzepatide&type=molecule$/);
  await expect(page.locator('main li a[href="/hormones/tirzepatide"]')).toBeVisible();

  await page.getByRole("button", { name: "Search the reference" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("tirzepatide");
  await dialog.getByRole("button", { name: "Families", exact: true }).click();
  await alternatives.getByRole("button", { name: /^Articles/ }).click();
  await expect(dialog.getByRole("button", { name: "Articles", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(dialog.locator("li").first()).toContainText("Article");
  await expect(dialog.getByRole("searchbox")).toHaveValue("tirzepatide");
  await dialog.getByRole("searchbox").fill("zzzznomatches");
  await expect(dialog.getByRole("status")).toContainText("No matches");
  await expect(alternatives).toHaveCount(0);
});

test("catalog variants keep their context from quick search to the molecule profile", async ({ page }) => {
  await page.goto("/catalog");
  await page.getByRole("button", { name: "Search the reference" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("CJC-1295 (no-DAC)");
  await expect(dialog.locator("li").first()).toContainText("Non-DAC variant covered in this entry");
  await dialog.getByRole("link", { name: "View full results" }).click();
  const match = page.locator("main li a").first();
  await expect(match).toContainText("Non-DAC variant covered in this entry");
  await match.click();
  await expect(page).toHaveURL(/\/hormones\/cjc-1295$/);
});

test("the homepage has one search, and the shortcuts reach it", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("banner").getByRole("button", { name: "Search the reference" })).toHaveCount(0);
  const lookup = page.getByRole("searchbox", { name: "Find a molecule" });
  // The shortcuts exist once the page hydrates. Wait for that, then press each once.
  await expect(async () => {
    await page.keyboard.press("ControlOrMeta+k");
    await expect(lookup).toBeFocused({ timeout: 250 });
  }).toPass({ timeout: 15_000 });
  await lookup.blur();
  await page.keyboard.press("/");
  await expect(lookup).toBeFocused();
  await expect(lookup).toHaveValue("");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await lookup.blur();
  await page.keyboard.press("ControlOrMeta+k");
  await expect(lookup).toBeFocused();
});

test("the homepage lookup shows its own focus ring around the field", async ({ page }) => {
  await page.goto("/");
  const field = page.getByRole("search", { name: "Molecule lookup" });
  const submit = field.getByRole("button", { name: "Search" });
  const lookup = field.getByRole("searchbox", { name: "Find a molecule" });
  await submit.focus();
  await page.keyboard.press("Tab");
  await expect(lookup).toBeFocused();
  await expect(lookup).toHaveCSS("outline-style", "solid");
  await expect(lookup).toHaveCSS("opacity", "1");
  const [outer, inner] = [await field.boundingBox(), await lookup.boundingBox()];
  expect(inner!.width).toBeGreaterThanOrEqual(outer!.width);
  expect(inner!.height).toBeGreaterThanOrEqual(outer!.height);
  await page.keyboard.press("Shift+Tab");
  await expect(submit).toBeFocused();
  await expect(submit).toHaveCSS("outline-style", "solid");
  await expect(lookup).toHaveCSS("outline-style", "none");
  await lookup.click();
  await page.keyboard.type("oxytocin");
  await submit.click();
  await expect(page).toHaveURL(/\/search\?q=oxytocin$/);
});

test("homepage chips go straight to molecule profiles", async ({ page }) => {
  await page.goto("/");
  const chips = page.getByRole("navigation", { name: "Popular molecules" }).getByRole("link");
  await expect(chips).toHaveText(["Semaglutide", "Tirzepatide", "Oxytocin", "BPC-157"]);
  await chips.filter({ hasText: "Oxytocin" }).click();
  await expect(page).toHaveURL(/\/hormones\/oxytocin$/);
});

test("quick search and full results agree on receptor symbols and ambiguous names", async ({ page }) => {
  for (const [query, href] of [
    ["SSTR-5", "/receptors/sstr5"], ["GHR", "/receptors/ghr"], ["Humanin", "/hormones/humanin"],
  ]) {
    await page.goto("/search?q=" + query);
    await expect(page.locator("main li a").first()).toHaveAttribute("href", href);
    await page.getByRole("button", { name: "Search the reference" }).click();
    const input = page.getByRole("dialog").getByRole("searchbox");
    await input.fill(query);
    await expect(page.locator('dialog [data-index="0"]')).toBeVisible();
    await input.press("Enter");
    await expect(page).toHaveURL(href);
  }
});

test("quick search reaches the atlas directory and dataset sections", async ({ page }) => {
  for (const [query, path, heading] of [
    ["receptor atlas", "/families#receptors", "Receptor atlas"],
    ["atlas CSV", "/methodology#receptor-binding", "Receptor binding data"],
  ]) {
    await page.goto("/search?q=" + encodeURIComponent(query));
    await expect(page.locator("main li a").first()).toHaveAttribute("href", path);
    await page.getByRole("button", { name: "Search the reference" }).click();
    const input = page.getByRole("dialog").getByRole("searchbox");
    await input.fill(query);
    await expect(page.locator('dialog [data-index="0"]')).toContainText(heading);
    await input.press("Enter");
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeInViewport();
  }
});
