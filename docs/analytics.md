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

| Event | Count |
|---|---|
| experiment_visitor | First observed browser visit in the window |
| experiment_session | First visit and visits after 30 minutes of inactivity |
| experiment_return | First repeat session for that browser |
| experiment_asker | First successfully submitted question, including a queue reservation |
| experiment_second_question | Second successfully submitted question in the same browser |
| agent_answer_received | Completed answers observed by the browser, including resumed answers |

Question attempts remain separate in `agent_question_submitted`. Queue pickup does not create another attempt. Failed requests and interrupted streams do not count as answers. Browser counters are estimates. Private browsing, storage restrictions, simultaneous tabs, cleared state and analytics filtering affect them. Use the same event definition in both periods. See the [decision sheet](authority/README.md).
