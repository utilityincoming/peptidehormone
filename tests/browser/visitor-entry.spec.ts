import { expect, test } from "@playwright/test";

test("research visitors can read an example without submitting a question", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/chat", route => {
    requests++;
    return route.abort();
  });
  await page.goto("/research");
  const example = page.getByRole("link", { name: /Read a worked example/ });
  await expect(example).toBeInViewport();
  await example.click();
  await expect(page).toHaveURL(/\/insights\/two-residues-apart$/);
  expect(requests).toBe(0);
});

test("the comparer opens a useful pair and preserves shared selections and attribution", async ({ page }) => {
  await page.goto("/tools/compare?utm_source=fixture");
  const pair = page.getByRole("region", { name: "Selected pair" });
  await expect(pair).toContainText("Semaglutide and Tirzepatide");
  await expect(pair).toContainText("~7 days");
  await expect(pair).toContainText("~5 days");
  await expect(page.getByLabel("Add molecule")).toBeEnabled();
  await page.getByLabel("Add molecule").selectOption("oxytocin");
  await expect(pair).toHaveCount(0);
  expect(new URL(page.url()).searchParams.get("utm_source")).toBe("fixture");
  await page.goto("/tools/compare?ids=tirzepatide,semaglutide");
  await expect(pair).toContainText("Tirzepatide and Semaglutide");
  await pair.getByRole("link").click();
  await expect(page).toHaveURL(/\/compare\/semaglutide-vs-tirzepatide$/);
  await page.goto("/tools/compare?ids=oxytocin,bpc-157");
  await expect(pair).toContainText("Oxytocin");
  await expect(pair.getByRole("link")).toHaveCount(0);
});
