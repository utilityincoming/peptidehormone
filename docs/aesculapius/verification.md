# Aesculapius verification

Compared local production builds of `7af3f9e` and the `design/aesculapius` branch. The private preview uses the latter build. No production deployment, indexing submission, experiment configuration or analytics credentials were involved.

## Reading and accessibility

The gallery pairs the homepage and oxytocin at 1440 × 900, 1024 × 768, 768 × 1024, 390 × 844 and 320 × 664. It also includes desktop and phone captures of the catalog, neuropeptide family, The Triple Agonist, oxytocin versus vasopressin, the half-life calculator and retatrutide. Desktop and mobile full-page images accompany the two main templates.

- At 390px the search control moves from 1,624px down the document into the masthead. The homepage half-life slider moves from 2,075px to 1,351px. At 1440px the slider moves from 1,748px to 847px. Both oxytocin indication summaries fit above the 844px mobile fold.
- All 22 final page and viewport combinations had zero horizontal page overflow and zero axe-core 4.14 violations under the WCAG A and AA rules through 2.2. The expanded binding pocket passed at 390px and 1440px. Both main templates also passed in dark mode at 1024px. Automated checks cover only part of WCAG. Assistive technology and real-device review remain useful before release.
- Tested search submission, section destinations and focus return on closing the dialog at desktop and phone sizes. With JavaScript disabled, the direct full-size structure links returned 200 on both pages. Checked all 80 server-rendered monographs at 1024, 768, 390 and 320px for overflow, section destinations, a title and a methodology link. No exceptions.
- Iterations corrected a narrow-screen annotation collision, the visible search label, calculator option contrast, the desktop slider position and visibility of sequence credits. Palette tests now include both themes on all five reading surfaces.

## Search, sources and experiment

All 412 sitemap destinations returned 200. The sitemap files were byte-identical. Page-by-page comparison found no changes to titles, descriptions, canonical links, Open Graph URLs, the content of 824 JSON-LD blocks, research links and their text, or presence of nonce-based content security policies.

All original external link destinations were retained. Internal path and fragment comparison found no newly broken targets. The scan normalizes query strings. The 11 linked essays outside the sitemap and both citation downloads returned 200. The query-dependent half-life result was verified separately with retatrutide selected. The published data registries, experiment logic, analytics components and tracking destinations were preserved. Production event delivery and search rankings were outside the test environment.

## Performance

One cold local Chromium 156 capture per viewport on each build, with reduced motion, no throttling and a new browser context. Transfer includes navigation, CSS, scripts, linked resources and images through 450ms after fonts were ready. Fetch requests and subsequent navigation are excluded. LCP is the largest contentful paint. CLS is cumulative layout shift during the observation window.

| Page | Width | Before → after KiB | Before → after LCP in ms | Final CLS |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 1440 | 343 → 498 | 408 → 348 | 0.0006 |
| Homepage | 1024 | 343 → 444 | 252 → 348 | 0.0010 |
| Homepage | 768 | 343 → 444 | 260 → 308 | 0.0007 |
| Homepage | 390 | 343 → 444 | 256 → 272 | 0.0005 |
| Oxytocin | 1440 | 328 → 484 | 240 → 376 | 0.0012 |
| Oxytocin | 1024 | 328 → 430 | 240 → 312 | 0.0020 |
| Oxytocin | 768 | 328 → 430 | 228 → 344 | 0.0178 |
| Oxytocin | 390 | 328 → 430 | 268 → 304 | 0.0205 |

The new typefaces and structural image increase initial transfer by 101–156 KiB on these two pages. Using static display cuts reduced the first redesign’s 1440px homepage from approximately 770 KiB to 498 KiB. The responsive receptor image costs 42 KiB at 480px and 96 KiB at 960px. The viewer loads the pocket and isolated peptide only when selected. The highest measured CLS among all 22 final captures was 0.0241.

A separate cold mobile simulation used a 320px viewport, 1.6 Mbps down, 750 kbps up, 150ms latency and no CPU throttling. Three runs per page gave median LCP of 1.82s for the homepage and 1.59s for oxytocin. Both remained below 0.025 CLS. These are local observations on shared hardware. Field LCP, INP and CLS require real traffic after an approved release.

## Repository checks

- Next.js 16.5.3 built 1,166 static outputs with Node 26.15.1. TypeScript, voice checks, the 7RYC projection check and the existing structure verification passed.
- ESLint reported no errors and two existing image-element warnings in the Open Graph image renderer at `src/lib/og.tsx` lines 98–99. Next.js also reports the existing middleware convention deprecation.
- Unit suite passed 243 tests. Four opt-in service tests were skipped, covering Redis, held requests across a restart, a live evidence provider and PostgreSQL.
- The first browser run covered 448 cases across desktop and mobile, with 432 passes, four skips and 12 failures. After refinements, 210 cases were rerun on the final build across 11 suites, including all previous failures, the research experiment, dark mode and the structural viewer. The rerun had 206 passes, three skips and the one remaining campaign conflict below. The remaining 238 cases were only exercised in the first run.

### Outstanding test conflict

[The vendor policy test](../../tests/browser/vendor-boundary.spec.ts) disallows all UTM parameters. [The essay test](../../tests/browser/bac-water.spec.ts) requires exact UTM parameters on four links in the bacteriostatic-water essay. The same four destinations were present in the baseline and the final build. The links and both tests remain unchanged. A policy decision about that campaign is required to reconcile the two assertions.

[Audit and extension plan](README.md)
