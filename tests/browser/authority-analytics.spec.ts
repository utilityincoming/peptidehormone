import { expect, test, type Page } from "@playwright/test";

// Let the actual Next SDK enqueue its callbacks. Replace only the remote
// script, so no test traffic reaches Vercel and no queue exists at first paint.
async function capture(page: Page) {
  if (page.url() === "about:blank") {
    await page.route("**/insights/script*.js*", route => route.abort());
    await page.goto("/research?draft=private&q=secret&utm_source=test#discard");
  } else {
    await page.reload();
  }
  await expect.poll(() => page.evaluate(() => window.vaq?.some(([kind]) => kind === "pageview"))).toBe(true);
  await page.evaluate(() => {
    type Event = { type: string; url: string };
    let beforeSend = (event: Event) => event;
    const records: unknown[] = [];
    document.body.dataset.events = "[]";
    window.va = (kind, value) => {
      if (kind === "beforeSend") {
        beforeSend = value as typeof beforeSend;
        return;
      }
      const event = beforeSend({ type: kind, url: location.href });
      if (kind === "pageview") document.body.dataset.view = event.url;
      if (kind === "event") {
        records.push({ ...(value as object), url: event.url });
        document.body.dataset.events = JSON.stringify(records);
      }
    };
    for (const [kind, value] of window.vaq ?? []) {
      if (kind === "beforeSend" || kind === "pageview" || kind === "event") window.va(kind, value);
    }
  });
}

const records = (page: Page) => page.evaluate(() => JSON.parse(document.body.dataset.events!));

test("delayed analytics counts a fresh browser, reload and returning session once", async ({ page, baseURL }) => {
  await page.route("**/api/pass", route => route.fulfill({ json: { enabled: false } }));
  const event = (name: string) => ({ name, url: new URL("/research", baseURL).href });
  await capture(page);
  await expect(page.locator("body")).toHaveAttribute("data-view", new URL("/research?utm_source=test", baseURL).href);
  expect(await records(page)).toEqual([event("experiment_visitor"), event("experiment_session")]);
  await capture(page);
  expect(await records(page)).toEqual([]);
  await page.evaluate(() => {
    const key = "ph-authority-1";
    const state = JSON.parse(localStorage.getItem(key)!);
    state.start = state.last = Date.now() - 31 * 60_000;
    localStorage.setItem(key, JSON.stringify(state));
  });
  await capture(page);
  expect(await records(page)).toEqual([event("experiment_session"), event("experiment_return")]);
});

test("storage denial leaves the page usable without fabricating visitors", async ({ page }) => {
  await page.route("**/api/pass", route => route.fulfill({ json: { enabled: false } }));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", { get() { throw new Error("blocked"); } });
  });
  await capture(page);
  expect(await records(page)).toEqual([]);
  await expect(page.getByRole("heading", { name: "Research agent", exact: true })).toBeVisible();
});

test("accepted questions emit anonymous first and second events independently of attempts", async ({ page, baseURL }) => {
  await page.clock.install();
  await page.route("**/api/pass", route => route.fulfill({ json: {
    enabled: true, billing: false, token: "fixture", remaining: 5, limit: 5, pass: false,
  } }));
  await page.route("**/api/chat", route => route.fulfill({ json: {
    grounding: "empty", content: "Fixture answer", searches: [],
  } }));
  await capture(page);
  const input = page.getByRole("textbox", { name: "Research question" });
  for (const question of ["First fixture", "Second fixture"]) {
    if (question === "Second fixture") await page.clock.fastForward(21_000);
    await input.fill(question);
    await page.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(page.locator("[data-agent-state]")).toHaveAttribute("data-agent-state", "no-grounding");
  }
  expect(await records(page)).toEqual([
    "experiment_visitor", "experiment_session",
    "agent_question_submitted", "experiment_asker", "agent_answer_received",
    "agent_question_submitted", "experiment_second_question", "agent_answer_received",
  ].map(name => ({ name, url: new URL("/research", baseURL).href })));
});
