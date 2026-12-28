## Local production build after #482

These checks supplement the original audit. The comparison uses the production snapshot in the 469-route crawl and local Next.js production builds on either side of the patch.

### Editorial and data checks

- Generic molecule, comparison and family recommendations use indexed essays. Across the 469 sources, distinct links to the 11 secondary essays fell from 288 to 55 when counted once per source and destination. All 11 remain linked. The [intent review](secondary-intent.md) identifies four topics to monitor before changing canonical policy.
- The [date register](reference-dates.md) distinguishes 306 first catalog appearances from 35 monograph and 15 comparison revisions. A registry date is a publication proxy. The original essay dates remain authoritative for essays.
- The half-life explorer preserves 49 plotted records, 48 with dedicated or contextual sources. All 26 plotted estimates with study context have an inline limitation. The four-hour SS-31 estimate lacks a dedicated half-life citation. The label reports exposure without a terminal half-life. No evidence tier or numerical estimate changed.
- Each of the 13 dated corrections has a stable fragment and a return link from the affected page. Native disclosure controls keep itinerary steps available without scripts. The 78 indexed essays include 48 forward links, 24 endings with an editorial destination and six standalone essays.
- Search suggestions require one unambiguous letter edit in a name of at least six letters. A numeric suffix never triggers a suggestion. The full search page counts a miss only after 1.5 seconds without edits and zero results across all types. A local analytics stub verified that a miss emitted only the event name, and that real matches and filter-only misses emitted none. The URL hook removed the query from pageviews and custom events.

### HTML size

Bytes from the same six paths with Next.js in production mode. The compression estimate uses gzip level 6. These figures exclude subresources and are independent of CDN compression.

| Route | HTML before | HTML after | Gzip before | Gzip after |
| --- | ---: | ---: | ---: | ---: |
| /compare | 611,557 | 353,474 | 34,801 | 31,785 |
| /families/incretins-metabolic | 593,265 | 476,456 | 73,111 | 65,153 |
| /families/growth-repair | 385,707 | 309,733 | 48,822 | 44,280 |
| / | 339,063 | 339,063 | 62,515 | 62,507 |
| /hormones/retatrutide | 337,524 | 337,919 | 62,907 | 63,091 |
| /insights | 256,502 | 256,502 | 34,918 | 34,926 |

Repeated comparison styles moved into shared CSS. Directory links retain client navigation with prefetch disabled. Each responsive family card draws its two ink layers from one inline SVG definition. Pixel comparisons of the 12 incretin analog cards at 320 and 1440 CSS pixels found zero changed pixels.

### Checks to repeat

Run the search, reference links, profile, control contracts, SEO profile and editorial system Playwright specs on both projects. Check the search shortcut immediately after navigating through a comparison. Verify the single calculator link on the water essay, a typo suggestion on both search surfaces, and a correction and end-of-path link with JavaScript disabled. Check dynamic tool fragments using the full query string. Testing only the bare tool URLs omits 26 requested targets.
