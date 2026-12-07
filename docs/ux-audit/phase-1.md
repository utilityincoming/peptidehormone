# Phase 1 component contracts

[Phase 0 route baseline](phase-0.md)

| Baseline rows | Change or verified interaction |
|---|---|
| R001, R005, R150 and /insights, /search, /tools/compare | Focus uses a 3px outline with a 2px offset on the focused control. Check both color schemes on search inputs and contrasting panels. |
| R150 and other monographs | Use arrows, Home or End within a sequence chain. The live region identifies the residue and its annotations. With JavaScript off, the disclosure contains the plain sequence and a native annotation list. |
| R150 | Glossary terms expose a 44px target, a term-specific accessible name and Escape dismissal. |
| /tools/half-life | The native slider changes in quarter-half-life steps and reports a value with units. Unit buttons remain in tab order. |
| /tools/compare | Check one, two and eight selections, disjoint documented targets, the pinned first column, scroll shadow and keyboard scrolling at 320px. |
| R267 | Exercise empty and over-capacity plans, invalid duration, and unknown catalog half-life. |
| R005, shared header | Opening the mobile menu traps focus and locks background scroll. Closing restores focus. |
| /search and shared search dialog | Verify the empty query, no matches, one match, 501 synthetic matches and a failed index download with a working full-results destination. |
| R001, R003 and monograph templates | Measured target-size and visible-label findings on figure disclosures, source links and the vendor code button. |

Gate 1 uses the route inventory from the production build. It requires a Tab walk and zero serious or critical axe findings on every sitemap page, /search and /research/pass, plus the component browser journeys. The seven React components publish a typed `states` selector API. CI checks every required key and mounts real controls to exercise hover, focus-visible, disabled and empty states, plus loading and error for search. The shared focus ring is the eighth contract. The Phase 0 screenshot, public React-prop inventory and Lighthouse checks continue to report separately. The large-result fixture mounts the actual search dialog and index in an intercepted test page. It adds no application route.

## 320px browser captures

[Menu](phase-1/menu-320.png) · [Sequence keyboard selection](phase-1/sequence-320.png) · [Glossary disclosure](phase-1/glossary-320.png) · [Scrolled comparison matrix](phase-1/matrix-320.png)
