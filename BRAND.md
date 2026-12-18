# Peptide Hormone mark

The mark is the oxytocin receptor Cα trace from PDB 7RYC, cropped to the residues nearest the bound peptide and drawn as one oxblood stroke (`#7A2B2B`) on a transparent field.

| File | Use |
|---|---|
| `public/mark.svg` | Stroke. Minimum 20px. |
| `public/mark-solid.svg` | Same trace, heavier stroke. Minimum 16px. |
| `public/favicon.svg`, `public/icon-32.png`, `public/icon-180.png` | Browser icons. |
| `public/apple-touch-icon.png` | Apple touch icon, 180px. |
| `public/mask-icon.svg` | Single black stroke for pinned tabs. |
| `public/monogram.svg` | The same trace in a 2:1 letterbox. Report series and share-card corners. Minimum 48px. |

Clear space is half the mark’s width on every side. Do not rotate it, outline it, or place it on a photograph.

The header lockup is the stroke mark at 24px, an 8px gap, and the wordmark at 15px, weight 600, tracking −0.01em. Below 480px the header shows the mark alone.

The name is Peptide Hormone. Sentence case in running text, title case in the wordmark. See VOICE.md.

The register is a two-ink print on bone. Ink is `#14110F`. Ground is bone `#F2ECE1`, panels are concrete `#D9D3C7`, the primary ink is Pacific teal `#0F5E63`, and the accent ink is oxblood `#7A2B2B`. Brass `#A98B4E` is the hairline. The stroke in `brand.json` stays under the key `coral` so existing callers keep working.

Figure series use teal for the native or agonist arm and oxblood for the analog or antagonist arm. A third series stays on the oxblood plate and is drawn dashed; a fourth is dotted. Ligand strokes and the amber token use darkened brass `#6B5424`, which clears 4.5:1 on concrete. Hairline brass stays `#A98B4E` and is not used for text.
