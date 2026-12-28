import { expect, test, type Page } from "@playwright/test";
import { ATLAS, atlasPath } from "../../src/lib/atlas";
import { RECEPTOR_AFFINITIES } from "../../src/lib/receptor-affinities";
import { COMPARISON_LIMIT } from "../../src/lib/comparison-matrix";
import { MODELS } from "../../src/lib/atlas-structures";
import { FAMILY_MAPS } from "../../src/lib/family-maps";
import { HORMONES } from "../../src/lib/hormones";
import { atlasEvidence } from "../../src/lib/atlas-evidence";

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  for (const figure of await page.locator("figure").all()) {
    expect(await figure.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  }
}

for (const { id, family } of ATLAS) {
  test(`${id} switches structure views, restores focus and links the evidence`, async ({ page }) => {
    test.setTimeout(60000);
    await page.goto(atlasPath(id));
    await expect(page.locator(".figure-mark")).toHaveText(["Fig. 01", "Fig. 02"]);
    await expect(page.locator('nav[aria-label="Breadcrumb"] a').last()).toHaveAttribute("href", "/families/" + family);
    const nav = page.getByRole("navigation", { name: "Receptor atlas" });
    const directory = nav.locator("summary");
    await expect(directory).toContainText(`Browse ${ATLAS.length} receptors`);
    await expect(nav.locator("details")).toHaveJSProperty("open", false);
    await directory.press("Enter");
    await expect(nav.getByRole("link")).toHaveCount(ATLAS.length);
    await expect(nav.locator('[aria-current="page"]')).toHaveAttribute("href", atlasPath(id));
    await directory.press("Space");
    await expect(nav.locator("details")).toHaveJSProperty("open", false);
    const plate = page.locator("#receptor-structures");
    const models = MODELS[id];
    const options = plate.locator("[data-figure-switcher] button");
    const inspect = models.length === 1 && !!models[0].folder;
    const selections = inspect ? models[0].details.map(() => models[0]) : models;
    if (!models.length) {
      await expect(options).toHaveCount(3);
      await expect(plate.getByRole("img")).toBeVisible();
      const descriptions = new Set<string>();
      for (const option of await options.all()) {
        await option.press("Enter");
        await expect(option).toHaveAttribute("aria-pressed", "true");
        descriptions.add(await plate.locator("[aria-live]").innerText());
      }
      expect(descriptions.size).toBe(3);
      await fits(page);
    } else await expect(options).toHaveCount(selections.length > 1 ? selections.length : 0);
    for (const [i, m] of selections.entries()) {
      if (selections.length > 1) await options.nth(i).press("Enter");
      await expect(plate.locator("[aria-live]").first()).toContainText(m.span);
      await expect(plate.locator("[aria-live] a").first()).toHaveAttribute("href", "https://www.rcsb.org/structure/" + m.id);
      await expect(plate.getByRole("link", { name: id === "MC3R" ? "Deposit DOI" : "Primary study" })).toHaveAttribute("href", m.study);
      if (m.accessory) await expect(plate.locator("[aria-live]").first()).toContainText(m.accessory);
      if (id === "IGF1R") await expect(plate.locator("[aria-live]").first()).toContainText(m.method);
      const trigger = plate.getByRole("link", { name: /^Enlarge/ }).nth(1);
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: new RegExp(m.id) });
      await expect(dialog.getByRole("img")).toHaveAttribute("src", m.details[inspect ? i : 0].image);
      for (const button of await dialog.getByRole("group").getByRole("button").all()) {
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await dialog.getByRole("img").evaluate((img: HTMLImageElement) => img.decode());
      }
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await fits(page);
    }
    const flow = page.locator("#signal-pathway");
    const paths = await flow.locator("[data-figure-switcher] button").all();
    const readings = new Set();
    for (const choice of paths) {
      await choice.press("Enter");
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      for (const href of await flow.locator('a[href^="/hormones/"]').evaluateAll(links => links.map(a => a.getAttribute("href")))) {
        expect(HORMONES.some(h => "/hormones/" + h.slug === href), href ?? id).toBe(true);
      }
      readings.add(await flow.locator("[aria-live]").innerText());
    }
    expect(readings.size).toEqual(paths.length);
    expect(paths.length).toBeGreaterThan(1);
    if (id === "GHR" || id === "GHSR") {
      for (const other of ["GHRHR", "GHSR", "GHR", "IGF1R"] as const) {
        if (other !== id) await expect(page.locator(`#signaling a[href="${atlasPath(other)}"]`)).toBeVisible();
      }
    }
    const groups = page.locator("[data-atlas-comparison]");
    if (id.startsWith("SSTR")) {
      await expect(groups.getByRole("button")).toHaveCount(5);
      await expect(groups.getByRole("button", { name: /SSTR4/ })).toContainText("IC50 >100 nM");
    }
    if (id === "MC3R" || id === "AMY2" || id === "AMY") await expect(groups.getByRole("button")).toHaveCount(5);
    if (id === "MC2R") await expect(groups).toHaveCount(2);
    if (id === "NPY2R" || id === "AVPR1B") await expect(groups.getByRole("button")).toHaveCount(4);
    for (const group of await groups.all()) {
      await expect(group.locator('button[aria-pressed=true] strong')).toHaveText(id === "INSR_A" ? "IR-A" : id === "HN_COMPLEX" ? "Humanin" : id);
      const texts = new Set<string>();
      const buttons = await group.getByRole("button").all();
      for (const button of buttons) {
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        texts.add(await group.locator("[aria-live]").innerText());
      }
      expect(texts.size).toBe(buttons.length);
      await expect(group.locator('nav a')).toHaveCount(buttons.length - 1);
    }
    if (id === "CDH13" || id === "VSIG4" || id === "IL22RA2") {
      await expect(page.locator("#ligands .action-label")).toHaveText("Binding only");
      await expect(plate).toContainText(id === "IL22RA2" ? "IL-22" : "Isolated domain");
    }
    if (id === "IRR" || id === "HN_COMPLEX") await expect(plate).toContainText("Proposed complex");
    if (id === "CDH13") await expect(plate).toContainText("20 conformers");
    const profiles = HORMONES.filter(h => atlasEvidence(h, id));
    const expected = profiles.map(h => "/hormones/" + h.slug);
    const comparisonLinks = await page.locator('#ligands a[href^="/tools/compare?ids="]').evaluateAll(links =>
      links.map(a => (a as HTMLAnchorElement).href));
    const comparisonGroups = comparisonLinks.map(href => {
      const url = new URL(href);
      expect(url.hash).toBe("#receptor-" + id.toLowerCase());
      return url.searchParams.get("ids")!.split(",");
    });
    for (const group of comparisonGroups) {
      expect(group.length).toBeGreaterThan(1);
      expect(group.length).toBeLessThanOrEqual(COMPARISON_LIMIT);
      expect(new Set(group).size).toBe(group.length);
    }
    expect([...new Set(comparisonGroups.flat())]).toEqual(profiles.length > 1 ? profiles.map(h => h.slug) : []);
    for (const [i, h] of profiles.entries()) {
      const row = page.locator("#ligands li").nth(i);
      await expect(row).toHaveAttribute("id", `ligand-${h.slug}`);
      const measurement = RECEPTOR_AFFINITIES[h.slug]?.[id];
      const source = atlasEvidence(h, id)!;
      await expect(row.locator(":scope > a")).toHaveAttribute("href", source.url);
      if (measurement) {
        await expect(row.locator("summary strong")).toHaveText(measurement.value);
        await expect(row.locator("details p")).toHaveText(measurement.assay);
        await expect(row.locator(`a[href="${measurement.url}"]`)).toHaveCount(1);
      } else {
        await expect(row.locator("details")).toHaveCount(0);
        await expect(row).toContainText(id === "AMY" ? "Affinity depends on the subtype" :
          ("negativeAssayNote" in source && source.negativeAssayNote) || "No verified measurement");
      }
    }
    await expect(page.locator('#ligands li > a[href^="https://"]')).toHaveCount(expected.length);
    const shortcuts = page.locator('#ligands li a[href^="/hormones/"][href*="#receptor-"]');
    expect(await shortcuts.evaluateAll(as => as.map(a => a.getAttribute("href"))))
      .toEqual(expected.map(path => path + "#receptor-" + id.toLowerCase()));
    await expect(shortcuts.first()).toBeHidden();
    const links = page.locator('#ligands a[href^="/hormones/"]:not([href*="#"])');
    expect(await links.evaluateAll(as => as.map(a => a.getAttribute("href")))).toEqual(expected);
    await links.first().click();
    await expect(page.locator(`.profile-actions a[href="${atlasPath(id)}#ligand-${profiles[0].slug}"]`)).toBeVisible();
  });
}

for (const [slug, map] of Object.entries(FAMILY_MAPS)) {
  test(`${slug} connects each map state to a profile and preserves the catalog`, async ({ page }) => {
    await page.goto("/families/" + slug);
    await expect(page.locator(".figure-mark")).toHaveText(["Fig. 01", "Fig. 02", "Fig. 03"]);
    const plate = page.locator("#family-map");
    const buttons = plate.getByRole("group").getByRole("button");
    await expect(buttons).toHaveCount(map.views.length);
    for (const [i, [label, target, text]] of map.views.entries()) {
      const button = buttons.nth(i);
      await expect(button).toHaveText(label);
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(plate.locator("[aria-live]")).toContainText(text);
      const diagram = plate.locator('svg[viewBox="0 0 360 218"]');
      await expect(diagram).toBeVisible();
      const clipped = await diagram.evaluate(el => Array.from(el.querySelectorAll("text")).filter(t => {
        const r = t.getBoundingClientRect(), b = el.getBoundingClientRect();
        return r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1;
      }).map(t => t.textContent));
      expect(clipped, label).toEqual([]);
      await expect(plate.locator("[aria-live] a")).toHaveAttribute("href", "/hormones/" + target);
      await fits(page);
    }
    for (const id of map.receptors) await expect(page.locator(`main a[href="${atlasPath(id)}"]`)).toBeVisible();
    const models = page.locator("#family-structures");
    for (const choice of await models.locator("[data-figure-switcher] button").all()) {
      await choice.press("Enter");
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      await models.locator("picture img").evaluate((img: HTMLImageElement) => img.decode());
    }
    await expect(page.locator("#family-glance .glance-table")).toBeVisible();
  });
}

test.describe("text alternatives", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  for (const path of [...ATLAS.map(a => atlasPath(a.id)), ...Object.keys(FAMILY_MAPS).map(s => "/families/" + s)]) {
    test(`${path} keeps all views and citations without scripts`, async ({ page }) => {
      await page.goto(path);
      for (const figure of await page.locator("figure").all()) {
        await figure.locator("summary").first().click();
        await expect(figure.locator(".figure-text-body")).toBeVisible();
        await expect(figure.locator(".figure-credit")).toBeVisible();
      }
      const receptor = ATLAS.find(a => atlasPath(a.id) === path);
      if (receptor) {
        for (const { id, details } of MODELS[receptor.id]) {
          await expect(page.locator(`#receptor-structures .figure-text-body a[href*="/${id.toLowerCase()}-"]`)).toHaveCount(details.length + 1);
        }
      } else {
        const map = Object.entries(FAMILY_MAPS).find(([slug]) => path.endsWith(slug))![1];
        await expect(page.locator("#family-map .figure-text-body li")).toHaveCount(map.views.length);
      }
      await fits(page);
    });
  }
});

test("family tables adapt to the reading column and keep sort controls usable", async ({ page }) => {
  test.setTimeout(90000);
  const widths = page.viewportSize()!.width >= 768 ? [1440, 1024] : [320, 768];
  for (const slug of Object.keys(FAMILY_MAPS)) {
    await page.goto("/families/" + slug);
    const table = page.locator("#family-glance");
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      const frame = table.locator(".figure-plate-inset");
      expect(await frame.evaluate(el => el.scrollWidth - el.clientWidth), `${slug} at ${width}px`).toBeLessThanOrEqual(1);
      await table.locator("th button").last().press("Enter");
      await expect(table.locator('th[aria-sort="ascending"] button')).toHaveText(/Half-life/i);
    }
  }
});

for (const scripts of [true, false]) {
  test.describe(`Monograph evidence with scripts ${scripts ? "on" : "off"}`, () => {
    test.use({ javaScriptEnabled: scripts, reducedMotion: "reduce" });

    test("land on the selected ligand and return to the receptor overview", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      for (const [slug, receptor] of [["tirzepatide", "glp1r"], ["thymosin-beta-4", "il22ra2"]]) {
        await page.goto("/hormones/" + slug);
        const path = `/receptors/${receptor}`;
        await page.locator(`.profile-actions a[href="${path}#ligand-${slug}"]`).press("Enter");
        const row = page.locator("#ligands li:target");
        await expect(row).toHaveAttribute("id", "ligand-" + slug);
        await expect(row).toBeFocused();
        await expect(row.locator(`a[href="/hormones/${slug}"]`)).toBeInViewport();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + path);
        if (receptor === "il22ra2") {
          await expect(row.getByText("Binding alone cannot establish receptor activation.")).toBeVisible();
          await row.locator("summary").press("Enter");
          await expect(row.getByText(/not interchangeable/)).toBeVisible();
        }
        await fits(page);
        const profile = "/hormones/" + slug;
        const shortcut = row.locator(`a[href="${profile}#receptor-${receptor}"]`);
        await expect(shortcut).toBeVisible();
        await shortcut.press("Enter");
        const origin = page.locator(`.profile-actions a#receptor-${receptor}:target`);
        await expect(origin).toBeFocused();
        await expect(origin).toBeInViewport();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com" + profile);
        await fits(page);
        await origin.press("Enter");
        await expect(row).toBeFocused();
        await row.locator('a[href="#main"]').press("Enter");
        await expect(page.locator("main h1")).toBeInViewport();
      }
    });
  });
}

test.describe("Server-rendered receptor atlas", () => {
  test.use({ javaScriptEnabled: false });

  test("the compact atlas directory keeps every destination usable without scripts", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/receptors/il22ra2");
    const nav = page.getByRole("navigation", { name: "Receptor atlas" });
    const summary = nav.locator("summary");
    await expect(summary).toContainText("IL22RA2");
    expect(await nav.evaluate(el => el.getBoundingClientRect().height)).toBeLessThanOrEqual(64);
    await expect(nav.locator("a")).toHaveCount(ATLAS.length);
    await summary.press("Enter");
    await page.keyboard.press("Tab");
    await expect(nav.getByRole("link").first()).toBeFocused();
    const targets = await nav.getByRole("link").evaluateAll(links => links.map(a => ({
      path: a.getAttribute("href"), height: a.clientHeight, fits: a.scrollWidth <= a.clientWidth + 1,
    })));
    expect(targets.map(t => t.path)).toEqual(ATLAS.map(r => atlasPath(r.id)));
    expect(targets.every(t => t.height >= 44 && t.fits)).toBe(true);
    await fits(page);
    await nav.getByRole("link", { name: "SSTR5", exact: true }).press("Enter");
    await expect(page).toHaveURL(/\/receptors\/sstr5$/);
    await expect(summary).toContainText("SSTR5");
  });

  test("assays and preselected comparisons work without JavaScript", async ({ page }) => {
    await page.goto("/receptors/glp1r");
    const assay = page.locator("#ligands details").filter({ hasText: "IC50 0.38 nM" });
    await assay.locator("summary").press("Enter");
    await expect(assay.locator("p")).toBeVisible();
    await fits(page);
    const links = page.locator('#ligands a[href^="/tools/compare?ids="]');
    await expect(links).toHaveCount(2);
    await links.last().click();
    await expect(page.locator("#receptor-glp1r:target")).toBeInViewport();
    await expect(page.locator("#selection-count")).toHaveText("3 of 8 selected");
    await expect(page.locator('.matrix-values a[href="/receptors/glp1r"]')).toHaveCount(1);
  });

  test("receptor shortcuts precede the mobile figure and work by keyboard", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    for (const slug of ["glp1r", "il22ra2"]) {
      await page.goto("/receptors/" + slug);
      const nav = page.getByRole("navigation", { name: "On this page" });
      const links = nav.getByRole("link");
      await expect(links).toHaveCount(3);
      await page.evaluate(() => document.fonts.ready);
      const bottom = await nav.evaluate(el => el.getBoundingClientRect().bottom);
      expect(bottom).toBeLessThanOrEqual(568);
      expect(bottom).toBeLessThanOrEqual(await page.locator("main figure").first().evaluate(el => el.getBoundingClientRect().top));
      expect(await links.evaluateAll(items => items.every(a => a.getBoundingClientRect().height >= 44))).toBe(true);
      await fits(page);
      await links.first().focus();
      await page.keyboard.press("Tab");
      await expect(links.nth(1)).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.locator("#ligands:target")).toBeInViewport();
      await links.first().press("Enter");
      await expect(page.locator("#signaling:target")).toBeInViewport();
    }
  });

  test("atlas links follow the evidence without JavaScript", async ({ page }) => {
    for (const slug of ["tirzepatide", "eloralintide", "adiponectin", "thymosin-beta-4", "bpc-157"]) {
      const h = HORMONES.find(item => item.slug === slug)!;
      await page.goto("/hormones/" + slug);
      const links = page.locator('.profile-actions a[href^="/receptors/"]');
      const expected = ATLAS.filter(a => atlasEvidence(h, a.id)).map(a => `${atlasPath(a.id)}#ligand-${slug}`);
      expect(await links.evaluateAll(items => items.map(a => a.getAttribute("href")).sort())).toEqual(expected.sort());
    }
    await page.goto("/compare/semaglutide-vs-tirzepatide");
    const links = page.locator(".matrix-values th a");
    await expect(links).toHaveCount(2);
    await page.getByRole("link", { name: "Receptor atlas for GIP receptor", exact: true }).click();
    await expect(page).toHaveURL(/\/receptors\/gipr$/);

    await page.goto("/compare/amylin-vs-eloralintide");
    await expect(page.locator('.matrix-values th a[href="/receptors/amy"]')).toHaveCount(1);
    await expect(page.locator('.matrix-values th a[href="/receptors/glp1r"]')).toHaveCount(0);
  });
});

test("matrix links and evidence controls work independently", async ({ page }) => {
  await page.goto("/tools/compare?ids=amylin,pramlintide");
  const row = page.getByRole("row", { name: /^Amylin receptors/ });
  const toggle = row.getByRole("button");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  const link = row.getByRole("rowheader").getByRole("link");
  await expect(link).toBeFocused();
  await expect(link).toHaveAttribute("href", "/receptors/amy");
  await page.getByLabel("Show differing rows only").check();
  await expect(row).toHaveCount(0);
  await expect(page.locator('.matrix-values a[href="/receptors/amy1"]')).toHaveCount(1);
});

test("atlas comparison retains the receptor through sharing and keyboard return", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/receptors/sstr5");
  await page.locator('#ligands a[href^="/tools/compare?"]').press("Enter");
  const target = page.locator("th#receptor-sstr5:target");
  await expect(target).toBeInViewport();
  await expect(target).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(target.getByRole("button")).toBeFocused();
  await page.getByRole("button", { name: "Copy shareable link" }).click();
  await expect(page.getByText("Link copied.", { exact: true })).toBeVisible();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(shared).hash).toBe("#receptor-sstr5");
  expect(page.url()).toBe(shared);
  const recipient = await context.newPage();
  await recipient.goto(shared);
  const sharedRow = recipient.locator("th#receptor-sstr5:target");
  await expect(sharedRow).toBeInViewport();
  await sharedRow.getByRole("link", { name: /Back to Receptor atlas/ }).press("Enter");
  await expect(recipient).toHaveURL(/\/receptors\/sstr5$/);
});

test("a filtered receptor retains its fragment without overriding the filter", async ({ page }) => {
  await page.goto("/tools/compare?ids=amylin,pramlintide#receptor-amy");
  const filter = page.getByLabel("Show differing rows only");
  await filter.check();
  await expect(page.locator("#receptor-amy")).toContainText("differences filter hides");
  await expect(page.locator("th#receptor-amy")).toHaveCount(0);
  await filter.uncheck();
  await expect(page.locator("th#receptor-amy[data-origin]")).toBeVisible();
});
