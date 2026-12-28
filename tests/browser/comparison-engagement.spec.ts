import { expect, test, type Page } from "@playwright/test";

// Read the real SDK queue. No browser test sends pageviews or custom events.
test.beforeEach(async ({ page }) => {
  await page.route("**/insights/script*.js*", route => route.abort());
});

async function events(page: Page) {
  return page.evaluate(() => {
    type Payload = { type: string; url: string };
    let sanitize = (event: Payload) => event;
    const records = [];
    for (const [kind, value] of window.vaq ?? []) {
      if (kind === "beforeSend") sanitize = value as typeof sanitize;
      if (kind !== "event") continue;
      const event = value as { name: string };
      if (/^(analog_comparison_|comparison_)/.test(event.name)) {
        records.push({ ...event, url: sanitize({ type: kind, url: location.href }).url });
      }
    }
    return records;
  });
}

test("preselection and restored filters are passive, edits keep the original comparison counts", async ({ page, baseURL }) => {
  const url = new URL("/tools/compare", baseURL).href;
  const entry = "preselected";
  const open = { name: "comparison_tool_opened", data: { entry }, url };
  await page.goto("/tools/compare?ids=semaglutide,tirzepatide&diff=1&q=private&utm_source=atlas#comparison-fields");
  await expect.poll(() => events(page)).toEqual([open]);
  const view = await page.evaluate(() => {
    const hook = window.vaq?.find(([kind]) => kind === "beforeSend")?.[1] as (e: { type: string; url: string }) => { url: string };
    return hook({ type: "pageview", url: location.href }).url;
  });
  expect(view).toBe(url + "?utm_source=atlas");
  const filter = page.getByLabel("Show differing rows only");
  await expect(filter).toBeChecked();
  await filter.uncheck();
  await filter.check();
  await page.getByRole("button", { name: "Remove Tirzepatide" }).click();
  await page.getByLabel("Add molecule").selectOption("retatrutide");
  await page.getByLabel("Add molecule").selectOption("oxytocin");
  expect(await events(page)).toEqual([
    open,
    { name: "comparison_action", data: { entry, action: "differences", first: true }, url },
    { name: "comparison_action", data: { entry, action: "selection", first: false }, url },
    { name: "analog_comparison_changed", url },
    { name: "analog_comparison_changed", url },
  ]);
});

test("default comparisons count section, evidence and successful copy actions once", async ({ page, baseURL }) => {
  const entry = "default";
  const url = new URL("/tools/compare", baseURL).href;
  const open = { name: "comparison_tool_opened", data: { entry }, url };
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (text: string) => {
        if (!document.body.dataset.allow) throw new Error("denied");
        document.body.dataset.copied = text;
      },
    } });
  });
  await page.goto("/tools/compare");
  await expect.poll(() => events(page)).toEqual([open]);
  const copy = page.getByRole("button", { name: "Copy data", exact: true });
  await copy.click();
  await expect(page.getByText(/Clipboard unavailable/)).toBeVisible();
  expect(await events(page)).toEqual([open]);
  await page.evaluate(() => {
    document.body.dataset.allow = "yes";
    for (const type of ["click", "auxclick"]) document.addEventListener(type, e => {
      if (e.target instanceof Element && e.target.closest("a")) e.preventDefault();
    }, true);
  });
  await copy.click();
  await copy.click();
  await page.getByRole("button", { name: "Copy shareable link" }).click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", /ids=semaglutide(%2C|,)tirzepatide/);
  const workspace = page.locator("#comparison-workspace");
  await workspace.locator('a[href="#molecular-comparison"]').press("Enter");
  await workspace.locator('a[href="#comparison-fields"]').click();
  await workspace.locator('a[href^="/hormones/"]').first().click();
  await workspace.locator('a[href^="/tools?molecule="]').first().click();
  await workspace.locator('a[href^="/receptors/"]').first().click({ button: "middle" });
  await workspace.locator('a[href^="https://"]').first().click();
  await page.getByRole("link", { name: "Read the evidence for this pair" }).click();
  const observed = await events(page);
  expect(observed.filter(e => e.name === "comparison_action")).toEqual(
    ["copy_data", "copy_link", "section", "profile", "model", "atlas", "citation", "guide"].map((action, i) =>
      ({ name: "comparison_action", data: { entry, action, first: i === 0 }, url })));
  expect(observed.filter(e => e.name !== "comparison_action")).toEqual([open, { name: "comparison_guide_opened", url }]);
});

test("a background tool opens once when visible, even if the queue arrives later", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, "hidden", { value: true, configurable: true });
  });
  await page.goto("/tools/compare");
  await expect.poll(() => page.evaluate(() => Boolean(window.va))).toBe(true);
  expect(await events(page)).toEqual([]);
  await page.evaluate(() => {
    const queue = window.va;
    window.va = undefined;
    Object.defineProperty(document, "hidden", { value: false });
    document.dispatchEvent(new Event("visibilitychange"));
    setTimeout(() => { window.va = queue; }, 150);
  });
  await expect.poll(() => events(page)).toHaveLength(1);
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  expect(await events(page)).toHaveLength(1);
});

test("shared filters and copy controls outside the comparison tool stay out of its counts", async ({ page }) => {
  await page.goto("/compare/semaglutide-vs-tirzepatide");
  await page.getByLabel("Show differing rows only").check();
  expect(await events(page)).toEqual([]);
  await page.goto("/tools");
  await page.locator("#half-life").getByRole("button", { name: "Copy data" }).click();
  expect(await events(page)).toEqual([]);
});
