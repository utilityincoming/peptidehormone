import { chromium } from "playwright";
import axe from "axe-core";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const origin = process.env.AUDIT_URL || "http://127.0.0.1:3100";
const target = process.env.AUDIT_OUT || "test-results/ux";
const reference = process.env.UX_REFERENCE;
await mkdir(target, { recursive: true });
const sitemap = await fetch(new URL("/sitemap.xml", origin));
if (!sitemap.ok) throw Error("Sitemap failed: " + sitemap.status);
const routes = [
  ...new Set([
    ...Array.from(
      (await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g),
      (m) => new URL(m[1]).pathname,
    ),
    "/search",
    "/research/pass",
  ]),
];
if (!routes.includes("/")) throw Error("Incomplete sitemap");
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE_PATH,
});
const rows = [];
const queue = [...routes];

function inspectRing() {
  const el = document.activeElement;
  if (el === document.body) return null;
  const style = getComputedStyle(el);
  const ctx = document
    .createElement("canvas")
    .getContext("2d", { willReadFrequently: true });
  // Composite transparent ancestor surfaces in paint order.
  const chain = [];
  for (let p = el.parentElement; p; p = p.parentElement)
    chain.unshift(getComputedStyle(p));
  const complex = chain.some(
    (s) => s.backgroundImage !== "none" || Number(s.opacity) < 1,
  );
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 1, 1);
  const luminance = () =>
    Array.from(ctx.getImageData(0, 0, 1, 1).data)
      .slice(0, 3)
      .map((c) => c / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((v, c, i) => v + c * [0.2126, 0.7152, 0.0722][i], 0);
  for (const s of chain) {
    ctx.fillStyle = s.backgroundColor;
    ctx.fillRect(0, 0, 1, 1);
  }
  const bg = luminance();
  ctx.fillStyle = style.outlineColor;
  ctx.fillRect(0, 0, 1, 1);
  const fg = luminance();
  window.uxVisited ??= new Set();
  if (window.uxVisited.has(el)) return { cycle: true };
  window.uxVisited.add(el);
  return {
    label: (el.getAttribute("aria-label") || el.textContent || el.tagName)
      .trim()
      .slice(0, 80),
    visible:
      style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
    ratio: complex
      ? null
      : (Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05),
  };
}

async function audit(path) {
  const file = encodeURIComponent(path) + ".png";
  const row = { path, focus: [], indeterminate: 0, stops: 0 };
  const page = await browser.newPage({
    viewport: { width: 320, height: 568 },
    reducedMotion: "reduce",
    bypassCSP: true,
  });
  try {
    const response = await page.goto(origin + path, { waitUntil: "load" });
    if (response.status() !== 200) throw Error("HTTP " + response.status());
    await page.evaluate(() => document.fonts.ready);
    const shot = await page.screenshot({
      path: target + "/" + file,
      animations: "disabled",
    });
    if (reference) {
      // Intentional layout changes may supply a reviewed replacement image
      // from this workflow's candidate artifact.
      const approved = "tests/ux-snapshots/" + file;
      const expected = existsSync(approved) ? approved : reference + "/" + file;
      if (!existsSync(expected)) row.image = "missing";
      else {
        const a = PNG.sync.read(await readFile(expected)),
          b = PNG.sync.read(shot);
        const diff = new PNG({ width: a.width, height: a.height });
        row.image = pixelmatch(a.data, b.data, diff.data, a.width, a.height, {
          threshold: 0.15,
        });
        if (row.image)
          await writeFile(target + "/diff-" + file, PNG.sync.write(diff));
      }
    }
    if (!process.env.UX_CAPTURE_ONLY) {
      await page.addScriptTag({ content: axe.source });
      const failures = await page.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
          })
        ).violations
          .filter((v) => ["serious", "critical"].includes(v.impact))
          .map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })),
      );
      row.axe = failures;
      for (let i = 0; ; i++) {
        if (i === 2000) throw Error("Tab traversal did not terminate");
        await page.keyboard.press("Tab");
        const hit = await page.evaluate(inspectRing);
        if (!hit || hit.cycle) break;
        row.stops++;
        if (!hit.visible || (hit.ratio !== null && hit.ratio < 3))
          row.focus.push(hit);
        else if (hit.ratio === null) row.indeterminate++;
      }
      row.vendorLinks = await page
        .locator("a[href]")
        .evaluateAll((links) =>
          links
            .map((a) => a.href)
            .filter((url) =>
              /(^|\.)(aminoclub|peptira)\.com$/i.test(new URL(url).hostname),
            ),
        );
    }
  } catch (e) {
    row.error = String(e);
  } finally {
    rows.push(row);
    await page.close();
  }
}
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await audit(queue.shift());
  }),
);
await browser.close();
rows.sort((a, b) => a.path.localeCompare(b.path));
await writeFile(target + "/routes.json", JSON.stringify(rows, null, 2));
if (
  rows.some(
    (r) =>
      r.error ||
      r.focus.length ||
      r.indeterminate ||
      r.axe?.length ||
      r.image === "missing" ||
      r.image > 0,
  )
)
  process.exitCode = 1;
