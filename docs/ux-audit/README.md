# Peptide Hormone UX audit

## Ground truth

The public sitemap and the running production build at baseline commit `59c159a` agreed on 268 URLs. Chromium returned HTTP 200 on every route. The first deliverable records all 1,072 route and viewport combinations. Each row has a stable ID. State and contrast measurements refer to the unchanged baseline build.

[Route and viewport table](route-audit.csv) · [Raw measurements](measurements.zip) · [Interaction scenarios](interaction-scenarios.csv)

| Baseline row | Observation | Disposition |
|---|---|---|
| G001-320, S01 | The live H1 was “Nine amino acids can make a uterus contract.” The family grid preceded the oxytocin plate. The small illustration and form were already on separate rows. The lookup input began 1,837px down the page. | Kept the H1 and family order. The form now precedes the chart. At 320px the input begins at approximately 436px and the slider ends at 834px. The image and supplementary links follow the model. |
| G003-320, S02 | The index listed 87 essays with 87 distinct article destinations. The sitemap also lists 87 essays. The homepage and index both use the registry count. | No count or editorial copy change. |
| G067-320, S20 | An article whose viewport was 320px widened the document to 386px. Its two trial tables clipped columns. | The document fits 320px and both tables scroll in named, keyboard-reachable regions. |
| G010-320, S06, S21 | A simulated rate limit lost the draft. The skip link had no main landmark. A completed answer without retrieved citations looked like any other answer. | Restore the draft, announce failure, label the main region and qualify the source state of each answer. |
| G002-320, S26 | The shared attribution read “© 2026 PeptideHormone.com”. | The rendered footer now reads **PeptideHormone.com © 2027**. |

## Component inventory

[Component and owner table](components.csv) · [Implementation-file inventory](component-inventory.csv)

The baseline inventory covers 118 component definitions across 58 TSX implementation files. Route lists follow static imports from App Router pages. A file with several exports can reach a route through a sibling export. Ownership identifies the implementing file. The repository has no CODEOWNERS assignment identifying a person for each component. No standalone component named `Module` was found. The two new small UI units after the baseline are `GlossaryDisclosure` and `ComparisonScroll`. Their callers and changes appear in the change register.

| Interaction | Exercised states and behavior |
|---|---|
| Search | Empty query offers examples. One-character queries work. A real query produced one molecule. A nonsense query produced zero matches and recovery guidance. The lazy index showed loading and a blocked chunk offered the full search route. The shipped index has 228 records. The real palette rendered a 501-match fixture, displayed the full count and limited the scrollable result list to 24 rows. |
| Research | Thinking, partial text, completed answer, failed lookup, empty retrieval, no cited record, network failure recovery and HTTP 429. Failure and streaming paths used local fixtures. The server test splits UTF-8 across chunks. Unmetered requests can stream the final Venice answer. Metered requests retain completion-based charging with JSON and provider fallback can return a buffered answer. |
| Compare | One molecule prompts for a second. Two molecules support difference filtering. Eight distinct molecules survive a shared URL. A pair without a numeric half-life or sequence register reports the missing axis. Both scrollable matrices accept Left, Right, Home and End while their embedded controls retain native behavior. |
| Cycle planner | An empty custom plan offers a way to add a peptide. Six selections fill the planner. Invalid shared lengths are normalized and reported. The planner uses catalog half-lives and displays Unknown when a numeric value is unavailable. Frequency is fixed by the reference record. Six compounds follow the stepped schedule in a cited label or trial protocol, and a plan too short to reach its target says so. There is no per-dose interval editor on this route. |
| Half-life model | Zero, negative and overflow inputs suppress the curve and explain recovery. An unsupported URL time unit requires new values. Unit switching converts supported values. The native slider supports arrows and Home/End and announces half-life units. |
| Glossary and sequence | Focus gives the term its name. Escape dismisses the definition without moving focus and re-entry reveals it. The SSR link remains available without JavaScript. A native sequence disclosure exposes annotated chemistry with JavaScript disabled. At native 200% Chromium zoom a 1280px window had a 640px layout viewport. The strip fit its 574px container and the selected residue announced its annotation with reduced motion enabled. |
| Tier badges and sourcing | The abbreviated badge exposes its full grade to assistive technology. Chromium color-vision emulation covers protanopia and deuteranopia. Clipboard denial has a manual recovery path. |

## Diffs by severity

[Every changed application file and its baseline row](change-register.csv) · [Before and after screenshots](screenshots.md)

| Severity | Findings and remediation | Rows |
|---|---|---|
| Blocker | Without JavaScript, sequence annotations could not be read from the residue controls. Added a native disclosure sourced from the same annotations. | S09, S16 |
| Major | Restored Escape dismissal, the research skip destination, failed-request recovery, missing-source feedback and progressive answer display. Fixed small-screen table overflow, keyboard access, calculator error states, planner bounds and low-contrast text. Replaced the measured index LCP image with an art-directed AVIF/WebP picture. | S03–S07, S09–S21, S23, G003-320, G067-320, G195-320 and the essay IDs in the register |
| Minor | Tightened catalog density, constrained monograph prose to the existing reading measure, gave citations a visible underline and updated the footer attribution. | G002-320, G118-320, S26 |

## Accessibility and performance

The accessibility baseline found 1,051 WCAG A/AA node findings across 174 routes, with no critical findings. These figures include the search page outside the sitemap. The post-change scan has results for **270 routes**, with **0 critical and 0 total node findings**. The scan covers all 268 sitemap routes plus search and the noindex pass page at 320px in the default light theme. Raw results distinguish axe failures, HTTP errors and completed checks. A clean automated result covers the tested page state only.

The desktop Tab walk logged 15,617 focus stops across all sitemap pages. Every sequence reached its end. No stop had zero computed opacity and no identical six-stop loop was observed. The visibility check does not detect all cases of occlusion. The four-width contrast pass records text on measurable solid backgrounds and focus outline ratios. Gradients, images, some transparency, native browser styling and shadow-only rings require separate interpretation.

The default, hover, focus-visible and active style pass records 64,155 visible control instances across all four widths. It forces CSS pseudo-classes in Chromium. Native disabled flags, keyboard traversal and explicit workflows were measured separately.

The cold 320px lab TTI estimate used 150ms latency, 1.6 Mbps down and 750 kbps up, with a five-second quiet window, at most two inflight GETs, and no long tasks. Median baseline TTI was 6.22s. Simultaneous lab workers shared the host CPU. The separately logged slash-key attempt is a functional check and is not used as TTI.

The five heaviest monographs had text LCP elements. The heaviest index used a header image. In a paired cold run its transfer fell from 484,558 to 437,846 bytes and LCP from 3.36s to 2.14s, with CLS of zero in both runs. All ten paired page measurements, including regressions, appear in the detailed report.

[Heaviest pages and monographs](performance.md) · [Tier contrast by vision simulation](tier-contrast.json) · [Focused browser assertions](verification.json)

## Build and regression checks

The production build and ESLint completed successfully. All 54 repository browser tests passed on desktop and mobile. The unit suite passed 164 checks. Its opt-in live-source smoke test was skipped. Dedicated browser assertions covered Escape dismissal, no-script annotations, streamed-response fixtures, invalid calculator values, pinned-column scrolling, clipboard recovery and the rendered footer.

## Verification limits

- The H1 and sitemap were checked on the public host. Detailed measurements used the local production build. Production CDN behavior, field Web Vitals and real-user connection variance were outside the lab.
- Default, forced CSS hover/focus-visible/active and native disabled flags are separate from behavioral scenarios. Each form, disclosure, link and slider does not have a meaningful loading, empty or error transition. The audit did not fabricate those transitions or exercise every possible combination of data and nested controls.
- Browser focus and accessibility-tree checks do not establish the spoken output of VoiceOver, NVDA or TalkBack. A separate narrow stress probe used CSS zoom on a 320px viewport. The sequence strip reflowed and selected annotations remained readable. At an effective width below 320px, the surrounding monograph still overflowed.
- The research tests used controlled responses. No paid model request, live quota exhaustion, payment or pass redemption was performed. A retrieved citation URL match confirms that a returned record was linked, not that it supports every sentence.
- The 501-match case is synthetic. The live index cannot produce 501 distinct matches. The site has no minimum query length beyond a nonempty query.

## Follow-up checks for the reference pages

The IDs below refer to the original route rows at 320, 768, 1280 and 1920 pixels. The original measurements and route inventory remain unchanged.

### 1. Homepage heading

G001 and change-register S01. The no-script browser test expects exactly one H1 with the nine-amino-acid sentence and a following paragraph beginning “Peptide hormones carry signals.”

### 2. FigurePlate

G001, G122 and G140. The existing plate supplies the numbered caption, credit, legend, scale and text disclosure. A development observer warns once per bare figure, including after navigation. The browser checks reject bare figures and verify the caption and source slots.

### 3. Coordinate text

G001, G122 and G140. The structure generators retain author chain IDs and resolution. The server-rendered text snapshot in `src/lib/structures/plate-text.txt` covers projections, smoothing, gaps, omissions and schematic layers. Review the diff when coordinates change. The pocket close-up has no calibrated scale.

### 4. Catalog density

G002. Unknown direct actions are counted across the filtered rows. Weight uses one decimal and the source approximation flag. The focus test opens the additional targets and checks Enter closes them. The four-width test checks twelve rows, the sticky header, pinned names and page width.

### 5. Essay covers

G001 and G003. The shared cover numbers essays from the oldest end of the registry and uses the family accent. The no-script check counts the homepage picks, indexed covers and reading times. The card test compares the link name with the heading.

### 6. Plate images

G001. Run `node scripts/build-plate-assets.mjs 7RYC` to regenerate the six WebPs and static import manifest. For another accession, pass the source render as the second argument. Static imports fail the build when a selected manifest lacks a file. The 1920px export enlarges the 960px source.

### 7. Family emblems

G001 and G014–G025. The home grid and family mastheads share the same twelve drawings. The no-script check counts titled SVGs against the registry. The emblem suite measures rotational and reflection symmetry, ink coverage and centering.

### 8. Evidence ramp

G002, G009 and monograph glance tables. Both scales separate adjacent stops by at least 10 CIE L* units. Palette tests check both token sets and the 3:1 minimum for every fill. The regenerated tier-contrast.json records the five fills against paper and the dark border using the linear RGB simulation matrices from design-system.spec.ts. The minimum is 3.78:1 for Limited under protanopia on dark. Printed labels retain their separate 4.5:1 check.

### 9. Accessibility verification

G001, G002, G003 and the shared header and figure controls. The browser follow-up suite runs with JavaScript and styles disabled for the server markup checks. The compact home link retains its accessible name, the regulatory label uses the darker amber text token and figure disclosures have a 24px minimum target. Run the axe gate against the current sitemap without replacing historical measurements.

### 10. Separate structure and relay plates

This follow-up extends G001, G122 and G140 from commit `10f16dd`. The original measurements and screenshot baselines remain in place.

| Home mark | Plate | Reading check |
| --- | --- | --- |
| Fig. 01 | Retatrutide structures | Three projections at one scale, three PDB links and resolutions, three 10 Å bars, a dot at each N-terminus |
| Fig. 02 | Retatrutide relay | Three equal-weight Gαs branches converge on adenylyl cyclase and cAMP |
| Fig. 03 | Oxytocin pocket | Existing close-up without a calibrated scale |
| Fig. 04 | Oxytocin structure | The solid circle encloses the 7RYC projection. The sequence strip indexes the nine residues |
| Fig. 05 | Oxytocin relay | Four rings show order. IP₃ and DAG share the cleavage step and lead to calcium release and PKC activation respectively |

The same inline SVG components serve the monographs with page-local numbering. The coordinate files, source credits, scale references, sequence, chains, smoothing and omission statements were compared with the pre-split version. The text fixture now separates four transcripts. The original divider references were removed and the ring-spacing caveat moved to Fig. 05’s caption.

Rounded trapezoids identify receptors, squares identify effectors and circles identify second messengers. Solid connectors show cited steps. Dashes on a pathway denote an unresolved step. The lighter concentric arcs in Fig. 05 are guides. Chart series retain their own line patterns.

Each plate has a two-line caption limit and a closed native **Full text version** disclosure. The full rich caption remains available for long or linked captions. The scale explanation and sources accompany the transcript. Opening the disclosure dims only that frame. The retatrutide regulatory statement and three links accompany Fig. 01. The half-life model retains its assumptions next to the curves.

G014–G025 retain the named family marks outside the figure registry. The no-script checks in `tests/browser/figure-seams.spec.ts` verify the emblem name and figure numbering. The plate and monograph tests also cover the split, node shapes, coordinate containment and CSS-independent rendering.

### 11. Evidence ramp follow-up

G002, G009 and the family tables use the same five swatch tokens for bars, grade symbols and table rules. The lightness targets start at 5 on light paper and 96 on dark paper and step by 10.5 CIE L* units. After sRGB rounding, the smallest step is 10.24. Printed grade labels use a separate high-contrast ink in the same hue order.

Run `node_modules/.bin/tsx scripts/ux/tier-contrast.ts` from the repository root to regenerate [the ten swatch measurements](tier-contrast.json). The script applies the Machado severity 1.0 matrices to both colors in linear sRGB and reports any ratio below 3:1 before rounding. No stop failed. Limited had the smallest ratios in both themes, 3.89:1 on light paper under deuteranopia and 3.90:1 on dark paper under protanopia.

### 12. Plate verification

[Retatrutide in light](plates/retatrutide-light.png) · [Retatrutide in dark](plates/retatrutide-dark.png) · [Oxytocin in light](plates/oxytocin-light.png) · [Oxytocin in dark](plates/oxytocin-dark.png)

These captures show the server-rendered plates at a 1280px viewport with JavaScript disabled. They supplement the existing audit. They do not change the visual regression baselines.

The [route results](plates/routes.csv) cover 411 sitemap paths, search, the research pass page and 11 additional essays. Chromium ran axe-core 4.14.0 at 320 × 568 in the default light theme with WCAG 2.0 A/AA, 2.1 A/AA and 2.2 AA tags. All 424 routes returned HTTP 200 with zero axe violations. The scan checked 728 rendered figures for sequential numbering, a caption of at most two lines, a closed native disclosure labelled “Full text version” and any instance of deposited coordinates sharing a figure with relay nodes. No figure failed. These counts cover the initial page state.

All seven checkpoints passed lint, unit tests, production build, structure and identifier checks and 18 desktop and mobile axe checks. The final unit run passed 239 tests with four integration or live checks skipped. Lint retained two existing image warnings in `src/lib/og.tsx`. The focused browser run passed 136 tests with two desktop-only cases skipped on mobile. It covered the plate, seam, monograph, dark theme, design system and UX follow-up suites. Both monographs passed with stylesheets and scripts blocked together.

### Receptor directory and mobile reading

The supplemental `/receptors/*` row covers routes added after the original audit. In Chromium with JavaScript disabled, the directory between structure and signaling on GLP1R, IL22RA2 and AMY occupied 644px at both 320px and 390px wide, 431px at 768px and 377px at 1280px. The native disclosure occupies 55px closed at all four widths. Desktop readers also expand it once to switch receptors. Family hub directories stay visible.

All 56 receptor pages retained the full ordered directory, current link and self-canonical in server HTML. Playwright checks keyboard expansion and collapse, a closed height of at most 64px on a 320px phone, link fit, targets at least 44px tall and navigation with scripts disabled. GLP1R returned zero axe violations open and closed at 320px and 1280px.
