import { expect, test } from "@playwright/test";

test("research visitors can read an example without submitting a question", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/chat", route => {
    requests++;
    return route.abort();
  });
  await page.goto("/research");
  const example = page.getByRole("link", { name: /Read a worked example/ });
  await expect(example).toBeInViewport();
  await example.click();
  await expect(page).toHaveURL(/\/insights\/two-residues-apart$/);
  expect(requests).toBe(0);
});

test("the comparer opens a useful pair and preserves shared selections and attribution", async ({ page }) => {
  await page.goto("/tools/compare?utm_source=fixture");
  const pair = page.getByRole("region", { name: "Selected pair" });
  await expect(pair).toContainText("Semaglutide and Tirzepatide");
  await expect(pair).toContainText("~7 days");
  await expect(pair).toContainText("~5 days");
  await expect(page.getByLabel("Add molecule")).toBeEnabled();
  await page.getByLabel("Add molecule").selectOption("oxytocin");
  await expect(pair).toHaveCount(0);
  expect(new URL(page.url()).searchParams.get("utm_source")).toBe("fixture");
  await page.goto("/tools/compare?ids=tirzepatide,semaglutide");
  await expect(pair).toContainText("Tirzepatide and Semaglutide");
  await pair.getByRole("link").click();
  await expect(page).toHaveURL(/\/compare\/semaglutide-vs-tirzepatide$/);
  await page.goto("/tools/compare?ids=oxytocin,bpc-157");
  await expect(pair).toContainText("Oxytocin");
  await expect(pair.getByRole("link")).toHaveCount(0);
});

test("the homepage half-life example carries its molecule through to the curve", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Model retatrutide’s half-life" }).click();
  await expect(page.getByLabel("Load from catalog")).toHaveValue("retatrutide");
  await expect(page.getByRole("link", { name: "Molecule profile", exact: true })).toHaveAttribute("href", "/hormones/retatrutide");
  await expect(page.getByText(/The model reaches 25%/)).toBeInViewport();
  await page.getByRole("link", { name: "View the curve" }).click();
  await expect(page.locator("#modeled-curve")).toBeFocused();
  await page.reload();
  await expect(page.getByLabel("Load from catalog")).toHaveValue("retatrutide");
  await page.getByRole("button", { name: "BPC-157", exact: true }).click();
  await expect(page.getByText(/Catalog half-life · Unknown/)).toBeVisible();
  await expect(page.getByRole("link", { name: "View the curve" })).toHaveCount(0);
});

test("eloralintide readers can reach the trial and the amylin comparison directly", async ({ page }) => {
  await page.goto("/hormones/eloralintide");
  const links = page.getByRole("navigation", { name: "Eloralintide evidence and comparison" });
  await links.getByRole("link", { name: "Read the phase 2 evidence" }).press("Enter");
  const evidence = page.getByRole("region", { name: "Eloralintide phase 2 evidence" });
  await expect(evidence.getByRole("heading")).toBeFocused();
  await expect(evidence.getByRole("link", { name: "Read the peer-reviewed trial" })).toHaveAttribute("href", "https://pubmed.ncbi.nlm.nih.gov/41207310/");
  await links.getByRole("link", { name: "Compare with amylin" }).click();
  await expect(page).toHaveURL(/\/compare\/amylin-vs-eloralintide$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/amylin/i);
});
