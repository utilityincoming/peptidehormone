import { test, expect } from "@playwright/test";

test("a contextual link drafts an editable question without using quota", async ({page}) => {
  let sent = false;
  await page.route("**/api/chat", route => { sent = true; return route.abort(); });
  await page.goto("/hormones/oxytocin");
  await page.getByRole("link",{name:/Ask the Research agent about Oxytocin/i}).click();
  await expect(page.getByLabel("Research question")).toHaveValue(/oxytocin/i);
  expect(sent).toBe(false);
});
