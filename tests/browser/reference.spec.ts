import { LIVE_EVIDENCE } from "../../src/lib/evidence-live";
import { expect, test, type Page } from "@playwright/test";
import { NOTED_SLUGS } from "../../src/lib/supplier-notes";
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

// Keep the model within two screens, after the structural figure and index.
test("the featured half-life slider follows the hero and is usable", async ({ page }) => {
  await page.goto("/");
  const slider = page.getByRole("slider").first();
  const top = await slider.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  expect(top).toBeLessThan(2 * page.viewportSize()!.height);
  await slider.scrollIntoViewIfNeeded();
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
      const noun = label === "families" ? "signaling families" : label === "comparisons" ? "comparison pages" : label;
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
  await expect(header.locator('a[href="/compare"]')).toHaveCount(0);
  await header.getByRole("link", { name: "Pipeline", exact: true }).click();
  await expect(page).toHaveURL(/\/pipeline$/);
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator('a[href="/compare"]')).toHaveCount(0);
  await footer.getByRole("link", { name: "Catalog", exact: true }).click();
  await page.getByRole("main").locator('a[href="/compare"]').click();
  await expect(page).toHaveURL(/\/compare$/);
  await page.locator('main a[href="/compare/bpc-157-vs-tb-500"]').click();
  await expect(page).toHaveURL(/\/compare\/bpc-157-vs-tb-500$/);
  await checkSearch(page, "Meta+k");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width);
});

test("each status entry links its monograph, no supplier, and the molecule carries into the comparer", async ({ page }, info) => {
  await page.goto("/available");
  for (const slug of NOTED_SLUGS) {
    const molecule = getHormone(slug)!;
    const entry = page.locator(`[id="${slug}"]`);
    await expect(entry.locator(`a[href="/hormones/${slug}"]`)).toHaveCount(1);
    await expect(entry).toContainText(molecule.availability!);
    await expect(entry.locator('a[href^="http"]')).toHaveCount(0);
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

test("no page links to a supplier, and retired vendor pages redirect to the status index", async ({ page }) => {
  for (const path of ["/", "/catalog", "/available", "/tools/cycle-planner", "/tools/half-life", "/insights/where-the-powder-comes-from", "/hormones/retatrutide", "/hormones/oxytocin", "/research"]) {
    await page.goto(path);
    await expect(page.locator('a[rel~="sponsored"], a[href*="aminoclub.com"], a[href*="peptira.com"]')).toHaveCount(0);
  }
  for (const vendor of ["aminoclub", "peptira"]) {
    await page.goto(`/available/${vendor}`);
    await expect(page).toHaveURL(/\/available$/);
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
  const plate = page.locator(":is(.signal-plate, #sequence-to-signal)");
  await plate.getByText("Inspect sequence and chemical features").press("Enter");
  await plate.getByRole("button", { name: /C1 ·/ }).press("Enter");
  await expect(plate.locator("[aria-live]")).toContainText("ring disulfide");

  await page.goto("/tools/compare?ids=oxytocin,vasopressin");
  const comparison = page.locator("#molecular-comparison");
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
  await expect(page.locator("#molecular-comparison li").filter({ hasText: "Direct receptor unknown." })).toHaveCount(2);
});

test("shows separate IGF-II sources for signaling and clearance", async ({ page }) => {
  await page.goto("/tools/compare?ids=igf-2,igf-1");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  const clearance = matrix.getByRole("row", { name: /^IGF-2 \/ M6P receptor/ });
  await expect(clearance.locator(".action-label")).toHaveText(["Clearance", "Unknown"]);
  await expect(clearance.locator(".action-label a")).toHaveAttribute("href", /31388182/);
  await page.locator(".receptor-panel > details > summary").click();
  await page.getByText("Receptor evidence for IGF-2", { exact: true }).click();
  await expect(page.getByRole("link", { name: "IGF-II signaling through IR-A", exact: true })).toBeVisible();
});

test("distinguishes contextual mechanism evidence from a tested inactive receptor", async ({ page }) => {
  await page.goto("/tools/compare?ids=aod-9604,bpc-157,kpv");
  const row = page.getByRole("row", { name: /^Growth hormone receptor / });
  await expect(row.locator(".action-label")).toHaveText(["Reported inactive", "Unknown", "Unknown"]);
  await expect(row.getByRole("link", { name: /Reported inactive/ })).toHaveAttribute("href", /11673763/);
  await expect(row.getByRole("rowheader").getByRole("link")).toHaveAttribute("href", "/receptors/ghr");
  await page.locator(".receptor-panel > details > summary").click();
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

test("the pipeline distinguishes curated registrations from ambiguous registry matches", async ({ page }) => {
  await page.goto("/pipeline");
  const table = page.getByRole("table", { name: /regulatory milestones/ });
  await expect(table.locator('th[scope="row"]')).toHaveCount(referenceCounts.molecules);

  const amycretin = table.getByRole("row").filter({ has: page.getByRole("link", { name: "Amycretin", exact: true }) });
  await amycretin.locator("summary").filter({ hasText: "Phase 3" }).click();
  await expect(amycretin.getByRole("link", { name: "AMAZE 7" }))
    .toHaveAttribute("href", "https://clinicaltrials.gov/study/NCT07668414");

  const noTrial = table.getByRole("rowgroup").filter({ hasText: "No registered trial documented" });
  await expect(noTrial.locator('[data-molecule="epitalon"]')).toContainText(
    LIVE_EVIDENCE.epitalon.trials.total ? "No match verifies" : "No registered study in this search",
  );
  expect(await table.locator("[data-molecule]").evaluateAll(rows => rows.every(row =>
    row.querySelectorAll("[data-position]").length === 1 &&
    row.textContent?.includes("registry matches:") && !row.textContent.includes("Unknown")
  ))).toBe(true);
  const fragment = noTrial.getByRole("row").filter({ has: page.getByRole("link", { name: "TB-500", exact: true }) });
  await expect(fragment).not.toContainText("search match");
  await fragment.getByRole("link", { name: "Where this is going" }).click();
  await expect(page.getByRole("region", { name: "Where this is going" })).toContainText("No verified intervention trial");
});

test("pipeline separates posted results, estimated completion and registry counts", async ({ page }) => {
  await page.goto("/pipeline");
  await expect(page.locator('[data-molecule="ara-290"]').getByText("Results posted"))
    .toHaveAttribute("href", "https://clinicaltrials.gov/study/NCT02039687?tab=results");
  await expect(page.locator('[data-molecule="amycretin"]')).toContainText("Estimated primary completion in June 2028");
  await expect(page.locator('th[scope="rowgroup"]', { hasText: "Registry snapshot unavailable" })).toHaveCount(0);
  for (const slug of ["apelin", "elabela", "thymosin-alpha-1", "glutathione"]) {
    await expect(page.locator(`[data-molecule="${slug}"]`)).toContainText(/registry matches: \d+/);
  }
  await expect(page.getByText("No registered readout in snapshot")).toHaveCount(0);
});

test("primer and glossary distinguish precursor stages", async ({ page }) => {
  await page.goto("/what-is-a-peptide-hormone");
  await expect(page.locator("main")).toContainText("191");
  for (const term of ["preprohormone", "prohormone"]) {
    await expect(page.locator(`main a[href="/glossary#${term}"]`).first()).toBeVisible();
  }
  await page.goto("/glossary");
  for (const term of ["preprohormone", "prohormone"]) {
    await expect(page.locator("#" + term)).toBeVisible();
  }
});

test("monograph and pipeline separate registry study types", async ({ page }) => {
  const { trials, registry, urls } = LIVE_EVIDENCE.insulin;
  await page.goto("/hormones/insulin");
  const section = page.getByRole("heading", { name: "In the literature", exact: true }).locator("..").locator("..");
  for (const [label, count, url] of [
    ["Interventional trials", trials.total, urls.trials],
    ["Observational studies", registry.observational, urls.observational],
    ["Expanded access", registry.expandedAccess, urls.expandedAccess],
  ] as const) {
    const link = section.getByRole("link").filter({ hasText: label });
    await expect(link).toHaveAttribute("href", url);
    await expect(link).toContainText(count.toLocaleString("en-US"));
  }

  await page.goto("/pipeline");
  await expect(page.locator('[data-molecule="insulin"]')).toContainText(`registry matches: ${trials.total} ·`);
  await expect(page.locator('[data-molecule="apelin"] a', { hasText: "Registry search" }))
    .toHaveAttribute("href", LIVE_EVIDENCE.apelin.urls.trials);
});

test("CCK exposes its scoped PubMed query separately from registry terms", async ({ page }) => {
  await page.goto("/hormones/cck");
  const record = LIVE_EVIDENCE.cck;
  const link = page.getByRole("link").filter({ hasText: "PubMed records" });
  await expect(link).toHaveAttribute("href", record.urls.papers);
  await expect(link).toContainText(record.papers.total.toLocaleString("en-US"));
  await expect(link).toContainText(record.papers.recent.toLocaleString("en-US"));
  const details = page.locator("details").filter({ hasText: "Exact PubMed search" });
  await details.locator("summary").click();
  await expect(details.locator("code")).toHaveText(new URL(record.urls.papers).searchParams.get("term")!);
  await expect(page.getByRole("link").filter({ hasText: "Interventional trials" })).toHaveAttribute("href", record.urls.trials);
});
