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
