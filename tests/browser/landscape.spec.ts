import { expect, test } from "@playwright/test";

test("the fixed landscape remains independent of ladder filters and exposes its sources", async ({ page, request }) => {
  await page.goto("/pipeline");
  const edition = page.locator("#q4-2026");
  await page.locator('#pipeline-family').selectOption({ label: "Neuropeptides" });
  await page.getByLabel("Sort by").selectOption("Readout");
  await page.locator('a[href="#q4-2026"]').click();
  await expect(edition).toBeInViewport();
  await expect(edition).toContainText("51 of 60");
  await expect(edition.locator("figure")).toHaveCount(2);
  const files = await edition.locator("a[download]").evaluateAll(links => links.map(link => link.getAttribute("href")!));
  expect(files).toHaveLength(8);
  expect(files.filter(file => file.endsWith(".png"))).toHaveLength(2);
  await edition.getByText("CSV data dictionary").click();
  await expect(edition.locator("details dt")).toHaveCount(14);
  const citation = edition.getByRole("region", { name: "Cite this report" });
  const url = "https://peptidehormone.com/pipeline#q4-2026";
  await expect(citation.getByRole("link", { name: url })).toHaveAttribute("href", url);
  await expect(citation.locator("time")).toHaveAttribute("datetime", "2026-12-14");
  await expect(citation.getByRole("link", { name: /BibTeX/ })).toHaveAttribute("download", "");
  for (const file of files) {
    const response = await request.get(file);
    expect(response.status()).toBe(200);
    if (file.endsWith(".png")) {
      const bytes = await response.body();
      expect(bytes.subarray(1, 4).toString()).toBe("PNG");
      expect(bytes.readUInt32BE(16)).toBe(1800);
      expect(bytes.readUInt32BE(20)).toBe(1172);
      continue;
    }
    const text = await response.text();
    if (file.endsWith(".csv")) {
      for (const field of text.split("\n")[0].split(",")) {
        await expect(edition.locator("details").getByText(field, { exact: true })).toBeVisible();
      }
    }
    if (file.endsWith(".svg")) {
      expect(text).toContain("<svg");
      expect(text).toContain("ClinicalTrials.gov");
    } else if (file.endsWith("trials.csv")) {
      expect(new Set(text.match(/^NCT\d{8}/gm)).size).toBe(60);
      expect(text.match(/https:\/\/clinicaltrials.gov\/study\/NCT\d{8}/g)).toHaveLength(60);
    } else if (file.endsWith(".ris")) {
      expect(text).toContain("TY  - RPRT");
      expect(text).toContain("AU  - Peptide Hormone");
      expect(text).toContain(`TI  - ${await citation.locator("cite").innerText()}`);
      expect(text).toContain("DA  - 2026/12/14");
      expect(text).toContain(`UR  - ${url}`);
      expect(text.trim()).toMatch(/ER  -$/);
    } else if (file.endsWith(".bib")) {
      expect(text).toContain("@techreport{PeptideHormone2026Q4,");
      expect(text).toContain("{{Peptide Hormone}}");
      expect(text).toContain(`{{${await citation.locator("cite").innerText()}}}`);
      expect(text).toContain("{2026-12-14}");
      expect(text).toContain(`{${url}}`);
    } else {
      expect(text.trim().split("\n")).toHaveLength(81);
    }
  }
  await edition.locator('a[href="#phase-ladder"]').click();
  await expect(page.locator("#phase-ladder")).toBeInViewport();
  await expect(page.locator("#pipeline-family")).toHaveValue("Neuropeptides");
  await expect(page.getByLabel("Sort by")).toHaveValue("Readout");
});

test("the landscape and five monographs link to each other and the registry", async ({ page }) => {
  test.setTimeout(120_000);
  const studies = [
    ["eloralintide", "NCT07900633"],
    ["semaglutide", "NCT07879612"],
    ["tirzepatide", "NCT07979920"],
    ["maridebart-cafraglutide", "NCT07866066"],
    ["oxytocin", "NCT07853924"],
  ];
  await page.goto("/pipeline#q4-2026");
  const profiles = page.getByRole("region", { name: "Five molecules in the registry" });
  const paths = await profiles.locator("a").evaluateAll(links => links.map(link => link.getAttribute("href")));
  expect(paths).toEqual(studies.map(([slug]) => `/hormones/${slug}`));
  for (const [slug, id] of studies) {
    await page.goto(`/hormones/${slug}`);
    const note = page.getByLabel("Q4 2026 trial registration");
    await expect(note.getByText(id)).toHaveAttribute("href", `https://clinicaltrials.gov/study/${id}`);
    await expect(note.getByRole("link", { name: /trial landscape/ })).toHaveAttribute("href", "/pipeline#q4-2026");
  }
});

test("the Q4 dataset describes the published snapshot and its CSV downloads", async ({ page }) => {
  await page.goto("/pipeline");
  const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.flatMap(script => JSON.parse(script.textContent!)["@graph"] ?? []));
  const datasets = graph.filter(node => node["@type"] === "Dataset");
  expect(datasets).toHaveLength(1);
  const [dataset] = datasets;
  const url = "https://peptidehormone.com/pipeline";
  const edition = page.locator("#q4-2026");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", url);
  expect(graph.find(node => node["@id"] === url).hasPart).toEqual({ "@id": dataset["@id"] });
  expect(dataset["@id"]).toBe(url + "#q4-2026");
  expect(dataset.url).toBe(dataset["@id"]);
  expect(dataset.name).toBe((await edition.locator("h2").innerText()).trim());
  expect(dataset.datePublished).toBe(await edition.locator("time").getAttribute("datetime"));
  expect(dataset.temporalCoverage).toBe("2026-10-01/2026-12-14");
  expect(dataset.description).toContain("60 distinct interventional trials");
  const files = await edition.locator('a[download][href$=".csv"]').evaluateAll(links =>
    links.map(link => new URL(link.getAttribute("href")!, "https://peptidehormone.com").href));
  expect(files).toHaveLength(2);
  expect(dataset.distribution).toEqual(files.map(contentUrl => expect.objectContaining({
    "@type": "DataDownload", contentUrl, encodingFormat: "text/csv",
  })));
});

test("readers can copy every citation format or select it manually", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (value: string) => {
        if (document.body.dataset.denyCopy) throw new Error("Permission denied");
        document.body.dataset.copied = value;
      } },
    });
  });
  await page.goto("/pipeline#cite-q4-2026");
  const section = page.getByRole("region", { name: "Cite this report" });
  for (const [format, marker] of [["Plain text", "Published"], ["APA", "(2026, December 14)"], ["Vancouver", "[Internet]"]]) {
    await section.getByLabel("Citation format").selectOption(format);
    await expect(section.locator("p")).toContainText(marker);
    const citation = await section.locator("p").innerText();
    expect(citation).toContain("https://peptidehormone.com/pipeline#q4-2026");
    await section.getByRole("button", { name: "Copy citation" }).click();
    await expect(page.locator("body")).toHaveAttribute("data-copied", citation);
  }
  const vancouver = await section.locator("p").innerText();
  expect(vancouver).toMatch(/\[cited \d{4} [A-Z][a-z]{2} \d{1,2}\]/);
  await page.evaluate(() => { document.body.dataset.denyCopy = "true"; });
  await section.getByRole("button", { name: "Copy citation" }).click();
  await expect(section.getByRole("status")).toContainText("manually");
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(vancouver);
});
