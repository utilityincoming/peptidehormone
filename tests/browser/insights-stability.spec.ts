import { test, expect } from "@playwright/test";

test("Insights search stays put while the webfonts load", async ({ page }, info) => {
  const width = info.project.name === "mobile" ? 320 : 640;
  await page.setViewportSize({ width, height: 844 });
  let release!: () => void;
  const hold = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/*.woff2", async route => { await hold; await route.continue(); });
  try {
    await page.goto("/insights", { waitUntil: "domcontentloaded" });
    const search = page.getByLabel("Search deep-dives");
    const top = () => search.evaluate(input => input.getBoundingClientRect().top);
    const before = await top();
    release();
    await page.evaluate(() => document.fonts.ready);
    await expect(search).toBeVisible();
    expect(await top()).toBeCloseTo(before, 1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  } finally {
    release();
  }
});

test("the Insights figure connects the native GLP-1 sequence to its deposited model", async ({ page }) => {
  await page.goto("/insights");
  const plate = page.locator("#glp-sequence");
  await expect(plate.locator("div[aria-hidden] > div")).toHaveText("HAEGTFTSDVSSYLEGQAAKEFIAWLVKGR");
  await expect(plate.locator("img")).toHaveCount(2);
  await expect.poll(() => plate.locator("img").evaluateAll(images =>
    images.every(image => image instanceof HTMLImageElement && image.naturalWidth > 0)
  )).toBe(true);
  await plate.getByText("Full text version").click();
  await expect(plate.locator(".figure-text-body")).toContainText("6X18");
  await expect(plate.locator(".figure-credit a[href$='/6X18']")).toBeVisible();
});
