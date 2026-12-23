import { expect, test } from "@playwright/test";

for (const [slug, receptors, terms, summary, pmid] of [
  ["ghrelin", [["GHS-R1a", "7F9Y"]], ["Ser3", "octanoyl", "16–28"], "28% more energy", "11739476"],
  ["pyy", [["Y2", "7YON"]], ["3–7 and 17–36", "8–16", "native arginine", "Tyr36"], "34-residue peptide", "12167864"],
  ["leptin", [["LEPR", "8AVF"]], ["engineered", "6.45 Å", "22–167"], "Metreleptin (Myalept)", "8717038"],
  ["somatostatin", [["SSTR2", "7T10"], ["SSTR4", "7XMS"]], ["Cys3", "Cys14", "lack coordinates"], "eight postmenopausal", "14715838"],
  ["octreotide", [["SSTR2", "7T11"], ["SSTR5", "8X8N"]], ["D-Trp4", "THR", "threoninol", "THO"], "1.7–1.9 hours", "38885377"],
  ["vasopressin", [["V2", "7DW9"]], ["Gly9", "Phe3", "Arg8"], "vasodilatory shock", "11091117"],
] as const) {
  const route = `/hormones/${slug}`;
  const plate = `#${slug}-structure`;
  const views = slug === "leptin" ? ["Complex", "Top", "Hormone"] : ["Complex", "Pocket", "Peptide"];
  const asset = (id: string, view: string) => `/artwork/${slug}/${id.toLowerCase()}-${view.toLowerCase()}-1440.webp`;

  test(`${slug} links the clinical context and loads each receptor view on demand`, async ({ page }) => {
    const images: string[] = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (path.startsWith(`/artwork/${slug}/`)) images.push(path);
    });
    await page.goto(route);
    const overview = page.locator("#overview");
    await expect(overview).toContainText(summary);
    await expect(overview.getByText("View sequence")).toHaveAttribute("href", "#mechanism");
    await expect(page.locator(`#evidence ~ ul li a[href*="${pmid}"]`).first()).toBeVisible();
    const figure = overview.locator(plate);
    await expect(figure.locator(".figure-mark")).toHaveText("Fig. 01");
    await figure.locator("picture img").evaluate((img: HTMLImageElement) => img.decode());
    expect(images).toHaveLength(1);
    for (const [receptor, id] of receptors) {
      if (receptors.length > 1) {
        const button = figure.getByRole("button", { name: receptor, exact: true });
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
      }
      const trigger = figure.getByRole("link", { name: `Enlarge ${receptor} complex` });
      await expect(trigger).toHaveAttribute("href", asset(id, "Complex"));
      await trigger.press("Enter");
      const viewer = page.getByRole("dialog", { name: new RegExp(id) });
      for (const view of views) {
        const button = viewer.getByRole("button", { name: view, exact: true });
        await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed", "true");
        const image = viewer.getByRole("img");
        await expect(image).toHaveAttribute("src", asset(id, view));
        await image.evaluate((img: HTMLImageElement) => img.decode());
      }
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await expect(figure.locator("[data-structure-viewer]:not([open]) img")).toHaveCount(0);
    }
  });

  test(`${slug} exposes model limits and full images without JavaScript`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
    await page.goto(route);
    const figure = page.locator(plate);
    await figure.locator("summary").click();
    const transcript = figure.locator(".figure-text-body");
    for (const term of terms) await expect(transcript).toContainText(term);
    for (const [receptor, id] of receptors) {
      await expect(transcript.getByRole("link", { name: `PDB ${id}` })).toHaveAttribute("href", `https://www.rcsb.org/structure/${id}`);
      for (const view of views) {
        await expect(transcript.getByRole("link", { name: `${receptor} · ${view}` })).toHaveAttribute("href", asset(id, view));
      }
    }
    await page.close();
  });
}
