import { expect, test } from "@playwright/test";

for (const [slug, id, method, views, terms] of [
  ["amylin", "2L86", "Solution NMR", ["Monomer", "Ring", "Ensemble"], ["micelles", "Cys2", "Cys7", "20 models", "no receptor"]],
  ["eloralintide", "7TYF", "Cryo-EM · 2.20 Å", ["Receptor", "Side", "RAMP1"], ["rat amylin", "chain R", "chain E", "no binding pose for eloralintide"]],
  ["liraglutide", "9YT1", "Solution NMR", ["Monomer", "Lipid", "Ensemble"], ["20 models", "Lys26", "C16", "No receptor"]],
  ["insulin", "6SOF", "Cryo-EM · 4.30 Å", ["Complex", "Top", "Chains"], ["ectodomain", "four insulin molecules", "21 residues", "30"]],
] as const) {
  const route = `/hormones/${slug}`;
  const plate = `#${slug}-structure`;
  const asset = (label: string) => `/artwork/${slug}/${id.toLowerCase()}-${label.toLowerCase()}-1440.webp`;

  test(`${slug} loads alternate views on demand and returns focus`, async ({ page }) => {
    const images: string[] = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith(`/artwork/${slug}/`)) images.push(path);
    });
    await page.goto(route);
    const figure = page.locator(plate);
    await expect(figure.locator(".figure-mark")).toHaveText("Fig. 01");
    await figure.locator("picture img").evaluate((el: HTMLImageElement) => el.decode());
    expect(images).toHaveLength(1);
    expect(images[0]).toContain(`-${views[0].toLowerCase()}-`);
    const trigger = figure.getByRole("link", { name: /^Enlarge/ });
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: new RegExp(id) });
    for (const label of views) {
      const button = dialog.getByRole("button", { name: label, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const image = dialog.getByRole("img");
      await expect(image).toHaveAttribute("src", asset(label));
      await image.evaluate((el: HTMLImageElement) => el.decode());
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  });

  test(`${slug} states the scope of the coordinates without JavaScript`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(route);
    const figure = page.locator(plate);
    await expect(figure).toContainText(method);
    await expect(figure.getByRole("link", { name: `PDB ${id}` })).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
    await expect(figure.getByRole("link", { name: /^Enlarge/ })).toHaveAttribute("href", asset(views[0]));
    await figure.locator("summary").click();
    for (const term of terms) await expect(figure.locator(".figure-text-body")).toContainText(term);
    await page.close();
  });
}

test("eloralintide keeps the receptor, chemical map and clinical populations distinct", async ({ page }) => {
  await page.goto("/hormones/eloralintide");
  await expect(page.locator("#eloralintide-structure .figure-caption-serif")).toContainText("AMY1 receptor only. No eloralintide.");
  const overview = page.locator("#overview");
  await expect(overview).toContainText("No FDA-approved indication");
  await expect(overview).toContainText("263 adults without type 2 diabetes");
  await expect(overview).toContainText("separate trial in adults with obesity and type 2 diabetes");
  await overview.getByText("View sequence").click();
  const map = page.locator("#eloralintide-map");
  await expect(map.locator("svg circle[r='15']")).toHaveCount(37);
  await expect(map).toContainText("γ-Glu1, Orn11, αMePhe15, NMeAsn22");
  await map.locator("summary").click();
  await expect(map.locator(".figure-text-body")).toContainText("methylene thioacetal (S–CH₂–S) links Cys2 and Cys7");
  await expect(map.locator(".figure-text-body")).toContainText("Lys26 to a C20 fatty diacid");
  const claims = page.locator("#evidence ~ ul li");
  await expect(claims.filter({ hasText: "Eloralintide alone · phase 2" }).locator("a")).toHaveAttribute("href", /41207310/);
  await expect(claims.filter({ hasText: "phase 2b sponsor report" }).locator('a[href*="NCT06603571"]')).toHaveCount(1);
});

test("approved product summaries link to their regulatory records and study sources", async ({ page }) => {
  for (const [slug, phrase, heading, pmid] of [
    ["insulin", "Injected preparations can act for hours", "Discovery of insulin", "33261522"],
    ["exenatide", "immediate-release exenatide", "Isolation of exendin-4", "1313797"],
    ["liraglutide", "Saxenda is approved for chronic weight management", "LEADER · cardiovascular outcomes", "27295427"],
  ]) {
    await page.goto(`/hormones/${slug}`);
    const overview = page.locator("#overview");
    await expect(overview.locator('a[href="#regulatory"]')).toHaveText("FDA-approved uses");
    await expect(overview).toContainText(phrase);
    await expect(overview.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
    const claim = page.locator("#evidence ~ ul li").filter({ hasText: heading });
    await expect(claim.locator("a")).toHaveAttribute("href", `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`);
  }
});
