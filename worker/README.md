# Portfolio Turnstile Verification Worker

Server-side Cloudflare Turnstile (`siteverify`) Worker for `soufianehamdach.me`.
Keeps `TURNSTILE_SECRET_KEY`, `CONTACT_EMAIL`, and `GTM_ID` safely stored as encrypted Cloudflare Worker secrets — never in the public GitHub repository.

## Deploy

```bash
cd worker
npx wrangler login
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put CONTACT_EMAIL
npx wrangler secret put GTM_ID
npx wrangler deploy
```

After deploying, copy the `https://soufiane-portfolio-gate.<subdomain>.workers.dev` URL and set it as `NEXT_PUBLIC_TURNSTILE_VERIFY_URL` in your portfolio `.env.local` (then rebuild and deploy `gh-pages`).
