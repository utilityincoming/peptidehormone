import { expect, test } from "@playwright/test";
import { structures } from "../../src/lib/structures/retatrutide-receptors.json";

const path = "/hormones/retatrutide";
const plateId = "#retatrutide-complexes";

test("each receptor opens only its own coordinate views and restores keyboard focus", async ({ page }) => {
  const images: string[] = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (url.pathname.startsWith("/artwork/retatrutide/")) images.push(url.pathname);
  });
  await page.goto(path);
  const plate = page.locator(plateId);
  await expect(plate.locator(".figure-mark")).toHaveText("Fig. 01");
  await expect(plate.locator("picture img")).toHaveCount(3);
  expect(images.filter(url => !url.includes("-complex-"))).toEqual([]);
  const heights = await plate.locator("picture img").evaluateAll(imgs =>
    imgs.map(img => img.getBoundingClientRect().height));
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(3);
  expect(Math.min(...heights)).toBeGreaterThan(100);

  for (const { short, id, peptideResiduesModelled } of structures) {
    const trigger = plate.getByRole("link", { name: `Enlarge ${short} structure` });
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: `Retatrutide and ${short} · ${id}` });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(`residues 1–${peptideResiduesModelled}`);
    for (const label of ["Complex", "Pocket", "Peptide"]) {
      const button = dialog.getByRole("button", { name: label, exact: true });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const img = dialog.getByRole("img");
      const width = label === "Complex" ? 720 : 1200;
      await expect(img).toHaveAttribute("src", `/artwork/retatrutide/${id.toLowerCase()}-${label.toLowerCase()}-${width}.webp`);
      await img.evaluate((el: HTMLImageElement) => el.decode());
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  }
});

test("the three source records and full-size images remain accessible without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto(path);
  const plate = page.locator(plateId);
  await plate.locator("summary").click();
  const transcript = plate.locator(".figure-text-body");
  for (const { id, short, resolution, peptideResiduesModelled } of structures) {
    const link = plate.getByRole("link", { name: `PDB ${id}` });
    await expect(link).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
    const record = transcript.getByRole("listitem").filter({ hasText: short });
    await expect(record).toContainText(`PDB ${id}, ${resolution.toFixed(2)} Å`);
    await expect(record).toContainText(`residues 1–${peptideResiduesModelled}`);
    const full = plate.getByRole("link", { name: `Enlarge ${short} structure` });
    await expect(full).toHaveAttribute("href", `/artwork/retatrutide/${id.toLowerCase()}-complex-720.webp`);
  }
  await expect(transcript).toContainText("39 residues");
  await expect(plate.locator(".figure-credit a")).toHaveAttribute("href", "https://doi.org/10.1038/s41421-024-00700-0");
  await page.close();
});

test("the retatrutide monograph separates the clinical result, regulatory record and preclinical evidence", async ({ page }) => {
  await page.goto(path);
  const header = page.locator("#overview");
  await expect(header).toContainText("No FDA-approved indication");
  await expect(header.locator('a[href="#regulatory"]')).toContainText("Investigational");
  await expect(header.locator('a[href="#evidence"]')).toHaveText("Clinical evidence");
  await expect(header).toContainText("the trial never isolated glucagon’s contribution");
  await expect(header.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
  const claims = page.locator("#evidence ~ ul li");
  await expect(claims.filter({ hasText: "Preclinical studies" }).locator("a")).toHaveAttribute("href", /35985340/);
  await expect(claims.filter({ hasText: "Obesity · TRIUMPH-1" }).locator("a")).toHaveAttribute("href", /42814954/);
  await expect(claims.filter({ hasText: "sponsor report" })).toContainText("TRANSCEND-T2D-2");
});
