import { expect, test } from "@playwright/test";

test("catalog presets, washout and solution arithmetic survive a shared URL", async ({ page }) => {
  await page.goto("/tools");
  const chart = page.locator("#half-life-chart");
  const half = page.getByLabel(/^Half-life \(t½\)/);
  for (const name of ["Semaglutide", "Tirzepatide", "Retatrutide", "SS-31", "Oxytocin"]) {
    await page.getByRole("button", {name: new RegExp(name, "i")}).click();
    await expect(chart).toBeVisible();
  }
  await expect(half).toHaveValue("3");
  await page.getByRole("button", {name: "hours", exact: true}).click();
  await expect(half).toHaveValue("0.05");
  const original = await chart.locator("path").first().getAttribute("d");
  await page.getByLabel(/^Dosing interval/).fill("0.2");
  await expect(chart.locator("path").first()).not.toHaveAttribute("d", original!);
  await page.getByLabel("Dose (relative units)").fill("25");
  await page.getByLabel("Solute mass", { exact: true }).fill("2");
  await page.getByLabel("Target mass unit").selectOption("mg");
  await page.getByLabel("Target mass", { exact: true }).fill("0.25");
  await expect(page.locator("output")).toContainText("Sample volume · 0.25000 mL");
  await page.getByLabel("Significant figures").selectOption("2");
  await expect(page.locator("output")).toContainText("Sample volume · 0.25 mL");
  await page.reload();
  await expect(page.getByLabel("Dose (relative units)")).toHaveValue("25");
  await expect(page.getByLabel(/^Dosing interval/)).toHaveValue("0.2");
  await expect(page.locator("output")).toContainText("0.25 mL");
  await page.getByRole("button", {name: /BPC-157/i}).click();
  await expect(chart).toHaveCount(0);
  await expect(page.getByText(/Catalog half-life · Unknown/)).toBeVisible();
  await page.reload();
  await expect(half).toHaveValue("");
});

test("pair picker opens curated and custom pairs with evidence-aware differences", async ({ page }) => {
  await page.goto("/compare");
  await page.getByLabel("First molecule").selectOption("amylin");
  await page.getByLabel("Second molecule").selectOption("eloralintide");
  await page.getByRole("link", {name:"Open comparison", exact:true}).click();
  await expect(page).toHaveURL(/amylin-vs-eloralintide/);
  await expect(page.getByRole("img", {name:/shared linear time/}).locator("path[fill=none]")).toHaveCount(2);
  const family = page.getByRole("rowheader", {name:"Family", exact:true});
  await expect(family).toBeVisible();
  await page.getByLabel("Show differing rows only").check();
  await expect(family).toHaveCount(0);
  await page.getByLabel("Show differing rows only").uncheck();
  await expect(family).toBeVisible();
  await page.getByLabel("First molecule").selectOption("bpc-157");
  await page.getByLabel("Second molecule").selectOption("tb-500");
  await page.getByRole("link", {name:"Open comparison", exact:true}).click();
  await expect(page.getByRole("heading", {name:"Why no curve is shown"})).toBeVisible();
  await expect(page.getByRole("img", {name:/shared linear time/})).toHaveCount(0);
  await page.getByLabel("Second molecule").selectOption("oxytocin");
  await page.getByRole("link", {name:"Inspect side by side"}).click();
  await expect(page.getByRole("heading", {name:"Analog comparison",exact:true})).toBeVisible();
  await expect(page.getByRole("button", {name:"Remove Oxytocin"})).toBeVisible();
});

test("compares label-reported binding independently of receptor action", async ({page}) => {
  await page.goto("/compare/somatostatin-vs-pasireotide");
  await expect(page).toHaveURL(/pasireotide-vs-somatostatin/);
  await page.getByLabel("Show differing rows only").check();
  const row = page.getByRole("row", {name: /^SSTR4 /});
  await expect(row.getByRole("cell").first()).toContainText("Unknown");
  await expect(row.getByRole("link", {name:"IC50 >100 nM"})).toHaveAttribute("href", /dailymed/);
  await expect(row.getByRole("link", {name:"IC50 1.5 nM"})).toBeVisible();
});

test("cell activation, binding and missing measurements stay independent", async ({ page }) => {
  await page.goto("/tools/compare?ids=pramlintide,bpc-157");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  const pair = matrix.getByRole("row", { name: /^AMY3 receptor/ });
  await expect(pair.locator(".action-label")).toHaveText(["Activates in cell models", "Unknown"]);
  await expect(pair.locator(".action-label a")).toHaveAttribute("href", /PMC11284788\/#tbl3/);
  await expect(pair.getByRole("link", {name: "IC50 0.114 nM"})).toHaveAttribute("href", /25914609/);
  await expect(pair.getByRole("cell").first()).toContainText("125I-rat amylin");
  await expect(pair.getByRole("cell").last()).toContainText("Affinity · Unknown");
  await page.getByLabel("Show differing rows only").check();
  await expect(pair).toBeVisible();
  await page.goto("/compare/bpc-157-vs-tb-500");
  await expect(page.getByText("Receptor affinity · Unknown for each selected molecule.")).toBeVisible();
});

test("full-length thymosin binding values stay with the assayed form", async ({ page }) => {
  await page.goto("/compare/thymosin-beta-4-vs-tb-500");
  const matrix = page.getByRole("table", {name: "Direct receptor actions by molecule"});
  for (const [target, value] of [
    ["VSIG4 complement receptor", "Kd 3.56 µM"],
    ["IL-22 binding protein", "Kd 9.69 µM"],
  ]) {
    const row = matrix.getByRole("row", {name: new RegExp("^" + target)});
    await expect(row.getByRole("cell").last().getByRole("link", {name: value})).toHaveAttribute("href", /41467542/);
    await expect(row.getByRole("cell").first()).toContainText("Affinity · Unknown");
    await expect(row.locator(".action-label")).toHaveText(["Unknown", "Unknown"]);
  }
});

test("qualified half-lives remain visible without adding model curves", async ({ page }) => {
  await page.goto("/compare/sermorelin-vs-tesamorelin");
  const figure = page.locator("figure").filter({ hasText: "Single-dose washout" });
  await expect(figure).toContainText("8 min (Egrifta SV)");
  await expect(figure).toContainText("11 min (Egrifta WR)");
  await expect(figure).toContainText("No curve");
  await expect(figure.locator("svg path[fill=none]")).toHaveCount(1);
  await expect(figure.locator('a[href*="022505s020lbl"]')).toHaveCount(1);

  await page.goto("/compare/brenipatide-vs-survodutide");
  const evidence = page.locator("figure").filter({ hasText: "Why no curve is shown" });
  await expect(evidence).toContainText("9.08–12.5 days");
  await expect(evidence).toContainText("weekly injections");
  await expect(evidence.locator("svg path[fill=none]")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Phase 2 MASH trial" })).toBeVisible();
  await expect(page.getByRole("link", { name: "RENEW-ALC-1" })).toBeVisible();
});

test("comparison articles distinguish the measured outcomes and record dates", async ({ page }) => {
  await page.goto("/compare/semaglutide-vs-tirzepatide");
  await expect(page.locator("#same-brake")).toContainText("31% lower paracetamol exposure");
  await expect(page.locator("#fades")).toContainText("in the mice");
  await expect(page.locator("dd").filter({ hasText: "Urva" })).toContainText("Some delay remained");
  await page.goto("/compare/bpc-157-vs-tb-500");
  await expect(page.locator("main")).toContainText("public example");
  await expect(page.locator("main")).not.toContainText("fictional");
});

test("one guide per pair, including reversed selection and changes", async ({ page }) => {
  const path = "/compare/semaglutide-vs-tirzepatide";
  await page.goto("/tools/compare?ids=tirzepatide,semaglutide");
  const links = page.locator(`main a[href="${path}"]`);
  await expect(links).toHaveText(["Read the evidence for this pair"]);
  await page.locator("[data-compare-differences]").check();
  await page.locator("[data-compare-picker]").selectOption("oxytocin");
  await expect(links).toHaveText(["Semaglutide vs Tirzepatide"]);
  await page.getByRole("button", { name: "Remove Oxytocin" }).click();
  await expect(links).toHaveText(["Read the evidence for this pair"]);
  await expect(page.locator("[data-compare-differences]")).toBeChecked();
  await links.click();
  await expect(page).toHaveURL(new RegExp(path + "$"));
  await expect(page.locator('#molecular-comparison a[href="#main"]')).toHaveCount(0);
  await expect(page.locator(`main a[href="${path}"]`)).toHaveCount(0);
  await expect(page.locator("[data-pair-picker] a")).toHaveAttribute("href", "#molecular-comparison");
  await page.goBack();
  await expect(page.locator("[data-compare-differences]")).toBeChecked();
});

for (const route of ["/compare/semaglutide-vs-tirzepatide", "/tools/compare?ids=tirzepatide,semaglutide"]) {
  test(`share and clear differing rows without changing metadata on ${route}`, async ({ page }) => {
    const url = new URL(route, "https://peptidehormone.com");
    url.searchParams.set("ref", "test");
    await page.goto(url.pathname + url.search + "#molecular-comparison");
    const toggle = page.locator("[data-compare-differences]");
    const rows = page.locator(".pair-fields tbody tr");
    const count = await rows.count();
    const metadata = () => page.locator('link[rel=canonical], meta[name=robots]').evaluateAll(nodes => nodes.map(n => n.outerHTML));
    const before = await metadata();
    await toggle.check();
    await expect.poll(() => new URL(page.url()).searchParams.get("diff")).toBe("1");
    await page.reload();
    await expect(toggle).toBeChecked();
    expect(await rows.count()).toBeLessThan(count);
    expect(await metadata()).toEqual(before);
    await toggle.uncheck();
    const restored = new URL(page.url());
    expect(restored.searchParams.has("diff")).toBe(false);
    expect(restored.searchParams.get("ids")).toBe(url.searchParams.get("ids"));
    expect(restored.searchParams.get("ref")).toBe("test");
    expect(restored.hash).toBe("#molecular-comparison");
    await expect(rows).toHaveCount(count);
  });
}

test("edit a pair, inspect a section and share the filtered selection", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tools/compare?ids=oxytocin,vasopressin&ref=guide");
  await expect(page).toHaveTitle(/Peptide Comparison Tool/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://peptidehormone.com/tools/compare");
  const picker = page.getByLabel("Add molecule");
  const filter = page.getByLabel("Show differing rows only");
  const jumps = page.getByRole("navigation", { name: "Comparison sections" });
  const remove = page.getByRole("button", { name: "Remove Oxytocin" });
  await expect(remove).toBeInViewport();
  await expect(filter).toBeInViewport();
  await filter.check();
  await remove.click();
  await expect(picker).toBeFocused();
  await expect(jumps).toHaveCount(0);
  await picker.selectOption("semaglutide");
  await expect(filter).toBeChecked();
  for (const id of ["comparison-profiles", "half-life-model", "molecular-comparison", "comparison-fields"]) {
    await jumps.locator(`a[href="#${id}"]`).click();
    await expect(page.locator("#" + id)).toBeInViewport();
    await expect.poll(() => page.locator("#" + id).evaluate(el =>
      el.getBoundingClientRect().top >= document.querySelector(".site-masthead")!.getBoundingClientRect().bottom,
    )).toBe(true);
  }
  await page.getByRole("button", {name:"Copy shareable link", exact:true}).click();
  await expect(page.getByText("Link copied.", {exact:true})).toBeVisible();
  const url = new URL(await page.evaluate(() => navigator.clipboard.readText()));
  expect(url.searchParams.get("ids")).toBe("vasopressin,semaglutide");
  expect(url.searchParams.get("ref")).toBe("guide");
  expect(url.searchParams.get("diff")).toBe("1");
  expect(url.hash).toBe("#comparison-fields");
  await picker.selectOption("oxytocin");
  await expect(jumps.locator('a[href="#half-life-model"]')).toHaveCount(0);
});

test("a phone keeps both column names below the masthead while scrolling properties", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tools/compare?ids=oxytocin&ids=vasopressin");
  const fields = page.locator("#comparison-fields");
  await fields.locator("tbody tr").nth(4).evaluate(row => row.scrollIntoView());
  const heading = fields.locator("thead");
  await expect(heading).toContainText("Oxytocin");
  await expect(heading).toContainText("Vasopressin");
  await expect(heading).toBeInViewport({ ratio: 1 });
  expect(await heading.evaluate(el => Math.abs(el.getBoundingClientRect().top -
    document.querySelector(".site-masthead")!.getBoundingClientRect().bottom))).toBeLessThan(2);
});

test("ARA-290 keeps the proposed mechanism in the profile, matrix and export", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/hormones/ara-290");
  await expect(page.locator(".profile-actions .action-label")).toHaveText("Proposed agonist");
  await page.goto("/tools/compare?ids=ara-290,bpc-157");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  await expect(matrix.locator(".action-label")).toHaveText(["Proposed agonist", "Unknown"]);
  await page.getByRole("button", { name: "Copy data", exact: true }).click();
  await expect(page.getByText("Data copied.", { exact: true })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("EPOR–CD131 heteroreceptor\tProposed agonist\tUnknown");
});

test("copied half-lives retain qualifications when the selected pair changes", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/compare?ids=tesamorelin,bpc-157&diff=1");
  const copy = async () => {
    await page.getByRole("button", { name: "Copy data", exact: true }).click();
    await expect(page.getByText("Data copied.", { exact: true })).toBeVisible();
    return page.evaluate(() => navigator.clipboard.readText());
  };
  const pair = await copy();
  expect(pair).toContain("8 min (Egrifta SV) · 11 min (Egrifta WR)\tNo curve");
  expect(pair).toContain("Egrifta SV §12.3 · https://dailymed");
  expect(pair).toContain("Egrifta WR §12.3 · https://www.accessdata.fda.gov");
  expect(pair).toMatch(/BPC-157\t.*\tUnavailable\tNo curve.*No reliable human half-life/);
  await page.getByRole("button", { name: "Remove Tesamorelin" }).click();
  const single = await copy();
  expect(single).toContain("No reliable human half-life");
  expect(single).not.toContain("Egrifta");
});

test("affinity gaps agree in the filtered matrix, text version and clipboard", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/compare?ids=cagrilintide,mgf,aod-9604,bpc-157&diff=1");
  const plate = page.locator("#molecular-comparison");
  await expect(page.getByLabel("Show differing rows only")).toBeChecked();
  await plate.locator(".figure-text summary").click();
  await page.getByRole("button", { name: "Copy data", exact: true }).click();
  await expect(page.getByText("Data copied.", { exact: true })).toBeVisible();
  const data = await page.evaluate(() => navigator.clipboard.readText());
  for (const [target, index, label] of [
    [/^Amylin receptors/, 0, "Receptor family. Affinity depends on the subtype."],
    [/^AMY2 receptor/, 0, "No verified measurement"],
    [/^IGF-1 receptor/, 1, "No verified measurement. The isolated E-peptide showed no activation in this assay."],
    [/^Growth hormone receptor/, 2, "No binding competition detected in this assay."],
  ] as const) {
    const row = plate.getByRole("row", { name: target });
    await expect(row.getByRole("cell").nth(index)).toContainText("Affinity · " + label);
    await expect(row.getByRole("cell").last()).toContainText("Affinity · Unknown");
    await expect(plate.locator(".figure-text-body")).toContainText("Affinity · " + label);
    const record = data.split("Receptor affinity\t")[1].split("\n").find(line => target.test(line));
    expect(record?.split("\t")[index + 1]).toBe(label);
  }
});
