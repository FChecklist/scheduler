# Testing history: scheduler

Last updated 17 Dec 2026.

Repository: FChecklist/scheduler (default branch `main`, not archived). Repo HEAD when this file was written: `d40940a8bf8db4c12fbdbe1efa5f8563ec1da819`.

## 1. Scope and sources

- **Window:** 18 Oct 2026 to 17 Dec 2026. GitHub run times are UTC and were filtered by their UTC date.
- **Master note:** https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md (this repo is covered in section 3, product P01, and in sections 15 and 20).
- **Registry:** `C:/ct/ops-reg-testing/tests.csv`, line 134 (the only registry row for this repo). Earlier registry rows do not mention this repo.
- **CI source:** GitHub Actions run list collected 17 Dec 2026 (747 runs fetched, 660 in window).
- **Test suite:** this repo has no test suite (no `package.json`, no test files). Its workflows are scheduled jobs that check or tick the other products. Section 7 lists the workflow schedules.

## 2. Dated test and check runs

Only runs that the sources record are listed. Counts are workflow runs, not test cases.

| Date (UTC) | Layer | What | Count or result | Commit | Source |
|---|---|---|---|---|---|
| 2026-12-17 15:59 | live smoke check | "Websites are up", latest run, step "Check every website" | failure. In window: 22 of 214 runs passed, 192 failed | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | https://github.com/FChecklist/scheduler/actions/runs/50095343721 ; `tests.csv` line 134 |
| 2026-12-17 16:01 | integration (ledger check, scheduled) | "Payments ledger check", latest run | success. In window: 215 of 216 passed | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | https://github.com/FChecklist/scheduler/actions/runs/50095533074 |
| 2026-12-17 15:40 | integration (scheduled job, not a test suite) | "Game housekeeping ticks", latest run | success. In window: 173 of 221 passed | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | https://github.com/FChecklist/scheduler/actions/runs/50091274966 |
| 2026-12-14 19:29 | scheduled job (heartbeat commit) | "Keep the schedules alive", latest run | success. In window: 9 of 9 passed | 820209caf756ce459c24ef739951a9987a196210 | https://github.com/FChecklist/scheduler/actions/runs/49373205197 |

Layers not recorded for this repo in the window (unit, e2e, browser/UI, API, security, performance, independent audit, and a live smoke check other than "Websites are up"): none. Test case counts: `unverified`.

## 3. CI run counts per workflow (in window)

| Workflow (file) | Runs in window | success | failure | cancelled or skipped | Oldest to newest (UTC) |
|---|---|---|---|---|---|
| Game housekeeping ticks (`ticks.yml`) | 221 | 173 | 48 | 0 | 2026-10-18 to 2026-12-17 |
| Payments ledger check (`reconcile.yml`) | 216 | 215 | 1 | 0 | 2026-10-18 to 2026-12-17 |
| Websites are up (`uptime.yml`) | 214 | 22 | 192 | 0 | 2026-10-18 to 2026-12-17 |
| Keep the schedules alive (`keepalive.yml`) | 9 | 9 | 0 | 0 | 2026-10-19 to 2026-12-14 |
| **Total** | **660** | **419** | **241** | **0** | |

## 4. Latest run per workflow

| Workflow | Date and time (UTC) | Branch | Commit | Result | Run URL |
|---|---|---|---|---|---|
| Game housekeeping ticks | 2026-12-17 15:40 | main | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | success | https://github.com/FChecklist/scheduler/actions/runs/50091274966 |
| Payments ledger check | 2026-12-17 16:01 | main | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | success | https://github.com/FChecklist/scheduler/actions/runs/50095533074 |
| Websites are up | 2026-12-17 15:59 | main | d40940a8bf8db4c12fbdbe1efa5f8563ec1da819 | failure (job `check`, step "Check every website") | https://github.com/FChecklist/scheduler/actions/runs/50095343721 |
| Keep the schedules alive | 2026-12-14 19:29 | main | 820209caf756ce459c24ef739951a9987a196210 | success | https://github.com/FChecklist/scheduler/actions/runs/49373205197 |

## 5. Known failures and flaky results

- **"Websites are up" is red most of the window.** 192 of 214 runs failed (18 Oct to 17 Dec 2026). The latest red run is on 17 Dec 2026 at 15:59 UTC, at step "Check every website". The cause of the failures is `unverified`: no job log was read beyond the latest run. The master note (section 15) lists this as a recurring red workflow, not an owner-named failure.
- **"Game housekeeping ticks": 48 of 221 runs failed.** Job and step detail for these runs is `unverified`.
- **"Payments ledger check": 1 of 216 runs failed.** Date and step are `unverified`.
- **Flaky results:** none recorded for this repo in the sources. GitHub re-run history is not exposed by the run list, so reruns are not counted.
- **Owner-named failures (master note section 15):** none for this repo.

## 6. Gaps and open owner steps

- **No tests of the code in this repo.** No unit, integration, e2e, API, security, performance or independent audit record exists for this repo in the window. The repo has no test files.
- **Uptime record is not evidence of uptime.** The master note (section 20) says the live uptime monitors are red for most of the window. The "Websites are up" failure count above is the basis for that.
- **Money-moving step.** The `reconcile.yml` workflow has a step named "Send Moneypenny credit payments (go-live step 9, 5 Dec 2026)". The master note (section 20) records one Rs 1 live test on 5 Dec 2026 for the Moneypenny and IT Services payment chain. The note does not name this repo as the place that test ran, so this file does not count it as a scheduler test. No payment identifiers are copied here.
- **Owner steps (master note section 19):** none of T1 to T5, M1 to M7, A1, A2 or A6 names this repo.

## 7. How to run each suite

- **Tests:** none. There is no `package.json` and no test command in `README.md`. Nothing can be run locally from this repo.
- **Workflows (scheduled on GitHub Actions, not run locally):**
  - `ticks.yml`: cron `*/5 * * * *` (every 5 minutes).
  - `uptime.yml`: cron `*/15 * * * *` (every 15 minutes). Also has a manual trigger (`workflow_dispatch`).
  - `reconcile.yml`: cron `11,41 * * * *` (twice an hour).
  - `keepalive.yml`: cron `17 3 * * 1` (Mondays at 03:17 UTC).
- **Secrets:** each game's key is a repository secret named `CRON_KEY_<GAME>`. Key values are not recorded here.

## 8. Links

- Master note: https://github.com/FChecklist/ops-register/blob/docs/testing-60-days-2026-12-17/portfolio/TESTING-COMMON-2026-12-17.md
- Registry row: `C:/ct/ops-reg-testing/tests.csv`, line 134.
