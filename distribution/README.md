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

Pass a single JSON object, or use the example file with the renderer:

```bash
python3 distribution/render_examples.py
python3 -m unittest distribution/test_share_card.py
```

`examples.md` holds the five generated cards for semaglutide, retatrutide,
oxytocin, BPC-157 and tirzepatide.

X cards stay within 280 characters. LinkedIn cards stay within 700 and include
the citation URL, the monograph URL and the half-life tool link.

## Research-agent prompts

`agent-prompts.md` lists short questions that send a reader to a source.
They avoid sales language.

## Half-life widget

`half-life-widget.html` is a self-contained comparison of catalog half-lives.
It links each molecule to `https://peptidehormone.com/tools/half-life`.
BPC-157 is included with no plotted duration. The widget is a snapshot for
embedding; the live tool remains the record for species, route and citations.

Open the file locally, or paste the section into a page that allows inline
script. The bars use one log scale from one minute to seven days so a pair
can be compared with another pair. The printed half-life remains the catalog
string.
