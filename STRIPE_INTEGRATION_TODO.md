# Research Pass go-live checklist

- [ ] Set a stable random PASS_SECRET, PASS_CHECKOUT_URL=/research/pass and NEXT_PUBLIC_SITE_URL for each Vercel environment. Use separate durable, non-evicting KV stores and secrets for test and production.
- [ ] Check the existing one-time Price, publishable and secret keys belong to the same account and mode. Set STRIPE_PRICE_ID for test. Confirm access to the embedded form beta.
- [ ] Register /api/stripe-webhook for checkout.session.completed and checkout.session.async_payment_succeeded. Set STRIPE_WEBHOOK_SECRET. Reconcile in-flight purchases created before the research-pass metadata marker was deployed.
- [ ] Verify the Resend domain, set RESEND_API_KEY and PASS_EMAIL_FROM, confirm the support mailbox and approve the terms and refund instructions.
- [ ] Run npm run check:pass with deployment values and redeploy. In test mode check payment, decline, delayed payment, receipt, email, recovery, replay and second redemption. Monitor webhook retries and reconcile failures in Stripe.

The browser receipt lasts one hour. Recovery uses the latest purchase for the checkout address for one year. Redemption claims persist because code signatures have no expiry. Clearing cookies loses device access.
