// Run from the repository root when the house mark changes.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const mark = JSON.parse(await readFile("src/assets/brand.json", "utf8"));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><rect width="40" height="40" rx="6" fill="${mark.field}"/><path d="${mark.backbone} ${mark.pocket}" fill="none" stroke="${mark.signal}" stroke-width="2.8" stroke-linejoin="round"/><path d="${mark.junction}" fill="${mark.signal}"/></svg>`;
for (const file of ["public/brand-mark.svg", "public/favicon.svg", "src/app/icon.svg"]) await writeFile(file, svg + "\n");
const raster = size => sharp(Buffer.from(svg), { density: 1000 }).resize(size, size).png().toBuffer();
for (const [file, size] of [["public/brand-mark.png",512],["public/brand-mark-square.png",512],["src/app/apple-icon.png",180]]) await writeFile(file, await raster(size));
const sizes = [16, 32, 48];
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const images = [];
let offset = header.length;
for (const [index, size] of sizes.entries()) {
  const image = await raster(size);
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
