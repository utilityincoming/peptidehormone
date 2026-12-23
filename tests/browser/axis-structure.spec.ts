import { expect, test } from "@playwright/test";

for (const [slug, records, terms, study, routeCount] of [
  ["pth", [["PTH1R", "8FLQ"]], ["84 residues", "PTH(1–34)", "1–32"], "8954021", 2],
  ["pthrp", [["PTH1R", "8FLR"]], ["PTHrP(1–36)", "PTHrP(1–34)", "1–32"], "35953108", 2],
  ["calcitonin", [["CTR", "7TYO"], ["AMY2", "7TYH"]], ["Cys1–Cys7", "Pro32", "RAMP2"], "12632184", 2],
  ["cck", [["Gs", "7MBX"], ["Gq chimera", "7MBY"]], ["Tyr2", "Phe8", "engineered G protein"], "17940422", 3],
  ["secretin", [["SCTR", "6WI9"]], ["His1", "Val27", "4.30 Å"], "16992627", 3],
  ["motilin", [["MLNR", "8IBV"]], ["Phe1", "Asn19", "20–22"], "34153172", 3],
  ["apelin", [["APJ", "8XZG"]], ["[Pyr1]apelin-13", "pyroglutamate", "Phe13"], "20385929", 2],
  ["elabela", [["Monomer", "7W0O"], ["Dimer", "7W0N"]], ["15 of 32", "18–32", "single Gi"], "24316148", 2],
  ["growth-hormone", [["GHR", "3HHR"]], ["two growth hormone receptors", "Phe191"], "19470622", 3],
  ["igf-1", [["IGF-1R", "5U8Q"]], ["crystal assembly", "48 of 70", "39–63"], "39930003", 3],
  ["igf-2", [["Open", "6VWG"], ["Closed", "6VWI"]], ["54 IGF-2 residues", "receptor head"], "PMC9221339", 3],
  ["ghrh", [["GHRHR", "7CZ5"]], ["Tyr1", "Ser28", "29–44"], "2874984", 3],
  ["myostatin", [["FST288", "3HH2"]], ["mouse myostatin", "human follistatin-288", "109"], "9139826", 2],
  ["follistatin", [["FST315", "2P6A"], ["FST288", "3HH2"]], ["282 of 315", "278 of 288", "mouse myostatin"], "9785474", 2],
  ["activin-a", [["ActRIIB", "1S4Y"], ["FST315", "2P6A"]], ["mouse activin", "human follistatin-315", "116"], "34520530", 2],
  ["crh", [["CRHR1", "6P9X"]], ["Glu2", "Asn34", "33 of 41"], "29719288", 2],
  ["acth", [["MC2R", "8GY7"]], ["MRAP1", "first 18 residues", "39 residues"], "27547198", 2],
  ["alpha-msh", [["MC1R", "7F4D"], ["MC3R", "8W8W"]], ["Tyr2", "Ser1", "terminal modifications"], "9523335", 2],
] as const) {
  const structure = `#${slug}-structure`;
  const url = `/hormones/${slug}`;
  const pocket = ["pth", "pthrp", "calcitonin", "cck", "secretin", "motilin", "apelin", "elabela", "ghrh", "crh", "acth", "alpha-msh"].includes(slug);
  const views = ["Complex", pocket ? "Pocket" : "Side", slug === "follistatin" ? "Follistatin" : pocket ? "Peptide" : "Hormone"];
  const image = (id: string, view: string) => `/artwork/axes/${id.toLowerCase()}-${view.toLowerCase()}-1440.webp`;

  test(`${slug} switches structures and follows the pathway by keyboard`, async ({ page }) => {
    const files: string[] = [];
    page.on("request", req => {
      if (req.url().includes("/artwork/axes/")) files.push(req.url());
    });
    await page.goto(url);
    const plate = page.locator(structure);
    await expect(plate.locator(".figure-mark")).toHaveText("Fig. 01");
    await expect(page.locator(`#evidence ~ ul li a[href*="${study}"]`).first()).toBeVisible();
    await plate.locator("picture img").evaluate((img: HTMLImageElement) => img.decode());
    expect(files).toHaveLength(1);
    for (const [label, id] of records) {
      if (records.length > 1) {
        const option = plate.getByRole("button", { name: label, exact: true });
        await option.press("Enter");
        await expect(option).toHaveAttribute("aria-pressed", "true");
      }
      const trigger = plate.getByRole("link", { name: `Enlarge ${label} complex` });
      await expect(trigger).toHaveAttribute("href", image(id, "Complex"));
      await trigger.press("Enter");
      const dialog = plate.getByRole("dialog", { name: new RegExp(id) });
      for (const view of views) {
        const button = dialog.getByRole("button", { name: view, exact: true });
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(dialog.getByRole("img")).toHaveAttribute("src", image(id, view));
        await dialog.getByRole("img").evaluate((img: HTMLImageElement) => img.decode());
      }
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
    const pathway = page.locator("#axis-pathway");
    const options = pathway.getByRole("group", { name: "Pathway views" }).getByRole("button");
    await expect(options).toHaveCount(routeCount);
    const descriptions = new Set();
    for (const choice of await options.all()) {
      await choice.press("Enter");
      await expect(choice).toHaveAttribute("aria-pressed", "true");
      descriptions.add(await pathway.locator("[aria-live]").textContent());
      if (slug === "elabela" && await choice.textContent() === "Assemblies") {
        await expect(pathway.locator("[aria-live]")).toContainText("two peptides and one Gi");
      } else {
        await expect(pathway.locator('.figure-plate-inset a[href^="/hormones/"]').first()).toBeVisible();
      }
      expect(await pathway.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    }
    expect(descriptions.size).toBe(routeCount);
  });

  test(`${slug} keeps all source links, coordinates and routes available without JavaScript`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(url);
    const plate = page.locator(structure);
    await plate.locator("summary").click();
    const text = plate.locator(".figure-text-body");
    for (const term of terms) await expect(text).toContainText(term);
    for (const [label, id] of records) {
      await expect(text.getByRole("link", { name: `PDB ${id}` })).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
      for (const view of views) {
        await expect(text.getByRole("link", { name: `${label} · ${view}` })).toHaveAttribute("href", image(id, view));
      }
    }
    const pathway = page.locator("#axis-pathway");
    await pathway.locator("summary").click();
    await expect(pathway.locator(".figure-text-body p")).toHaveCount(routeCount);
    await expect(pathway.locator(".figure-credit a").first()).toBeVisible();
    await page.close();
  });
}
