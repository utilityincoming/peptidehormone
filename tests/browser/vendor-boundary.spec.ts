import { expect, test } from "@playwright/test";
import { VENDORS } from "../../src/lib/affiliate";

test("only availability pages publish outbound vendor links", async ({ page, request }, info) => {
  test.skip(info.project.name !== "desktop", "The server-rendered link destinations are shared by both layouts.");
  test.setTimeout(180_000);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const paths = Array.from((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g), match => new URL(match[1]).pathname);
  expect(paths).toContain("/available");
  const hosts = VENDORS.map(vendor => new URL(vendor.base).hostname.replace(/^www\./, ""));
  for (const path of [...new Set([...paths, "/research/pass", "/search"])]) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const links = await page.evaluate(({ html, hosts }) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return Array.from(doc.querySelectorAll("a[href]")).map(anchor => ({
        href: anchor.getAttribute("href")!, rel: anchor.getAttribute("rel") || "",
      })).filter(({ href, rel }) => hosts.includes(new URL(href, "https://peptidehormone.com").hostname.replace(/^www\./, "")) || rel.split(/\s+/).includes("sponsored"));
    }, { html: await response.text(), hosts });
    if (path === "/available" || path.startsWith("/available/")) {
      expect(links.length, path).toBeGreaterThan(0);
      for (const link of links) expect(link.rel.split(/\s+/), path).toEqual(expect.arrayContaining(["sponsored", "nofollow"]));
    } else {
      expect(links, path).toEqual([]);
    }
    await response.dispose();
  }
});

test("the agent keeps citations readable and offers checkout after free questions run out", async ({ page }) => {
  await page.route("**/api/pass", route => route.fulfill({json:{
    enabled:true, pass:false, remaining:1, limit:5, checkoutUrl:"/research/pass",
  }}));
  let exhausted = false;
  await page.route("**/api/chat", route => route.fulfill(exhausted
    ? {status:402, json:{}}
    : {json:{content:"[Study](https://pubmed.ncbi.nlm.nih.gov/123/) and [store](https://peptira.com/r/example)", citesRecord:true, quota:{remaining:0}}}));
  await page.goto("/research");
  await expect(page.getByText("1 of 5 free questions left today")).toBeVisible();
  const checkout = page.getByRole("link", {name:"Get a Research Pass"});
  await expect(checkout).toHaveCount(0);
  const input = page.getByRole("textbox", { name: "Research question" });
  await input.fill("Check the study");
  await page.getByRole("button", {name:"Ask",exact:true}).click();
  await expect(page.getByRole("link", {name:"Study",exact:true})).toBeVisible();
  await expect(page.getByRole("link", {name:"store",exact:true})).toHaveCount(0);
  await expect(page.getByText(/Study and store/)).toBeVisible();
  exhausted = true;
  await input.fill("Check another study");
  await page.getByRole("button", {name:"Ask",exact:true}).click();
  await expect(checkout).toHaveAttribute("href", "/research/pass");
  await expect(input).toHaveValue("Check another study");
});
