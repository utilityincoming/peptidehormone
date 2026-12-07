# Phase 4 · Mobile monograph payload

Gate 3 uses three cold mobile Lighthouse navigations per monograph on production builds. Each median LCP must be at most 2,000 ms and each median CLS at most 0.05. The merged baseline is commit `5df24d2`. Both runs used the repository’s Lighthouse CI configuration, Chromium executable and host. Lighthouse 13.6 used a 412 × 823 viewport at 1.75× device scale with simulated 150 ms RTT, 1,638.4 kbps throughput and 4× CPU slowdown. The 320 px captures are separate layout checks.

| Phase 0 row and 320 px capture | LCP ms, before → after | CLS, before → after | Document transfer, bytes | Total initial transfer, bytes |
| --- | ---: | ---: | ---: | ---: |
| R150 · [oxytocin](oxytocin-320.png) | 1,213 → 1,070 | 0.000 → 0.000 | 49,217 → 29,998 | 318,410 → 312,758 |
| R157 · [retatrutide](retatrutide-320.png) | 1,212 → 1,066 | 0.000 → 0.000 | 52,901 → 40,854 | 324,906 → 313,607 |
| R144 · [maridebart-cafraglutide](maridebart-cafraglutide-320.png) | 1,063 → 1,064 | 0.000 → 0.000 | 31,772 → 31,781 | 304,389 → 304,739 |
| R133 · [igf-1-lr3](igf-1-lr3-320.png) | 1,064 → 1,071 | 0.000 → 0.000 | 31,415 → 30,184 | 301,633 → 301,757 |
| R145 · [mgf](mgf-320.png) | 1,064 → 1,062 | 0.000 → 0.000 | 29,583 → 29,149 | 300,981 → 300,259 |

## What changed

- **R150 and R157.** The monographs use light and dark AVIF/WebP exports of the four original deposited-coordinate drawings. Responsive candidates have intrinsic dimensions and native lazy loading. Captions, PDB links and accessibility descriptions stay in HTML. The homepage retains the original SVGs, which are the inputs to `scripts/build-profile-plates.mjs`. Oxytocin’s image can enter the browser’s lazy-load distance before scrolling. Its transfer is included above.
- **R133, R145, R150 and R157.** The native disclosure serves the sequence and all annotations as HTML. Opening it loads the interactive residue viewer. The reader can inspect the sequence even if the viewer chunk fails or JavaScript is disabled. Compact sequence rails remain vector for crisp position marks.
- **R133, R144, R145, R150 and R157.** Database identifiers are available under the native External references disclosure wherever the registry supplies them. MariTide had no recorded sequence viewer or deposited-coordinate plate to replace.
- **Gate 3.** CI requires both the existing Lighthouse budgets and browser checks that hold back image bytes, measure the reserved space, decode the plate and check its final size. The retatrutide test also checks the position of its PDB caption.

[Phase 0 rows](../phase-0.md) · [Original transfer ranking](../performance.md) · [All 30 measurements](mobile-runs.json) · [Gate configuration](../../../scripts/ux/lighthouserc.cjs)
