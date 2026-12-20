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

test("oxytocin keeps the same frame before and after the propagation raster decodes", async ({page}) => {
  let release!: () => void;
  const hold = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/artwork/structures/oxytocin-propagation-*", async route => { await hold; await route.continue(); });
  try {
    await page.goto("/hormones/oxytocin", {waitUntil:"domcontentloaded"});
    const image = page.locator("#oxytocin-propagation picture img");
    await image.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const size = () => image.evaluate(el => [el.clientWidth, el.clientHeight]);
    const pending = await size();
    expect(pending[1]).toBeGreaterThan(0);
    release();
    await image.evaluate(img => (img as HTMLImageElement).decode());
    expect(await size()).toEqual(pending);
    expect(await image.evaluate(el => (el as HTMLImageElement).currentSrc)).toMatch(/oxytocin-propagation-light-(480|960|1920)\.avif$/);
  } finally { release(); }
});
