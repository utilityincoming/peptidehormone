import { expect, test } from "@playwright/test";

const vial = "/insights/thymosin-alpha-1-dosing-whole-vial-protocols";
const exposure = "/insights/thymosin-alpha-1-formulations-and-exposure";

const cold = "/insights/thymosin-alpha-1-during-a-cold";

test("the TA-1 essays have independent URLs, linked figures and keyboard controls", async ({ page }) => {
  await page.goto(vial);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + vial);
  await expect(page.locator("#vial-amount")).toContainText("0.4 mg");
  const trials = page.locator("#trial-outcomes .figure-plate-inset");
  for (const result of ["47 of 181 · 26.0%", "63 of 180 · 35.0%", "127 of 542 · 23.4%", "132 of 547 · 24.1%"]) {
    await expect(trials).toContainText(result);
  }
  const series = page.getByRole("navigation", { name: "Thymosin alpha-1 evidence series" });
  await series.getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(exposure + "$"));
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + exposure);
  const comparisons = page.locator("#exposure-comparison .figure-plate-inset details");
  await expect(comparisons).toHaveCount(4);
  for (const panel of await comparisons.all()) {
    await panel.locator("summary").press("Enter");
    await expect(panel.locator("p")).toBeVisible();
  }
  await expect(page.locator("#timeline li")).toHaveCount(4);
  await expect(series.getByRole("link")).toHaveAttribute("href", cold);
  expect(await page.locator("main article").first().evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await series.getByRole("link").click();
  await expect(page).toHaveURL(new RegExp(cold + "$"));
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + cold);
  await expect(page.locator("#cold-observations dt")).toHaveText(["Day 3", "Day 5", "Person by person"]);
  await expect(series.getByRole("link")).toHaveAttribute("href", vial);
  expect(await page.locator("main article").first().evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});

test("the evidence explorer links the series and keeps two studies open", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  const target = "/hormones/thymosin-alpha-1#ta1-evidence";
  for (const path of [vial, exposure, cold]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /TA-1 Evidence Explorer/ })).toHaveAttribute("href", target);
  }
  await page.getByRole("link", { name: /TA-1 Evidence Explorer/ }).click();
  const explorer = page.locator("#ta1-evidence");
  await expect(explorer).toBeVisible();
  const rows = explorer.locator("ol > li > details");
  await expect(rows).toHaveCount(4);
  for (const row of await rows.all()) {
    await row.locator("summary").press("Enter");
    await expect(row.locator("a").first()).toBeVisible();
  }
  await expect(explorer.locator("ol > li > details[open]")).toHaveCount(4);
  const plate = explorer.locator("#trial-outcomes.figure-plate");
  await plate.locator("details.figure-text summary").press("Enter");
  await expect(plate.locator(".figure-text-body")).toContainText("127 of 542");
  await expect(plate.locator(".figure-credit")).toContainText("BMJ correction");
  await expect(plate.locator(".figure-plate-inset strong")).toHaveText(["26.0%", "35.0%", "23.4%", "24.1%"]);
  for (const path of [vial, exposure, cold]) {
    await expect(explorer.locator('nav a[href="' + path + '"]')).toHaveCount(1);
  }
  expect(await explorer.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});

test("the mobile catalog essay total agrees with the Insights index", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/catalog");
  const indexes = page.getByRole("navigation", { name: "Related indexes" });
  const essays = indexes.locator('a[href="/insights"]');
  await expect(essays).toHaveText(/^\d+ essays$/);
  const count = parseInt(await essays.innerText(), 10);
  expect(await indexes.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await essays.click();
  await expect(page.locator("main")).toContainText(count + " essays listed");
});
