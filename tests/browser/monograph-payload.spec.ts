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

test("the deposited plate reserves its final size while the selected image loads", async ({ page }, info) => {
  await page.setViewportSize({width:320,height:568});
  await page.emulateMedia({colorScheme: info.project.name === "desktop" ? "dark" : "light", reducedMotion:"reduce"});
  let release!: () => void;
  const hold = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/artwork/structures/*", async route => { await hold; await route.continue(); });
  try {
    await page.goto("/hormones/retatrutide", {waitUntil:"domcontentloaded"});
    const summary = page.getByText("View the three deposited receptor structures", {exact:true});
    await summary.click();
    const plate = page.locator('picture img[alt*="8YW3"]');
    const caption = page.getByRole("link", {name:/PDB 8YW3/}).first();
    await plate.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const bounds = () => plate.evaluate(img => ({width:img.clientWidth,height:img.clientHeight}));
    const before = await bounds();
    expect(before.height).toBeGreaterThan(0);
    const captionY = () => caption.evaluate(el => el.getBoundingClientRect().top + scrollY);
    const top = await captionY();
    release();
    await plate.evaluate(img => (img as HTMLImageElement).decode());
    expect(await bounds()).toEqual(before);
    expect(await captionY()).toBeCloseTo(top, 1);
    const theme = info.project.name === "desktop" ? "dark" : "light";
    expect(await plate.evaluate(img => (img as HTMLImageElement).currentSrc)).toMatch(new RegExp("8YW3-" + theme + "-[0-9]+\\.avif$"));
  } finally { release(); }
});

test("oxytocin keeps the same frame before and after the PDB image decodes", async ({page}) => {
  let release!: () => void;
  const hold = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/artwork/structures/7RYC-*", async route => { await hold; await route.continue(); });
  try {
    await page.goto("/hormones/oxytocin", {waitUntil:"domcontentloaded"});
    const image = page.getByRole("img", {name:/receptor-bound oxytocin fold/i});
    await image.scrollIntoViewIfNeeded();
    await page.evaluate(() => document.fonts.ready);
    const size = () => image.evaluate(el => [el.clientWidth, el.clientHeight]);
    const pending = await size();
    expect(pending[1]).toBeGreaterThan(0);
    release();
    await image.evaluate(img => (img as HTMLImageElement).decode());
    expect(await size()).toEqual(pending);
  } finally { release(); }
});
