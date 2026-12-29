import { test, expect } from "@playwright/test";

test("the Chain keeps the home link clear of navigation and search", async ({ page }) => {
  await page.goto("/");
  const header = page.locator(".site-masthead");
  const home = header.getByRole("link", { name: "Peptide Hormone", exact: true });
  const mark = home.locator("svg.chain-mark");
  await expect(mark).toHaveAttribute("aria-hidden", "true");
  await expect(mark.locator("circle")).toHaveCount(4);
  await expect(page.locator(".site-colophon .chain-mark")).toHaveCSS("width", "24px");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  for (const width of [320, 359, 360, 390, 640, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    if (width < 360) {
      await expect(mark).toBeHidden();
      await expect(home).toBeVisible();
    } else {
      await expect(mark).toBeVisible();
      await expect(mark).toHaveCSS("width", width < 1024 ? "22px" : "28px");
    }
    const next = header.locator(width < 1024 ? ".masthead-search" : "#primary-nav");
    await expect.poll(async () => {
      const [a, b] = await Promise.all([home.boundingBox(), next.boundingBox()]);
      return !!a && !!b && a.x + a.width <= b.x + 1;
    }).toBe(true);
  }
  await page.emulateMedia({ colorScheme: "light" });
  const light = await mark.evaluate(el => getComputedStyle(el).color);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(mark).not.toHaveCSS("color", light);
});

test("the editorial signature stays text-only", async ({ page }) => {
  await page.goto("/why-peptides");
  await expect(page.locator(".manifesto-signature")).toHaveText("Peptide Hormone");
  await expect(page.locator(".manifesto-signature svg")).toHaveCount(0);
  await expect(page.locator(".brand-lockup .chain-mark")).toHaveCount(2);
});

test("shared social cards are wide PNGs", async ({ request }) => {
  for (const path of ["/opengraph-image", "/hormones/insulin/opengraph-image", "/families/incretins-metabolic/opengraph-image", "/insights/the-triple-agonist/opengraph-image"]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
    const png = await response.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});
