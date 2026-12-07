// Capture the original, theme-aware deposited-coordinate SVGs on the homepage.
// Start the production app first, then run AUDIT_URL=http://localhost:3100 node scripts/build-profile-plates.mjs.
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const output = "public/artwork/structures";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
try {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1200 }, reducedMotion: "reduce" });
  await page.goto(process.env.AUDIT_URL || "http://localhost:3100");
  for (const tone of ["light", "dark"]) {
    await page.emulateMedia({ colorScheme: tone });
    for (const id of ["7RYC", "8YW3", "8YW4", "8YW5"]) {
      const oxytocin = id === "7RYC";
      const svg = page.locator(oxytocin ? 'svg[aria-labelledby="oxytocin-plate-title"]' : `svg[aria-label*="${id}"]`);
      const widths = oxytocin ? [480, 960, 1440] : [157, 314, 628];
      // A detached clone at export resolution avoids constraining the image to
      // the column width while retaining the document fonts and theme tokens.
      await svg.evaluate((el, width) => {
        const copy = el.cloneNode(true);
        copy.id = "export-plate";
        copy.style.cssText = `position:absolute;top:0;left:0;width:${width}px;height:auto;max-width:none;background:var(--surface);z-index:999`;
        document.body.append(copy);
      }, widths.at(-1));
      await page.evaluate(() => document.fonts.ready);
      const copy = page.locator("#export-plate");
      const png = await copy.screenshot();
      await copy.evaluate(el => el.remove());
      for (const width of widths) {
        const stem = `${output}/${id}-${tone}-${width}`;
        await sharp(png).resize(width).avif({ quality: 65, chromaSubsampling: "4:4:4" }).toFile(stem + ".avif");
        await sharp(png).resize(width).webp({ quality: 86 }).toFile(stem + ".webp");
      }
    }
  }
} finally {
  await browser.close();
}
