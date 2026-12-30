# reconcile-cron
Runs the payments ledger check every 30 minutes from Cloudflare. To switch on (owner or a release session):
1. In this folder: `npx wrangler secret put RECONCILE_KEY` (same value as the GitHub secret).
2. `npx wrangler deploy`
3. In Cloudflare, check the Worker's cron events show success at :11 and :41.
Test: `node --test worker.test.mjs`
