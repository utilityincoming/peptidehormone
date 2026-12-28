import { expect, test } from "@playwright/test";

test("mobile PK cards share the same filtered table and picker", async ({page}) => {
  await page.setViewportSize({width:320,height:740});
  await page.goto("/tools/half-life#pk");
  const region = page.getByRole("region",{name:"Half-life evidence"});
  expect(await region.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await region.getByRole("button",{name:"Compare Glucagon with…",exact:true}).click();
  await expect(page.locator("#pk-picker")).toBeFocused();
  await page.locator("#pk-picker").selectOption("gip");
  await page.reload();
  await expect(region.getByRole("rowheader")).toHaveText(["Glucagon","Glucose-dependent insulinotropic polypeptide"]);
  await expect(region.getByText("GIP", {exact:true})).toBeVisible();
  await page.getByText("How to read the log scale").click();
  await expect(page.getByText(/Each tick is ten times/)).toBeVisible();
  await expect(region.locator("details > summary")).toHaveText(["Study context","Study context"]);
});

test("reading itinerary and path destination work without scripts", async ({browser,baseURL}) => {
  const page = await browser.newPage({baseURL,javaScriptEnabled:false});
  try {
    await page.goto("/insights/the-first-word");
    const itinerary = page.locator("[data-reading-itinerary]");
    await expect(itinerary.locator("summary")).toContainText("Essay 1 of 3");
    const progress = itinerary.locator("[data-path-progress]");
    await expect(progress).toBeHidden();
    await itinerary.locator("summary").click();
    await expect(progress).toBeVisible();
    await expect(progress.locator("span")).toHaveCount(3);
    await expect(itinerary.locator('[aria-current="step"]')).toHaveCount(1);
    await expect(itinerary.locator("ol a")).toHaveCount(2);
    await itinerary.getByRole("link",{name:/View the full path/}).click();
    await expect(page.locator("#path-the-first-word")).toBeVisible();
  } finally {
    await page.close();
  }
});

test("monograph links load the right molecule and dataset citations ignore filters", async ({page,request}) => {
  await page.goto("/hormones/oxytocin");
  const facts = page.locator("[data-quick-reference]");
  await expect(facts).toContainText("9 residues");
  await expect(facts.locator('a[href="#receptor-actions"]')).toHaveCount(1);
  await page.getByRole("link",{name:"Calculate molarity with this mass"}).click();
  await expect(page.locator('#concentration select:has(option[value="oxytocin"])')).toHaveValue("oxytocin");
  await page.goto("/hormones/oxytocin");
  await page.getByRole("link",{name:"Compare half-life evidence",exact:true}).click();
  await expect(page.locator("#pk tbody th")).toHaveText("Oxytocin");
  const dataset = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
    nodes.map(node=>JSON.parse(node.textContent!)).find(record=>record["@type"]==="Dataset"));
  expect(dataset.url).toBe("https://peptidehormone.com/tools/half-life#pk");
  expect(dataset.distribution.contentUrl).toBe("https://peptidehormone.com/data/half-lives.csv");
  const file = await request.get("/data/half-lives.csv");
  expect(file.headers()["x-robots-tag"]).toBe("noindex");
  expect(await file.text()).toContain(dataset.version);
  const cite = page.locator("[data-page-citation]");
  await cite.locator("summary").click();
  await expect(cite).not.toContainText("picks=");
  for (const name of ["RIS","BibTeX"]) {
    const link = cite.getByRole("link",{name});
    const href = await link.getAttribute("href");
    expect(decodeURIComponent(href!)).toContain(dataset.url);
    const [download] = await Promise.all([page.waitForEvent("download"),link.click()]);
    expect(await download.failure()).toBeNull();
  }
});

test("a missed spelling offers a named destination without changing the query", async ({page}) => {
  await page.goto("/search?q=semaglutdie");
  await expect(page.getByRole("main").getByRole("link", {name:"Semaglutide", exact:true})).toHaveAttribute("href","/hormones/semaglutide");
  await expect(page.getByRole("searchbox")).toHaveValue("semaglutdie");
  await page.getByRole("button",{name:"Search the reference", exact:true}).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("semaglutdie");
  await expect(dialog.getByRole("link",{name:"Semaglutide",exact:true})).toHaveAttribute("href","/hormones/semaglutide");
});

test("correction and final reading step are usable without scripts", async ({browser, baseURL}) => {
  const page = await browser.newPage({baseURL, javaScriptEnabled:false});
  try {
    await page.goto("/insights/the-half-that-did-nothing");
    const next = page.locator("[data-path-follow-up]");
    await expect(next).toHaveAttribute("href","/hormones/aod-9604#evidence");
    await page.getByRole("link",{name:/Correction · Two counts/}).click();
    await expect(page.locator("section:target")).toContainText("randomized 502");
    await page.locator("section:target h3 a").click();
    await next.click();
    await expect(page.locator("#evidence:target")).toBeVisible();
  } finally {
    await page.close();
  }
});
