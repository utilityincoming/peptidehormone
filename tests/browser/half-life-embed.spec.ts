import { expect, test } from "@playwright/test";

test("embeddable half-life widget uses catalog values and allows framing", async ({ page, request }) => {
  const response = await request.get("/embed/half-life");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-security-policy"]).toContain("frame-ancestors *");
  expect(response.headers()["content-security-policy"]).not.toContain("frame-ancestors 'none'");

  await page.goto("/embed/half-life");
  await expect(page.getByRole("heading", { name: "Half-life comparison" })).toBeVisible();
  await expect(page.getByLabel("First molecule")).toHaveValue("semaglutide");
  await expect(page.getByText("~7 days (~165 h)")).toBeVisible();
  await expect(page.getByText("~5 days (~120 h)")).toBeVisible();

  await page.getByLabel("First molecule").selectOption("oxytocin");
  await page.getByLabel("Second molecule").selectOption("bpc-157");
  await expect(page.getByText("~1–6 min")).toBeVisible();
  await expect(page.getByText("Half-life unavailable")).toBeVisible();
  await expect(page.getByRole("link", { name: "Open BPC-157 in the half-life tool" })).toHaveAttribute(
    "href",
    "https://peptidehormone.com/tools/half-life?molecule=bpc-157",
  );
});

test("embed query params start the widget on the requested pair", async ({ page }) => {
  await page.goto("/embed/half-life?a=oxytocin&b=bpc-157");
  await expect(page.getByLabel("First molecule")).toHaveValue("oxytocin");
  await expect(page.getByLabel("Second molecule")).toHaveValue("bpc-157");
  await expect(page.getByText("~1–6 min")).toBeVisible();
  await expect(page.getByText("Half-life unavailable")).toBeVisible();
});

test("embed query a alone keeps the pair on two molecules", async ({ page }) => {
  await page.goto("/embed/half-life?a=tirzepatide");
  await expect(page.getByLabel("First molecule")).toHaveValue("tirzepatide");
  await expect(page.getByLabel("Second molecule")).toHaveValue("semaglutide");
});

test("half-life tool offers the embed snippet and share-card JSON", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/half-life");
  await expect(page.getByRole("link", { name: "Open the embeddable widget" })).toHaveAttribute(
    "href",
    "/embed/half-life?a=oxytocin&b=bpc-157",
  );
  await expect(page.getByText('src="https://peptidehormone.com/embed/half-life?a=oxytocin&b=bpc-157"')).toBeVisible();
  await expect(page.getByRole("link", { name: "share-card JSON" })).toHaveAttribute("href", "/data/share-cards");
  await page.getByRole("button", { name: "Copy embed snippet" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Embed snippet copied." })).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain('src="https://peptidehormone.com/embed/half-life?a=oxytocin&b=bpc-157"');
});
