# Peptide Hormone

The [Molecular Sciences Review design guide](docs/aesculapius/README.md) covers typography, the screen palette, layout and the rendering workflow. The masthead uses the full name at every width. Source Serif 4 sets “Peptide” in Oxford ink and “Hormone” in mineral italic. The linked wordmark returns to the homepage.

## Icon and social assets

The mark is a ligand bar. A teal node (`#0F5E63`) is the native residue, a brass bond (`#6B5424`) is the ligand, and an oxblood node (`#7A2B2B`) is the analog. Geometry lives in `src/assets/brand.json`. Run `node scripts/build-brand.mjs` after changing it.

| File | Use |
|---|---|
| `public/mark.svg` | The bar. Minimum 16px. |
| `public/mark-solid.svg` | The same bar. Minimum 16px. |
| `public/favicon.svg`, `public/icon-32.png`, `public/icon-180.png` | Browser icons. The 180px tile sits on bone. |
| `public/apple-touch-icon.png` | Apple touch icon, 180px, on bone. |
| `public/mask-icon.svg` | The same bar in one black plate, for pinned tabs. |
| `public/monogram.svg` | The same bar centered in a 2:1 letterbox. Report series and share-card corners. Minimum 48px. |

Clear space is half the bar’s height on every side. Do not rotate it, outline it, or place it on a photograph.

The name is Peptide Hormone. Sentence case in running text, title case in the wordmark. See VOICE.md.

The original social artwork uses two inks on bone. Ink is `#14110F`. Ground is bone `#F2ECE1`, panels are concrete `#D9D3C7`, the primary ink is Pacific teal `#0F5E63`, and the accent ink is oxblood `#7A2B2B`. Brass `#A98B4E` is the hairline. The bond in the mark uses the darkened ligand brass `#6B5424`. The key `coral` in `brand.json` remains the oxblood node so older callers keep a color.

Data series in charts use teal for the native or agonist arm and oxblood for the analog or antagonist arm. A third series stays on the oxblood plate and is drawn dashed; a fourth is dotted. Inside a figure plate the receptor ink is the family's instead (`src/lib/figure-palette.ts`): every series token resolves to that one ink, and series separate by stroke pattern alone, first solid, second dashed, third dotted, fourth dash-dot. Ligand stays amber. Captions name a series by its pattern or its label, never by a color. The amber text token stays darkened brass `#6B5424`, which clears 4.5:1 on concrete. Hairline brass stays `#A98B4E` and is not used for text.

## Figure plates

Every figure renders inside `<FigurePlate>` (`src/components/figure/FigurePlate.tsx`). The plate has a hairline frame, an inset `#F4F8F8`, a numbered mark, an italic serif caption, a mono source credit, optional legend and scale bar, and a text version. Caption, credit and text version are required props.

The shaded structural views use mineral tones for the protein, amber for the ligand and labeled leader lines. A change of viewpoint or magnification belongs in the description. The [7RYC rendering notes](docs/aesculapius/README.md#reproduce-the-structural-view) document the coordinate source, chain selection and camera.

Vector diagrams use two inks. The ligand is always amber `#B77805`. The receptor ink is one of six sanctioned pairs, chosen by the molecule's family:

| Pair | Receptor ink | Families |
|---|---|---|
| Metabolic | `#033D3D` | Incretins & metabolic, gut & appetite, adipokines |
| Neuroendocrine | `#292F69` | Neuropeptides, melanocortins |
| Reproductive | `#54234B` | Reproductive & gonadal |
| Growth and repair | `#193D1B` | Growth & repair, muscle & TGF-β, repair |
| Vascular and mineral | `#621D1C` | Cardiovascular, calcium & bone |
| Mitochondrial | `#3B3530` | Mitochondrial |

Inset, ligand and receptor each clear 3:1 against the other two, so the ligand separates from the receptor by lightness alone and holds in grayscale. Receptor depth is drawn by stroke width and occlusion, never by opacity. Schematic parts are dashed ink and are labeled schematic. Propagation arcs draw once on load and hold still under reduced motion. SVG paints use `ink()`, which carries a literal fallback so figures keep their inks with CSS disabled.

## Evidence ramp

The five tiers run from Established through Clinical, Investigational and Preclinical to Limited. Each step separates by at least 10 L* in either theme. Pair every swatch with the printed tier name. Keep compound grades distinct from the support for a particular observation or the regulatory status of a product.

`src/lib/figure-palette.ts` defines the ramp and vector inks. `figure-palette.test.ts` checks their contrast and correspondence to `globals.css`. The dark theme follows the reader’s system preference. The page ground is `#101C27` and raised surfaces use `#13222E`. Inside a dark plate, strokes and fills keep the family’s receptor ink. Text in that hue uses a tint mixed 35% toward the page ink.
