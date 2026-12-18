# Peptide Hormone mark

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

The header lockup is the bar at 24px, an 8px gap, and the wordmark at 15px, weight 400, Caslon, tracking 0.01em. Below 480px the header shows the mark alone.

The name is Peptide Hormone. Sentence case in running text, title case in the wordmark. See VOICE.md.

The register is a two-ink print on bone. Ink is `#14110F`. Ground is bone `#F2ECE1`, panels are concrete `#D9D3C7`, the primary ink is Pacific teal `#0F5E63`, and the accent ink is oxblood `#7A2B2B`. Brass `#A98B4E` is the hairline. The bond in the mark uses the darkened ligand brass `#6B5424`. The key `coral` in `brand.json` remains the oxblood node so older callers keep a color.

Figure series use teal for the native or agonist arm and oxblood for the analog or antagonist arm. A third series stays on the oxblood plate and is drawn dashed; a fourth is dotted. Ligand strokes and the amber token use darkened brass `#6B5424`, which clears 4.5:1 on concrete. Hairline brass stays `#A98B4E` and is not used for text.
