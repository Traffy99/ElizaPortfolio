# Long Light

A painting portfolio. Visitors browse single works and buy one through Stripe. The card payment happens on Stripe's page, and the money is paid out to the studio's own Stripe account.

The six paintings in the catalog are stand-ins. Replace them in `src/lib/works.ts` and add the image files under `public/works/`. A painting that has already sold keeps that status.

## Run locally

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3847.

Without Stripe keys, **Preview purchase** explains the payment and does not charge a card or mark the work sold.

## Connect the studio's Stripe account

The site reads two environment variables:

- `STRIPE_SECRET_KEY` — the studio's secret key (`sk_live_...` or `sk_test_...`)
- `STRIPE_WEBHOOK_SECRET` — the signing secret for the webhook endpoint (`whsec_...`)

Use the Stripe account that should receive the money. A studio that already takes payments elsewhere can use that same account.

After the site is hosted, add a webhook endpoint in Stripe pointing at:

`https://<the-site>/api/stripe/webhook`

Subscribe it to:

- `checkout.session.completed`
- `checkout.session.async_payment_succeeded`
- `checkout.session.expired`

The price is taken from the catalog. The painting is marked sold only after Stripe confirms the payment. While someone is paying, the work is held for about 35 minutes so it cannot be sold twice.

Buyer email, card, and shipping address stay in Stripe. The studio reads them in the Stripe Dashboard.
