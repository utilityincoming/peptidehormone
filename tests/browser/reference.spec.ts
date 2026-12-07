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

test("the featured half-life slider is usable in the first viewport", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider").first();
  await expect(slider).toBeInViewport({ ratio: 1 });
  const initial = await slider.inputValue();
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(slider).not.toHaveValue(initial);
});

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
      const label = index === 0 ? `Check ${molecule.abbr ?? molecule.name} lot details at ${vendor.name}` : `Also at ${vendor.name}`;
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

test("inspect a residue, compare the nine-residue hormones, and share a time scale", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "dark" });
  await page.goto("/hormones/oxytocin");
  const plate = page.locator(".signal-plate");
  await plate.getByText("Inspect sequence and chemical features").press("Enter");
  await plate.getByRole("button", { name: /C1 ·/ }).press("Enter");
  await expect(plate.locator("[aria-live]")).toContainText("ring disulfide");

  await page.goto("/tools/compare?ids=oxytocin,vasopressin");
  const comparison = page.locator(".signal-plate");
  await expect(comparison).toContainText("3 · I → F");
  await expect(comparison).toContainText("8 · L → R");

  await page.goto("/tools/half-life");
  const chart = page.locator("#half-life-chart");
  const trace = chart.locator("path").first();
  const linear = await trace.getAttribute("d");
  await page.getByLabel("Time scale").selectOption("log");
  await expect(trace).not.toHaveAttribute("d", linear!);
  await expect(page).toHaveURL(/scale=log/);
  await page.reload();
  await expect(page.getByLabel("Time scale")).toHaveValue("log");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
});

test("compares direct receptor actions and explains unknown targets", async ({ page }) => {
  await page.goto("/tools/compare?ids=tirzepatide,maridebart-cafraglutide,bpc-157");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  const gip = matrix.getByRole("row", { name: /^GIP receptor / });
  await expect(gip.locator(".action-label")).toHaveText(["Activates", "Blocks", "Unknown"]);
  await expect(gip.getByRole("link", { name: /Blocks/ })).toHaveAttribute("href", "https://pubmed.ncbi.nlm.nih.gov/38316982/");
  await expect(gip.getByRole("cell").last().getByRole("link")).toHaveCount(0);
  const glp = matrix.getByRole("row", { name: /^GLP-1 receptor / });
  await expect(glp.locator(".action-label")).toHaveText(["Activates", "Activates", "Unknown"]);
  await page.goto("/compare/bpc-157-vs-tb-500");
  await expect(page.locator(".signal-plate li").filter({ hasText: "Direct receptor unknown." })).toHaveCount(2);
});

test("shows separate IGF-II sources for signaling and clearance", async ({ page }) => {
  await page.goto("/tools/compare?ids=igf-2,igf-1");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  const clearance = matrix.getByRole("row", { name: /^IGF-2 \/ M6P receptor/ });
  await expect(clearance.locator(".action-label")).toHaveText(["Clearance", "Unknown"]);
  await expect(clearance.locator(".action-label a")).toHaveAttribute("href", /31388182/);
  await page.getByText("Receptor evidence for IGF-2", { exact: true }).click();
  await expect(page.getByRole("link", { name: "IGF-II signaling through IR-A", exact: true })).toBeVisible();
});

test("distinguishes contextual mechanism evidence from a tested inactive receptor", async ({ page }) => {
  await page.goto("/tools/compare?ids=aod-9604,bpc-157,kpv");
  const row = page.getByRole("row", { name: /^Growth hormone receptor / });
  await expect(row.locator(".action-label")).toHaveText(["Reported inactive", "Unknown", "Unknown"]);
  await expect(row.getByRole("link")).toHaveAttribute("href", /11673763/);
  await page.getByText("Mechanism evidence for KPV", { exact: true }).press("Enter");
  await expect(page.getByRole("link", { name: "PepT1-mediated uptake of KPV" })).toHaveAttribute("href", /18061177/);
});

test("reference pages share their canonical URL and page metadata", async ({ page }) => {
  for (const [route, canonical] of [
    ["/tools", "/tools"],
    ["/compare", "/compare"],
    ["/hormones/ss-31", "/hormones/ss-31"],
    ["/compare/tb-500-vs-bpc-157", "/compare/bpc-157-vs-tb-500"],
  ]) {
    await page.goto(route);
    const url = `https://peptidehormone.com${canonical}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url);
    await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /^https:\/\//);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.trim()).toBeTruthy();
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description!);
  }
});

test("FDA timelines follow the product in either comparison order", async ({ page }) => {
  for (const pair of ["sermorelin-vs-ipamorelin", "ipamorelin-vs-sermorelin"]) {
    await page.goto(`/compare/${pair}`);
    const timeline = page.locator("details").filter({ has: page.getByText("FDA approval history", { exact: true }) });
    await timeline.locator("summary").click();
    await expect(timeline).toContainText("June 18, 2009");
    await expect(timeline.getByRole("link", { name: "Diagnostic product" })).toHaveAttribute("href", /ApplNo=019863$/);
    await expect(timeline.getByRole("link", { name: "Pediatric treatment product" })).toHaveAttribute("href", /ApplNo=020443$/);
  }
});
