# Phase 0 instrumentation

The UX gates workflow builds the base revision and candidate separately. Playwright captures each sitemap path at 320 × 568 using the same browser and fonts. It also visits the search and research pass templates. For an intentional visual change, commit the reviewed candidate PNG from the artifact at `tests/ux-snapshots/<encoded-path>.png`. Other routes continue to compare against the base revision. It compares above-the-fold pixels, runs axe on the default document, and follows actual Tab stops until traversal wraps. The route artifact contains rule IDs, affected selectors, focus failures, screenshot pairs and pixel differences. Complex compositing is reported as unverified and fails the focus check.

The component contract inspects local interactive component definitions for declared state props or a typed state union. A red contract means the API did not declare all required states in the recognized form. It does not establish that a reader cannot reach a state. The existing Playwright journeys exercise behavior separately. Delegated control trees and interactions reached only after opening a dialog still require review.

Lighthouse CI runs three cold mobile navigations per monograph, using the five measured routes in the previous transfer audit. It asserts median LCP of 2,000 ms or less and median CLS of 0.05 or less. CI uploads the Lighthouse reports and publishes a route table even when an assertion fails. The reference screenshot comes from the base commit on a PR and the previous commit on a push to main.

The first baseline was collected against the local production build of b7577a9. Same-revision repeat captures identify nondeterministic screenshot changes. Browser and build activity shared a machine. These are lab observations. Search traffic, affiliate revenue, free-question usage and real-device performance were not measured.

[First observed route and component results](../../docs/ux-audit/phase-0.md)

The contract report distinguishes native markup, private controls and public widgets. Native links and disclosures are included in the route measurements. Widgets with JavaScript event handlers or fetches must publish the required typed state props or DOM selectors. A private helper can share the contract of a widget that actually renders it. Missing widget states, missing helper owners, missing async states and missing Phase 1 contracts fail CI. The report includes the owner of each helper.
