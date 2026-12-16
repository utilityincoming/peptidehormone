# Evidence updates

Enable signup with RESEND_AUDIENCE_ID, RESEND_API_KEY, PASS_EMAIL_FROM, NEXT_PUBLIC_SITE_URL and a durable KV connection. Verify the sending domain and use a dedicated audience. Disable email link rewriting to retain the confirmation fragment. The pending address expires after 24 hours. Only an explicit confirmation can add it to Resend. A failed confirmation requires a new link.

The monthly workflow compares the live catalog definitions with catalog.json before updating registry counts. Run `npm run evidence:refresh -- --digest-only` for the same editorial check without registry traffic. A changed tier or regulatory status creates a dated draft here. Newly added molecules enter the baseline silently. Search hit counts never change the grades.

Review and commit the draft and snapshot together. Check cited records and unsubscribe handling before any separate manual publication. The refresh job has no sending step.

## Monthly count review

The scheduled and manual main-branch runs save the generated counts and review notes in the `evidence-review` artifact. The workflow pushes only to a dedicated review branch. When repository policy prevents automatic PR creation, open the comparison in the Actions run summary to create the PR. Include the flags in the description. No change to repository permissions is required.

Before merging, check new and removed entries, search-term changes, totals that cross zero and totals that move by both 25% and at least five hits. Compare the linked searches for abbreviation collisions. These thresholds guide review. They do not determine evidence tiers. A missing catalog entry, invalid count or subset larger than its total stops the workflow before it pushes.

To compare a local refresh with the committed snapshot, run from the repository root:

```sh
previous=$(mktemp -d)
git show HEAD:src/lib/evidence-live.ts > "$previous/previous.ts"
npm run evidence:refresh
npx --no-install tsx scripts/review-evidence.ts "$previous/previous.ts"
```

## PubMed search audit, December 15, 2026

The [audit CSV](pubmed-audit-2026-12-15.csv) records the 80 original and revised PubMed searches, totals, publication-year counts since 2022 and sampled PMIDs. All original totals reproduced through NCBI ESearch. The screen used the first 12 IDs per original search in API order, or all available IDs for smaller sets. The 946 results included 790 unique IDs across overlapping searches. Three were book records. We screened article metadata for collisions and checked candidate examples against their titles and available abstracts. This was a targeted screen. It does not estimate the fraction of false hits across PubMed.

For each of 13 revised searches, intersecting the query with the positive PMID in the CSV retained that record. Each of the 12 listed unrelated examples dropped out. The GLP-3 fish paper and the newly included vasopressin paper came from targeted follow-up queries outside the first 12 IDs. PubMed reported no indexed phrase for LY3537031 on the audit date. The brenipatide name still returned one record.

The query rules in `scripts/fetch-evidence.mjs` apply only to PubMed. Short forms such as CCK require supporting terms. The full name still matches independently. Filters for longer names such as insulin-like growth factor retain selected co-mentions. Some mixed papers and abbreviation-only papers will be missed. A record leaving the count does not establish that it was irrelevant. Both count windows and the reader link use the same base expression. Future changes to the PubMed URL trigger review even if the count stays flat.
