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

test("half-life tool offers the embed snippet", async ({ page }) => {
  await page.goto("/tools/half-life");
  await expect(page.getByRole("link", { name: "Open the embeddable widget" })).toHaveAttribute("href", "/embed/half-life");
  await expect(page.getByText('src="https://peptidehormone.com/embed/half-life"')).toBeVisible();
});
