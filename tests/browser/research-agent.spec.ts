import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({page}) => {
  await page.route("**/api/pass", route => route.fulfill({ json: {
    enabled: true, token: "fixture", remaining: 5, limit: 5, pass: false, checkoutUrl: null
  }}));
});

const url = "https://pubmed.ncbi.nlm.nih.gov/123/";
const agent = (page: Page) => page.locator("[data-agent-state]");
async function ask(page: Page, question: string) {
  await page.getByRole("textbox", { name: "Research question" }).fill(question);
  await page.getByRole("button", { name: "Ask", exact: true }).click();
}

test("Gate 2 · searches, cited-source tiers, unresolved records and tab-local history", async ({ page }, info) => {
  await page.clock.install();
  const answers = [
    { grounding: "empty", content: "No matching record was retrieved.", searches: [{ source: "PubMed", query: "fixture", outcome: "empty" }] },
    { grounding: "records", content: `See [the record](${url}).`, citesRecord: true, citations: [{ url, tier: "clinical", resolved: true }], weakest: "clinical" },
    { grounding: "records", content: `See [unmatched study](${url}).`, citesRecord: false, citations: [{ url, tier: null, resolved: false }], weakest: null },
  ];
  await page.route("**/api/chat", route => route.fulfill({ json: answers.shift() }));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/research");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "idle");
  await expect(page.getByRole("heading", { name: "Research agent", exact: true })).toBeInViewport();
  await ask(page, "Search for fixture");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "no-grounding");
  await expect(page.getByText("PubMed · fixture · empty")).toBeVisible();
  await expect(page.getByText("Weakest cited source tier · Unknown")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  if (info.project.name === "desktop") {
    for (const width of [320, 768, 1280, 1920]) {
      await page.setViewportSize({width, height: width === 320 ? 568 : 900});
      await page.screenshot({ path: info.outputPath(`research-${width}.png`) });
    }
  }
  await page.setViewportSize(info.project.use.viewport!);
  await page.clock.fastForward(21000);
  await ask(page, "Find a clinical study");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "complete");
  await expect(page.getByText("Weakest cited source tier · Clinical")).toBeVisible();
  await expect(agent(page).locator(`a[href="${url}"]`)).toHaveCount(2);
  await page.clock.fastForward(21000);
  await ask(page, "Check another reference");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "citation-failed");
  await expect(page.getByText("(unresolved)", {exact: true})).toBeVisible();
  await page.goto("/catalog");
  await page.goto("/research");
  await expect(page.getByText("Check another reference", {exact:true})).toBeVisible();
  await page.getByRole("button", { name: "Clear transcript" }).click();
  await expect(page.getByRole("heading", { name: "Research agent", exact: true })).toBeInViewport();
  await page.reload();
  await expect(agent(page)).toHaveAttribute("data-agent-state", "idle");
  await expect(page.getByText("Check another reference")).toHaveCount(0);
});

test("Gate 2 · offline, throttled and failed requests preserve the draft for retry", async ({ context, page }) => {
  await page.route("**/api/chat", route => route.fulfill({ status: 429, json: {} }));
  await page.goto("/research");
  await expect(page.getByText("You have 5 questions today.")).toBeVisible();
  await page.clock.install();
  await context.setOffline(true);
  await expect(agent(page)).toHaveAttribute("data-agent-state", "offline");
  const input = page.getByRole("textbox", { name: "Research question" });
  await input.fill("Retry this question");
  await expect(page.getByRole("button", { name: "Ask", exact: true })).toBeDisabled();
  await context.setOffline(false);
  await ask(page, "Retry this question");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "rate-limited");
  await expect(input).toHaveValue("Retry this question");
  await page.clock.fastForward(21000);
  await page.route("**/api/chat", route => route.fulfill({ status: 502, json: {error: "Try again."} }));
  await ask(page, "Retry this question");
  await expect(agent(page)).toHaveAttribute("data-agent-state", "error");
  await expect(input).toHaveValue("Retry this question");
});

test("Gate 2 · slow first token, reduced-motion streaming and cancellation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/research");
  await page.evaluate(() => {
    const original = window.fetch;
    window.fetch = async (input, init) => {
      if (input !== "/api/chat") return original(input, init);
      const body = new ReadableStream({
        start(controller) {
          window.addEventListener("fixture-token", () => controller.enqueue(new TextEncoder().encode('{"delta":"Partial answer"}\n')), { once: true });
          init?.signal?.addEventListener("abort", () => controller.error(new DOMException("Stopped", "AbortError")));
        },
      });
      return new Response(body, { headers: { "Content-Type": "application/x-ndjson" } });
    };
  });
  await ask(page, "Show the sources");
  await expect(page.getByText("Researching — checking sources…")).toBeVisible({timeout: 300});
  await expect(agent(page)).toHaveAttribute("data-agent-state", "composing");
  await expect(page.getByText(/Still working · \d+s elapsed/)).toBeVisible();
  await page.evaluate(() => window.dispatchEvent(new Event("fixture-token")));
  await expect(agent(page)).toHaveAttribute("data-agent-state", "streaming");
  await expect(page.getByText("Partial answer")).toHaveCSS("animation-name", "none");
  await page.getByRole("button", {name:"Stop", exact:true}).click();
  await expect(agent(page)).toHaveAttribute("data-agent-state", "stopped");
  await expect(page.getByText("Partial answer")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Partial answer")).toBeVisible();
});

test("Gate 2 · research links remain available without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/research");
    await expect(page.getByRole("link", {name: "Browse the molecule catalog"})).toHaveAttribute("href", "/catalog");
    await expect(page.getByRole("link", {name: "read the research essays"})).toHaveAttribute("href", "/insights");
  } finally {
    await context.close();
  }
});

test("experiment shows plain limits, 500 characters, cooldown and no purchase offer", async ({page}) => {
  await page.route("**/api/pass", route => route.fulfill({json:{
    enabled:true, billing:false, pass:false, remaining:1, limit:5, token:"fixture", busy:true, checkoutUrl:null
  }}));
  await page.route("**/api/chat", route => route.fulfill({json:{
    content:"A cited answer", quota:{ remaining:0, limit:5 }
  }}));
  await page.goto("/research");
  await expect(page.getByText("You have 1 question today.")).toBeVisible();
  await expect(page.getByText(/busy, expect a short wait/)).toBeVisible();
  const input=page.getByLabel("Research question");
  await input.fill("x".repeat(501));
  await expect(input).toHaveValue("x".repeat(500));
  await input.press("Enter");
  await expect(page.getByText("That's your 5 for today. Back tomorrow.")).toBeVisible();
  await expect(page.getByRole("button",{name:/Ask \(\d+s\)/})).toBeDisabled();
  await expect(page.locator('a[href*="/research/pass"],[data-pass-code]')).toHaveCount(0);
});

test("a held question survives reload and resumes once without a second draft", async ({page}) => {
  let held = false;
  let claims = 0;
  await page.route("**/api/pass", route => route.fulfill({ json: {
    enabled:true, billing:false, pass:false, remaining:held?4:5, limit:5, token:"signed-fixture",
    readyAt:held ? Date.now()-2000 : 0, checkoutUrl:null
  }}));
  await page.route("**/api/chat", async route => {
    const input = route.request().postDataJSON();
    expect(input.token).toBe("signed-fixture");
    expect(input.website).toBe("");
    if (input.resume) {
      claims++;
      held=false;
      return route.fulfill({json:{question:"Test reservation",content:"The reserved response.",quota:{remaining:4,readyAt:0}}});
    }
    held = true;
    return route.fulfill({status:202,json:{queued:true,quota:{remaining:4,readyAt:Date.now()+86400000}}});
  });
  await page.goto("/research");
  await expect(page.getByText("You have 5 questions today.")).toBeVisible();
  await ask(page,"Test reservation");
  await expect(page.getByText(/Your question is queued/)).toBeVisible();
  await page.reload();
  await expect(page.getByText("The reserved response.")).toBeVisible();
  await expect(page.getByText("Test reservation",{exact:true})).toHaveCount(1);
  await expect(page.getByText("You have 4 questions today.")).toBeVisible();
  expect(claims).toBe(1);
});

test("status outage blocks requests and retry keeps the draft without submitting", async ({page}) => {
  let attempts = 0;
  let sent = 0;
  await page.route("**/api/pass", route => route.fulfill(++attempts === 1
    ? { status: 503, json: { enabled: false } }
    : { json: { enabled: true, token: "fixture", remaining: 5, limit: 5, pass: false, checkoutUrl: null } }));
  await page.route("**/api/chat", route => { sent++; return route.abort(); });
  await page.goto("/research?draft=Study%20question");
  const draft = page.getByLabel("Research question");
  await expect(page.getByText(/temporarily unavailable/)).toBeVisible();
  await expect(draft).toHaveValue("Study question");
  const button = page.getByRole("button", {name:"Ask",exact:true});
  await expect(button).toBeDisabled();
  await draft.press("Enter");
  await page.getByRole("button", {name:"Retry connection"}).click();
  await expect(button).toBeEnabled();
  await expect(draft).toHaveValue("Study question");
  expect(sent).toBe(0);
});
