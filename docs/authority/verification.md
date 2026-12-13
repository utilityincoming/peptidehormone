# Release checks

Local production build with billing off. Lighthouse 13.6.0 ran three mobile simulations on each URL with the default simulated throttling. The table reports medians. These measurements do not describe field performance. Axe 4.14.0 ran the full rule set at 390 × 844 and 1440 × 900. The screenshots use a test response for the anonymous browser question count, with no live model or payment.

| Page | Performance | Accessibility | LCP | CLS | Axe violations, mobile / desktop |
|---|---:|---:|---:|---:|---:|
| / | 100 | 100 | 1.213 s | 0 | 0 / 0 |
| /research | 100 | 100 | 1.063 s | 0 | 0 / 0 |
| /research/pass | 100 | 100 | 1.064 s | 0 | 0 / 0 |

The rendered route check covers 421 sitemap entries plus search, pass, recovery, update confirmation and an unknown path. It verifies one agent invitation per page except the agent itself. It checks anonymous editorial credits on 80 monographs and 87 essays, shared funding copy, hidden purchase links, headings and occurrences of “free”. A separate literal scan covers banned phrases and punctuation.

A real Redis 7.4 instance exercised slot 69, overflow, signed browser binding, expiry, cooldown, encrypted storage and one-time pickup. A second build with billing enabled passed eight desktop and mobile checkout and control tests using mocked Stripe. A synthetic Search Console response verified two non-overlapping 28-day windows and exclusion of unrelated queries. No live model, payment, email or ad campaign was initiated.

| Surface | Mobile | Desktop |
|---|---|---|
| Worked question | [390](screens/home-390.png) | [1440](screens/home-1440.png) |
| Agent | [390](screens/agent-390.png) | [1440](screens/agent-1440.png) |
| Pass | [390](screens/pass-390.png) | [1440](screens/pass-1440.png) |
| Status index | [390](screens/status-390.png) | [1440](screens/status-1440.png) |
| Monograph close | [390](screens/profile-390.png) | [1440](screens/profile-1440.png) |
| Missing page | [390](screens/missing-390.png) | [1440](screens/missing-1440.png) |
