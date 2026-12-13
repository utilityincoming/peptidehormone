import { expect, test } from "@playwright/test";
import { createRequire } from "node:module";
const { parse } = createRequire(process.cwd()+"/package.json")("next/dist/compiled/node-html-parser");

test("one agent invitation per route, one shared funding line and editorial credits", async ({request}, info) => {
  if (info.project.name === "mobile") {
    const html = await (await request.get("/research/pass")).text();
    if (process.env.BILLING_ENABLED !== "true") expect(html).not.toContain("js.stripe.com");
    return;
  }
  test.setTimeout(180000);
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  expect(paths.length).toBeGreaterThan(400);
  expect(paths.filter(path => path.startsWith("/research/answers/"))).toEqual([]);
  paths.push("/research/pass","/research/pass/success","/updates/confirm","/search","/a-missing-page");
  async function check(path:string) {
    const response = await request.get(path);
    expect(response.status(),path).toBe(path==="/a-missing-page" ? 404 : 200);
    const doc = parse(await response.text());
    await response.dispose();
    doc.querySelectorAll("style,script").forEach((node: {remove():void}) => node.remove());
    const text=doc.querySelector("body").text.replace(/\s+/g," ");
    const links=doc.querySelectorAll('a[href="/research"],a[href^="/research?"]');
    expect(links.length,path).toBe(path==="/research" ? 0 : 1);
    expect(doc.querySelectorAll('a[href^="/research?q="]').length,path).toBe(0);
    if (/^\/(hormones|insights)\//.test(path)) {
      const credit = doc.querySelector("[data-editor]")?.text;
      expect(credit,path).toMatch(path.startsWith("/hormones/") ? /^Reviewed by the editorial team · .+/ : /Published \d{4}-\d{2}-\d{2}/);
      expect(links[0].text,path).toContain("Ask the agent about");
    }
    if (path.startsWith("/hormones/")) {
      expect(doc.querySelectorAll("blockquote").length, path).toBe(1);
      expect(text.search(/In the literature|Selected literature/), path).toBeGreaterThan(text.indexOf("Ask the agent about"));
    }
    if (process.env.BILLING_ENABLED !== "true") {
      expect(doc.querySelectorAll('a[href="/research/pass"],#checkout-form').length,path).toBe(0);
      if (["/","/methodology"].includes(path)) {
        expect(text,path).toContain("Nothing here is sold. The agent is free while we test it, with a daily question limit so it stays affordable.");
      }
    }
    expect(text.match(/\bfree\b/gi)?.length || 0,path).toBeLessThanOrEqual(1);
    expect(doc.querySelectorAll("h1,h2,h3,h4,h5,h6").some((h:{text:string})=>/^free\b/i.test(h.text.trim())),path).toBe(false);
  }
  for(let i=0;i<paths.length;i+=4) await Promise.all(paths.slice(i,i+4).map(check));
});
