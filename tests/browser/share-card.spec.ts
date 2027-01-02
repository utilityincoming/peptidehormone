import { expect, test } from "@playwright/test";

test("monograph copies the catalog share card and alt text", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/hormones/bpc-157");
  await page.getByText("Share the BPC-157 catalog card").click();
  await expect(page.getByText("Not established in the catalog")).toBeVisible();
  await page.getByRole("button", { name: "Copy X card" }).click();
  await expect(page.getByRole("status")).toHaveText("X card copied.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("BPC-157");
  expect(copied).toContain("Not established in the catalog");
  expect(copied).toContain("https://peptidehormone.com/hormones/bpc-157");
  await page.getByRole("button", { name: "Copy alt text" }).click();
  await expect(page.getByRole("status")).toHaveText("Alt text copied.");
  const alt = await page.evaluate(() => navigator.clipboard.readText());
  expect(alt).toContain("Catalog half-life is not established.");
});

test("monograph links to the embed comparison for that molecule", async ({ page }) => {
  await page.goto("/hormones/bpc-157");
  await expect(page.getByRole("link", { name: "Open the half-life comparison" })).toHaveAttribute(
    "href",
    "/embed/half-life?a=bpc-157",
  );
  await page.getByRole("link", { name: "Open the half-life comparison" }).click();
  await expect(page.getByLabel("First molecule")).toHaveValue("bpc-157");
  await expect(page.getByLabel("Second molecule")).toHaveValue("tirzepatide");
  await expect(page.getByText("Half-life unavailable")).toBeVisible();
});

test("llms.txt names the share-card JSON and embed pair query", async ({ request }) => {
  const response = await request.get("/llms.txt");
  expect(response.ok()).toBeTruthy();
  const body = await response.text();
  expect(body).toContain("https://peptidehormone.com/data/share-cards");
  expect(body).toContain("https://peptidehormone.com/embed/half-life");
});
