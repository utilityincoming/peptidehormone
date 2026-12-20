// Cut raster plates from the same theme-aware inline SVGs the homepage renders.
// Start the production app first, then run AUDIT_URL=http://localhost:3100 node scripts/build-profile-plates.mjs.
//
// Both themes are cut, each from the page rendered in that color scheme, so
// the dark raster carries the dark plate inset and dark ink pair. Each plate is
// captured once per theme at its largest width and downsampled, so every size
// comes from one render of one source.
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const output = "public/artwork/structures";
const PLATES = [
  { stem: "retatrutide-propagation", selector: 'svg[aria-labelledby="retatrutide-propagation-title"]', widths: [480, 960, 1920] },
  { stem: "oxytocin-propagation", selector: 'svg[aria-labelledby="oxytocin-propagation-title"]', widths: [480, 960, 1920] },
];

await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 2000, height: 1400 }, reducedMotion: "reduce" });
  await page.goto(process.env.AUDIT_URL || "http://localhost:3100");
  for (const theme of ["light", "dark"]) {
  await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
  for (const { stem, selector, widths } of PLATES) {
    const svg = page.locator(selector).first();
    if (!(await svg.count())) { console.warn(`skip ${stem}: ${selector} not on the page`); continue; }
    // A detached clone at export width keeps the document fonts and the
    // plate's ink tokens without being constrained to the column.
    await svg.evaluate((el, width) => {
      // Resolve the plate's ink tokens onto the clone, then hide everything
      // else, so sticky headers and floating panels cannot print into it.
      const plate = el.closest(".figure-plate") ?? document.documentElement;
      const style = getComputedStyle(plate);
      const copy = el.cloneNode(true);
      copy.id = "export-plate";
      for (const v of ["--plate-ligand", "--plate-receptor", "--plate-inset", "--ink"]) {
        copy.style.setProperty(v, style.getPropertyValue(v));
      }
      copy.style.cssText += `;position:absolute;top:0;left:0;width:${width}px;height:auto;max-width:none;background:${style.getPropertyValue("--plate-inset") || "#fff"};z-index:2147483647`;
      const veil = document.createElement("style");
      veil.id = "export-veil";
      veil.textContent = "body > *:not(#export-plate) { visibility: hidden !important; }";
      document.body.append(veil, copy);
      window.scrollTo(0, 0);
    }, widths.at(-1));
    await page.evaluate(() => document.fonts.ready);
    const copy = page.locator("#export-plate");
    const png = await copy.screenshot();
    await copy.evaluate((el) => { el.remove(); document.getElementById("export-veil")?.remove(); });
    for (const width of widths) {
      const file = `${output}/${stem}-${theme}-${width}`;
      await sharp(png).resize(width).avif({ quality: 65, chromaSubsampling: "4:4:4" }).toFile(file + ".avif");
      await sharp(png).resize(width).webp({ quality: 86 }).toFile(file + ".webp");
      console.log(file);
    }
  }
  }
} finally {
  await browser.close();
}
