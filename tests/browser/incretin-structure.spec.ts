import { expect, test } from "@playwright/test";
import retatrutide from "../../src/lib/structures/retatrutide-receptors.json";
import exenatide from "../../src/lib/structures/exenatide-receptors.json";
import gip from "../../src/lib/structures/gip-receptors.json";
import glucagon from "../../src/lib/structures/glucagon-receptors.json";
import glp1 from "../../src/lib/structures/glp-1-receptors.json";
import semaglutide from "../../src/lib/structures/semaglutide-receptors.json";
import tirzepatide from "../../src/lib/structures/tirzepatide-receptors.json";

for (const { name, structures, fullWidth, doi, length } of [
  { name: "Exenatide", structures: exenatide.structures, fullWidth: 960, doi: "10.1038/s41467-021-27760-0", length: 39 },
  { name: "GIP", structures: gip.structures, fullWidth: 960, doi: "10.7554/eLife.68719", length: 42 },
  { name: "Glucagon", structures: glucagon.structures, fullWidth: 960, doi: "10.1126/science.aaz5346", length: 29 },
  { name: "GLP-1", length: 30, structures: glp1.structures, fullWidth: 960, doi: "10.1016/j.molcel.2020.09.020" },
  { name: "Semaglutide", length: 31, structures: semaglutide.structures, fullWidth: 960, doi: "10.1016/j.celrep.2021.109374" },
  { name: "Retatrutide", structures: retatrutide.structures, fullWidth: 720, doi: "10.1038/s41421-024-00700-0" },
  { name: "Tirzepatide", structures: tirzepatide.structures, fullWidth: 960, doi: "10.1073/pnas.2116506119" },
]) {
  const slug = name.toLowerCase();
  const path = `/hormones/${slug}`;
  const single = structures.length === 1;
  const plateId = single ? `#${slug}-complex` : `#${slug}-complexes`;
  const labelFor = (short: string) => single ? `Enlarge ${short} ${slug} complex` : `Enlarge ${short} structure`;

  test(`${name} opens receptor-specific coordinate views and restores keyboard focus`, async ({ page }) => {
    const images: string[] = [];
    page.on("request", request => {
      const url = new URL(request.url());
      if (url.pathname.startsWith(`/artwork/${slug}/`)) images.push(url.pathname);
    });
    await page.goto(path);
    const plate = page.locator(plateId);
    await expect(plate.locator(".figure-mark")).toHaveText("Fig. 01");
    await expect(plate.locator("picture img")).toHaveCount(structures.length);
    expect(images.filter(url => !url.includes("-complex-"))).toEqual([]);
    const heights = await plate.locator("picture img").evaluateAll(imgs =>
      imgs.map(img => img.getBoundingClientRect().height));
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(3);
    expect(Math.min(...heights)).toBeGreaterThan(100);

    for (const { short, id, peptideResiduesModelled } of structures) {
      const trigger = plate.getByRole("link", { name: labelFor(short) });
      await trigger.press("Enter");
      const dialog = page.getByRole("dialog", { name: `${name} and ${short} · ${id}` });
      await expect(dialog).toBeVisible();
      await expect(dialog).toContainText(slug === "glp-1" || slug === "semaglutide" ? "residues 7–36" : `residues 1–${peptideResiduesModelled}`);
      for (const label of ["Complex", "Pocket", "Peptide"]) {
        const button = dialog.getByRole("button", { name: label, exact: true });
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        const img = dialog.getByRole("img");
        const width = label === "Complex" ? fullWidth : 1200;
        await expect(img).toHaveAttribute("src", `/artwork/${slug}/${id.toLowerCase()}-${label.toLowerCase()}-${width}.webp`);
        await img.evaluate((el: HTMLImageElement) => el.decode());
      }
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
    }
  });

  test(`${name} source records and full-size images remain accessible without JavaScript`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(path);
    const plate = page.locator(plateId);
    await plate.locator("summary").click();
    const transcript = plate.locator(".figure-text-body");
    for (const { id, short, resolution, peptideResiduesModelled } of structures) {
      const link = plate.getByRole("link", { name: `PDB ${id}` });
      await expect(link).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
      if (slug === "glp-1") {
        await expect(plate).toContainText("Cryo-EM · 2.10 Å");
        await expect(transcript).toContainText("all 30 residues of GLP-1(7–36) amide, from His7 to Arg36");
        await expect(transcript).not.toContainText("Lys26");
      } else if (slug === "exenatide") {
        await expect(plate).toContainText("3.70 Å");
        await expect(transcript).toContainText("synthetic exendin-4");
        await expect(transcript).toContainText("His1 to Asn28");
        await expect(transcript).toContainText("unresolved C-terminal residues 29–39");
      } else if (slug === "gip") {
        await expect(plate).toContainText("2.98 Å");
        await expect(transcript).toContainText("residues 1–30");
        await expect(transcript).toContainText("unresolved C-terminal segment (31–42)");
      } else if (slug === "glucagon") {
        await expect(plate).toContainText("3.70 Å");
        await expect(transcript).toContainText("Chain E contains all 29 residues");
      } else if (single) {
        await expect(plate).toContainText("Cryo-EM · 2.50 Å");
        await expect(transcript).toContainText("residues 7–36 in GLP-1 numbering");
        await expect(transcript).toContainText("part of the linker attached to Lys26");
        await expect(transcript).toContainText("lacks the terminal Gly37 and the C18 fatty diacid");
      } else {
        const record = transcript.getByRole("listitem").filter({ hasText: short });
        await expect(record).toContainText(`PDB ${id}, ${resolution.toFixed(2)} Å`);
        await expect(record).toContainText(`residues 1–${peptideResiduesModelled}`);
      }
      const full = plate.getByRole("link", { name: labelFor(short) });
      await expect(full).toHaveAttribute("href", `/artwork/${slug}/${id.toLowerCase()}-complex-${fullWidth}.webp`);
    }
    await expect(transcript).toContainText(`${length ?? 39} residues`);
    await expect(plate.locator(".figure-credit a")).toHaveAttribute("href", `https://doi.org/${doi}`);
    await page.close();
  });
}

test("the retatrutide monograph separates the clinical result, regulatory record and preclinical evidence", async ({ page }) => {
  await page.goto("/hormones/retatrutide");
  const header = page.locator("#overview");
  await expect(header).toContainText("No FDA-approved indication");
  await expect(header.locator('a[href="#regulatory"]')).toContainText("Investigational");
  await expect(header.locator('a[href="#evidence"]')).toHaveText("Clinical evidence");
  await expect(header).toContainText("Lilly reported greater weight loss with retatrutide than with tirzepatide in TRIUMPH-5");
  await expect(header.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
  const claims = page.locator("#evidence ~ ul li");
  await expect(claims.filter({ hasText: "Preclinical studies" }).locator("a")).toHaveAttribute("href", /35985340/);
  await expect(claims.filter({ hasText: "Obesity · TRIUMPH-1" }).locator("a")).toHaveAttribute("href", /42814954/);
  await expect(claims.filter({ hasText: "TRANSCEND-T2D-2 · sponsor report" })).toContainText("TRANSCEND-T2D-2");
  await expect(claims.filter({ hasText: "TRIUMPH-5 · sponsor report" })).toContainText("TRIUMPH-5");
});

test("tirzepatide distinguishes product uses, human islets and clinical comparisons", async ({ page }) => {
  await page.goto("/hormones/tirzepatide");
  const header = page.locator("#overview");
  await expect(header.locator('a[href="#regulatory"]')).toHaveText("FDA-approved uses");
  await expect(header).toContainText(/Mounjaro.*type 2 diabetes.*Zepbound.*weight management.*sleep apnea/);
  await expect(header.locator('a[href="#evidence"]')).toHaveText("Clinical evidence");
  await expect(header).toContainText("GIP receptor’s share unresolved");
  await expect(header.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
  const claims = page.locator("#evidence ~ ul li");
  for (const [heading, source] of [
    ["Drug development", "30473097"],
    ["Laboratory evidence · human pancreatic islets", "37277609"],
    ["SURMOUNT-1 · placebo comparison", "35658024"],
    ["SURMOUNT-5 · semaglutide comparison", "10.1056/NEJMoa2416394"],
  ]) {
    await expect(claims.filter({ hasText: heading }).locator("a")).toHaveAttribute("href", new RegExp(source));
  }
});

test("semaglutide separates approved uses, human half-life and trial endpoints", async ({ page }) => {
  await page.goto("/hormones/semaglutide");
  const header = page.locator("#overview");
  await expect(header.locator('a[href="#regulatory"]')).toHaveText("FDA-approved uses");
  await expect(header).toContainText(/Ozempic and Rybelsus treat type 2 diabetes.*Wegovy.*weight management/);
  await expect(header.locator('a[href="#pharmacokinetics"]')).toHaveText("Half-life");
  await expect(header).toContainText("cannot tell you how long appetite suppression lasts");
  await expect(header.locator('a[href="#evidence"]')).toHaveText("Clinical evidence");
  await expect(header.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
  const claims = page.locator("#evidence ~ ul li");
  await expect(claims.filter({ hasText: "STEP 1 · weight change" }).locator("a")).toHaveAttribute("href", /33567185/);
  await expect(claims.filter({ hasText: "SELECT · cardiovascular events" }).locator("a")).toHaveAttribute("href", /37952131/);
});

test("native GLP-1 separates hormone physiology from approvals for receptor agonists", async ({ page }) => {
  await page.goto("/hormones/glp-1");
  const header = page.locator("#overview");
  await expect(header.locator('a[href="#regulatory"]')).toContainText("Endogenous signal");
  await expect(header).toContainText("FDA approvals apply to medicines");
  await expect(header.locator('a[href="#evidence"]')).toHaveText("Insulin secretion");
  await expect(header.locator('a[href="#pharmacokinetics"]')).toHaveText("Half-life");
  await expect(header).toContainText("DPP-4 cleaves the peptide after Ala8");
  await expect(header.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
  const claim = page.locator("#evidence ~ ul li").filter({ hasText: "DPP-4 cleavage · physiology review" });
  await expect(claim.locator("a")).toHaveAttribute("href", /17928588/);
});

test("GIP and glucagon distinguish physiological evidence from product status", async ({ page }) => {
  for (const [slug, status, claim, source] of [
    ["gip", "Endogenous signal", "oral and intravenous glucose", "3522621"],
    ["glucagon", "FDA-approved uses", "Hepatic glucose production", "12626323"],
  ]) {
    await page.goto(`/hormones/${slug}`);
    await expect(page.locator('#overview a[href="#regulatory"]')).toContainText(status);
    await expect(page.locator('#overview a[href="#mechanism"]')).toHaveText("View sequence");
    const note = page.locator("#evidence ~ ul li").filter({ hasText: claim });
    await expect(note.locator("a")).toHaveAttribute("href", `https://pubmed.ncbi.nlm.nih.gov/${source}/`);
  }
});
