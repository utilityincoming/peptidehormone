import { expect, test, type Page } from "@playwright/test";

// Plated routes so far. Rollout adds routes here until every figure is plated.
const ROUTES = [
  "/", "/hormones/retatrutide", "/hormones/tirzepatide", "/hormones/oxytocin",
  "/hormones/tesamorelin", "/hormones/sermorelin", "/hormones/cjc-1295", "/hormones/ipamorelin",
  "/hormones/igf-1-lr3", "/hormones/aod-9604", "/hormones/leuprolide", "/hormones/goserelin",
  "/hormones/cetrorelix", "/hormones/thymosin-beta-4", "/hormones/tb-500", "/hormones/bpc-157",
  "/hormones/pt-141", "/hormones/lanreotide", "/hormones/pasireotide", "/hormones/trh",
  "/hormones/kisspeptin", "/hormones/gnrh", "/hormones/fsh", "/hormones/lh", "/hormones/hcg",
  "/hormones/anp", "/hormones/bnp", "/hormones/cnp",
  "/hormones/pth", "/hormones/pthrp", "/hormones/calcitonin", "/hormones/cck",
  "/hormones/secretin", "/hormones/motilin", "/hormones/apelin", "/hormones/elabela",
  "/hormones/growth-hormone", "/hormones/ghrh", "/hormones/igf-1", "/hormones/igf-2",
  "/hormones/activin-a", "/hormones/follistatin", "/hormones/myostatin",
  "/hormones/crh", "/hormones/acth", "/hormones/alpha-msh",
  "/hormones/ghrelin", "/hormones/pyy", "/hormones/leptin",
  "/hormones/somatostatin", "/hormones/octreotide", "/hormones/vasopressin",
  "/hormones/cagrilintide", "/hormones/amylin", "/hormones/pramlintide",
  "/hormones/amycretin", "/hormones/survodutide", "/hormones/brenipatide",
  "/hormones/eloralintide", "/hormones/liraglutide", "/hormones/exenatide", "/hormones/insulin",
  "/hormones/gip", "/hormones/glucagon", "/hormones/glp-1", "/hormones/semaglutide", "/hormones/thymosin-alpha-1",
  "/tools/half-life", "/tools/compare?ids=oxytocin,vasopressin", "/tools/compare?ids=semaglutide,tirzepatide", "/compare/semaglutide-vs-tirzepatide", "/methodology", "/pipeline",
  "/families/neuropeptides", "/why-peptides", "/what-is-a-peptide-hormone",
];

function luminance(rgb: string): number {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g)!.slice(0, 3).map(Number).map((c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a: string, b: string) => {
  const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (hi + 0.05) / (lo + 0.05);
};

async function plateInks(page: Page, selector: string) {
  return page.locator(selector).evaluate((plate) => {
    const style = getComputedStyle(plate);
    const probe = (v: string) => {
      const el = document.createElement("i");
      el.style.color = `var(${v})`;
      plate.append(el);
      const c = getComputedStyle(el).color;
      el.remove();
      return c;
    };
    return { ligand: probe("--plate-ligand"), receptor: probe("--plate-receptor"), inset: probe("--plate-inset"), pair: style.getPropertyValue("--plate-receptor") };
  });
}

// The site's own teal and oxblood. Inside a plate the receptor ink is the
// family's, so neither may be painted there.
const SITE_INKS = ["rgb(15, 94, 99)", "rgb(122, 43, 43)"];
async function siteInksIn(plate: import("@playwright/test").Locator) {
  return plate.evaluate((root, banned) => {
    const hits: string[] = [];
    for (const el of [root, ...root.querySelectorAll("*")]) {
      const s = getComputedStyle(el);
      for (const v of [s.color, s.fill, s.stroke, s.borderTopColor, s.borderLeftColor, s.backgroundColor])
        if (banned.some((b) => v.startsWith(b))) hits.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""} ${v}`);
    }
    return [...new Set(hits)].slice(0, 5);
  }, SITE_INKS);
}

for (const route of ROUTES) {
  test(`${route}: every plate carries a mark, caption, source and text version`, async ({ page }) => {
    await page.goto(route);
    const plates = page.locator("figure.figure-plate");
    expect(await plates.count()).toBeGreaterThan(0);
    // Zero figures outside the plate primitive, numbered in reading order.
    expect(await page.locator("figure:not(.figure-plate)").count()).toBe(0);
    const marks = await plates.locator(".figure-mark").allTextContents();
    expect(marks).toEqual(marks.map((_, i) => `Fig. ${String(i + 1).padStart(2, "0")}`));
    for (const plate of await plates.all()) {
      await expect(plate.locator(".figure-mark")).toHaveText(/^Fig\. \d{2}$/);
      await expect(plate.locator(".figure-caption-serif")).not.toBeEmpty();
      await expect(plate.locator(".figure-credit")).toContainText(/Source/);
      await expect(plate.locator("details.figure-text > summary")).toHaveText("Full text version");
      expect(((await plate.locator(".figure-text-body").textContent()) ?? "").length).toBeGreaterThan(40);
      const id = await plate.getAttribute("id");
      const inks = await plateInks(page, `#${id}`);
      expect(ratio(inks.ligand, inks.inset), `${id} ligand/inset`).toBeGreaterThanOrEqual(3);
      expect(ratio(inks.receptor, inks.inset), `${id} receptor/inset`).toBeGreaterThanOrEqual(3);
      expect(ratio(inks.ligand, inks.receptor), `${id} ligand/receptor`).toBeGreaterThanOrEqual(3);
      expect(await siteInksIn(plate), `${id} prints the site's teal or oxblood`).toEqual([]);
    }
  });
}

test("the retatrutide comparison separates three deposited panels from the relay to cAMP", async ({ page }) => {
  await page.goto("/");
  const section = page.getByRole("region", { name: "How retatrutide engages three receptors" });
  const plate = section.locator("#retatrutide-propagation");
  await expect(plate).toBeVisible();
  await expect(section.getByText("U.S. regulatory status", { exact: true })).toBeVisible();
  for (const href of ["/insights/the-triple-agonist", "/insights/is-there-a-glp-4", "/tools/half-life?molecule=retatrutide#catalog-result"]) {
    await expect(section.locator(`a[href="${href}"]`)).toBeVisible();
  }
  await expect(page.getByText("One peptide, three receptors", { exact: true })).toHaveCount(0);
  const svg = plate.locator("svg[role=img]").first();
  await expect(svg.locator("[data-coords]")).toHaveCount(3);
  await expect(svg.locator("text")).toHaveText(["10 Å", "10 Å", "10 Å"]);
  await expect(plate).not.toContainText(/cAMP|Gαs|membrane|schematic/i);
  await expect(plate.locator(".figure-legend li")).toHaveCount(3);
  await expect(page.locator("#retatrutide-propagation + #retatrutide-relay .figure-mark")).toHaveText("Fig. 03");
  await expect(page.locator("#retatrutide-relay [data-node=receptor]")).toHaveCount(3);
  await expect(page.locator("#retatrutide-relay [data-node=effector]")).toHaveCount(4);
  await expect(page.locator("#retatrutide-relay [data-node=messenger]")).toHaveText("cAMP ↑");
  for (const id of ["8YW3", "8YW4", "8YW5"]) await expect(plate.getByRole("link", { name: new RegExp(`PDB ${id}`) })).toBeVisible();
  await expect(plate).toContainText("10 Å");
  await expect(plate.locator(".figure-text-body")).toContainText("fatty-acid side chain, the G protein and the stabilizing nanobody");
  await expect(page.locator("main section").first().locator('img[src*="oxytocin-pocket"]')).toHaveCount(0);
});

test("the traces keep their inks without CSS", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => el.remove()));
  const strokes = await page.locator("#retatrutide-propagation svg[role=img] path").evaluateAll((paths) =>
    [...new Set(paths.map((p) => getComputedStyle(p).stroke))]);
  expect(strokes).not.toContain("none");
  expect(strokes).toEqual(expect.arrayContaining(["rgb(183, 120, 5)", "rgb(3, 61, 61)"]));
});

test("native disclosures dim just their own plate without moving it", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const frames = page.locator("figure .figure-plate-frame");
  for (const plate of await page.locator("figure").all()) {
    const summary = plate.locator("details.figure-text > summary");
    await expect(summary).toHaveText("Full text version");
    await expect(plate.locator(".figure-text-body")).toBeHidden();
    const frame = plate.locator(".figure-plate-frame");
    const top = () => frame.evaluate(el => Math.round(el.getBoundingClientRect().top + scrollY));
    const before = await top();
    await summary.click();
    await expect(plate.locator(".figure-text-body")).toBeVisible();
    await expect(frame).toHaveCSS("opacity", "0.65");
    expect(await top()).toBe(before);
    await summary.click();
    for (const item of await frames.all()) await expect(item).toHaveCSS("opacity", "1");
  }
  await page.close();
});

test("both relays label their three node types and distinguish steps from ring guides", async ({ page }) => {
  await page.goto("/");
  for (const key of ["oxytocin", "retatrutide"]) {
    const relay = page.locator(`#${key}-relay`);
    await expect(relay.locator("[data-coords]")).toHaveCount(0);
    for (const [kind, shape] of [["receptor", "path"], ["effector", "rect"], ["messenger", "circle"]]) {
      const nodes = relay.locator(`[data-node=${kind}]`);
      expect(await nodes.count()).toBeGreaterThan(0);
      for (const node of await nodes.all()) {
        await expect(node.locator(shape)).toHaveCount(1);
        await expect(node.locator("text")).toHaveText(/\S/);
      }
    }
    for (const step of await relay.locator("[data-step=cited]").all()) await expect(step).toHaveCSS("stroke-dasharray", "none");
  }
});

test("the oxytocin plate bounds all coordinates and the next figure carries the Gq relay", async ({ page }) => {
  await page.goto("/");
  const plate = page.locator("#oxytocin-propagation");
  await expect(plate).toBeVisible();
  await expect(plate.locator(".figure-mark")).toHaveText("Fig. 04");
  await expect(plate.getByRole("list", { name: "Oxytocin amino acid sequence" }).locator("li")).toHaveCount(9);
  const svg = plate.locator("svg[role=img]");
  await expect(svg).toContainText("10 Å");
  await expect(svg).not.toContainText(/Gαq|PLCβ|schematic/);
  const relay = page.locator("#oxytocin-propagation + #oxytocin-relay");
  await expect(relay.locator(".figure-mark")).toHaveText("Fig. 05");
  await expect(relay.locator("[data-ring]")).toHaveCount(4);
  await expect(relay.locator(".figure-caption-serif")).toContainText("Ring spacing shows order, not distance or time.");
  for (const step of ["Gαq", "PLCβ", "IP₃", "Ca²⁺", "DAG", "PKC"]) await expect(relay).toContainText(step);
  await expect(relay.locator(".figure-text-body")).toContainText("Gq is a major OXTR signaling route, not its only coupling partner.");
  await expect(plate.getByRole("link", { name: /PDB 7RYC/ }).first()).toBeVisible();
  // Every receptor and ligand vertex lies inside the solid boundary ring.
  const inside = await svg.evaluate((el) => {
    const ring = el.querySelector("circle[data-boundary]")!;
    const [cx, cy, r] = ["cx", "cy", "r"].map((a) => Number(ring.getAttribute(a)));
    const coords = [...el.querySelectorAll("path[data-coords]")]
      .flatMap((p) => [...(p.getAttribute("d") ?? "").matchAll(/[ML]\s*(-?[\d.]+)[ ,](-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]));
    return { n: coords.length, worst: Math.max(...coords.map(([x, y]) => Math.hypot(x - cx, y - cy))) - r };
  });
  expect(inside.n).toBeGreaterThan(500);
  expect(inside.worst).toBeLessThan(0);
});

test("the oxytocin plate keeps its inks without CSS", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => el.remove()));
  const strokes = await page.locator("#oxytocin-propagation svg[role=img] path").evaluateAll((paths) =>
    [...new Set(paths.map((p) => getComputedStyle(p).stroke))]);
  expect(strokes).not.toContain("none");
  expect(strokes).toEqual(expect.arrayContaining(["rgb(183, 120, 5)", "rgb(41, 47, 105)"]));
});

test("every plated essay numbers its figures in reading order, each with caption, source and text version", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Plate structure does not depend on the viewport.");
  test.setTimeout(180_000);
  const { readdirSync, readFileSync } = await import("node:fs");
  const essays = readdirSync("src/app/insights", { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((slug) => { try { return readFileSync(`src/app/insights/${slug}/page.tsx`, "utf8").includes("<EssayPlate "); } catch { return false; } });
  expect(essays.length).toBeGreaterThan(60);
  for (const slug of essays) {
    await page.goto(`/insights/${slug}`);
    const plates = page.locator("figure.figure-plate");
    const marks = await plates.locator(".figure-mark").allTextContents();
    expect(marks.length, slug).toBeGreaterThan(0);
    expect(marks, `${slug} numbering`).toEqual(marks.map((_, i) => `Fig. ${String(i + 1).padStart(2, "0")}`));
    for (const plate of await plates.all()) {
      await expect(plate.locator(".figure-caption-serif")).not.toBeEmpty();
      await expect(plate.locator(".figure-credit")).toContainText("Source");
      expect(((await plate.locator(".figure-text-body").textContent()) ?? "").length, slug).toBeGreaterThan(40);
      await expect(plate.locator(".instrument-header")).toHaveCount(1);
      expect(await siteInksIn(plate), `${slug} prints the site's teal or oxblood`).toEqual([]);
    }
  }
});

test("the five homepage and oxytocin captions fit without truncation", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ["/", "/hormones/oxytocin"]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("figure")).toHaveCount(5);
    for (const figure of await page.locator("figure").all()) {
      const caption = figure.locator(".figure-caption-serif");
      const words = (await caption.textContent())!.trim().split(/\s+/);
      expect(words.length).toBeGreaterThanOrEqual(8);
      expect(await caption.evaluate(el => el.scrollHeight <= 2 * parseFloat(getComputedStyle(el).lineHeight) + 1)).toBe(true);
      expect(await figure.locator(".figure-legend li").count()).toBeLessThanOrEqual(3);
      const text = (await figure.locator(".figure-text-body").textContent())!.trim();
      expect(text.startsWith(words.join(" ").slice(0, 40))).toBe(false);
    }
  }
});

for (const route of ["/", "/hormones/oxytocin"]) {
  test(`${route} links the opening plate to the deposition and offers three keyboard-accessible views`, async ({ page }) => {
    await page.goto(route);
    const plate = page.locator("#oxytocin-complex");
    await expect(plate.locator(".figure-mark")).toHaveText("Fig. 01");
    await expect(plate.getByRole("link", { name: /PDB 7RYC/ })).toHaveAttribute("href", "https://www.rcsb.org/structure/7RYC");
    const open = plate.getByRole("link", { name: "Enlarge structure" });
    await expect(open).toHaveAttribute("href", "/artwork/7ryc/complex-1440.webp");
    await open.press("Enter");
    const dialog = page.getByRole("dialog", { name: /Oxytocin and OXTR/ });
    await expect(dialog).toBeVisible();
    for (const name of ["Complex", "Pocket", "Peptide"]) {
      const button = dialog.getByRole("button", { name });
      await button.press("Enter");
      await expect(button).toHaveAttribute("aria-pressed", "true");
      const image = dialog.getByRole("img");
      await expect(image).toHaveAttribute("src", `/artwork/7ryc/${name === "Peptide" ? "ligand" : name.toLowerCase()}-1440.webp`);
      await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBe(1440);
    }
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  });
}
