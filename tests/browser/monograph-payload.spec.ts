import { expect, test } from "@playwright/test";

test("the residue viewer loads on inspection and identifiers use a native disclosure", async ({page}) => {
  await page.goto("/hormones/igf-1-lr3");
  const sequence = page.locator("details").filter({ has: page.getByText("Inspect sequence and chemical features", {exact:true}) }).first();
  await expect(sequence.locator(".residue-strip button")).toHaveCount(0);
  await sequence.locator("summary").first().click();
  await expect(sequence.locator(".residue-strip button")).toHaveCount(83);
  await page.goto("/hormones/oxytocin");
  const identifiers = page.locator("details").filter({has:page.getByText("External references", {exact:true})});
  const record = identifiers.getByRole("link", {includeHidden:true}).first();
  await expect(record).toBeHidden();
  await identifiers.locator("summary").first().press("Enter");
  await expect(record).toBeVisible();
});

for (const slug of ["oxytocin", "retatrutide"]) {
  test(`${slug} ships both plates inline without scripts or stylesheets`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.route("**/*.css*", route => route.abort());
    await page.goto(`/hormones/${slug}`);
    const model = page.locator(`#${slug}-propagation`);
    const relay = page.locator(`#${slug}-relay`);
    await expect(model.locator("[data-coords]").first()).toBeVisible();
    await expect(model.locator("[data-node]")).toHaveCount(0);
    await expect(relay.locator("[data-node]").first()).toBeVisible();
    await expect(relay.locator("[data-coords]")).toHaveCount(0);
    for (const plate of [model, relay]) {
      await expect(plate.locator("picture")).toHaveCount(0);
      await plate.locator("summary").click();
      await expect(plate.locator(".figure-text-body")).toBeVisible();
    }
    await page.close();
  });
}
