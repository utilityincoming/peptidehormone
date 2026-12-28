import {test, expect} from "@playwright/test";

test("half-life filters and selections survive a reload", async ({page})=>{
  await page.goto("/tools/half-life#pk");
  const pk = page.locator("#pk");
  await pk.getByLabel("Source species").selectOption("Pig");
  await expect(pk.locator("tbody tr")).toHaveCount(1);
  await expect(pk.locator("tbody")).toContainText("Unavailable");
  await pk.getByText("Reset explorer").click();
  const picker=pk.getByLabel("Compare selected molecules");
  await picker.selectOption("semaglutide");
  await picker.selectOption("tirzepatide");
  await pk.getByLabel("Sort records").selectOption("Shortest first");
  await page.reload();
  await expect(pk.locator("tbody th")).toHaveText(["Tirzepatide","Semaglutide"]);
  await expect(pk.locator('tbody a[href^="https:"]').first()).toHaveAttribute("href",/fda/);
  const csv = await page.request.get("/data/half-lives.csv");
  expect(csv.headers()["x-robots-tag"]).toBe("noindex");
  expect((await csv.text()).trim().split("\r\n")).toHaveLength(81);
});
