# Four-week authority experiment

Test whether readers use the agent and return more often when direct sales are paused. This is a before-and-after comparison. Traffic sources, search seasonality and the recent catalog expansion can affect the result. Keep PPC spend, campaigns, other internal links and indexable inventory stable. Report paid traffic separately. No campaign or partner placement is part of this release.

## Before launch

- [ ] Save the prior 28 complete days from Vercel Analytics and Search Console, including coverage, referring domains and any existing return cohort. Use the same reporting timezone and segment throughout. Record the production rollout date and exclude a partial rollout day.
- [ ] Confirm a stable PASS_SECRET, a provider and a dedicated Postgres database or Redis with EVAL support. The production proxy must overwrite untrusted forwarding headers. Verify the status endpoint issues a session and reports five questions. No keys or prices need to change.
- [ ] Confirm the treatment of existing pass holders. New purchases and activations pause, and the five-question rule applies to everyone. Signed entitlements and code records survive. Existing annual cookies continue aging. Any in-flight paid checkout still needs fulfillment.
- [ ] Set BILLING_ENABLED=false or leave it absent. Deploy. Check the homepage, methodology, agent, pass state and a 404. Confirm no Stripe script or price request. Verify deployed capacity with a controlled question if authorized.
- [ ] Agree a monetary ceiling separately before using cost as a restart trigger. The approved budget is 69 questions per UTC day. A question may use multiple provider calls, each capped at 2,048 output tokens.

[Inventory](inventory.md) · [Placement map](placements.md) · [Voice](../../VOICE.md) · [Events](../analytics.md)

## Queue and privacy

A signed HttpOnly cookie binds an anonymous browser to the submit token. A rolling 24 hours allows five submissions per browser and 15 per IP. The 20-second cooldown applies per browser. A Postgres transaction or a single Redis operation validates counters and reserves capacity across instances. An admitted submission consumes capacity even if the provider fails. Question 56 sets the busy notice. Question 70 reserves the first slot of the next UTC day. Additional reservations advance in order. A reservation counts against the day it will run.

One outstanding question per session is encrypted with its conversation context in the selected store. The original browser resumes it when open on the agent during its assigned day. No background model invocation or email occurs. The hold is consumed on pickup or expires at the next UTC midnight. Unclaimed reservations lapse. The signed session has a 28-day lifetime refreshed on visits to the agent. Monitor queue age before it approaches that horizon. Request rejection logs contain only the route, reason and keyed IP hash. Restrict them to operational tuning and remove them under the deployment log retention policy.

## Weekly and day 28

Pass the first full experiment date as `npm run gsc -- --experiment-start=YYYY-MM-DD`. Supply GSC_SA_KEY_FILE outside the repository. The read-only report uses one fixed query expression for both adjacent 28-day windows and labels partial windows. Recheck after Search Console finalizes its data. It omits anonymized queries.

| Measure | Calculation for each window |
|---|---|
| Search demand | Agent-adjacent query impressions and clicks, organic only |
| Depth | Page views divided by sessions for the same segment |
| Returning share | Browsers with a repeat session divided by observed browsers |
| Unique askers | Browsers with one or more accepted questions |
| Second-question rate | Browsers asking twice divided by unique askers |
| Cost per answer | All agent provider spend including retries divided by completed answers. Reconcile browser estimates with provider records. |
| Coverage and earned references | Compare indexed URLs, excluded reasons and referring domains. Check that shared answers remain noindex and absent from the sitemap. |

Compare historic Vercel unique visitors for agent_question_submitted against the same event during the test. This measures attempts. Report the new accepted-question and repeat-session counters separately if the old period has no equivalent. Mark missing comparisons unknown. Never substitute zero. Use weekly observations of traffic mix and queue saturation to interpret the result. Under the new visitor events, returning share is experiment_return / experiment_visitor and second-question rate is experiment_second_question / experiment_asker.

Extend only if comparable unique askers rose and returning share held or improved. If the agreed cost ceiling is exceeded, set BILLING_ENABLED=true and redeploy. Verify embedded checkout, receipts, redemption and updated funding language. Without a ceiling or comparable data, record an inconclusive result and review manually. No automatic change of billing mode or pricing is scheduled.

## Storage configuration

For Neon, connect a dedicated database to this project's Production environment and set `AGENT_STORE=postgres`. Use the pooled `DATABASE_URL` supplied by the integration. The first session check creates `ph_asks_v1` and `ph_values_v1` under a transaction lock. The connection role needs permission to create these tables. Leave the selector unset on previews. Monitor Neon compute hours, especially if frequent status requests keep the database awake.

With the selector unset the app uses a Redis REST pair. Use one store throughout the experiment. Switching stores without migrating data loses active quota history, queued requests, links and single-use records. No store failover occurs on an error. In Postgres, expiry takes effect on read. Subsequent agent submissions clean up expired records.

## Session troubleshooting

An HTTP 503 from GET /api/pass prevents signed submissions. Leave the experiment clock stopped until a fresh browser receives the signed session cookie, a token and five questions. Keep billing paused while restoring the session service.

In Vercel, open the project linked to this repository, check **Settings → Environment Variables** for **Production**, then filter **Logs** for the /api/pass request. Check variable names without copying any secret values into issues or chat. In a trusted environment with the same configuration, run `npm run check:agent` to exercise the session script without spending a question.

| Server log reason | What to check |
|---|---|
| signing_key_missing | Restore the original PASS_SECRET. Rotating it invalidates existing codes. |
| store_missing | For Postgres, check AGENT_STORE=postgres and DATABASE_URL. Otherwise connect an existing Redis database with one complete REST pair. Use KV_REST_API_URL and KV_REST_API_TOKEN, or UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN. A standalone REDIS_URL is a different protocol. |
| store_auth | Check that the URL and read/write token belong to the same database. The complete KV pair takes precedence. |
| store_unreachable or store_http | Check the configured REST endpoint, Redis service availability, connection restrictions and usage limits. |
| store_command or session_read_failed | Check the Neon connection, compute quota and table permissions for Postgres. For Redis check script support and write access. PING alone does not exercise EVAL, sorted sets or expiry. |

After a configuration change, redeploy Production. On /research, Retry connection refreshes the signed session in place. It never sends the draft. Do not bypass the shared store with per-instance counters. That would break the global budget and one-time queue pickup.
