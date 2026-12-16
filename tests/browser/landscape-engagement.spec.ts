import { expect, test } from "@playwright/test";

test("report engagement is scoped, deduplicated and limited to aggregate labels", async ({ page }) => {
  await page.route("**/insights/script*.js*", route => route.abort());
  await page.addInitScript(() => {
    type Event = { type: string; url: string };
    let sanitize = (event: Event) => event;
    const events: unknown[] = [];
    window.va = (kind, value) => {
      if (kind === "beforeSend") sanitize = value as typeof sanitize;
      if (kind !== "event") return;
      const { name, data } = value as { name: string; data: unknown };
      if (!name.startsWith("landscape_")) return;
      events.push({ name, data, url: sanitize({ type: kind, url: location.href }).url });
      document.body.dataset.events = JSON.stringify(events);
    };
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async () => {
        if (document.body.dataset.denied) throw new Error("blocked");
      },
    } });
  });
  await page.goto("/pipeline?private=discard");
  const section = page.locator("#q4-2026");
  const events = () => page.evaluate(() => JSON.parse(document.body.dataset.events ?? "[]"));
  await expect(section).not.toBeInViewport();
  expect(await events()).toEqual([]);
  await page.locator('a[href="#q4-2026"]').click();
  await expect.poll(events).toHaveLength(1);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(section).not.toBeInViewport();
  await section.scrollIntoViewIfNeeded();

  // Exercise link activation without leaving the test page.
  await page.evaluate(() => {
    document.addEventListener("click", event => {
      if (event.target instanceof Element && event.target.closest("a")) event.preventDefault();
    }, true);
  });
  const expected: { name: string; data: Record<string, string> }[] = [
    { name: "landscape_viewed", data: { edition: "2026-q4" } },
  ];
  const downloads = section.locator("a[download]");
  for (const link of await downloads.all()) {
    const format = (await link.getAttribute("href"))!.split(".").pop()!;
    await link.click();
    expected.push({ name: "landscape_download_clicked", data: { edition: "2026-q4", format } });
  }
  for (const [host, source] of [["clinicaltrials.gov", "ClinicalTrials.gov"], ["www.accessdata.fda.gov", "FDA"], ["www.fda.gov", "FDA"]]) {
    await section.locator(`a[href^="https://${host}/"]`).first().press("Enter");
    expected.push({ name: "landscape_source_opened", data: { edition: "2026-q4", source } });
  }
  await section.locator('a[href^="/hormones/"]').first().click();
  const copy = section.getByRole("button", { name: "Copy citation" });
  for (const format of ["Plain text", "APA", "Vancouver"]) {
    await section.getByLabel("Citation format").selectOption(format);
    await copy.click();
    await expect(section.getByRole("status")).toHaveText("Citation copied.");
    expected.push({ name: "landscape_citation_copied", data: { edition: "2026-q4", format } });
  }
  await page.evaluate(() => { document.body.dataset.denied = "yes"; });
  await copy.click();
  await expect(section.getByRole("status")).toContainText("manually");
  expect(await events()).toEqual(expected.map(event => ({
    ...event, url: new URL("/pipeline", page.url()).href,
  })));
});
