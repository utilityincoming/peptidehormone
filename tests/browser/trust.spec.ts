import { expect, test } from "@playwright/test";

test("the status and planner explain evidence and modeled data is labeled", async ({page}) => {
  for (const path of ["/available", "/tools/cycle-planner"]) {
    await page.goto(path);
    await expect(page.getByRole("link", {name:"evidence tiers", exact:true}).first()).toHaveAttribute("href", "/methodology");
    await expect(page.locator(".site-colophon")).toContainText("© " + new Date().getUTCFullYear());
  }
  await page.goto("/tools/half-life");
  await expect(page.locator("#modeled-curve").getByText("Model", {exact:true})).toBeVisible();
});
