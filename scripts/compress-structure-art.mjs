// node scripts/compress-structure-art.mjs
// Phone sizes of the structure renders, resampled from the largest file of each
// set: adds a 720px step below 960px and replaces 384px and 960px files that
// come out at least a tenth smaller. Running it again leaves those files alone.
import { access, readdir, stat, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = "public/artwork";
const exists = file => access(file).then(() => true, () => false);
const files = (await readdir(root, { recursive: true })).filter(file => file.endsWith(".webp"));
let before = 0, after = 0;

async function render(source, width, target) {
  const data = await sharp(source).resize(width).webp({ quality: 80, alphaQuality: 90, effort: 6 }).toBuffer();
  const current = await exists(target) ? (await stat(target)).size : 0;
  if (current && data.length > current * .9) return;
  before += current;
  after += data.length;
  await writeFile(target, data);
}

for (const file of files) {
  const [, base, width] = file.match(/^(.+)-(\d+)\.webp$/) ?? [];
  const at = size => `${root}/${base}-${size}.webp`;
  if (width === "960" && await exists(at(1440))) {
    await render(at(1440), 720, at(720));
    await render(at(1440), 960, at(960));
  } else if (width === "384") {
    await render(await exists(at(960)) ? at(960) : at(720), 384, at(384));
  }
}
await render(`${root}/glp-1/6x18-peptide-1200.webp`, 480, `${root}/glp-1/6x18-peptide-480.webp`);
console.log(`${Math.round(before / 1024)}K of replaced files, ${Math.round(after / 1024)}K written`);
