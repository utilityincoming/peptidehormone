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
