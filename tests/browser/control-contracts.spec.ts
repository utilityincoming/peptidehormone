import { test, expect } from "@playwright/test";

test("catalog sort disables for an empty result and recovers after clearing", async ({page}) => {
  await page.goto("/catalog");
  const sort = page.locator(".catalog-controls button[aria-pressed]").first();
  await expect(sort).toBeEnabled();
  await page.getByRole("searchbox", {name:"Search the catalog"}).fill("no-such-molecule-2027");
  await expect(page.locator("[data-catalog-empty]")).toBeVisible();
  await expect(sort).toBeDisabled();
  await page.getByRole("button", {name:"Clear filters"}).click();
  await expect(sort).toBeEnabled();
});

test("invalid concentration cannot be copied as a calculated result", async ({page}) => {
  await page.goto("/tools");
  const copy = page.locator("#concentration").getByRole("button", {name:"Copy data"});
  await page.locator("#concentration #volume").fill("");
  await expect(copy).toBeDisabled();
  await expect(page.getByText("Enter mass, volume and target mass to calculate a sample.")).toBeVisible();
  await page.locator("#concentration #volume").fill("1");
  await expect(copy).toBeEnabled();
});

test("checkout explains a failed payment-script download", async ({page}) => {
  await page.route("https://js.stripe.com/**", route => route.abort("failed"));
  await page.goto("/research/pass");
  if (process.env.BILLING_ENABLED !== "true") {
    await expect(page.getByRole("link", {name: /Ask the agent/})).toHaveAttribute("href", "/research");
    await expect(page.locator("#checkout-form")).toHaveCount(0);
    return;
  }
  await expect(page.getByRole("alert").filter({hasText:"payment form could not load"})).toBeVisible();
  await expect(page.locator("#checkout-form")).toHaveAttribute("inert", "");
});
