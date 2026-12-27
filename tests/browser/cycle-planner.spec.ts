import { expect, test } from "@playwright/test";

const row = (id: string) => `[data-plan-row="${id}"]`;

test("a short plan names the unreached target and can show the full schedule", async ({ page }) => {
  await page.goto("/tools/cycle-planner?p=semaglutide,bpc-157&w=6&l=advanced");
  await expect(page.locator(row("semaglutide")).getByRole("cell")).toHaveText(["0.25", "0.25", "0.25", "0.25", "0.5", "0.5"]);
  await expect(page.locator(row("bpc-157")).getByRole("cell").first()).toHaveText("0.5");
  const warning = page.locator("[data-plan-unreached]");
  await expect(warning).toContainText("Semaglutide stops at 500 mcg. Week 17 is the first at 2.4 mg (Wegovy label).");
  await expect(warning).not.toContainText("BPC-157");

  await warning.getByRole("button", { name: "Show 17 weeks" }).click();
  await expect(warning).toHaveCount(0);
  await expect(page.locator(row("semaglutide")).getByRole("cell").last()).toHaveText("2.4");
  await expect(page).toHaveURL(/[?&]w=17(&|$)/);
});

test("cumulative supply matches the supply list and off weeks add nothing", async ({ page }) => {
  await page.goto("/tools/cycle-planner?p=semaglutide,ghk-cu&w=14&l=beginner");
  const table = page.locator("[data-plan-cumulative]");
  await expect(table.locator("tbody tr")).toHaveCount(14);
  await expect(table.locator("tbody tr").last().getByRole("cell").first()).toHaveText("10.4 mg · 3 vials");
  await expect(page.getByText("10.4 mg · 3 × 5 mg vial")).toBeVisible();
  for (const week of [6, 7, 9])
    await expect(table.locator("tbody tr").nth(week - 1).getByRole("cell").nth(1)).toHaveText("42 mg · 1 vial");
  await expect(page.locator(row("ghk-cu")).getByRole("cell").nth(6)).toContainText("Off");
});

test("the server accepts 24 weeks and corrects a longer link", async ({ request, page }) => {
  const html = await (await request.get("/tools/cycle-planner?p=tirzepatide&l=advanced&w=24")).text();
  expect(html).toContain('title="Week 24"');
  expect(html).not.toContain("outside the supported range");
  await page.goto("/tools/cycle-planner?p=tirzepatide&w=25");
  await expect(page.getByText(/outside the supported range of 4–24 whole weeks. It opened at 24 weeks/)).toBeVisible();
});

test("the longest plan scrolls inside its frame with peptide names pinned", async ({ page }) => {
  await page.goto("/tools/cycle-planner?p=tirzepatide,survodutide&w=24&l=advanced");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
  const region = page.getByRole("region", { name: "Scrollable week timeline" });
  const name = page.locator(row("tirzepatide")).getByRole("rowheader");
  const x = (await name.boundingBox())!.x;
  await region.evaluate((el) => { el.scrollLeft = el.scrollWidth; });
  expect(await region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  expect(Math.abs((await name.boundingBox())!.x - x)).toBeLessThan(2);
});
