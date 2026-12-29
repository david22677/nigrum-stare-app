# NIGRUM STARE backend

Vercel serverless API for NIGRUM STARE customer accounts and Paystack NGN checkout. Set the Vercel project Root Directory to `backend`.

## Required environment variables

- `PAYSTACK_SECRET_KEY` — Paystack secret key (use test key while testing; never put it in the app).
- `SUPABASE_URL` — Supabase project URL.
- `SUPABASE_ANON_KEY` — Supabase publishable/anon key, used server-side for Supabase Auth requests.
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service-role key; server only. Never expose it to the app.
- `BACKEND_PUBLIC_URL` — deployed Vercel URL, e.g. `https://your-project.vercel.app`.

## Supabase setup

1. Run `supabase/schema.sql` in the Supabase SQL Editor.
2. In Authentication → Providers → Email, enable email sign-in and allow new users to sign up.
3. In Authentication → Email Templates, configure the sign-in email to display the one-time token using `{{ .Token }}`. Example: `Your NIGRUM STARE sign-in code is {{ .Token }}`. The app expects a six-digit code, not a confirmation link.
4. Keep the OTP expiry short (for example, 10 minutes) and use the six-digit OTP length.
5. Configure SMTP/custom SMTP before launch so sign-in messages are reliably delivered and use your brand sender address.

## Deployment

1. Deploy this folder to Vercel with Root Directory set to `backend`.
2. Add the environment variables above to the Vercel project and redeploy.
3. Configure Paystack webhook URL as `https://YOUR-VERCEL-DOMAIN/api/paystack/webhook`.
4. Keep Paystack in test mode until the full checkout and webhook flow has been tested.

## Endpoints

### Customer accounts
- `POST /api/auth/request-code` — sends a six-digit Supabase email OTP.
- `POST /api/auth/verify-code` — verifies the code and returns the customer session.
- `POST /api/auth/refresh` — refreshes a customer session.
- `GET /api/orders` — returns orders matching the authenticated customer's verified email only.

### Payments
- `POST /api/paystack/initialize` — validates customer and item IDs, calculates prices on the server, stores a pending NGN order, then initializes Paystack.
- `POST /api/paystack/verify` — verifies the transaction directly with Paystack and checks exact amount and currency before marking the order paid.
- `GET /api/paystack/callback` — returns the customer to the store payment-result route.
- `POST /api/paystack/webhook` — validates Paystack's HMAC SHA-512 signature and verifies successful transactions server-side.

Amounts are calculated from the server-side catalogue, never trusted from the phone. Paystack amounts are sent in kobo (100 kobo = ₦1). Supabase Auth sessions are stored on the device; service-role credentials remain on the server.
