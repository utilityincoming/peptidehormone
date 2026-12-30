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
