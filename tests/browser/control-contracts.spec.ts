import { test, expect } from "@playwright/test";

test("catalog sort disables for an empty result and recovers after clearing", async ({page}) => {
  await page.goto("/catalog");
  const sort = page.locator(".catalog-index th button[aria-pressed]").first();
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

test("bench inputs survive a shared link without changing the tools canonical", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools#concentration");
  const bench = page.locator("#concentration");
  await bench.locator("#mass").fill("250");
  await bench.locator("select").first().selectOption("µg");
  await bench.getByRole("button", { name: "Copy shareable link" }).click();
  await expect(bench).toContainText("Link copied.");
  const link = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(link).hash).toBe("#concentration");
  await page.goto(link);
  await page.reload();
  await expect(bench.locator("#mass")).toHaveValue("250");
  await expect(bench.locator("select").first()).toHaveValue("µg");
  await expect(bench).toContainText("0.125");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com/tools");
});

test("legacy planner URLs select range positions", async ({ page }) => {
  await page.goto("/tools/cycle-planner?l=advanced");
  await expect(page.getByRole("button", { name: "Upper end" })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Midpoint" }).click();
  await expect.poll(() => new URL(page.url()).searchParams.get("l")).toBe("intermediate");
  await expect(page.locator("main")).not.toContainText(/experience level|export protocol|beginner|intermediate|advanced/i);
});

test("bench links lead to one embedded calculator and stay out of the sitemap", async ({ page, request }) => {
  for (const path of ["/", "/insights/bacteriostatic-water-the-water-that-came-back", "/insights/how-to-reconstitute-peptides"]) {
    await page.goto(path);
    const link = page.locator('main a[href="/tools#concentration"]');
    await expect(link).toBeVisible();
  }
  await page.locator('main a[href="/tools#concentration"]').click();
  await expect(page.locator("#concentration")).toBeInViewport();
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).not.toContain("/tools#");
});
