import { expect, test, type Page } from "@playwright/test";
import { getHormone } from "../../src/lib/hormones";
import { aminoReportHeadings, aminoReportSearchTerms, peptiraReports, supplierNote } from "../../src/lib/supplier-notes";

async function openLibrary(page: Page, slug: string) {
  const note = supplierNote(getHormone(slug)!)!;
  const url = new URL(note.href);
  // Inspect the public library without sending affiliate attribution.
  const response = await page.goto(url.origin + url.pathname, { waitUntil: "load" });
  expect(response?.ok(), `${url.pathname} returned ${response?.status()}`).toBe(true);
}

test("AminoClub first-page certificate headings remain visible", async ({ page }) => {
  await openLibrary(page, Object.keys(aminoReportHeadings)[0]);
  for (const [slug, heading] of Object.entries(aminoReportHeadings)) {
    await expect.soft(page.locator("main").getByRole("heading", { name: heading!, exact: true }).first(), slug).toBeVisible();
  }
});

test("AminoClub compound searches return matching certificate headings", async ({ page }) => {
  await openLibrary(page, Object.keys(aminoReportSearchTerms)[0]);
  const search = page.locator("main").getByRole("searchbox");
  for (const [slug, term] of Object.entries(aminoReportSearchTerms)) {
    await search.fill(term!);
    await expect.soft(page.locator("main").getByRole("heading", { name: term!, exact: true }).first(), slug).toBeVisible();
  }
});

test("Peptira report anchors still identify the expected products", async ({ page }) => {
  await openLibrary(page, Object.keys(peptiraReports)[0]);
  for (const [slug, report] of Object.entries(peptiraReports)) {
    const title = page.locator(`[id="${report!.id}"]`).getByTestId("coa-title");
    await expect.soft(title, slug).toHaveText(report!.title);
  }
});
