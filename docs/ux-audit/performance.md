# Cold mobile performance

The first five rows are the heaviest sitemap pages by measured initial transfer. The next five are the heaviest monographs. Each row compares a fresh Chromium context at 320px under the same 1.6 Mbps down, 750 kbps up and 150 ms latency settings. Local application and browser workloads shared CPU. Values are single lab samples.

| Page | Bytes before → after | LCP seconds | CLS | Baseline LCP element |
|---|---|---|---|---|
| /insights | 484,558 → 437,846 | 3.36 → 2.14 | 0.000 → 0.000 | Atlas header image |
| /compare/semaglutide-vs-tirzepatide | 377,914 → 378,463 | 2.10 → 2.23 | 0.000 → 0.000 | P |
| /compare/retatrutide-vs-tirzepatide | 372,032 → 372,557 | 1.94 → 1.78 | 0.000 → 0.000 | P |
| /compare/retatrutide-vs-semaglutide | 372,581 → 373,098 | 1.69 → 1.37 | 0.000 → 0.000 | P |
| /compare/gip-vs-tirzepatide | 368,054 → 368,574 | 1.75 → 1.18 | 0.000 → 0.013 | P |
| /hormones/oxytocin | 297,980 → 298,554 | 1.38 → 2.04 | 0.000 → 0.034 | P |
| /hormones/retatrutide | 304,972 → 305,632 | 1.85 → 2.26 | 0.000 → 0.000 | P |
| /hormones/maridebart-cafraglutide | 272,752 → 284,565 | 1.42 → 2.22 | 0.000 → 0.000 | H1 |
| /hormones/igf-1-lr3 | 283,087 → 283,736 | 2.10 → 1.17 | 0.019 → 0.017 | P |
| /hormones/mgf | 281,353 → 281,891 | 1.26 → 1.20 | 0.003 → 0.003 | P |

None of the five monographs requested a raster image in the measured viewport. The insights header selected an 8,948-byte AVIF at 320px. Desktop retains the wide composition and WebP remains available. Transfer totals vary with resources requested during navigation.
