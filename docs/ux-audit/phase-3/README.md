# Phase 3 · Reading and scanning

| Baseline row | Verified in the merged build | Change and verification |
| --- | --- | --- |
| R005 · Catalog | Three columns at 1280 px. Card headings, metadata and section gaps competed for space. | Four columns at 1280 px, two at 768 px and one at 320 px. Each card remains a single link with its receptor, action and evidence visible. |
| R150 · Oxytocin | Profile prose had a fixed measure. | Native radio buttons select a 60ch or 76ch maximum. Space available in the column sets the actual width. The browser contract checks the rendered paragraph width using arrow keys with JavaScript disabled. Narrow screens use the available width. |
| R005, R150, R261 · Evidence badges | Claim grades already used short codes. Compound grades had five text labels and colored fills. | Compound grades gain five silhouettes. Claim grades retain their existing short codes and accessible names. The contrast contract measures all eleven grades over the rendered surfaces in both themes. |
| R013, R071, R073 · Comparisons | The generated layout did not identify its origin. Both URL orders of an editorial pair already rendered its editorial. | Generated pages identify themselves and link to canonical editorials sharing a molecule. The link names both molecules. Templates without a matching editorial show only their origin. |
| R005, R071, R150 · Spacing | Cards, hero copy, profile navigation and sections used separate local gap and margin values. | Card, inline and group spacing derive from the existing Tailwind scale. Profile sections use the shared responsive section spacing. |

[Phase 0 route rows](../phase-0.md)

## Browser captures

| Surface | 320 px | 768 px | 1280 px | 1920 px |
| --- | --- | --- | --- | --- |
| Catalog | [320](catalog-320.png) | [768](catalog-768.png) | [1280](catalog-1280.png) | [1920](catalog-1920.png) |
| Profile | [320](profile-320.png) | [768](profile-768.png) | [1280](profile-1280.png) | [1920](profile-1920.png) |
| Comparison | [320](comparison-320.png) | [768](comparison-768.png) | [1280](comparison-1280.png) | [1920](comparison-1920.png) |
| Tiers | [320](tiers-320.png) | [768](tiers-768.png) | [1280](tiers-1280.png) | [1920](tiers-1920.png) |

## Badge contrast

The figures below are the lowest text-to-fill contrast ratios measured among the five catalog grades and six claim tiers. The browser contract composites each badge over its actual ancestor surfaces, applies the Machado et al. full-severity simulation in linear-light sRGB, and requires at least 4.5:1 for every grade.

| Theme and surface | Typical | Protanopia | Deuteranopia |
| --- | ---: | ---: | ---: |
| Light catalog | 5.18 | 4.93 | 4.98 |
| Light methodology | 5.03 | 4.79 | 4.85 |
| Dark catalog | 6.62 | 6.93 | 6.41 |
| Dark methodology | 6.54 | 6.79 | 6.35 |
