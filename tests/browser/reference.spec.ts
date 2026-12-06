import { expect, test, type Page } from "@playwright/test";
import { productUrl, sourcedSlugs, vendorsFor } from "../../src/lib/affiliate";
import { getHormone } from "../../src/lib/hormones";
import { referenceCounts } from "../../src/lib/reference-counts";

async function checkSearch(page: Page, shortcut: string) {
  const trigger = page.getByRole("banner").getByRole("button", { name: "Search the reference" });
  await trigger.focus();
  await page.keyboard.press(shortcut);
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
}

test("coverage totals follow the registries", async ({ page }) => {
  for (const route of ["/", "/catalog", "/insights"]) {
    await page.goto(route);
    const main = page.getByRole("main");
    for (const [label, count] of Object.entries(referenceCounts)) {
      const noun = label === "families" ? "signaling families" : label;
      await expect(main).toContainText(new RegExp(`\\b${count}\\s*(?:catalog )?${noun}\\b`), { useInnerText: true });
    }
  }
});

test("navigate from a family to an essay and a comparison", async ({ page }, info) => {
  await page.goto("/families/incretins-metabolic");
  const group = page.locator("details").filter({ has: page.locator('a[href^="/insights/"]') }).first();
  const essay = group.locator("li a").first();
  if (!(await essay.isVisible())) await group.locator("summary").click();
  await expect(essay).toContainText(/\S.+\d+ min read/);
  await group.screenshot({ path: info.outputPath("family-essays.png") });
  const href = await essay.getAttribute("href");
  await essay.click();
  await expect(page).toHaveURL(href!);

  await checkSearch(page, "/");
  const header = page.getByRole("banner");
  const menu = header.getByRole("button", { name: "Open menu" });
  if (await menu.isVisible()) await menu.click();
  await expect(header.getByRole("link", { name: "Catalog", exact: true })).toHaveCount(1);
  await header.getByRole("link", { name: "Compare", exact: true }).click();
  await page.locator('main a[href="/compare/bpc-157-vs-tb-500"]').click();
  await expect(page).toHaveURL(/\/compare\/bpc-157-vs-tb-500$/);
  await checkSearch(page, "Meta+k");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
});

test("each listing has a primary supplier link and the molecule carries into the comparer", async ({ page }, info) => {
  await page.goto("/available");
  for (const slug of sourcedSlugs()) {
    const molecule = getHormone(slug)!;
    const links = page.locator(`[id="${slug}"] a[rel~="sponsored"]`);
    const vendors = vendorsFor(slug);
    await expect(links).toHaveCount(vendors.length);
    for (const [index, vendor] of vendors.entries()) {
      const label = index === 0 ? `Get ${molecule.abbr ?? molecule.name} at ${vendor.name}` : `Also at ${vendor.name}`;
      await expect(links.nth(index)).toContainText(label);
      await expect(links.nth(index)).toHaveAttribute("href", productUrl(vendor, slug));
    }
  }
  const ss31 = page.locator('[id="ss-31"]');
  await ss31.screenshot({ path: info.outputPath("ss-31-listing.png") });
  await ss31.locator('a[href="/hormones/ss-31"]').click();
  await page.getByRole("link", { name: "Choose a comparison molecule" }).click();
  await expect(page.getByText("SS-31 selected.", { exact: false })).toBeVisible();
  await page.getByLabel("Add molecule").selectOption("bpc-157");
  await expect(page.getByRole("table").getByRole("link", { name: /SS-31/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
});

test("monographs identify the supplier destination before the report link", async ({ page }) => {
  for (const [slug, destination] of [
    ["retatrutide", "AminoClub · public lot reports · listed as AMP-3 (RT)"],
    ["dsip", "AminoClub · public lot reports · search for DSIP"],
    ["thymosin-beta-4", "Peptira · public lot reports · listed as TB-500 Vial · 10 mg"],
    ["oxytocin", "Peptira · public lot reports · listed as Oxytocin Vial · 2 mg"],
  ]) {
    await page.goto(`/hormones/${slug}`);
    const block = page.getByRole("region", { name: /^(Sourcing|Where it comes from)$/ });
    const link = block.getByRole("link");
    await expect(block.getByText(destination, { exact: true })).toBeVisible();
    await expect(link).toHaveAccessibleDescription(destination);
    await expect(link).toHaveAttribute("rel", "sponsored noopener");
    expect(new URL((await link.getAttribute("href"))!).searchParams.get("utm_content")).toBe(`supplier-${slug}`);
    expect((await page.locator("body").innerText()).match(/\byou\b/gi)).toHaveLength(1);
    expect((await block.boundingBox())!.y).toBeGreaterThan(page.viewportSize()!.height);
  }
});

test("sequence figures cite the records for the displayed molecular form", async ({ page }) => {
  for (const [slug, label, href] of [
    ["insulin", "mature A chain", "https://www.uniprot.org/uniprotkb/P01308/entry#ptm_processing"],
    ["oxytocin", "mature oxytocin", "https://www.uniprot.org/uniprotkb/P01178/entry#ptm_processing"],
    ["amycretin", "p. 707", "https://cdn.who.int/media/docs/default-source/international-nonproprietary-names-(inn)/pl133.pdf#page=257"],
  ]) {
    await page.goto(`/hormones/${slug}`);
    const figure = page.locator("figure").filter({ has: page.locator('figcaption', { hasText: "Sequence" }) });
    const citation = figure.getByRole("link", { name: new RegExp(label) });
    await expect(citation).toBeVisible();
    await expect(citation).toHaveAttribute("href", href);
  }
});
