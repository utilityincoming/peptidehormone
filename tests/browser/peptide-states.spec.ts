import { expect, test } from "@playwright/test";

const records: Record<string, string[]> = {
  adiponectin: ["6U66"], humanin: ["1Y32", "2GD3", "7WVX"],
  "thymosin-alpha-1": ["2L9I", "2MNQ"], glutathione: ["1GRA", "1GRE"],
};

for (const [slug, feature, second, count, finding] of [
  ["maridebart-cafraglutide", "amino acid linkers", "axis-pathway", 2, "GIP receptor"],
  ["adiponectin", "109–244", "axis-pathway", 2, "hexamers"],
  ["mots-c", "12S ribosomal RNA", "axis-pathway", 2, "cycling"],
  ["humanin", "formylmethionine", "axis-pathway", 2, "cytokine receptor"],
  ["ss-31", "four fatty acid tails", "ss-31-timeline", 3, "primary endpoint"],
  ["ghk-cu", "fourth equatorial site", "ghk-cu-timeline", 3, "MMP-2"],
  ["glutathione", "Cys58", "glutathione-diagram", 3, "NADPH"],
  ["epitalon", "AEDG", "epitalon-timeline", 3, "human lifespan"],
  ["thymosin-alpha-1", "micelles", "axis-pathway", 2, "TLR9"],
  ["kpv", "11–13", "axis-pathway", 2, "PepT1"],
  ["mgf", "IGF-1Ec", "axis-pathway", 2, "isolated human E-peptide"],
  ["ara-290", "pyroglutamate", "ara-290-timeline", 3, "corneal nerve"],
  ["semax", "4–7", "axis-pathway", 2, "basal forebrain"],
  ["selank", "tuftsin", "axis-pathway", 2, "84 genes"],
  ["dsip", "tryptophan", "dsip-timeline", 4, "baseline"],
] as const) {
  const url = "/hormones/" + slug;
  const ids = records[slug] ?? [];

  test(slug + " switches diagrams or deposited structures by keyboard", async ({ page }) => {
    await page.goto(url);
    const main = page.locator("#overview figure").first();
    const secondary = page.locator("#" + second);
    const controls = main.locator(".figure-plate-inset > div > [data-figure-switcher] button");
    await expect(controls).toHaveCount(ids.length === 1 ? 0 : ids.length || 3);
    for (const [i, id] of ids.entries()) {
      if (ids.length > 1) await controls.nth(i).press("Enter");
      const trigger = main.getByRole("link", { name: /^Enlarge/ });
      await expect(trigger).toHaveAttribute("href", new RegExp("/" + id.toLowerCase() + "-"));
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: new RegExp(id) });
      const views = dialog.getByRole("group").getByRole("button");
      await expect(views).toHaveCount(3);
      const files = new Set();
      for (const choice of await views.all()) {
        await choice.press("Enter");
        await expect(choice).toHaveAttribute("aria-pressed", "true");
        const image = dialog.getByRole("img");
        await image.evaluate((img: HTMLImageElement) => img.decode());
        files.add(await image.getAttribute("src"));
      }
      expect(files.size).toBe(3);
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
    for (const panel of ids.length ? [secondary] : [main, secondary]) {
      const buttons = panel.getByRole("group").getByRole("button");
      const expected = panel === main ? 3 : count;
      await expect(buttons).toHaveCount(expected);
      const descriptions = new Set();
      for (const button of await buttons.all()) {
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        descriptions.add(await panel.locator("[aria-live]").innerText());
        expect(await panel.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      }
      expect(descriptions.size).toBe(expected);
    }
  });

  test(slug + " retains sources, views and findings without JavaScript", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
    await page.goto(url);
    const main = page.locator("#overview figure").first();
    const secondary = page.locator("#" + second);
    for (const plate of [main, secondary]) {
      await plate.locator("summary").click();
      await expect(plate.locator(".figure-credit a").first()).toBeVisible();
      await expect(plate.locator(".figure-text-body")).toContainText(plate === main ? feature : finding);
    }
    for (const id of ids) {
      await expect(main.locator('.figure-text-body a[href$="/structure/' + id + '"]')).toBeVisible();
      await expect(main.locator('.figure-text-body a[href*="/peptide-states/' + id.toLowerCase() + '-"]')).toHaveCount(3);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.close();
  });
}
