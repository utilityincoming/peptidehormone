// Rasterize once for static hosting. Font rendering varies by platform, so
// check both files against the hashes recorded together at export time.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const dir = new URL("../public/landscape/2026-q4/", import.meta.url);
const manifest = new URL("./landscape-png.json", import.meta.url);
const check = process.argv.includes("--check");
const hashes = {};
for (const kind of ["phases", "locations"]) {
  const svg = await readFile(new URL(kind + ".svg", dir));
  const target = new URL(kind + ".png", dir);
  const png = check ? await readFile(target) : await sharp(svg, { density: 144 }).png().toBuffer();
  if (!check) await writeFile(target, png);
  for (const [extension, bytes] of Object.entries({ svg, png })) {
    hashes[kind + "." + extension] = createHash("sha256").update(bytes).digest("hex");
  }
}
const contents = JSON.stringify(hashes, null, 2) + "\n";
if (!check) await writeFile(manifest, contents);
else if (contents !== await readFile(manifest, "utf8")) {
  throw new Error("Figure exports changed. Run node scripts/landscape-png.mjs and review both PNGs.");
}
