// Rasterize the 7RYC pocket mark. Paths live in src/assets/brand.json.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const mark = JSON.parse(await readFile("src/assets/brand.json", "utf8"));
const stroke = (d, box, width) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box}" fill="none"><path d="${d}" stroke="${mark.coral}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const solid = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="${mark.stroke}" stroke="${mark.coral}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const mask = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="${mark.stroke}" stroke="#000" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const files = {
  "public/mark.svg": stroke(mark.stroke, "64 64", 2.6),
  "public/brand-mark.svg": stroke(mark.stroke, "64 64", 2.6),
  "public/mark-solid.svg": solid,
  "public/favicon.svg": solid,
  "src/app/icon.svg": solid,
  "public/mask-icon.svg": mask,
  "public/monogram.svg": stroke(mark.monogram, "128 64", 2.6),
};
for (const [file, svg] of Object.entries(files)) await writeFile(file, svg + "\n");
const raster = (svg, size, height = size) => sharp(Buffer.from(svg), { density: 1000 }).resize(size, height).png().toBuffer();
await writeFile("public/brand-mark.png", await raster(files["public/mark.svg"], 512));
await writeFile("public/brand-mark-square.png", await raster(solid, 512));
await writeFile("public/icon-32.png", await raster(solid, 32));
await writeFile("public/icon-180.png", await raster(solid, 180));
await writeFile("public/apple-touch-icon.png", await raster(solid, 180));
await writeFile("src/app/apple-icon.png", await raster(solid, 180));
const sizes = [16, 32, 48];
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const images = [];
let offset = header.length;
for (const [index, size] of sizes.entries()) {
  const image = await raster(solid, size);
  const entry = 6 + index * 16;
  header[entry] = header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(image.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += image.length;
  images.push(image);
}
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...images]));
