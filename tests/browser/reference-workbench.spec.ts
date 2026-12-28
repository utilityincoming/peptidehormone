import {test, expect} from "@playwright/test";

for (const route of ["/tools", "/tools/half-life"]) {
  test(`catalog half-life keeps its duration in shared units on ${route}`, async ({ page }) => {
    await page.goto(`${route}?molecule=semaglutide&unit=h`);
    const hours = page.getByLabel("Half-life (t½), in hours", { exact: true });
    await expect(hours).toHaveValue("165");
    await expect.poll(() => new URL(page.url()).searchParams.get("t12")).toBe("165");
    await page.reload();
    await expect(hours).toHaveValue("165");
    await page.getByRole("button", { name: "days", exact: true }).click();
    await expect(page.getByLabel("Half-life (t½), in days", { exact: true })).toHaveValue("6.875");

    await page.goto(`${route}?molecule=semaglutide&unit=h&t12=42&interval=12&t12b=48`);
    await expect(hours).toHaveValue("42");
    await expect(page.getByLabel("Dosing interval, in hours")).toHaveValue("12");
    await expect(page.getByLabel("Second half-life to overlay, in hours")).toHaveValue("48");
    await page.goto(`${route}?molecule=bpc-157&unit=h`);
    await expect(hours).toHaveValue("");
    await expect(page.locator("#catalog-result")).toContainText("hypothetical curve");
    await page.goto(`${route}?molecule=semaglutide&unit=d&unit=h`);
    await expect(page.getByText("The linked time unit is unsupported", { exact: false })).toBeVisible();
    await expect(page.getByLabel(/^Half-life \(t½\), in/)).toHaveValue("");
  });
}

test("short half-lives convert before hydration", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/tools/half-life?molecule=oxytocin&unit=d");
    const days = page.getByLabel("Half-life (t½), in days", { exact: true });
    expect(Number(await days.inputValue()) * 1440).toBeCloseTo(3, 10);
    await expect(page.locator("#catalog-result")).toContainText("after 6 min");
    await expect(page.getByText(/e\+144×/)).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await page.close();
  }
});

test("half-life filters and selections survive a reload", async ({page})=>{
  await page.goto("/tools/half-life#pk");
  const pk = page.locator("#pk");
  await pk.getByLabel("Source species").selectOption("Pig");
  await expect(pk.locator("tbody tr")).toHaveCount(1);
  await expect(pk.locator("tbody")).toContainText("Unavailable");
  await pk.getByText("Reset explorer").click();
  const picker=pk.getByLabel("Compare selected molecules");
  await picker.selectOption("semaglutide");
  await picker.selectOption("tirzepatide");
  await pk.getByLabel("Sort records").selectOption("Shortest first");
  await page.reload();
  await expect(pk.locator("tbody th")).toHaveText(["Tirzepatide","Semaglutide"]);
  await expect(pk.locator('tbody a[href^="https:"]').first()).toHaveAttribute("href",/fda/);
  const csv = await page.request.get("/data/half-lives.csv");
  expect(csv.headers()["x-robots-tag"]).toBe("noindex");
  expect((await csv.text()).trim().split("\r\n")).toHaveLength(81);
});

test("molarity and dilution share the stock inputs and preserve precision",async({page})=>{
  await page.goto("/tools#concentration");
  const bench=page.locator("#concentration");
  await bench.getByLabel("Molar mass (g/mol)").fill("1000");
  await bench.getByLabel("Significant figures").selectOption("3");
  await expect(bench).toContainText("0.500 mM");
  await page.reload();
  await expect(bench.locator("tbody tr").last()).toContainText("0.0625");
  await bench.getByLabel("Catalog molecular weight").selectOption("retatrutide");
  await expect(bench).toContainText("Rough catalog estimate");
  await bench.getByLabel("Dilution factor per step").fill("1");
  await expect(bench.getByRole("alert")).toBeVisible();
  await expect(bench.getByRole("button",{name:"Copy data"})).toBeDisabled();
});

test("sequence register, keyboard inspection and backbone export",async({page})=>{
  await page.goto("/tools/compare?ids=glp-1,semaglutide#molecular-comparison");
  const cards=page.locator(".sequence-record");
  await expect(cards.last()).toContainText("37 · absent → G");
  for(const card of await cards.all()) await card.locator("[data-sequence-disclosure] > summary").press("Enter");
  const strip=cards.last().locator(".residue-strip");
  await strip.locator("button").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(cards.last().locator(".residue-instructions")).toContainText("Aib8");
  await expect(cards.last().locator("a[download]")).toHaveCount(0);
  const pending=page.waitForEvent("download");
  await cards.first().locator("a[download]").click();
  expect((await pending).suggestedFilename()).toBe("glp-1.fasta");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBe(0);
});

test("insulin cross-chain bridge is accessible at either endpoint",async({page})=>{
  await page.goto("/hormones/insulin#mechanism");
  const disclosure=page.locator("[data-sequence-disclosure]");
  await disclosure.locator(":scope > summary").press("Enter");
  for(const chain of ["A","B"]){
    await disclosure.locator(`button[aria-label*="${chain} chain · C7 · A7–B7"]`).focus();
    await expect(disclosure.locator(".residue-instructions")).toContainText("Disulfide linking");
  }
});
