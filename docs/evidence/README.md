# Evidence updates

Enable signup with RESEND_AUDIENCE_ID, RESEND_API_KEY, PASS_EMAIL_FROM, NEXT_PUBLIC_SITE_URL and a durable KV connection. Verify the sending domain and use a dedicated audience. Disable email link rewriting to retain the confirmation fragment. The pending address expires after 24 hours. Only an explicit confirmation can add it to Resend. A failed confirmation requires a new link.

The monthly workflow compares the live catalog definitions with catalog.json before updating registry counts. Run `npm run evidence:refresh -- --digest-only` for the same editorial check without registry traffic. A changed tier or regulatory status creates a dated draft here. Newly added molecules enter the baseline silently. Search hit counts never change the grades.

Review and commit the draft and snapshot together. Check cited records and unsubscribe handling before any separate manual publication. The refresh job has no sending step.
