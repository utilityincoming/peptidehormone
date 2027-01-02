# Distribution kit

Small assets for sharing Peptide Hormone monograph facts. The tone follows
`VOICE.md`: name the molecule, keep the measurement, cite the record.

## Share cards

`share_card.py` turns a monograph’s key facts into a text card and alt text.

Required fields: `name`, `slug`, `evidence_tier`, `receptors`, and
`citation` (`label`, `url`). Optional: `half_life`, `pk_note`, `species`,
`route`. A missing half-life is reported as not established. The function
does not fill in a duration.

```bash
python3 distribution/share_card.py distribution/examples.json --platform x
```

The input may be one facts object or a list of objects.

`examples.json` and `catalog-facts.json` are generated from the live catalog:

```bash
npx tsx scripts/export-share-card-facts.ts
python3 distribution/render_examples.py
```

The same records are available at `/data/share-cards`.

Pass a single JSON object, or use the example file with the renderer:

```bash
python3 distribution/render_examples.py
python3 -m unittest distribution/test_share_card.py
```

`examples.md` holds the five generated cards for semaglutide, retatrutide,
oxytocin, BPC-157 and tirzepatide. The Python tests fail if that file no longer
matches `render_examples.py`.

X cards stay within 280 characters. LinkedIn cards stay within 700 and include
the citation URL, the monograph URL and the half-life tool link. If a LinkedIn
card would exceed 700 characters, the renderer drops the PK note and keeps the
catalog fields.

## Research-agent prompts

`agent-prompts.md` lists short questions that send a reader to a source.
They avoid sales language.

## Half-life widget

The hosted widget is [https://peptidehormone.com/embed/half-life](https://peptidehormone.com/embed/half-life).
It reads the catalog, so a missing half-life stays missing, and each molecule
links back to the full tool. Other pages may frame that route. Start on a pair
with `?a=` and `?b=`.

```html
<iframe src="https://peptidehormone.com/embed/half-life?a=oxytocin&b=bpc-157" title="Peptide Hormone half-life comparison" width="100%" height="420" loading="lazy"></iframe>
```

The hosted page is the record to embed.
