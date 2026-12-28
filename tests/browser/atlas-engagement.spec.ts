import { expect, test, type Page } from "@playwright/test";

// Read the actual SDK queue without sending test traffic to Vercel.
async function events(page: Page) {
  return page.evaluate(() => {
    type Event = { type: string; url: string };
    let sanitize = (event: Event) => event;
    const records = [];
    for (const [kind, value] of window.vaq ?? []) {
      if (kind === "beforeSend") sanitize = value as typeof sanitize;
      if (kind !== "event") continue;
      const event = value as { name: string };
      if (/^(receptor_|binding_assay_)/.test(event.name)) {
        records.push({ ...event, url: sanitize({ type: kind, url: location.href }).url });
      }
    }
    return records;
  });
}

test.beforeEach(async ({ page }) => {
  await page.route("**/insights/script*.js*", route => route.abort());
});

test("atlas events contain only the receptor ID and sanitized route", async ({ page, baseURL }) => {
  await page.goto("/receptors/glp1r?draft=private#ligands");
  const event = (name: string) => ({
    name, data: { receptor: "GLP1R" }, url: new URL("/receptors/glp1r", baseURL).href,
  });
  const expected = [event("receptor_atlas_opened")];
  await expect.poll(() => events(page)).toEqual(expected);
  await page.evaluate(() => {
    document.dispatchEvent(new Event("visibilitychange"));
    for (const type of ["click", "auxclick"]) {
      document.addEventListener(type, e => {
        if (e.target instanceof Element && e.target.closest("a")) e.preventDefault();
      }, true);
    }
  });
  const ligands = page.locator("#ligands");
  const summary = ligands.locator("summary").first();
  await summary.press("Enter");
  expected.push(event("binding_assay_expanded"));
  await expect.poll(() => events(page)).toEqual(expected);
  await summary.click();
  await expect(summary.locator("..")).not.toHaveAttribute("open", "");
  await ligands.locator('a[href^="/hormones/"]').first().click();
  await page.locator("main figure details summary").first().click();
  await ligands.locator('a[href^="https://"]').first().press("Enter");
  expected.push(event("receptor_source_opened"));
  await ligands.locator("[data-atlas-compare] span").first().click();
  expected.push(event("receptor_comparison_opened"));
  await expect.poll(() => events(page)).toEqual(expected);
  await summary.press("Enter");
  expected.push(event("binding_assay_expanded"));
  await expect.poll(() => events(page)).toEqual(expected);
});

test("client navigation counts the newly visible receptor once", async ({ page }) => {
  await page.goto("/receptors/sstr2");
  await expect.poll(() => events(page)).toHaveLength(1);
  await page.locator('nav[aria-label="Receptor atlas"] summary').click();
  await page.locator('nav[aria-label="Receptor atlas"] a[href="/receptors/sstr5"]').click();
  await expect(page).toHaveURL(/\/receptors\/sstr5$/);
  await expect.poll(() => events(page)).toMatchObject([
    { name: "receptor_atlas_opened", data: { receptor: "SSTR2" } },
    { name: "receptor_atlas_opened", data: { receptor: "SSTR5" } },
  ]);
});
