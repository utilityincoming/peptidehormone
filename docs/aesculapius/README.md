# Molecular Sciences Review

Project Aesculapius · design study for Peptide Hormone

## Editorial audit

The baseline is the production build of `7af3f9e` on `main`. The public homepage was checked for context. All measurements and interactions used local builds with no production keys.

| Surface | Finding | Decision |
| --- | --- | --- |
| Homepage | The sentence about uterine contraction leads into three retatrutide structures. At 390px the next reader action, molecule search, begins 1,624px down the page. The half-life slider begins at 2,075px. | Keep the sentence and show the relevant oxytocin complex. Put lookup in the masthead. Follow the linked inventory with the interactive model and the complete retatrutide study. |
| Monograph | On oxytocin, the first clinical finding concerns intranasal use in autism. The adjacent Established and FDA-approved labels lack indication context. Readers reach the regulatory record after six thousand pixels on desktop. | Lead with physiology, state the scope of the compound grade, and contrast the approved obstetric uses with the investigational outcome. Keep the source links, trial results and product record intact. |
| Figures and tools | Verified projections, sequence inspection, trace boundaries, text equivalents, scale bars and keyboard models already work. The original space-filling crop conveys the pocket but hides the fold. | Add an annotated receptor ribbon along with optional pocket and isolated ligand views. Preserve the Cα and signaling plates as complementary figures. |
| Visual hierarchy | A 15px wordmark disappears on phones. Grain, brass frames, green ticks, offset headlines and a leaf pattern compete with data. | Use a typographic masthead, white and porcelain backgrounds, an optical-size serif and fine rules. Retain the existing asset mark on icons and social cards. |
| Discovery | Family hubs already connect to analogs, comparisons and grouped reading. Essay covers carry registry metadata. Dedicated comparison pages maintain pair canonicals. The homepage count block sits below several long sections. | Surface the registry links together, bring methodology to the main navigation and retain the original topic links. Keep comparative tables, source records and authored articles intact. |
| Technical safeguards | Server-rendered pages, per-request CSP, structured records, route metadata, shared footnotes, color contrast checks, lazy tools and agent placement tests protect the reference. | Reuse the system. The viewer is the only new interactive client component. Neither data registries nor instrumentation change. |

## Identity and implementation

Source Serif 4 uses separate text and display cuts. The self-hosted display files use optical size 60 with a medium roman and a regular italic. The lighter download replaces the variable optical axis tested in the first iteration. At desktop scale the home heading caps at 74.4px. The italic clause carries the biological consequence. Source Sans 3 sets the controls, navigation and labels. IBM Plex Mono sets accession IDs, residue strings and tabular quantities. Next.js self-hosts the fonts. The historic Caslon and Geist variable names remain aliases for older templates and inline diagrams.

| Role | CSS token | Light | Dark |
| --- | --- | --- | --- |
| Reading surface | `--porcelain` | #FAFAF8 | #101C27 |
| Raised surface | `--surface-raised` | #FFFFFF | #13222E |
| Text | `--ink` | #14283F | #EBF1F6 |
| Secondary text | `--text-secondary` | #435867 | #CCD8DF |
| Actions and section labels | `--mineral` | #226D72 | #87D4D3 |
| Metadata band | `--mist` | #EDF4F5 | #1C2C39 |
| Dividers | `--rule` | #D6E0E3 | #384E5E |
| Diagram ground | `--plate-inset-surface` | #F4F8F8 | #13222E |

The shell caps at 82rem including gutters of 1.25–3.5rem. Major sections use 3–4.75rem of space. The reading column retains the 60ch and 76ch controls. A narrow display stacks the structural view after the synopsis. The section navigation only sticks on sufficiently wide and tall screens. The scheme follows the reader’s system preference.

- [ReferenceIndex](../../src/components/ReferenceIndex.tsx) renders the five registry counts in one navigation landmark. Each number and label shares a destination. The icons mark content types and carry no molecular assertions.
- [MonographSummary](../../src/components/MonographSummary.tsx) separates molecular properties, overall evidence classification and US status. Oxytocin has additional indication context from the catalog. Each monograph can point to the local interpretation and source sections.
- [OxytocinStructure](../../src/components/figure/OxytocinStructure.tsx) uses the existing numbered FigurePlate contract. An accessible description, accession, resolution, paper and full text travel with the plate. The [viewer](../../src/components/figure/StructureViewer.tsx) opens a native dialog, mounts the selected full-resolution image on demand and retains a direct image link when scripting is unavailable.
- [Figure palette](../../src/lib/figure-palette.ts) remains the source for evidence tiers, ligand stroke, receptor inks and plate contrast. Use status labels for regulatory standing and the source-specific tier for individual claims. The new ribbon rendering uses amber for ligand identity and cool shading for depth. The graph retains its independent series strokes, labels, dashes, units and model limitations.

## Reproduce the structural view

[Meyerowitz and colleagues](https://www.nature.com/articles/s41594-022-00728-4) deposited [7RYC](https://www.rcsb.org/structure/7RYC), a 2.90 Å cryo-EM model. Chain O has 285 modeled receptor residues. Chain L contains the mature nine-residue ligand. The renderer checks the entire input against the SHA-256 in [the validated projection](../../src/lib/structures/oxytocin-signal.json). A changed file requires a review before regeneration.

Run in a separate Python 3.12 environment from the project root after installing the application dependencies.

```sh
python -m pip install pymol-open-source==3.2.0a0.post5918 numpy==2.5.5
python scripts/render-oxytocin.py
node scripts/build-oxytocin-figure.mjs --check
npm run check:structure
```

Pass a local copy of `7RYC.pdb` as the renderer’s first argument for offline rendering. The script writes responsive WebP files through the existing Sharp dependency. The overview and pocket use different orthographic viewpoints. The isolated peptide uses the pocket orientation at a higher magnification. Ribbon thickness, atom radii, light and camera depth are illustrative. These images show a single bound state and omit the stabilizing partners. For scale use the 10 Å bar on the original coordinate trace. For signal propagation use the separate schematic.

## Retatrutide receptor comparison

[The structural study](https://doi.org/10.1038/s41421-024-00700-0) reports three separate complexes. The [monograph plate](../../src/components/figure/IncretinStructure.tsx) uses the same [verified entries](../../src/lib/structures/retatrutide-receptors.json) as the Cα traces. The mature analog has 39 residues. The shorter ribbon in the GIPR panel reflects the extent of the deposited model.

| Target | RCSB entry | Resolution | Receptor chain R | Retatrutide chain P |
| --- | --- | --- | --- | --- |
| GLP-1R | [8YW3](https://www.rcsb.org/structure/8YW3) | 2.68 Å | 384 residues | 1–30 |
| GIPR | [8YW4](https://www.rcsb.org/structure/8YW4) | 3.26 Å | 293 residues | 1–27 |
| GCGR | [8YW5](https://www.rcsb.org/structure/8YW5) | 2.84 Å | 379 residues | 1–30 |

Use the Python environment described above. For offline rendering pass the directory containing the three uppercase accession filenames with a `.cif` extension as the renderer’s first argument.

```sh
npm run check:structure
python -B scripts/render-retatrutide.py
git diff --exit-code -- public/artwork/retatrutide
```

The [renderer](../../scripts/render-retatrutide.py) checks each mmCIF digest, receptor count, peptide numbering and residue identities. It centers the comparison on the Cα centroid of the first 27 residues common to all three peptide chains. The axis connects the centroids of positions 1–10 and 18–27. The receptor centroid fixes rotation around that axis. Each view uses a fixed orthographic projection and magnification across receptors.

The complex and pocket views use different tilts. The peptide view enlarges the isolated bound fragment in the complex orientation. No missing segments or lipid groups are reconstructed. The G protein and nanobody are excluded. Differences in ribbon shading convey depth. Consult the clinical evidence section for what the trials can establish about receptor contributions.

The three thumbnails link directly to full-size images. With JavaScript enabled, the shared dialog offers complex, pocket and peptide views on demand. Run `npm run test:browser -- tests/browser/incretin-structure.spec.ts` against a local production build to check the source links, image loading, focus return and evidence labels.

## Tirzepatide receptor comparison

[Sun and colleagues](https://doi.org/10.1073/pnas.2116506119) deposited both cryo-EM complexes. The [source records](../../src/lib/structures/tirzepatide-receptors.json) identify tirzepatide in chain P of each entry. The catalog sequence has 39 residues, including Aib at positions 2 and 13. Only the modeled residues appear in the images. Neither model resolves the full C-terminal tail or the lipid attachment.

| Target | RCSB entry | Resolution | Receptor chain R | Tirzepatide chain P |
| --- | --- | --- | --- | --- |
| GLP-1R | [7RGP](https://www.rcsb.org/structure/7RGP) | 2.90 Å | 378 residues | 1–31 |
| GIPR | [7RBT](https://www.rcsb.org/structure/7RBT) | 3.08 Å | 378 residues | 1–32 |

The [tirzepatide script](../../scripts/render-tirzepatide.py) checks the accession, title, method, resolution and DOI in each mmCIF. The [shared renderer](../../scripts/render_incretins.py) verifies the file digests and chain selections and uses the same alignment as for retatrutide. The two complex views use a common scale and a 14° roll, which the isolated peptide views retain. Both pocket views use the same tilt and magnification.

Run from the repository root. For offline use, pass the directory containing `7RGP.cif` and `7RBT.cif` as the script’s first argument.

```sh
python -B scripts/render-tirzepatide.py
git diff --exit-code -- public/artwork/tirzepatide
npm run test:browser -- tests/browser/incretin-structure.spec.ts
```

The two structures show binding. The evidence section distinguishes experiments in isolated human islets from the placebo and semaglutide comparisons. SURMOUNT-5 did not isolate the GIP receptor’s contribution to weight loss.

## Semaglutide and GLP-1R

[Zhang and colleagues](https://doi.org/10.1016/j.celrep.2021.109374) deposited the semaglutide complex as [7KI0](https://www.rcsb.org/structure/7KI0), a 2.50 Å cryo-EM model. The companion entry 7KI1 contains taspoglutide. The [annotated plate](../../src/components/figure/SingleReceptorStructure.tsx) labels semaglutide and the human GLP-1 receptor directly on the 7KI0 projection. The two leader lines depend on the camera settings and the 2:3 image aspect ratio.

Chain R has 384 modeled receptor residues. The 31-residue semaglutide sequence uses GLP-1 numbering, starting at His7. Chain P covers His7 through Arg36. The isolated peptide view includes the modeled linker fragment (WF1) attached to Lys26, the twentieth residue in the sequence. The coordinates omit Gly37 and the C18 fatty diacid. The [source record](../../src/lib/structures/semaglutide-receptors.json) retains the complete sequence for comparison with the monograph.

The [renderer](../../scripts/render-semaglutide.py) checks the mmCIF digest, structural metadata, chains, residue identities, numbering and linker attachment. It uses one PyMOL rendering thread to keep shading consistent across runs. Run from the repository root, optionally passing a directory containing `7KI0.cif` as the first argument.

```sh
python -B scripts/render-semaglutide.py
git diff --exit-code -- public/artwork/semaglutide
npm run test:browser -- tests/browser/incretin-structure.spec.ts
```

## Native GLP-1 and GLP-1R

[Zhang et al., Molecular Cell (2020)](https://doi.org/10.1016/j.molcel.2020.09.020) deposited [6X18](https://www.rcsb.org/structure/6X18), a 2.10 Å cryo-EM model. Chain R contains 384 modeled human receptor residues. Chain P is a synthetic copy of native GLP-1(7–36) amide. All 30 residues from His7 through Arg36 match [the catalog sequence](../../src/lib/sequences.ts). The amide assignment comes from the deposited entity description.

The [source record](../../src/lib/structures/glp-1-receptors.json) identifies the peer-reviewed article in the mmCIF citation loop. The [shared plate](../../src/components/figure/SingleReceptorStructure.tsx) uses the semaglutide camera settings. Check both label endpoints against each projection if the camera changes. Run from the repository root, optionally passing a directory containing `6X18.cif` to the renderer.

```sh
python -B scripts/render-glp-1.py
git diff --exit-code -- public/artwork/glp-1
npm run test:browser -- tests/browser/incretin-structure.spec.ts
```

## GIP and glucagon

The single-receptor plate also shows two native ligands that share targets with retatrutide.

| Ligand | Model | Receptor chain R | Peptide coordinates | Study |
| --- | --- | --- | --- | --- |
| GIP | [7DTY](https://www.rcsb.org/structure/7DTY), 2.98 Å | 367 modeled residues of engineered human GIPR | P, 1–30 of 42 | [Zhao et al.](https://doi.org/10.7554/eLife.68719) |
| Glucagon | [6LMK](https://www.rcsb.org/structure/6LMK), 3.70 Å | 395 modeled residues of human GCGR | E, 1–29 of 29 | [Qiao et al.](https://doi.org/10.1126/science.aaz5346) |

The GIP ribbon ends at Lys30. Residues 31–42 have no modeled coordinates. The glucagon plate uses the Gs-bound complex. Both views omit the G protein and nanobody. Run `python -B scripts/render-native-hormones.py` from the repository root, optionally passing the directory containing `7DTY.cif`, `6LMK.cif` and `7LLL.cif`.

## Eloralintide and AMY1

[7TYF](https://www.rcsb.org/structure/7TYF) shows human AMY1 with rat amylin. The [study](https://doi.org/10.1126/science.abm9609) used cryo-EM at 2.20 Å. The receptor plate keeps the calcitonin receptor (R, 367 modeled protein Cα atoms) and RAMP1 (E, 112) in the deposited conformation. It excludes rat amylin (P), signaling proteins and lipids. The third view isolates RAMP1. Counting protein Cα atoms excludes the nine palmitate atoms named CA on chain R.

A search by eloralintide, LY3841136, LY-3841136 and peptide sequence found no matching deposited eloralintide complex. Keep the receptor-only caption and the distinction in the transcript. The [sequence map](../../src/components/figure/EloralintideMap.tsx) reads the USAN-based catalog sequence and labels. Its rows represent sequence order, with no inferred binding pose. See [PubChem CID 175663130](https://pubchem.ncbi.nlm.nih.gov/compound/175663130).

## Other metabolic structures

| Monograph | Entry | Scope |
| --- | --- | --- |
| Exenatide | [7LLL](https://www.rcsb.org/structure/7LLL) · cryo-EM, 3.70 Å | Human GLP-1R (R) with exendin-4 (P). Only His1 through Asn28 of the 39 residues have coordinates. |
| Liraglutide | [9YT1](https://www.rcsb.org/structure/9YT1) · solution NMR | Monomer in buffer. Model 1 shows the C16 group and γ-glutamate linker on chain A residue 20 (GLP-1 Lys26). The ensemble overlays all 20 backbones after fitting the Cα positions to model 1. |
| Insulin | [6SOF](https://www.rcsb.org/structure/6SOF) · cryo-EM, 4.30 Å | Saturated human receptor ectodomain (A/B and C/D). All four insulin pairs (E/F, G/H, I/J, K/L) have the catalog A and B sequences. The chains view isolates E/F. |

Use the native hormone renderer above for exendin-4. Run `python -B scripts/render-metabolic.py` for 7TYF, 9YT1 and 6SOF. Pass a directory containing the uppercase mmCIF files to render offline, optionally followed by one slug. The renderer checks the source digests against the [structure records](../../src/lib/structures), verifies modeled protein counts for the receptor plates and checks both lipid linkages in 9YT1. The pages ship responsive WebP previews and load the selected full-size view on demand.

## Amylin and cagrilintide

The amylin page uses human amylin in SDS micelles at pH 7.3 ([2L86](https://www.rcsb.org/structure/2L86), [Nanga et al.](https://doi.org/10.1016/j.bbamem.2011.06.012)). Model 1 shows the 37-residue peptide and its Cys2–Cys7 ring. The third view overlays 20 NMR models after fitting their Cα atoms. No receptor was present.

The [cagrilintide viewer](../../src/components/figure/CagrilintideViewer.tsx) switches among four primary structures from [Cao et al.](https://doi.org/10.1038/s41467-025-58680-y). Each contains all 37 residues in chain P. Chain R is the human calcitonin receptor (CTR). Where present, chain E identifies the receptor activity-modifying protein. The illustrations omit the lipid attachment, G protein and stabilizing antibody. Receptor selection changes the coordinates, legend, accession and resolution together.

| Receptor | Cryo-EM record | Modeled receptor residues |
| --- | --- | --- |
| AMY1 | [9BP3](https://www.rcsb.org/structure/9BP3) · 2.20 Å | CTR 369, RAMP1 114 |
| AMY2 | [9BQ3](https://www.rcsb.org/structure/9BQ3) · 2.80 Å | CTR 361, RAMP2 111 |
| AMY3 | [9BTW](https://www.rcsb.org/structure/9BTW) · 3.00 Å | CTR 369, RAMP3 114 |
| CTR alone | [9BUB](https://www.rcsb.org/structure/9BUB) · 2.30 Å | CTR 368, bypass conformation |

The AMY1 dialog also includes [9UWQ](https://www.rcsb.org/structure/9UWQ) from [Gu et al.](https://doi.org/10.1038/s41401-025-01635-2). The independent model resolves cagrilintide residues 1–31 in chain D. The rendering ends at that boundary. The text alternative provides direct links to all five records and full images.

To reproduce these figures, use the metabolic renderer above with the slug `amylin` or `cagrilintide`. Place the corresponding uppercase `.cif` files in the input directory. The [metadata](../../src/lib/structures/cagrilintide.json) pins the file digests, author chains and coordinate counts. The sequence checks compare the modeled positions with the catalog.

## Analog sequence maps

Searches by compound name, development identifiers and sequence returned no verified intact matching complexes for these four peptides. The San45 and San385 structures contain pramlintide analogs. Short GLP-1 matches cannot describe the complete amycretin chain. The [maps](../../src/components/figure/AnalogMap.tsx) therefore show positions along the [catalog sequences](../../src/lib/sequences.ts). The turns only arrange the rows for reading.

- **Pramlintide** compares residues 23–31 of human amylin and pramlintide. The [Symlin label](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4aea30ff-eb0d-45c1-b114-3127966328ff) identifies the substitutions at 25, 28 and 29, approved use and boxed warning.
- **Amycretin** highlights residues 1–31, the four-glycine linker and residues 36–68. The WHO lists the molecule as zenagamtide in Proposed INN List 133, p. 707.
- **Survodutide** marks Ac4c2, Lys24 and the terminal Ala29 amide using the USAN statement of 28 February 2024.
- **Brenipatide** distinguishes D-Tyr1, the two Aib residues, the two α-methylated residues and Lys17 using the USAN statement of 28 May 2025.

## Appetite and pituitary hormones

Each [receptor figure](../../src/components/figure/EndocrineStructure.tsx) links the deposited coordinates, primary paper and three full-size images in its text version. The SSTR2 views in 7T10 and 7T11 use the same camera rule. The two receptors on each of the somatostatin and octreotide pages are examples. Neither comparison measures potency.

| Monograph | Human receptor and PDB record | Coordinate scope |
| --- | --- | --- |
| Ghrelin | GHS-R1a [7F9Y](https://www.rcsb.org/structure/7F9Y) | Chain C positions 0–14 correspond to residues 1–15. The Ser3 octanoyl group is OCA 101. |
| Peptide YY | Y2 [7YON](https://www.rcsb.org/structure/7YON) | Chain L covers 3–7 and 17–36. The deposited Arg9→Gly variant falls inside the gap. The catalog shows native amidated PYY(3–36) from [P10082](https://www.uniprot.org/uniprotkb/P10082/entry), residues 31–64, with calculated average mass 4,148.6 Da (C184H288N56O54). |
| Leptin | LEPR [8AVF](https://www.rcsb.org/structure/8AVF) | Chains A, C and E cover mature leptin. B, D and F are receptor constructs with a trimeric GCN4 zipper. Interpret the closed 3:3 model at 6.45 Å as an assembly view. |
| Somatostatin-14 | SSTR2 [7T10](https://www.rcsb.org/structure/7T10) and SSTR4 [7XMS](https://www.rcsb.org/structure/7XMS) | Chain P covers 1–14 in 7T10. Chain L starts at Cys3 in 7XMS. |
| Octreotide | SSTR2 [7T11](https://www.rcsb.org/structure/7T11) and SSTR5 [8X8N](https://www.rcsb.org/structure/8X8N) | Both include D-Phe1 and D-Trp4. 7T11 models threoninol as THO at position 8. 8X8N uses THR there. |
| Vasopressin | V2 [7DW9](https://www.rcsb.org/structure/7DW9) | Chain C covers residues 1–9. NH2 10 represents the terminal amide. |

Run `python -B scripts/render-endocrine.py` with the PyMOL environment above. For an offline run on one peptide, use e.g. `python -B scripts/render-endocrine.py /path/to/mmcif somatostatin` with uppercase PDB filenames. [Shared rendering code](../../scripts/render_structures.py) checks the file digest, citation, resolution and modeled receptor counts. The endocrine renderer verifies individual modeled residues and special bonds before drawing. Check the rendered views after any change in a deposition, especially missing coordinates and nonstandard termini.

## Growth, muscle and stress pathways

The [structure viewer](../../src/components/figure/AxisStructure.tsx) uses 12 deposited models for ten monographs. The [pathway explorer](../../src/components/figure/AxisPathway.tsx) connects GH release, feedback and IGF signaling, compares muscle ligands with their binding partners, and separates cortisol feedback from tissue-specific POMC processing. Its arrows summarize physiology. The crystal and cryo-EM views show only the experimental models. All alternative images, links and pathway explanations remain in the text versions.

| Monograph | Model | Interpretation |
| --- | --- | --- |
| Growth hormone | [3HHR](https://www.rcsb.org/structure/3HHR) | One human hormone with two receptor ectodomains. Chain A covers 1–147 and 154–190. The deposited sequence ends before Phe191. |
| IGF-1 | [5U8Q](https://www.rcsb.org/structure/5U8Q) | The second copy of A and B comes from biological assembly operation 2, (−x, −y, z). Only 48 of 70 IGF-1 positions have coordinates. |
| IGF-2 | [6VWG](https://www.rcsb.org/structure/6VWG) and [6VWI](https://www.rcsb.org/structure/6VWI) | Open and closed IGF-1R head reconstructions from one study. The same camera rule uses receptor landmarks in both. Chain I covers 5–32 and 37–62. |
| GHRH | [7CZ5](https://www.rcsb.org/structure/7CZ5) | Positions 1–28 of the 44-residue human hormone. |
| Myostatin and follistatin | [3HH2](https://www.rcsb.org/structure/3HH2) | Mature mouse myostatin matches the human 109-residue sequence. Human follistatin-288 binds the dimer. |
| Activin A and follistatin | [2P6A](https://www.rcsb.org/structure/2P6A) | Human activin A bound to human follistatin-315. The isolated follistatin view shows chain C. |
| Activin A | [1S4Y](https://www.rcsb.org/structure/1S4Y) | Human activin A paired with mouse ActRIIB ectodomains. |
| CRH | [6P9X](https://www.rcsb.org/structure/6P9X) | Human CRH residues 2–34 bound to CRHR1. |
| ACTH | [8GY7](https://www.rcsb.org/structure/8GY7) | ACTH residues 1–18 at MC2R. The purple chain is MRAP1. |
| α-MSH | [7F4D](https://www.rcsb.org/structure/7F4D) and [8W8W](https://www.rcsb.org/structure/8W8W) | MC1R includes residues 2–13 and MC3R includes 1–13. The MC3R credit links to the deposition because the record lacks a published primary citation. |

Run `python -B scripts/render-axes.py` in the rendering environment described above. For one local record, use e.g. `python -B scripts/render-axes.py /path/to/mmcif 3HH2`. The [manifest](../../src/lib/structures/axes.json) records source hashes, methods, resolution, references, chain counts and modeled intervals. The renderer checks every selected ligand residue against its mature sequence, uses alternate location A where applicable, and leaves gaps unfilled. The two follistatin entries share complex and side images with their ligand pages. Review the alternate locations, crystallographic operations and species again before accepting revised coordinates.

## Calcium, digestion and the apelin receptor

Eight more monographs use 11 cryo-EM structures. Together the first six pathway groups use 23 deposits for 18 monographs. The separate appetite and pituitary viewer adds eight deposits for another six monographs.

| Monograph | PDB record | What the figure shows |
| --- | --- | --- |
| PTH | [8FLQ](https://www.rcsb.org/structure/8FLQ) | PTH(1–34) bound to PTH1R. Chain P covers residues 1–32. The native hormone contains 84 residues. |
| PTHrP | [8FLR](https://www.rcsb.org/structure/8FLR) | PTHrP(1–36) at PTH1R. Chain P covers 1–32. The sequence panel shows PTHrP(1–34). |
| Calcitonin | [7TYO](https://www.rcsb.org/structure/7TYO) and [7TYH](https://www.rcsb.org/structure/7TYH) | Human calcitonin at CTR and at AMY2 (CTR with RAMP2). Chain P includes the disulfide between Cys1 and Cys7 and the amide on Pro32. |
| CCK | [7MBX](https://www.rcsb.org/structure/7MBX) and [7MBY](https://www.rcsb.org/structure/7MBY) | Sulfated CCK-8 at CCK1R with Gs or an engineered Gq chimera. The purple chain shows only the alpha subunit. Both peptides include sulfated Tyr2 and amidated Phe8. |
| Secretin | [6WI9](https://www.rcsb.org/structure/6WI9) | All 27 residues at the secretin receptor. Interpret the overall pose at 4.30 Å. |
| Motilin | [8IBV](https://www.rcsb.org/structure/8IBV) | Chain C covers 1–19. Residues 20–22 are unresolved. |
| Apelin | [8XZG](https://www.rcsb.org/structure/8XZG) | Chain L contains all 13 residues of pyroglutamyl apelin-13 bound to APJ. |
| Elabela | [7W0O](https://www.rcsb.org/structure/7W0O) and [7W0N](https://www.rcsb.org/structure/7W0N) | APJ monomer and dimer with one ELA-32 per receptor, each resolved from Leu18 to Pro32. Both show a single Gi alpha subunit. The dimer close-up follows peptide D and receptor R. |

Use the same `render-axes.py` command as above. The renderer also checks the modified residue codes TYS and PCA and verifies the modeled sulfate, amide, pyroglutamate and disulfide bonds. Verify both ELA-32 chains in the dimer when reviewing a new deposition.

## Melanocortins, somatostatin analogs, thyroid, reproduction and natriuretic peptides

These 12 profiles use 15 more deposits. The [pathway explorer](../../src/components/figure/AxisPathway.tsx) separates measured receptor binding from endocrine feedback and clinical endpoints. The [coordinate checks and cameras](../../scripts/render_signals.py) run through the same `render-axes.py` entry point. For example, `python -B scripts/render-axes.py /path/to/mmcif 8XIR` generates the SSTR3 images from `8XIR.cif`.

| Profile | Experimental model | Scope of the figure |
| --- | --- | --- |
| Bremelanotide | [7F55](https://www.rcsb.org/structure/7F55) | MC4R and peptide L. The drawing joins Asp2 CG and Lys7 NZ to show the known lactam after checking their separation (1.25 Å). The input lacks an explicit bond record for this pair and has no N-terminal acetyl coordinates. The images omit calcium and Gs. |
| Lanreotide | [7XAV](https://www.rcsb.org/structure/7XAV) | SSTR2 with peptide F positions 2–7. Only the disulfide ring has coordinates. |
| Pasireotide | [8XIP](https://www.rcsb.org/structure/8XIP), [8XIR](https://www.rcsb.org/structure/8XIR), [8ZCJ](https://www.rcsb.org/structure/8ZCJ) | SSTR1, SSTR3 and SSTR5. Align the view using TM3 and TM7. The files number the ring from phenylglycine. The SSTR5 entry uses TYR, PHA and HYP at positions 4–6. Each model retains the deposited side chains. |
| TRH | [7WKD](https://www.rcsb.org/structure/7WKD) | Human TRHR and tripeptide C, including PCA1 and LPD3. |
| Kisspeptin | [8ZJD](https://www.rcsb.org/structure/8ZJD) | KISS1R and KP-10. Chain L positions 211–220 match the ten catalog residues. A single nitrogen follows Phe220. |
| GnRH | [9U4W](https://www.rcsb.org/structure/9U4W) | Mammalian GnRH-I with the porcine receptor. Chain F includes pyroglutamate and a terminal amide. |
| FSH | [4AY9](https://www.rcsb.org/structure/4AY9) | One crystal copy, chains A and B with ectodomain X. A covers 5–92 with Leu17 in place of reference Phe17. B covers 1–107. X lacks residues 296–330. |
| LH | [6P57](https://www.rcsb.org/structure/6P57) | Isolated bovine beta chain B, residues 1–118, with six verified disulfides. No receptor or alpha chain. The sequence panel retains both human chains. |
| hCG | [7FII](https://www.rcsb.org/structure/7FII) | LHCGR with alpha chain X (5–92) and beta chain Y (2–111). The beta tail remains unresolved. |
| ANP | [9BCQ](https://www.rcsb.org/structure/9BCQ), [1YK0](https://www.rcsb.org/structure/1YK0) | NPR-A ectodomain with ANP residues 4–27 by cryo-EM and NPR-C with fragment 6–26 by crystallography. |
| BNP | [1YK1](https://www.rcsb.org/structure/1YK1) | NPR-C with chain E positions 6–26. The sequence matches human BNP-32 positions 9–29. |
| CNP | [1JDP](https://www.rcsb.org/structure/1JDP) | NPR-C with CNP-22 residues 5–22. The separate schematic covers NPR-B signaling in cartilage. |

The `modeled` intervals in the [manifest](../../src/lib/structures/axes.json) use author numbering. The renderer checks sequence offsets, modified residues, ring closures and receptor-chain lengths before generating any image. The human alpha and beta reference sequences and the separate bovine LH beta sequence are in `subunits`. Each chemistry or camera change requires review of the complex, close-up or side view, and isolated peptide or subunit view.

## Peptide analogs and tissue repair

The [comparison maps](../../src/lib/peptide-comparisons.ts) read the catalog sequences directly. Positions in each window use the analog as the reference. Add the offset within the specified interval to recover parent positions. Dashes mark gaps or positions outside the comparison. Chemical modifications can leave the one-letter code unchanged.

| Profiles | What the figures show |
| --- | --- |
| Tesamorelin, sermorelin, CJC-1295 | Compare the terminal group, truncation and albumin-binding modification with human GHRH. The CJC-1295 map covers the 30-residue DAC form. |
| Ipamorelin | The five-residue map identifies each X. The pathway distinguishes the ghrelin receptor from the GHRH receptor. |
| IGF-1 LR3, AOD-9604 | IGF-1 Glu3 aligns to LR3 Arg16. GH residues 177–191 align to AOD-9604 residues 2–16. The AOD-9604 timeline separates animal and human outcomes. |
| Leuprolide | [1YY2](https://www.rcsb.org/structure/1YY2) contains 21 solution NMR models of the free peptide. The overlay fits all nine alpha carbons to model 1. NEH 10 is the terminal cap. |
| Goserelin, cetrorelix | Compare both sequences with GnRH. The shared pathway covers pulses, agonists, the goserelin implant and competitive antagonism. |
| Thymosin β4 | [4PL7](https://www.rcsb.org/structure/4PL7) shows residues 5–40 fused to yeast actin. [4PL8](https://www.rcsb.org/structure/4PL8) shows residues 4–25 of a hybrid bound to rabbit actin. The second view omits a separate segment contacting another actin molecule. |
| TB-500 | The map aligns Ac-LKKTETQ to thymosin β4 residues 17–23. Both crystal structures show that motif inside a larger construct. Neither structure establishes how isolated TB-500 binds. |
| BPC-157 | The 15-residue map makes no receptor assignment. The human evidence timeline distinguishes three uncontrolled reports from a trial registration. |

Run `python -B scripts/render-analogs.py` in the rendering environment above. For a single record, pass a directory of mmCIF files and its uppercase accession, for example `python -B scripts/render-analogs.py /path/to/mmcif 4PL7`. The [manifest](../../src/lib/structures/analogs.json) records source hashes, author chain identifiers and modeled sequence intervals. The renderer verifies the NMR model count, modified residues, actin partners and sequence offsets before exporting WebP views.

## Molecular states, peptide fragments and study timelines

Every catalog entry now opens with a figure. The [browser contracts](../../tests/browser/figure-plate.spec.ts) use the catalog itself to check each opening figure, its numbering and its accessible text. Select a representation that answers a question the source can support. The four structure viewers below distinguish the molecule in the experiment from other forms that share a name.

| Profile | Deposited records and limits |
| --- | --- |
| Adiponectin | [6U66](https://www.rcsb.org/structure/6U66) shows a human trimer. The renderer uses the common span of chains A, B and C, precursor positions 109–244. The comparison of larger assemblies is schematic. |
| Humanin | [1Y32](https://www.rcsb.org/structure/1Y32) and [2GD3](https://www.rcsb.org/structure/2GD3) each contain 14 solution NMR models in 30% TFE. Teal identifies Ser14 or Gly14. [7WVX](https://www.rcsb.org/structure/7WVX) shows the formylated ligand, chain L residues 1–15, at FPR2 chain R. The pocket view restricts the ligand to residues 1–6 and shows receptor residues within 4 Å of the first four. |
| Thymosin α1 | [2L9I](https://www.rcsb.org/structure/2L9I) contains an average structure and 20 conformers in 40% TFE. [2MNQ](https://www.rcsb.org/structure/2MNQ) contains 20 models in SDS. Chain A starts with an acetyl group numbered 1 and 0 respectively. Both peptides have 28 residues. The TESTS figure retains the corrected mortality estimate. |
| Glutathione | [1GRA](https://www.rcsb.org/structure/1GRA) connects GSH 481 to GSH 482. In [1GRE](https://www.rcsb.org/structure/1GRE), GSH 481 connects to reductase Cys58. The bond views isolate those components and the enzyme view locates them on one chain. The redox diagram separately explains reduced GSH, GSSG and regeneration. |

Run `python -B scripts/render-peptide-states.py` with the same PyMOL environment as above. To regenerate one deposit from local coordinates, run `python -B scripts/render-peptide-states.py /path/to/mmcif 7WVX`. The [manifest](../../src/lib/structures/peptide-states.json) includes mmCIF hashes, paper DOIs, modeled sequences and model counts or resolutions. The NMR overlays align each ensemble separately to its first model on alpha carbons. The side and ensemble images use independent framing.

- [Molecular diagrams](../../src/components/figure/MolecularDiagram.tsx) explain MariTide’s two peptide arms, cardiolipin in the inner mitochondrial membrane, the copper donor groups in GHK and the glutathione redox cycle. Shapes and distances are schematic.
- [Sequence maps](../../src/lib/peptide-comparisons.ts) show MOTS-c, Epitalon, the MGF E-peptide, cibinetide and DSIP. Aligned windows relate KPV to α-MSH, Semax to ACTH and Selank to Semax. The Selank comparison highlights a shared tail and explains the different parent peptides.
- [Study timelines](../../src/components/figure/EvidenceTimeline.tsx) link the underlying reports for elamipretide, GHK-Cu, Epitalon, cibinetide and DSIP. Each stop names its endpoint. The DSIP timeline distinguishes an antibody signal in plasma from identification of the synthetic nonapeptide. The porcine protein in 1DIP is a different molecule.

## Receptor atlas and family maps

The [atlas registry](../../src/lib/atlas.ts) supplies 56 receptor routes, search results and sitemap entries. The 52 structure pages share 72 distinct depositions. AVPR1B, NPR2, HN_COMPLEX and IRR use interactive schematics. The [structure list](../../src/lib/atlas-structures.ts) records each model and its detail views. The [evidence selector](../../src/lib/atlas-evidence.ts) supports 107 pairings with an action source and three with binding evidence alone. Both the receptor pages and hormone profiles use this selector for reciprocal links.

| Receptor | Depositions in display order | Shared receptor positions |
| --- | --- | ---: |
| GLP-1R | 6X18, 7KI0, 7LLL, 7RGP, 8YW3 | 245 |
| GIPR | 7DTY, 7RBT, 8YW4 | 259 |
| GCGR | 6LMK, 8YW5 | 271 |
| AMY1 and the CTR control | 9BP3, 9BUB | 251 |
| SSTR2 | 7T10, 7T11, 7XAV | 242 |
| OXTR | 7RYC | 251 |
| GHRHR | 7CZ5 | 259 |
| IGF1R | 5U8Q, 6VWG, 6VWI | 219 |
| CALCR and AMY2 | 7TYO, 7TYH, 9BUB, 9BQ3 | 251 |
| GnRHR | 9U4W | 250 |
| SSTR5 | 8X8N, 8ZCJ | 256 |
| APLNR | 8XZG, 7W0O, 7W0N | 254 |
| PTH1R | 8FLQ, 8FLR | 255 |
| CCK1R | 7MBX, 7MBY | 265 |

Run `python -B scripts/render-atlas.py` from the repository root in the PyMOL environment described above. To render one group from local RCSB mmCIF files, run `python -B scripts/render-atlas.py /path/to/cifs glp1r`. Regenerate the whole receptor group when any entry changes. The names `calcr` and `amy1` render the same five structures in a shared frame. Supply all five mmCIF files for either name.

The script verifies each source digest, entry, method, citation, resolution, receptor chain count and peptide numbering. It fits a proper rotation to receptor Cα atoms with the same author position and residue identity across a group. The first structure in the renderer’s group sets the frame. This can differ from the order shown on the page. Each projection uses one orthographic scale and center across the group. The front and side views use the combined bounds, and the default pocket uses the first ten modeled peptide positions in the reference or all positions for shorter peptides. The alignment does not measure affinity. The close-up crops the receptor. The views omit G proteins except in the CCK1R comparison.

- Both AMY1 comparison panels show cagrilintide. The CTR control comes from its own deposit. Eloralintide appears in the linked functional study.
- The GIPR antagonist example comes from the AMG 133 assays. 8YW4 lacks coordinates for much of the extracellular domain.
- The SSTR2 lanreotide model covers positions 2–7. The pasireotide binding comparison uses five IC50 values from one assay.
- The GHRHR structure shows native GHRH residues 1–28. The signaling diagram compares the analogs separately. The GnRHR model uses a porcine receptor with mammalian GnRH-I.
- The IGF1R alignment uses matching positions in chain A residues 1–235. Fitting the entire head would obscure domain rearrangements. The close-up centers on all modeled IGF-1 alpha carbons of chain B in the first crystal copy. The full assembly of 5U8Q includes a symmetry mate generated with operation 2. The two IGF-2 models show only the head. The kinase lies outside all three views.
- The CALCR comparison holds the receptor frame fixed across two peptides and two assemblies. The AMY2 views add RAMP2 to CTR. Pairing a peptide with an assembly in an image makes no additional catalog claim about agonism.
- In the SSTR5 series, the octreotide model uses THR8. The pasireotide model uses TYR4, PHA5 and HYP6. The drawings retain the deposited chemistry.
- The APLNR reference is 7W0N. The dimer sets the horizontal axis from receptor R to Q. Chain D positions 25–32 center the close-up. Both Elabela deposits include chain A of a G protein, which the renderer verifies and omits from the atlas.
- The PTH1R structures contain PTH(1–34) or PTHrP(1–36). Both resolve residues 1–32. CCK1R holds sulfated, amidated CCK-8 in both deposits. Purple marks the Gα subunit of Gs or the engineered Gq chimera. The alignment uses only the receptor.

### Single-experiment views

Twenty-four single-experiment pages reuse [monograph projections](../../public/artwork) from the same deposits. Each switch changes the detail beside the full complex. Images from separate receptor pages use independent scales.

| Receptor | PDB | What the views show |
| --- | --- | --- |
| GHSR | 7F9Y | Ghrelin residues 1–15. Mature Ser3 carries the octanoyl group and is numbered 2 in chain C. |
| GHR | 3HHR | Two extracellular chains, B and C, in contact with one growth hormone. |
| INSR | 6SOF | Four insulins bound to a saturated receptor ectodomain. The chain pairs identify molecules and imply no binding order. |
| LEPR | 8AVF | A zipper stabilizes the three-to-three assembly. The 6.45 Å reconstruction supports interpreting the overall arrangement. |
| MC4R | 7F55 | Bremelanotide with the Asp2–Lys7 lactam drawn across the deposited gap. |
| ACVR2B | 1S4Y | Human activin A chains B and D with mouse receptor ectodomains. |
| AVPR2 | 7DW9 | The ring and tail of vasopressin at the human V2 receptor. |
| LHCGR | 7FII | hCG with α and β subunits in separate colors. The β tail lacks coordinates. |
| FSHR | 4AY9 | One FSH complex from the crystal. The α chain has Leu at reference Phe17. |
| NPR1 | 9BCQ | ANP residues 4–27 between extracellular receptor domains. |
| NPY2R | 7YON | PYY(3–36) variant at engineered Y2. The Arg9 to Gly substitution lies in the gap at positions 8–16. |
| MC3R | 8W8W | α-MSH residues 1–13. The manifest cites the deposition DOI. |
| MC1R | 7F4D | α-MSH residues 2–13. The first serine lacks coordinates. |
| MC2R | 8GY7 | ACTH residues 1–18 with MRAP1 in purple. |
| CRHR1 | 6P9X | Human CRH residues 2–34. |
| KISS1R | 8ZJD | The ten KP-10 positions correspond to chain L residues 211–220. |
| TRHR | 7WKD | All three residues including the modified termini. |
| SSTR1 and SSTR3 | 8XIP and 8XIR | Cyclic pasireotide at each subtype, with phenylglycine numbered first. |
| SSTR4 | 7XMS | The endogenous SST-14 ring from Cys3 to Cys14. |
| SCTR | 6WI9 | All 27 secretin residues at 4.30 Å. |
| MLNR | 8IBV | Motilin positions 1–19 of 22. |
| AMY2 and AMY3 | 9BQ3 and 9BTW | The cagrilintide monograph views show CTR with RAMP2 and RAMP3 respectively. The separate CALCR comparison uses the aligned projections of 9BQ3. |

The [receptor comparisons](../../src/components/atlas/ReceptorComparison.tsx) connect five melanocortin subtypes, two stages of the stress axis and four gut signals. Each somatostatin receptor also displays the five pasireotide IC50 values from Signifor Table 2. Bar lengths use a common logarithmic scale. The SSTR4 arrow marks a lower bound above 100 nM. The SSTR4 structure and catalog entry refer to native somatostatin. The binding assay alone supplies no claim of pasireotide agonism at SSTR4. Text alternatives retain the values, descriptions and receptor links without JavaScript.

Regenerate the underlying projections with `render-axes.py`, `render-endocrine.py` and `render-metabolic.py` as described above. Run `python -B scripts/render-atlas-focus.py /path/to/cifs` to add the six atlas detail images. Append any of `7F9Y 3HHR 6SOF 8AVF` to select deposits. The renderer checks the octanoyl linkage and isolates the beginning of ghrelin. It holds the camera fixed when switching receptor or insulin chain highlights and uses gray for partners outside the selection.

### Additional receptor structures and schematics

The [target manifest](../../src/lib/structures/atlas-targets.json) records the SHA-256 checksum, method, resolution, citation and chains for seven additional structures. Run `python -B scripts/render-atlas-targets.py /path/to/cifs` in the same PyMOL environment. Append one or more PDB IDs to select individual models. The [renderer](../../scripts/render-atlas-targets.py) checks chain lengths and spatial contact. It uses independent cameras for each experiment.

| Page | Deposit | Interpretation |
| --- | --- | --- |
| MC5R | 8INR | Chain L contains α-MSH residues 1–13. Use the primary PMID 37524700 because the DOI in the file points to an unrelated paper. |
| AVPR1A | 9UWI | Chain A with atosiban C. Vasopressin is the physiological agonist. The model shows an antagonist. |
| CRHR2 | 6PB1 | Receptor P with urocortin 1 chain U. The linked CRH profile covers a different ligand. |
| CCK2R | 8IA7 | Sulfated CCK-8 on chain L with the terminal amide. |
| ADIPOR1 | 5LXG | Open receptor A with zinc. No adiponectin is present. |
| ADIPOR2 | 5LWY | Receptor A with zinc and the deposited fatty acid OLA. The metal detail isolates nearby residues. |
| IGF2R | 2V5P | Receptor B domains 11–13 contact IGF-2 chain C at this interface. The peptide has coordinates for positions 6–29 and 40–63. |

NPR3 reuses the ANP, BNP and CNP monograph projections from 1YK0, 1YK1 and 1JDP with separate orientations and scales. The catalog uses the human NPR-C record for clearance. IGF2R also has a clearance action. A structure containing a different ligand or no peptide has a null catalog slug. The AVPR1B and NPR2 model arrays are empty. Their [membrane diagrams](../../src/components/atlas/ReceptorDiagram.tsx) highlight the ligand, receptor and intracellular machinery in sequence. They do not imply resolved atomic coordinates.

### Receptor domains, occupancy and proposed complexes

Run `python -B scripts/render-atlas-domains.py /path/to/cif` with the six mmCIF files named by uppercase PDB ID. Append space-separated IDs to rebuild a subset. The [manifest](../../src/lib/structures/atlas-domains.json) pins each source file by SHA-256 and records experimental metadata and chain lengths. The renderer checks each partner for contact with the selected receptor within 5 Å.

| Page | Deposit | Scope |
| --- | --- | --- |
| AMY | 9BP3, 9BQ3, 9BTW | Reuse the cagrilintide projections for CTR paired with RAMP1, RAMP2 and RAMP3. These independent views complement the aligned CTR comparisons on AMY1 and CALCR, which share 9BUB. |
| IR-A | 8VJB, 8VJC | Symmetric and asymmetric IGF-2 complexes have four and three modeled ligand chains respectively. Each reconstruction has its own orientation and scale. |
| ACVR2A | 7U5P | Chain A contacts one activin A subunit B. The figure isolates this pair. |
| CDH13 | 2V37 | Show conformer 1 of 20 for the human EC1 domain. Solution NMR has no diffraction resolution. The adiponectin measurement used a mouse fusion protein. |
| VSIG4 | 2ICC | Isolated human CRIg domain A. |
| IL22RA2 | 3G9V | Soluble IL-22 binding protein A with IL-22 B. |

For VSIG4 and IL22RA2 the [binding study](https://pubmed.ncbi.nlm.nih.gov/41467542/) tested full-length thymosin β4. Neither structure contains this peptide. Keep those measurements separate from receptor activation and TB-500. The proposed humanin and innate repair assemblies use schematics with no inferred binding site or stoichiometry.

### Family maps

The [twelve family maps](../../src/lib/family-maps.ts) use qualitative schematic views. Numbered figures include text alternatives, citations and direct image links for the selectable structures. The geometric emblems stay separate. Structures from different receptor systems on a family page use their own scales. The repair map pairs study designs with their endpoints. The mitochondrial map shows approximate locations of RNA genes and distinguishes endogenous measurements from intervention studies.

## Extension order

1. Review additional molecule summaries with a scientific editor, prioritizing records where an approved product and investigational uses coexist. Use the existing regulatory and literature records to scope each statement.
2. Extend the structural plates to verified receptor families. Use the retatrutide comparison as a reference for multi-target ligands. Keep a fixed orientation and scale across panels, and document any unresolved residues.
3. Bring the compact reading layout to family and comparison hubs. Test long names, unknown properties, the eight-molecule matrix, keyboard scrolling and narrow printouts.
4. Review essay art and tool plots individually. Maintain authored context, unit labels, text equivalents and accessible chart controls. Measure field performance and search behavior only after a separately approved rollout outside the authority experiment.

[Verification notes](verification.md)
