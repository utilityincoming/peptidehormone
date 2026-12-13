import { test, expect } from "@playwright/test";

test("last free question through embedded checkout, receipt and redemption", async ({page}, info) => {
  if (process.env.BILLING_ENABLED !== "true") {
    await page.goto("/research/pass");
    await expect(page.getByText(/not yet on sale/)).toBeVisible();
    await expect(page.locator("#checkout-form,script[src*='stripe.com']")).toHaveCount(0);
    const result = await page.request.post("/api/create-checkout-session");
    expect(result.status()).toBe(404);
    expect(await (await page.request.get("/api/pass/price")).json()).toEqual({ price: null });
    return;
  }
  let remaining = 1;
  let pass = false;
  const code = "PH-TEST-PASS-DEMO-12345678";
  await page.route("**/api/pass", async route => {
    if (route.request().method() === "POST") pass = route.request().postDataJSON().code === code;
    await route.fulfill({ json: { enabled: true, token: "fixture", pass, remaining, limit: 1, checkoutUrl: "/research/pass" } });
  });
  await page.route("**/api/chat", route => route.fulfill(pass
    ? { json: { content: "Pass answer" } }
    : remaining > 0 ? { json: { content: "Free answer", quota: {remaining: --remaining} } }
    : { status: 402, json: { checkoutUrl: "/research/pass" } }));
  await page.route("**/api/create-checkout-session", route => route.fulfill({json: {
    client_secret: "cs_test_fixture", publishableKey: "pk_test_fixture",
  }}));
  await page.route("https://js.stripe.com/**", route => route.fulfill({ contentType: "application/javascript",
    body: `window.Stripe = key => ({initCheckoutFormSdk: () => ({
      createForm: () => ({
        mount: selector => document.querySelector(selector).innerHTML = '<button>Test payment</button>',
        on: (_, confirm) => document.querySelector('#checkout-form button').onclick = confirm
      }),
      loadActions: async () => ({type:'success', actions:{ confirm: async () => ({type:'success'}) }})
    })})` }));
  await page.route("**/api/pass/receipt", route => route.fulfill({json:{code}}));
  await page.goto("/research");
  const input = page.getByLabel("Research question");
  await expect(page.getByText(/You have 1 question/)).toBeVisible();
  await input.fill("First question");
  await input.press("Enter");
  await expect(page.getByText("Free answer")).toBeVisible();
  await input.fill("Follow up");
  await input.press("Enter");
  await page.getByRole("link", {name:"Research Pass"}).click();
  await page.getByText("Test payment").click();
  await expect(page.getByText(code)).toBeVisible();
  await page.screenshot({path: info.outputPath("receipt.png")});
  await page.getByText("Open the Research agent").click();
  await page.getByLabel("Research Pass code").fill(code);
  await page.getByText("Redeem code", {exact:true}).click();
  await expect(page.getByText(/Research Pass active/)).toBeVisible();
  await input.fill("Another question");
  await input.press("Enter");
  await expect(page.getByText("Pass answer")).toBeVisible();
});
