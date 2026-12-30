// Project CORP_TAMBOLA, 30 Dec 2026. Purpose: run the payments ledger check on time. GitHub's scheduled workflows ran it only 2 to 4 times a day;
// a Cloudflare Cron Trigger runs every 30 minutes. Both calls are safe to repeat, so reconcile.yml stays as a second route.
// Needs the secret RECONCILE_KEY (the same value the GitHub workflow uses). The key is never written here or logged.
const BASE = "https://itservices-rajat-agarwal.pages.dev/api/pay";
export const CALLS = ["/reconcile?days=3", "/credit-outbox-run"];

export async function run(env, send = fetch) {
  if (!env.RECONCILE_KEY) throw new Error("RECONCILE_KEY is not set");
  const failed = [];
  for (const path of CALLS) { // the second call runs even if the first one fails
    try {
      const r = await send(BASE + path, { method: "POST", headers: { "x-reconcile-key": env.RECONCILE_KEY } });
      console.log(path, r.status);
      if (r.status !== 200) failed.push(`${path} ${r.status}`);
    } catch (e) { failed.push(`${path} ${e.message}`); }
  }
  if (failed.length) throw new Error("Payments ledger check failed: " + failed.join("; ")); // shows as a failed run in Cloudflare
}

export default { scheduled: (event, env, ctx) => ctx.waitUntil(run(env)) };
