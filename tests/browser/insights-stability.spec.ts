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
