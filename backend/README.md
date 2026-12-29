# NIGRUM STARE payment backend

Vercel serverless API for Paystack USD card payments. Set the Vercel project Root Directory to `backend`.

## Required environment variables

- `PAYSTACK_SECRET_KEY` — Paystack secret key (use test key while testing; never put it in the app).
- `SUPABASE_URL` — Supabase project URL.
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service-role key; server only.
- `BACKEND_PUBLIC_URL` — deployed Vercel URL, e.g. `https://your-project.vercel.app`.
- `APP_RETURN_SCHEME` — `mobileapp` (matches the Expo app scheme).

## Setup

1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Deploy this folder to Vercel with Root Directory set to `backend`.
3. Add the environment variables above in Vercel and redeploy.
4. Configure Paystack webhook URL as `https://YOUR-VERCEL-DOMAIN/api/paystack/webhook`.
5. Keep Paystack in test mode until the full checkout and webhook flow has been tested.

## Endpoints

- `POST /api/paystack/initialize` — validates customer and item IDs, calculates prices on the server, stores a pending USD order, then initializes Paystack.
- `POST /api/paystack/verify` — verifies the transaction directly with Paystack and checks exact amount and currency before marking the order paid.
- `GET /api/paystack/callback` — returns the customer to the Expo app.
- `POST /api/paystack/webhook` — validates Paystack's HMAC SHA-512 signature and verifies successful transactions server-side.

Amounts are calculated from the server-side catalogue, never trusted from the phone. USD amounts are sent in cents.
