import { expect, test, type Page } from "@playwright/test";

// Plated routes so far. Rollout adds routes here until every figure is plated.
const ROUTES = [
  "/", "/hormones/retatrutide", "/hormones/oxytocin", "/hormones/semaglutide", "/hormones/thymosin-alpha-1",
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
      await expect(plate.locator("details.figure-text > summary")).toHaveText("Text version");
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

test("the hero depicts propagation: one ligand, three deposited panels, a relay to cAMP", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main section").first().locator("#retatrutide-propagation");
  await expect(hero).toBeVisible();
  const svg = hero.locator("svg[role=img]").first();
  await expect(svg.locator(".plate-arc")).toHaveCount(3);
  await expect(svg).toContainText("cAMP");
  for (const id of ["8YW3", "8YW4", "8YW5"]) await expect(hero.getByRole("link", { name: new RegExp(`PDB ${id}`) })).toBeVisible();
  await expect(hero).toContainText("10 Å");
  await expect(hero.locator(".figure-text-body")).toContainText("fatty-acid side chain, the G protein and the stabilizing nanobody");
  await expect(page.locator("main section").first().locator('img[src*="oxytocin-pocket"]')).toHaveCount(0);
});

test("arcs hold still under reduced motion and the figure keeps its inks without CSS", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const arc = page.locator("#retatrutide-propagation .plate-arc").first();
  expect(await arc.evaluate((el) => getComputedStyle(el).animationName)).toBe("none");
  await page.evaluate(() => document.querySelectorAll('link[rel="stylesheet"], style').forEach((el) => el.remove()));
  const strokes = await page.locator("#retatrutide-propagation svg[role=img] path").evaluateAll((paths) =>
    [...new Set(paths.map((p) => getComputedStyle(p).stroke))]);
  expect(strokes).not.toContain("none");
  expect(strokes).toEqual(expect.arrayContaining(["rgb(183, 120, 5)", "rgb(3, 61, 61)"]));
});

test("the monograph's propagation raster reserves its final size", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  let release!: () => void;
  const hold = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/artwork/structures/retatrutide-propagation-*", async (route) => { await hold; await route.continue(); });
  try {
    await page.goto("/hormones/retatrutide", { waitUntil: "domcontentloaded" });
    const img = page.locator('#retatrutide-propagation picture img');
    await img.scrollIntoViewIfNeeded();
    const size = () => img.evaluate((el) => [el.clientWidth, el.clientHeight]);
    const before = await size();
    expect(before[1]).toBeGreaterThan(0);
    release();
    // A responsive picture may switch candidates while the intercepted request resumes.
    await expect.poll(() => img.evaluate(el => el instanceof HTMLImageElement && el.complete && el.naturalWidth > 0)).toBe(true);
    await img.evaluate((el) => (el as HTMLImageElement).decode());
    expect(await size()).toEqual(before);
    expect(await img.evaluate((el) => (el as HTMLImageElement).currentSrc)).toMatch(/retatrutide-propagation-light-(480|960|1920)\.avif$/);
  } finally { release(); }
});

test("the oxytocin plate puts coordinates inside the ring and the Gq relay beyond it", async ({ page }) => {
  await page.goto("/");
  const plate = page.locator("#oxytocin-propagation");
  await expect(plate).toBeVisible();
  await expect(plate.locator(".figure-mark")).toHaveText("Fig. 03");
  await expect(plate.getByRole("list", { name: "Oxytocin amino acid sequence" }).locator("li")).toHaveCount(9);
  const svg = plate.locator("svg[role=img]");
  for (const step of ["Gαq", "PLCβ", "IP₃", "Ca²⁺", "DAG → PKC", "deposited coordinates", "is schematic", "10 Å"]) await expect(svg).toContainText(step);
  await expect(plate.locator(".figure-text-body")).toContainText("Gq is a major OXTR signaling route, not its only coupling partner.");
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
