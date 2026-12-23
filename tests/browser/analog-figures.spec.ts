import { expect, test } from "@playwright/test";
import plate from "../../src/lib/structures/cagrilintide.json";

test("cagrilintide switches receptor, source, legend and enlarged coordinates together", async ({ page }) => {
  const loaded: string[] = [];
  page.on("request", request => {
    if (request.url().includes("/artwork/cagrilintide/")) loaded.push(request.url());
  });
  await page.goto("/hormones/cagrilintide");
  const figure = page.locator("#cagrilintide-structure");
  await figure.locator("picture img").evaluate((img: HTMLImageElement) => img.decode());
  expect(loaded).toHaveLength(1);
  expect(loaded[0]).toContain("9bp3-complex");
  for (const { short, id, resolution } of plate.structures) {
    const button = figure.getByRole("button", { name: short, exact: true });
    await button.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(figure.getByRole("link", { name: `PDB ${id}` })).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
    const record = figure.locator('[aria-live="polite"]').first();
    await expect(record).toContainText(short === "CTR" ? "CTR alone" : `CTR + RAMP${short.at(-1)}`);
    await expect(record).toContainText(resolution.toFixed(2) + " Å");
    const trigger = figure.getByRole("link", { name: `Enlarge ${short} complex` });
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toHaveAccessibleName(`Cagrilintide and ${short} · ${id}`);
    for (const view of ["Complex", "Side", "Peptide", ...(short === "AMY1" ? ["9UWQ"] : [])]) {
      await dialog.getByRole("button", { name: view, exact: true }).press("Enter");
      const image = dialog.getByRole("img");
      const file = view === "9UWQ" ? "9uwq-alternate" : id.toLowerCase() + "-" + view.toLowerCase();
      await expect(image).toHaveAttribute("src", `/artwork/cagrilintide/${file}-1440.webp`);
      await image.evaluate((img: HTMLImageElement) => img.decode());
      if (view === "9UWQ") {
        await expect(dialog).toHaveAccessibleName(/9UWQ$/);
        await expect(dialog).toContainText("residues 1–31");
      }
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
  const overview = page.locator("#overview");
  await expect(overview).toContainText("6.0% to 10.8%");
  await expect(overview).toContainText("20.4% with cagrilintide plus semaglutide");
});

for (const [slug, checks] of [
  ["pramlintide", [["All three", 6, "three positions"], ["Pro25", 2, "alanine"], ["Pro28", 2, "first"], ["Pro29", 2, "second"]]],
  ["amycretin", [["Linker", 4, "Gly35"], ["GLP-1", 31, "Aib"], ["Amylin", 33, "36–68"], ["Lys31", 1, "C18"]]],
  ["survodutide", [["Lys24", 1, "C18"], ["Ac4c2", 1, "Ac4c"], ["Ala29", 1, "amidated alanine"]]],
  ["brenipatide", [["Lys17", 1, "C20"], ["D-Tyr1", 1, "D configuration"], ["Aib", 2, "2 and 20"], ["Methyl", 2, "α-methyltyrosine"]]],
] as const) {
  test(`${slug} highlights the selected sites and explains the chemistry`, async ({ page }) => {
    await page.goto(`/hormones/${slug}`);
    const figure = page.locator(`#${slug}-map`);
    await expect(figure.locator(".figure-mark")).toHaveText("Fig. 01");
    await expect(figure.locator("img")).toHaveCount(0);
    for (const [label, count, detail] of checks) {
      const button = figure.getByRole("button", { name: label, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(figure.locator('[data-selected="true"]')).toHaveCount(count);
      await expect(figure.locator('[aria-live="polite"]')).toContainText(detail);
    }
    await expect(page.locator("#overview").getByText("View sequence")).toHaveAttribute("href", "#mechanism");
    if (slug === "pramlintide") {
      await expect(page.locator("#overview")).toContainText("severe hypoglycemia");
      await expect(page.locator("#overview")).toContainText("FDA-approved uses");
    } else {
      await expect(page.locator("#overview")).toContainText("No FDA-approved indication");
    }
  });
}

test("all four maps and five cagrilintide records remain readable without scripting", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/hormones/cagrilintide");
  const figure = page.locator("#cagrilintide-structure");
  await figure.locator("summary").click();
  const text = figure.locator(".figure-text-body");
  for (const entry of [...plate.structures, plate.alternate]) {
    await expect(text.locator(`a[href$="/structure/${entry.id}"]`)).toBeVisible();
    await expect(text.locator(`a[href*="/artwork/cagrilintide/${entry.id.toLowerCase()}"]`)).toBeVisible();
  }
  for (const [slug, term] of [["pramlintide", "alanine"], ["amycretin", "Gly35"], ["survodutide", "Ac4c"], ["brenipatide", "α-methyltyrosine"]]) {
    await page.goto(`/hormones/${slug}`);
    const map = page.locator(`#${slug}-map`);
    await map.locator("summary").click();
    await expect(map.locator(".figure-text-body")).toContainText(term);
  }
  await page.close();
});
