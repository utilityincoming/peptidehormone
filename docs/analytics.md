# Research Pass funnel

Vercel Web Analytics receives these custom events. Use aggregate counts and page paths to compare prompt exposure, questions and purchases. These are browser observations. Reconcile paid orders with Stripe. Filtering and browser storage can affect counts.

| Event | Trigger |
| --- | --- |
| agent_prompt_shown | First intersection of a contextual link per mount. The source identifies the placement. |
| agent_question_submitted | A nonempty question starts a request. Draft links spend no quota. |
| quota_hit | The personal limit message appears, including return visits at zero. |
| checkout_viewed | Checkout mounts, even if Stripe fails. |
| checkout_completed | The checkout receipt confirms payment once per tab (checkout hardening PR). |
| code_redeemed | The agent accepts a code. Includes complimentary codes. |

No custom event includes questions, answers, keys, codes, Stripe identifiers or emails. Keep the current analytics plan. Verify event availability in Vercel before using counts for decisions.

Share links require KV and PASS_SECRET. Only a server-signed answer under one day old can be published. No transcript or search logs are stored with the seven-day link. Readers should review the text for private details before sharing.

## Authority experiment

The experiment uses existing Vercel Analytics. The first-party storage entry `ph-authority-1` contains timestamps, a return flag and an ask count. It resets on the next observed visit after 28 days. It contains no identity, page history or question. No additional events for visits run when billing is enabled.

Visit measurement runs after the Vercel pageview hook, when the SDK accepts custom events. Custom event URLs omit query strings and fragments. Research pageviews omit draft questions and fragments while retaining campaign parameters. A blocked script or unavailable browser storage still leaves gaps.

Before this fix, some browsers saved their first visit before the SDK was ready. Keep their existing state to avoid recounting visitors. Mark the deployment as a measurement break. Missing historical events are unknown, and pre-fix browsers may contribute returns without a recorded first visit until their 28-day state expires. Verify collection on new traffic before interpreting return rates or views per session.

| Event | Count |
|---|---|
| experiment_visitor | First observed browser visit in the window |
| experiment_session | First visit and visits after 30 minutes of inactivity |
| experiment_return | First repeat session for that browser |
| experiment_asker | First successfully submitted question, including a queue reservation |
| experiment_second_question | Second successfully submitted question in the same browser |
| agent_answer_received | Completed answers observed by the browser, including resumed answers |

Question attempts remain separate in `agent_question_submitted`. Queue pickup does not create another attempt. Failed requests and interrupted streams do not count as answers. Browser counters are estimates. Private browsing, storage restrictions, simultaneous tabs, cleared state and analytics filtering affect them. Use the same event definition in both periods. See the [decision sheet](authority/README.md).

## Receptor atlas

Each event has one custom property, `receptor`, the registry ID (for example, `GLP1R`). SiteAnalytics strips query strings and fragments from custom event URLs. No ligand selections, citation destinations or reader identifiers are attached.

| Event | Counted when |
| --- | --- |
| `receptor_atlas_opened` | A receptor page becomes visible. Switching tabs and returning to the same mounted page adds no second open. |
| `binding_assay_expanded` | A reader opens a binding assay disclosure, including a subsequent reopening. Closing it and opening figure text are excluded. |
| `receptor_comparison_opened` | A reader activates a preselected comparison link on the atlas page. |
| `receptor_source_opened` | A reader activates an external HTTPS citation in the atlas content, including a structure or assay record. |

Link events measure activations. They do not confirm that the destination loaded. Divide events by opens for interactions per open. Repeat interactions mean this ratio may exceed one.

## Comparison tool

Measure the interactive workspace on `/tools/compare` separately from comparison articles. Use Vercel production events over complete UTC days. Skip the rollout day. The historical change and guide events do not measure all tool use.

| Event | Trigger |
| --- | --- |
| `comparison_tool_opened` | Once per visible, hydrated tool mount when the analytics queue is available. A tab switch adds no second open. |
| `comparison_action` | Once per action category per mount. Only the first category carries `first: true`. |
| `analog_comparison_changed` | Existing count of each selection change leaving at least two molecules. |
| `comparison_guide_opened` | Existing count of clicks on the selected pair’s evidence link. |

Both new events classify the initial selection as `default` or `preselected` (at least one valid initial ID). A shared URL or reload with IDs counts as preselected. Use referrer data separately for acquisition.

- `selection` covers a changed picker, removal or lineage selection, including removal to one or zero molecules. Restoring a selection or filter from a link does not count.
- `differences` covers a manual filter toggle. `section`, `guide`, `profile`, `model`, `atlas` and `citation` count link activations inside the workspace. They do not establish that a destination loaded.
- `copy_link` and `copy_data` require a successful clipboard write. Blocked copies do not count.

Divide the count of `comparison_action` with `first: true` by `comparison_tool_opened` for the share of measured opens with an action. For category reach, divide that category's count by opens for the same entry type and dates. Categories overlap. Never sum them or add the legacy counts to estimate engaged opens. Check that opens are arriving before interpreting an absent action row. Passive reading, blocked analytics and missing historical observations remain unmeasured.

Custom events carry the route without a query or fragment. Tool pageviews keep only standard campaign parameters. The new events use fixed labels and a boolean, with no molecule IDs, destinations, clipboard content, browser IDs or additional storage.
