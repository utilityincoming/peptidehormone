import { expect, test, type Locator } from "@playwright/test";

async function exercise(plate: Locator, label: string, count: number) {
  const options = plate.getByRole("group", { name: label }).getByRole("button");
  await expect(options).toHaveCount(count);
  const explanations = new Set<string>();
  for (const button of await options.all()) {
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const text = await plate.locator("[aria-live]").innerText();
    explanations.add(text);
    await expect(plate.locator(".figure-text-body")).toContainText(text);
    expect(await plate.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  }
  expect(explanations.size).toBe(count);
}

for (const [slug, routes, term] of [
  ["tesamorelin", 3, "trans-3-hexenoyl"],
  ["sermorelin", 3, "Arg29"],
  ["cjc-1295", 3, "Lys30"],
  ["ipamorelin", 2, "D-2-naphthylalanine"],
  ["igf-1-lr3", 2, "position 16"],
  ["aod-9604", 2, "177–191"],
  ["leuprolide", 4, "21 models"],
  ["goserelin", 4, "aza-glycine"],
  ["cetrorelix", 4, "D-citrulline"],
  ["thymosin-beta-4", 2, "isolated, acetylated TB-500"],
  ["tb-500", 2, "Ac-LKKTETQ"],
  ["bpc-157", 0, "No receptor has been established"],
] as const) {
  const url = "/hormones/" + slug;
  const records = slug === "leuprolide" ? [["Leuprolide", "1YY2"]]
    : slug === "thymosin-beta-4" ? [["Yeast", "4PL7"], ["Rabbit", "4PL8"]] : [];
  const selector = "#" + slug + (records.length ? "-structure" : "-map");
  const timeline = slug === "aod-9604" ? 3 : slug === "bpc-157" ? 4 : 0;

  test(slug + " exposes all figures and evidence by keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 680 });
    await page.goto(url);
    const main = page.locator(selector);
    await expect(main.locator(".figure-mark")).toHaveText("Fig. 01");
    if (!records.length) await exercise(main, "Highlight sequence features", 3);
    for (const [label, id] of records) {
      if (records.length > 1) await main.getByRole("button", { name: label }).press("Enter");
      const trigger = main.getByRole("link", { name: "Enlarge " + label });
      await trigger.press("Enter");
      const dialog = main.getByRole("dialog", { name: new RegExp(id) });
      const views = id === "1YY2" ? ["Model", "Side", "Ensemble"] : ["Complex", "Site", "Peptide"];
      for (const view of views) {
        const button = dialog.getByRole("button", { name: view, exact: true });
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        const file = view === "Model" ? "monomer" : view.toLowerCase();
        await expect(dialog.getByRole("img")).toHaveAttribute("src", "/artwork/analogs/" + id.toLowerCase() + "-" + file + "-1440.webp");
        await dialog.getByRole("img").evaluate((img: HTMLImageElement) => img.decode());
      }
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
    if (routes) await exercise(page.locator("#axis-pathway"), "Pathway views", routes);
    else await expect(page.locator("#axis-pathway")).toHaveCount(0);
    if (timeline) {
      const study = page.locator("#" + slug + "-timeline");
      const buttons = study.getByRole("group", { name: "Study timeline" }).getByRole("button");
      await expect(buttons).toHaveCount(timeline);
      for (const button of await buttons.all()) {
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(study.locator("[aria-live] a")).toHaveAttribute("href", /^https:/);
      }
      await expect(study.locator("[aria-live]")).toContainText(slug === "bpc-157" ? "Results were pending" : "502");
    }
  });

  test(slug + " retains explanations and source links without scripting", async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(url);
    const main = page.locator(selector);
    await main.locator("summary").click();
    await expect(main.locator(".figure-text-body")).toContainText(term);
    await expect(main.locator(".figure-credit a").first()).toBeVisible();
    if (!records.length) await expect(main.locator(".figure-text-body li")).toHaveCount(3);
    for (const [, id] of records) {
      const text = main.locator(".figure-text-body");
      await expect(text.getByRole("link", { name: "PDB " + id })).toHaveAttribute("href", "https://www.rcsb.org/structure/" + id);
      await expect(text.locator('a[href^="/artwork/analogs/' + id.toLowerCase() + '-"]')).toHaveCount(3);
    }
    if (routes) {
      const panel = page.locator("#axis-pathway");
      await panel.locator("summary").click();
      await expect(panel.locator(".figure-text-body p")).toHaveCount(routes);
      await expect(panel.locator(".figure-credit a").first()).toBeVisible();
    }
    if (timeline) {
      const panel = page.locator("#" + slug + "-timeline");
      await panel.locator("summary").click();
      await expect(panel.locator(".figure-text-body li a")).toHaveCount(timeline);
    }
    await page.close();
  });
}
