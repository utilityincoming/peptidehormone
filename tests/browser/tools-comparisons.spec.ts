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
  await expect(page.getByText("Neither molecule has a numeric catalog half-life to plot.")).toBeVisible();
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

test("binding-only receptor rows keep action and missing measurements independent", async ({ page }) => {
  await page.goto("/tools/compare?ids=pramlintide,bpc-157");
  const matrix = page.getByRole("table", { name: "Direct receptor actions by molecule" });
  const pair = matrix.getByRole("row", { name: /^AMY3 receptor/ });
  await expect(pair.locator(".action-label")).toHaveText(["Unknown", "Unknown"]);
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
