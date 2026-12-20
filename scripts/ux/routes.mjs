import { expectedSnapshot } from "./snapshot.mjs";
import { inspectRing } from "./focus.mjs";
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
    if (path === "/research") {
      // The composer is idle even while /api/pass is pending. Capture the
      // settled session UI on both revisions, including offline CI builds.
      const agent = page.locator('[data-agent-state="idle"]');
      await agent.waitFor();
      await agent.getByRole("button", { name: "Retry connection" })
        .or(agent.getByText(/^You have [0-9]+ questions? today[.]$/))
        .or(agent.getByText("Research Pass active.", { exact: true }))
        .first().waitFor();
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      // Chromium sometimes retains the fallback font's baseline inside native
      // selects. Recreate their layout boxes with the final fonts on both runs.
      for (const select of document.querySelectorAll("[data-pair-picker] select")) {
        const original = select.getAttribute("style");
        select.style.display = "none";
        void select.offsetHeight;
        if (original === null) select.removeAttribute("style");
        else select.setAttribute("style", original);
      }
    });
    const shot = await page.screenshot({
      path: target + "/" + file,
      animations: "disabled",
    });
    if (reference) {
      const expected = expectedSnapshot(
        file, reference, "tests/ux-snapshots", process.env.UX_BASE_SNAPSHOTS,
      );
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
    if (reference && row.image !== 0) console.error(path, "changed viewport pixels:", row.image);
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
