# Peptide Hormone

[PeptideHormone.com](https://peptidehormone.com) is an evidence-graded peptide hormone reference covering mechanisms, pharmacokinetics and [bench calculators](https://peptidehormone.com/tools#concentration) for reconstitution and unit conversion. We grade claims, cite primary records, and keep suppliers, affiliate links and sponsorships out of the catalog.

## Run locally

Use Node 26, npm and a recent Chromium. Run `npm ci`, copy `.env.example` to `.env.local` for optional integrations, and run `npm run dev`. Open [localhost:3000](http://localhost:3000). Catalog pages and tools work without API credentials. Keep credentials out of source control.

## Architecture

- Next.js 16 App Router pages in `src/app` render on the server. React 19 client components handle the search palette, research conversation and interactive tools. Tailwind 4 and `globals.css` define the shared visual system.
- `src/lib/hormones.ts`, `families.ts`, `references.ts`, `regulatory.ts` and `evidence/` hold curated facts. Review dates belong to their records. Automated count refreshes never establish efficacy or approval.
- `src/lib/insights.ts` indexes authored essays. `compare.ts` defines published pairs. Keep the sitemap, canonical links and social cards aligned with those registries.
- `src/middleware.ts` assigns a fresh CSP nonce on every request. Use `JsonLd` for structured data. Stripe origins are scoped to the embedded checkout document.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run lint` and `npm test` | ESLint and TypeScript node:test suites |
| `npm run build` and `npm start` | Compile and serve production locally |
| `npx playwright install chromium` and `npm run test:browser` | Run desktop and mobile journeys against a completed build on port 3100. Set CHROMIUM_EXECUTABLE_PATH to reuse a local browser. |
| `npm run check:pass` | Check checkout configuration and provider connectivity |
| `npm run evidence:refresh` | Refresh trial and publication counts. Review the generated diff. |
| `npm run check:identifiers` and `npm run check:structure` | Check external identifiers and deposited coordinates |
| `npm run gsc` | Generate private Search Console reports with a read-only service account |
| `npm run indexnow:ping -- before.json after.json --dry-run` | Preview changed production URLs without submitting |

See [the UX audit](docs/ux-audit/README.md) for viewport and performance checks.

## Research Pass (metered research agent)

`/research` bills a model provider per question, so it can be metered. Metering is
**off** unless `PASS_SECRET` is set; with it unset the agent behaves as before.

The research agent calls **Venice first, then fails over to Anthropic** on any
upstream failure (misconfiguration, non-2xx, timeout, malformed or empty
completion). Configuring at least one provider is required; configuring both
gives primary + failover. A tool-capable research model gathers sources; a separate
text-only answer stage uses Venice's `most_uncensored` trait (a rotating alias,
not a medical-quality rating). If that model fails, the answer stage retries the
research model before Anthropic. The same evidence and harm-reduction policy is
sent to every model; Venice's additional default system prompt is disabled.

Published dosing information is allowed when the retrieved source text actually
supports it. Responses must distinguish human trials, approved labels, preclinical
research, and anecdotes; cite each numeric regimen; and state missing evidence.
Personalized prescriptions and invented research-only self-injection protocols
remain out of scope. This is prompt-level guidance, not a guarantee of accuracy:
readers must verify the cited sources. Trial records/abstracts may omit dose details;
the agent must say so rather than guess. `search_drug_label` can retrieve a current
US Structured Product Label excerpt (openFDA / DailyMed) so approval and labeled
dosing can be checked for that named US product; a miss is not evidence about
other countries or unapproved substances. An extra answer call adds latency and cost.

| Variable | Purpose |
| --- | --- |
| `VENICE_API_KEY` | Primary research-agent provider (OpenAI-compatible). When set, used first. |
| `VENICE_MODEL` | Tool-capable Venice research model (default `kimi-k3`). |
| `VENICE_ANSWER_MODEL` | Venice final-answer model id or trait alias (default `most_uncensored`). Server-side only; independent of `VENICE_MODEL`. |
| `ANTHROPIC_API_KEY` | Failover provider; used when Venice is unset or fails. One of this or `VENICE_API_KEY` is required for the agent to run. |
| `BILLING_ENABLED` | Only `true` enables checkout, prices, redemption and the purchase panel. Default is false. Redeploy to change it. |
| `PASS_SECRET` | Stable signing key for the agent session, hold encryption, pass cookies and codes. Required for chat. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Shared Redis with Lua support, or use the Upstash pair. Required for chat. |
| `PASS_FREE_DAILY` | Personal questions per 24 hours in billing mode. The experiment fixes this at five. |
| `PASS_CODES` | Optional reusable administrative codes. |
| `PASS_CHECKOUT_URL` | Purchase destination when sales are enabled. Use `/research/pass` for embedded checkout. |

The [four-week experiment](docs/authority/README.md) reserves at most 69 questions per UTC day. The five-question browser and 15-question network limits are rolling windows. Chat fails closed without a signing secret, shared storage or model credentials. Reading the catalog remains available. Receipts, recovery, signed webhook processing and existing pass records stay in place throughout the test.

## Deploy

Connect the repository to Vercel using its Next.js preset and Node 26. Configure preview and production separately. Keep a stable random PASS_SECRET per environment and configure Stripe keys, the matching one-time Price, signed webhook, durable KV, and a verified Resend sender. See [.env.example](.env.example) and [the checkout checklist](STRIPE_INTEGRATION_TODO.md). Keep server keys private. NEXT_PUBLIC values are public and included in client builds.

Run all four checks above, verify a preview using Stripe test credentials, and check a receipt and redemption before promoting. On production verify the canonical domain, CSP response and sitemap. Set GOOGLE_SITE_VERIFICATION only for HTML-based Search Console verification. Submit [the sitemap](https://peptidehormone.com/sitemap.xml) once. The IndexNow workflow reads it after successful production deployments.

### IndexNow

Successful production deployments compare the current production build on the runner to the last successful Ping IndexNow revision on main. Each successful incremental run saves an artifact of SHA-256 hashes keyed by sitemap URL. The next run retrieves it by run ID. Missing or expired artifacts, including after a manual full submission, trigger a rebuild of that exact revision. Failed submissions do not advance the baseline. Bump `SNAPSHOT_NAME` when changing the fingerprint algorithm.

The script checks the live key and sitemap, skips unchanged pages and sends only added or changed URLs still in the sitemap. It ignores framework scripts, style changes, nonces and shared site chrome outside main. A sitemap mismatch stops the run. For recovery or a deliberate full submission use Actions → Ping IndexNow → Run workflow on main → full. Locally, use `node scripts/indexnow-snapshot.mjs http://127.0.0.1:3100 before.json` against each production build (change the output name on the second run). Pass `--full --dry-run` to preview the entire sitemap.

### Q4 2026 landscape

The fixed edition at `/pipeline#q4-2026` uses ClinicalTrials.gov API v2 (December 14 release). The public `terms.csv` freezes 80 catalog term sets derived from the pipeline lookup terms, with the catalog name as fallback. The script queries eight sets at a time, follows all result pages, then requires a case-insensitive whole intervention name and a drug or biological intervention. Names joined by pipes in the CSV represent multiple values. Country counts use registry location labels, once per trial per label. Update dates for terminated and withdrawn studies do not date the stop decision.

Run `python3 scripts/landscape.py` to regenerate both SVGs and the page totals from the committed CSV without network access. The optional `--fetch` flag replaces the trial CSV from the mutable registry. Use it only when preparing a reviewed refresh, since later edits or status changes alter historical queries. The December 11 Drugs@FDA examples are separate editorial checks against Products, Applications, Submissions and SubmissionClass_Lookup, linked directly from the page. They do not enter the trial totals.
