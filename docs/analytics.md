# Research Pass funnel

Vercel Web Analytics receives these custom events. Use aggregate counts and page paths to compare prompt exposure, questions and purchases. These are browser observations. Reconcile paid orders with Stripe. Filtering and browser storage can affect counts.

| Event | Trigger |
| --- | --- |
| agent_prompt_shown | First intersection of a contextual link per mount. Only property is source (profile, comparison or essay). |
| agent_question_submitted | A nonempty question starts a request. Draft links spend no quota. |
| quota_hit | The free allowance panel appears, including return visits at zero. |
| checkout_viewed | Checkout mounts, even if Stripe fails. |
| checkout_completed | The checkout receipt confirms payment once per tab (checkout hardening PR). |
| code_redeemed | The agent accepts a code. Includes complimentary codes. |

No custom event includes questions, answers, keys, codes, Stripe identifiers or emails. Keep the current analytics plan. Verify event availability in Vercel before using counts for decisions.

Share links require KV and PASS_SECRET. Only a server-signed answer under one day old can be published. No transcript or search logs are stored with the seven-day link. Readers should review the text for private details before sharing.
