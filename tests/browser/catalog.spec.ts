import { expect, test } from "@playwright/test";

test("catalog matches evidence and action on the selected receptor", async ({ page }) => {
  await page.goto("/catalog");
  const main = page.getByRole("main");
  await main.getByRole("combobox", { name: "Receptor", exact: true }).selectOption("GIPR");
  await main.getByRole("combobox", { name: "Action", exact: true }).selectOption("antagonist");
  await main.getByRole("combobox", { name: "Receptor evidence" }).selectOption("documented");
  await expect(main.locator('a[href="/hormones/maridebart-cafraglutide"]')).toContainText("GIP receptor · Blocks");
  await expect(main.locator('a[href="/hormones/tirzepatide"]')).toHaveCount(0);
  await main.getByRole("combobox", { name: "Action", exact: true }).selectOption("unknown");
  await expect(main.getByRole("status")).toHaveText("0 molecules");
  await main.getByRole("combobox", { name: "Receptor evidence" }).selectOption("missing");
  await main.getByRole("searchbox").fill("bpc-157");
  await expect(main.locator('a[href="/hormones/bpc-157"]')).toContainText("GIP receptor · Unknown");
  await main.getByRole("button", { name: "Clear filters" }).click();
  await expect(main.getByRole("combobox", { name: "Receptor", exact: true })).toHaveValue("all");
  await expect(main.getByRole("searchbox")).toHaveValue("");
});

test("homepage lookup opens a shareable search result", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("searchbox", { name: "Find a molecule" }).fill("oxytocin");
  await page.getByRole("search", { name: "Molecule lookup" }).getByRole("button").click();
  await expect(page).toHaveURL(/search\?q=oxytocin$/);
  await expect(page.getByRole("main").locator('a[href="/hormones/oxytocin"]')).toBeVisible();
  await page.getByRole("searchbox", { name: "Search the reference" }).fill("tirzepatide");
  await expect(page.getByRole("main").locator('a[href="/hormones/tirzepatide"]')).toBeVisible();
});

test("catalog ranks identities first and restores explicit choices on reload and Back", async ({ page }) => {
  await page.goto("/catalog?q=semaglutide&ref=test#main");
  const input = page.getByRole("searchbox", { name: "Search the catalog" });
  const first = page.locator(".catalog-index tbody td:first-child a").first();
  await expect(input).toHaveValue("semaglutide");
  await expect(first).toHaveAttribute("href", "/hormones/semaglutide");
  await input.fill("tirzepatide");
  await expect(first).toHaveAttribute("href", "/hormones/tirzepatide");
  await expect(page).toHaveURL(/q=tirzepatide/);
  await page.locator(".catalog-index th button").first().click();
  await expect(first).toHaveAttribute("href", "/hormones/eloralintide");
  const receptor = page.getByRole("combobox", { name: "Receptor", exact: true });
  await receptor.selectOption("GIPR");
  await page.reload();
  await expect(input).toHaveValue("tirzepatide");
  await expect(receptor).toHaveValue("GIPR");
  await expect(page.locator(".catalog-index th[aria-sort=ascending]")).toContainText("A–Z");
  await first.click();
  await expect(page).toHaveURL(/\/hormones\//);
  await page.goBack();
  await expect(input).toHaveValue("tirzepatide");
  await expect(receptor).toHaveValue("GIPR");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/catalog\?ref=test#main$/);
  await expect(input).toBeFocused();
});

for (const width of [320, 390, 768, 1440]) {
  test(`catalog keyboard focus clears the pinned column at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/catalog");
    const frame = page.locator(".catalog-index");
    await frame.evaluate(el => el.scrollIntoView({ block: "center" }));
    await page.evaluate(() => document.fonts.ready);
    await frame.locator("th button").first().focus();
    for (const control of ["Family", "Half-life", "Molecular weight", "Amycretin", "more"]) {
      await page.keyboard.press("Tab");
      const active = page.locator(":focus");
      await expect(active).toContainText(control);
      await expect.poll(() => active.evaluate(el => {
        const rect = el.getBoundingClientRect();
        const pinned = document.querySelector(".catalog-index th")!.getBoundingClientRect();
        const frame = el.closest(".catalog-index")!.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return (el.closest("td:first-child") !== null || rect.left >= pinned.right) &&
          rect.right <= frame.right && el.contains(hit);
      })).toBe(true);
    }
  });
}

test("a receptor list opened by keyboard near the fold keeps its control in view", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalog");
  const frame = page.locator(".catalog-index");
  const more = frame.locator(".receptor-more summary").first();
  const name = frame.locator("tbody tr").filter({ has: page.locator(".receptor-more") }).first().getByRole("link");
  // Let hydration attach the focus handlers.
  await expect(async () => {
    await more.evaluate(el => { el.blur(); el.closest("details")!.open = false; });
    await name.focus();
    await page.keyboard.press("Tab");
    await expect(more.locator("..")).toHaveAttribute("open", "", { timeout: 250 });
  }).toPass();
  for (const gap of [0, 4, 8, 12, 16]) {
    await more.evaluate((el, gap) => {
      el.blur();
      el.closest("details")!.open = false;
      window.scrollBy({ top: el.getBoundingClientRect().bottom - innerHeight + gap, behavior: "instant" });
      el.closest("tr")!.querySelector("a")!.focus({ preventScroll: true });
    }, gap);
    await page.keyboard.press("Tab");
    await expect(more).toBeFocused();
    await expect(more.locator("..")).toHaveAttribute("open", "");
    await expect(more).toBeInViewport({ ratio: 1 });
  }
});

test("catalog keyboard focus is in view at once, even while the page is scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/catalog");
  const frame = page.locator(".catalog-index");
  // Hydration attaches the focus handler, which moves a hidden control into view.
  await expect(async () => {
    expect(await frame.evaluate(el => {
      const button = el.querySelector("button")!;
      button.blur();
      window.scrollTo({ top: 0, behavior: "instant" });
      button.focus();
      return button.getBoundingClientRect().bottom <= innerHeight;
    })).toBe(true);
  }).toPass();
  const visible = await frame.evaluate(el => [...el.querySelectorAll<HTMLElement>("button, tr:nth-child(-n+3) :is(a, summary)")].map(control => {
    (document.activeElement as HTMLElement).blur();
    window.scrollTo({ top: 0, behavior: "instant" });
    el.scrollIntoView({ block: "center" });
    control.focus();
    const rect = control.getBoundingClientRect();
    return control.contains(document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2));
  }));
  expect(visible.length).toBeGreaterThan(7);
  expect(visible).not.toContain(false);
});
