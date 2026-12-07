# Phase 2 · Research agent

All changes in this phase address [/research, baseline row R262](../phase-0.md#L266). The agent's browser contract runs in the existing CI workflow on every pull request.

| Reader action or outcome | Visible behavior |
| --- | --- |
| Open the agent | The idle composer accepts a question. With JavaScript disabled, readers can open the catalog and essays. |
| Submit a question | A status and skeleton appear immediately. After 1.5 seconds without text, the status shows elapsed time. |
| Receive a stream | Text appends in place. Stop preserves the fragment. Reduced motion uses plain text and instant scrolling. |
| Receive citations | External citations appear inline and in a source list. The agent compares their destinations with the records returned for this turn. |
| Get no grounding | A separate panel lists each attempted search and its outcome, or explains that no search ran. The response remains readable. |
| Encounter missing evidence | Unmatched citation links remain marked unresolved. A lookup failure or uncited retrieved records display a verification notice. |
| Lose connectivity or hit a rate limit | The draft stays available for retry. A failed request and an exhausted daily allowance have separate recovery actions. |
| Navigate away and return | This tab restores the transcript, including interrupted answers. Clear transcript removes the saved conversation. |

The tier describes the weakest cited source with documented provenance. Identity records, labels, and registrations supply reference information. An explicitly indexed clinical trial publication supplies clinical evidence. An unclassified or unresolved citation, or an answer without citations, yields **Unknown**. Matching a record URL does not establish that it supports every claim in the answer.

Browser tests use controlled API responses and a delayed stream. Production provider latency and billing require a live transaction and were outside the test run. Metered responses continue to commit the allowance cookie with successful JSON answers.

## No-grounding state by viewport

[320 px](research-320.png) · [768 px](research-768.png) · [1280 px](research-1280.png) · [1920 px](research-1920.png)
