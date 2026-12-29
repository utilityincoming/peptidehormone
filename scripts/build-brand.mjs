// Run with node scripts/build-brand.mjs from the project root.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { chainSvg } from "../src/lib/chain.mjs";

const mark = JSON.parse(await readFile("src/assets/brand.json", "utf8"));
const color = chainSvg(mark);
const adaptive = chainSvg(mark, { adaptive: true });
const fallback = chainSvg(mark, { colors: mark.fallback });
const files = {
  "public/mark.svg": color,
  "public/brand-mark.svg": color,
  "public/mark-solid.svg": color,
  "public/favicon.svg": adaptive,
  "src/app/icon.svg": adaptive,
  "public/mask-icon.svg": chainSvg(mark, { colors: { chain: "#000", end: "#000" } }),
  "public/monogram.svg": chainSvg(mark, { viewBox: "-16 0 64 32" }),
};
for (const [file, markup] of Object.entries(files)) await writeFile(file, markup + "\n");

const raster = (markup, size) => sharp(Buffer.from(markup), { density: 1000 }).resize(size, size).png().toBuffer();
await writeFile("public/brand-mark.png", await raster(files["public/mark.svg"], 512));
await writeFile("public/brand-mark-square.png", await raster(files["public/mark.svg"], 512));
await writeFile("public/icon-32.png", await raster(fallback, 32));
const apple = async (size) => {
  const markPng = await raster(chainSvg(mark, { viewBox: "-4 -4 40 40" }), size);
  return sharp({ create: { width: size, height: size, channels: 4, background: "#F2EBDF" } })
    .composite([{ input: markPng }])
    .png()
    .toBuffer();
};
await writeFile("public/icon-180.png", await apple(180));
await writeFile("public/apple-touch-icon.png", await apple(180));
await writeFile("src/app/apple-icon.png", await apple(180));

const sizes = [16, 32, 48];
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
const images = [];
let offset = header.length;
for (const [index, size] of sizes.entries()) {
  const image = await raster(fallback, size);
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
