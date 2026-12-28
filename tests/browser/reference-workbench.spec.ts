import {test, expect} from "@playwright/test";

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
