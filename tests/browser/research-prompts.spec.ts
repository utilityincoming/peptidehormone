import { expect, test } from "@playwright/test";

test("research prompts draft a question and link the catalog record", async ({ page }) => {
  let sent = false;
  await page.route("**/api/pass", (route) => route.fulfill({
    json: { enabled: true, token: "fixture", remaining: 5, limit: 5, pass: false, checkoutUrl: null },
  }));
  await page.route("**/api/chat", (route) => {
    sent = true;
    return route.abort();
  });
  await page.goto("/research");
  await page.getByRole("button", { name: "What plasma half-life does the Pitocin label give for oxytocin?" }).click();
  await expect(page.getByLabel("Research question")).toHaveValue(/Pitocin label give for oxytocin/);
  expect(sent).toBe(false);
  await expect(page.getByRole("link", { name: "Oxytocin monograph" }).first()).toHaveAttribute("href", "/hormones/oxytocin");
});
