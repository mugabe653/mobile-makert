# QuickBite Mobile Market — Vite + React (Tailwind)

This is a ready-to-deploy lightweight React app (Vite) for QuickBite Mobile Market.

## Quick start (locally)

1. Install dependencies:

```bash
npm install
```

2. Run dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
npm run preview
```

## Deploying to Vercel / Netlify

- Push this repository to GitHub and connect the repo in Vercel or Netlify. They will auto-detect Vite and use `npm run build`.
- No additional server required.

## Notes
- Tailwind is configured. If you want to remove Tailwind, replace `index.css` and adjust classes.
- Checkout in this demo is mocked and does not process payments. You can integrate mobile-money or Stripe in the future.


## Payments, Admin & Deployment (Next Steps)

### Stripe (card payments)

1. Create a Stripe account at https://dashboard.stripe.com/register
2. Activate your account and get **Secret key** and **Publishable key**.
3. Set the following environment variable on your host (Vercel/Netlify using build env):
   - `STRIPE_SECRET_KEY` = your Stripe secret key
4. The serverless endpoint `/api/create-stripe-session` will create a Checkout session.

### Flutterwave (Mobile Money in Uganda)

1. Create an account at https://flutterwave.com/ and register your business.
2. In your dashboard get the `FLUTTERWAVE_SECRET_KEY`.
3. Set it as an environment variable: `FLUTTERWAVE_SECRET_KEY`.
4. The serverless endpoint `/api/create-flutterwave-payment` will create a payment link (demo). Replace with the exact provider flow you want.

### Admin

- Set environment variables on your host:
  - `ADMIN_EMAIL` (e.g. admin@quickbite.co)
  - `ADMIN_PASS` (e.g. a strong password)
- Use `/admin` route in the app to log in (demo admin panel). The demo admin saves products to `localStorage`. For production, connect to a database (Firestore, Supabase, or your own API).

### Deploying

- Push to GitHub and connect to Vercel. Add the environment variables in the Vercel dashboard. Vercel will serve the `api/` serverless functions automatically.
- Alternatively use Netlify functions (you'll need to adapt functions to Netlify format).


## Firebase, Order Persistence & Webhooks

### Firebase setup (Firestore + Auth)

1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Email/Password sign-in in Authentication -> Sign-in methods.
3. Create a Firestore database in production mode (or test for now).
4. In Project settings -> General, register a web app and copy the config values. Add these as environment variables in Vercel/Netlify:
   - VITE_FIREBASE_API_KEY
   - VITE_FIREBASE_AUTH_DOMAIN
   - VITE_FIREBASE_PROJECT_ID
   - VITE_FIREBASE_STORAGE_BUCKET
   - VITE_FIREBASE_MESSAGING_SENDER_ID
   - VITE_FIREBASE_APP_ID

5. Create a service account JSON (Firebase Console -> Project Settings -> Service accounts -> Generate New Private Key).
   - Copy the JSON content and set it as an environment variable on your host named `FIREBASE_SERVICE_ACCOUNT` (stringified JSON).

### Stripe webhooks & secrets

- Create a Stripe account and get `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` (from webhook endpoint setup). Add them as env vars.

### Environment variables to set on Vercel

- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- FLUTTERWAVE_SECRET_KEY
- FIREBASE_SERVICE_ACCOUNT  (the service account JSON content)
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID

### Deploying to Vercel

- Push the repo to GitHub, connect to Vercel, and add the env vars above in the Vercel project settings.
- Vercel will build the app and deploy serverless functions in the `/api` folder.

### Notes

- The serverless functions use `firebase-admin` initialized from the `FIREBASE_SERVICE_ACCOUNT` env var. Keep this secret and do not commit it to source control.
- Test Stripe using test keys and Stripe CLI to forward webhooks locally when testing.

---
## Deploying to GitHub & Vercel

1. Create a GitHub repo and push these files.
2. Set Vercel environment variables (see .env.example).
3. Optionally add GitHub secrets VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID to enable auto-deploy.
4. Push to main to trigger the GitHub Action.
