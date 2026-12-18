// Rasterize the ligand bar. Geometry lives in src/assets/brand.json.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const mark = JSON.parse(await readFile("src/assets/brand.json", "utf8"));

function bar(fill, shift = 0) {
  const { native, analog, bond } = mark;
  return `<g transform="translate(${shift} 0)"><rect x="${bond.x}" y="${bond.y}" width="${bond.width}" height="${bond.height}" fill="${fill.bond}"/><circle cx="${native.cx}" cy="${native.cy}" r="${native.r}" fill="${fill.native}"/><circle cx="${analog.cx}" cy="${analog.cy}" r="${analog.r}" fill="${fill.analog}"/></g>`;
}

function svg(viewBox, shift, fill) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${bar(fill, shift)}</svg>`;
}

const color = { native: mark.teal, bond: mark.ligand, analog: mark.oxblood };
const ink = { native: "#000", bond: "#000", analog: "#000" };
const files = {
  "public/mark.svg": svg(mark.viewBox, 0, color),
  "public/brand-mark.svg": svg(mark.viewBox, 0, color),
  "public/mark-solid.svg": svg(mark.viewBox, 0, color),
  "public/favicon.svg": svg(mark.viewBox, 0, color),
  "src/app/icon.svg": svg(mark.viewBox, 0, color),
  "public/mask-icon.svg": svg(mark.viewBox, 0, ink),
  "public/monogram.svg": svg(mark.monogramViewBox, mark.monogramShift, color),
};
for (const [file, markup] of Object.entries(files)) await writeFile(file, markup + "\n");

const raster = (markup, size) => sharp(Buffer.from(markup), { density: 1000 }).resize(size, size).png().toBuffer();
await writeFile("public/brand-mark.png", await raster(files["public/mark.svg"], 512));
await writeFile("public/brand-mark-square.png", await raster(files["public/mark.svg"], 512));
await writeFile("public/icon-32.png", await raster(files["public/favicon.svg"], 32));
const apple = async (size) => {
  const markPng = await raster(files["public/mark.svg"], size);
  return sharp({ create: { width: size, height: size, channels: 4, background: "#F2ECE1" } })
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
  const image = await raster(files["public/favicon.svg"], size);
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
