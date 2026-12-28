import { expect, test, type Locator } from "@playwright/test";

async function fitsHorizontally(control: Locator, width: number) {
  const bounds = await control.boundingBox();
  expect(bounds).toBeTruthy();
  expect(bounds!.x).toBeGreaterThanOrEqual(-1);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
}

for (const width of [320, 768, 1280, 1920]) {
  test.describe(`active controls at ${width}px`, () => {
    test.use({
      viewport: { width, height: width === 320 ? 568 : 900 },
      reducedMotion: "reduce",
    });

    test("search switches from an empty filter to keyboard results", async ({
      page,
    }, info) => {
      await page.goto("/catalog");
      const trigger = page.getByRole("button", {
        name: "Search the reference",
      });
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog");
      const input = dialog.getByRole("searchbox");
      await expect(input).toBeFocused();
      await input.fill("tirzepatide");
      await dialog
        .getByRole("button", { name: "Families", exact: true })
        .press("Space");
      const alternative = dialog
        .getByRole("group", { name: "Filters with matches" })
        .getByRole("button", { name: /^Articles/ });
      await fitsHorizontally(alternative, width);
      await alternative.press("Enter");
      await expect(
        dialog.getByRole("button", { name: "Articles", exact: true }),
      ).toHaveAttribute("aria-pressed", "true");
      await expect(input).toBeFocused();
      await page.keyboard.press("ArrowDown");
      const second = dialog.locator("li").nth(1);
      await expect(second.locator("button")).toHaveClass(/border-accent/);
      await expect(second).toBeInViewport();
      await fitsHorizontally(dialog, width);
      await page.screenshot({ path: info.outputPath("search.png") });
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    });

    test("footer keeps the family hub and two balanced link groups", async ({ page }) => {
      await page.goto("/catalog");
      await expect(page.locator('#primary-nav a[href="/families"]')).toHaveCount(0);
      const footer = page.getByRole("navigation", { name: "Footer" });
      await fitsHorizontally(footer, width);
      await expect(footer.locator("ul")).toHaveCount(2);
      for (const group of await footer.locator("ul").all()) {
        await expect(group.getByRole("link")).toHaveCount(3);
      }
      await expect(footer.locator('a[href="/families"]')).toBeVisible();
      await expect(footer.locator('a[href^="/families/"]')).toHaveCount(3);
      await expect(footer.locator("ul").last().getByRole("link")).toHaveText(["Catalog", "Insights", "Tools"]);
      await expect(page.locator('footer a[href="/research"]')).toHaveCount(1);
    });

    test("navigation exposes the current page and a keyboard exit", async ({
      page,
    }, info) => {
      await page.goto("/catalog");
      if (width < 1024) {
        const trigger = page.getByRole("button", { name: "Open menu" });
        await page.locator("[data-search-trigger]").focus();
        await page.keyboard.press("Tab");
        await expect(trigger).toBeFocused();
        await page.keyboard.press("Enter");
        const dialog = page.getByRole("dialog", { name: "Site menu" });
        await expect(dialog.locator('a[href="/families"]')).toHaveCount(0);
        const close = dialog.getByRole("button", { name: "Close menu" });
        await expect(close).toBeFocused();
        await close.press("Shift+Tab");
        await expect(dialog.getByRole("link").last()).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(close).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(dialog.locator('[aria-current="page"]')).toBeFocused();
        await fitsHorizontally(dialog, width);
        await page.screenshot({ path: info.outputPath("navigation.png") });
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
        await trigger.press("Enter");
        await expect(dialog).toBeVisible();
        await page.setViewportSize({ width: 1280, height: 900 });
        await expect(dialog).toHaveCount(0);
        await expect(
          page
            .getByRole("navigation", { name: "Site", exact: true })
            .getByRole("link", { name: "Catalog" }),
        ).toBeFocused();
      } else {
        const nav = page.getByRole("navigation", { name: "Site", exact: true });
        await nav.getByRole("link", { name: "Catalog" }).focus();
        await expect(nav.locator('[aria-current="page"]')).toBeFocused();
        await page.keyboard.press("Tab");
        await expect(nav.getByRole("link", { name: "Insights", exact: true })).toBeFocused();
        await fitsHorizontally(nav, width);
        await page.screenshot({ path: info.outputPath("navigation.png") });
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(/\/insights$/);
      }
    });

    test("catalog facets accept keyboard selections and restore focus on reset", async ({
      page,
    }, info) => {
      await page.goto("/catalog");
      const receptor = page.getByRole("combobox", {
        name: "Receptor",
        exact: true,
      });
      await receptor.press("Alt+ArrowDown");
      await page.keyboard.press("Home");
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
      await expect(receptor).not.toHaveValue("all");
      await fitsHorizontally(receptor, width);
      const longName = "Amylin receptors (calcitonin receptor–RAMP complexes)";
      await receptor.selectOption({ label: longName });
      const selection = page.locator(".catalog-facet-selection");
      await expect(selection).toHaveText(longName);
      await fitsHorizontally(selection, width);
      expect(await selection.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      const clear = page.getByRole("button", { name: "Clear filters" });
      await receptor.scrollIntoViewIfNeeded();
      await page.screenshot({ path: info.outputPath("filters.png") });
      await clear.press("Enter");
      await expect(receptor).toHaveValue("all");
      await expect(
        page.getByRole("searchbox", { name: "Search the catalog" }),
      ).toBeFocused();
    });

    test("difference matrix scrolls between edges with its row labels pinned, or stacks below 40rem", async ({
      page,
    }, info) => {
      await page.goto(
        "/tools/compare?ids=oxytocin,amylin,ss-31,bpc-157,semaglutide,tirzepatide,retatrutide,tb-500",
      );
      const toggle = page.getByRole("checkbox", {
        name: "Show differing rows only",
      });
      await toggle.press("Space");
      await expect(toggle).toBeChecked();
      const receptors = page.getByRole("region", {
        name: "Receptor comparison",
      });
      const receptor = receptors.getByRole("button").first();
      await receptor.press("Enter");
      await expect(receptor).toHaveAttribute("aria-expanded", "true");
      await expect(
        receptors.locator(".target-evidence dl").first(),
      ).toBeVisible();
      await receptor.scrollIntoViewIfNeeded();
      await page.screenshot({ path: info.outputPath("receptor-open.png") });
      await receptor.press("Space");
      await expect(receptor).toHaveAttribute("aria-expanded", "false");
      const matrix = page.getByRole("region", {
        name: "Molecule comparison fields",
      });
      await fitsHorizontally(matrix, width);
      const first = matrix.locator("tbody th").first();
      if (width <= 640) {
        // Below 40rem the field table stacks: each row label spans the card
        // and the molecules sit beneath it, so nothing scrolls sideways.
        expect(
          await matrix.evaluate((e) => e.scrollWidth - e.clientWidth),
        ).toBeLessThanOrEqual(1);
        const label = (await first.boundingBox())!;
        const box = (await matrix.boundingBox())!;
        expect(label.width).toBeGreaterThan(box.width * 0.8);
        // Start the header walk from the region, as the scrolling branch does.
        await matrix.focus();
      } else {
        const start = (await first.boundingBox())!.x;
        await matrix.press("ArrowRight");
        expect(await matrix.evaluate((e) => e.scrollLeft)).toBeGreaterThan(0);
        await matrix.press("End");
        expect(
          await matrix.evaluate(
            (e) => e.scrollWidth - e.clientWidth - e.scrollLeft,
          ),
        ).toBeLessThanOrEqual(1);
        expect(
          Math.abs((await first.boundingBox())!.x - start),
        ).toBeLessThanOrEqual(1);
        await matrix.press("ArrowLeft");
        await matrix.press("Home");
        expect(await matrix.evaluate((e) => e.scrollLeft)).toBe(0);
      }
      // Check all 16 keyboard targets at their actual tab stops. Removal
      // buttons now precede the picker, while profile links stay in the table.
      const links = matrix.locator("thead a");
      const removals = page.getByRole("button", { name: /^Remove / });
      await expect(links).toHaveCount(8);
      await expect(removals).toHaveCount(8);
      for (const controls of [links, removals]) {
        if (controls === removals) await page.locator("main nav.crumbs a").focus();
        for (const control of await controls.all()) {
          await page.keyboard.press("Tab");
          await expect(control).toBeFocused();
          await expect
            .poll(() =>
              control.evaluate((el) => {
                const box = el.getBoundingClientRect();
                const hit = document.elementFromPoint(
                  box.x + box.width / 2,
                  box.y + box.height / 2,
                );
                return el.contains(hit);
              }),
            )
            .toBe(true);
        }
      }
      await page.screenshot({ path: info.outputPath("matrix.png") });
    });
  });
}
