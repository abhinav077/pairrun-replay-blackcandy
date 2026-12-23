<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 3 warnings · ❔ 2 inconclusive · ✅ 20 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | albums · open | Database | 0× | 30× · 14 ms | `select "artists".* from "artists" where "artists"."id" = ? limit ?` · during `GET /albums` | N+1 queries (SQLite) |
| ⚠️ | albums | FCP | 58 ms | 64 ms | +15% (+9 ms) (+11% … +26%) | Slower |
| ⚠️ | albums | TTFB | 22 ms | 29 ms | +36% (+8 ms) (+25% … +51%) | Slower |
| ⚠️ | albums | Server CPU | 40 ms | 44 ms | +27% (+11 ms) (+16% … +44%) | Slower |
| ❔ | albums | LCP | 58 ms | 64 ms | +15% (+9 ms) (+11% … +26%) | Inconclusive |
| ❔ | albums | Main-thread CPU | 47 ms | 47 ms | +3% (+1 ms) (±0% … +5%) | Inconclusive |

📍 **albums · open** · N+1 queries (SQLite) `select "artists".* from "artists" where "artists"."id" = ? limit ?` → `app/controllers/albums_controller.rb:11` *(called from your diff)*
📍 **albums** · FCP +15% (+9 ms) (+11% … +26%), TTFB, Server CPU → `app/controllers/albums_controller.rb:11` *(in your diff)*, near line 10

🐢 **albums** · slower on the server: `GET /albums` (`AlbumsController#index`, `app/controllers/albums_controller.rb:10`) 20 ms → 27 ms

🔗 **albums · open:** FCP +9 ms; this step's database queries took 6 ms longer (30 more queries).

ℹ️ LCP in "album" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "album" fell with run order on PR only (τ −0.52), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>20 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −2% (−1 ms) (−5% … +4%) | 8.8% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −2% (−1 ms) (−5% … +4%) | 10.0% |
| ✅ | home | TTFB | −5% (−1 ms) (−12% … +4%) | 19.3% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−2% … +3%) | 5.0% |
| ✅ | home | Server CPU | −3% (−1 ms) (−13% … +6%) | 18.5% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 5, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | albums | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | albums | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | albums | Queries in all | 7 → 36 (see the table above) | +5 queries or +20% in a step, in every run |
| ✅ | album | LCP | −1% (±0 ms) (−7% … +4%) | 10.4% |
| ✅ | album | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | album | FCP | −1% (±0 ms) (−7% … +4%) | 10.4% |
| ✅ | album | TTFB | −5% (−1 ms) (−15% … +3%) | 16.1% |
| ✅ | album | Main-thread CPU | +1% (±0 ms) (−2% … +4%) | 5.0% |
| ✅ | album | Server CPU | −2% (−1 ms) (−11% … +7%) | 16.8% |
| ✅ | album | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | album | Queries in all | 9, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- albums · open: base `diagnostics/albums-base-130.step-1.png`, PR `diagnostics/albums-pr-131.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: a blocking regression found, so more pairs could only add detail), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `b1b9cd184fa5438c5c628c31f44bec1322615274` at merge base `b1b9cd1`; PR: `cbbf4442ab5152d381a8fa94ddfb299ba9daab22` at `cbbf444`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`www.gravatar.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 6 min 9 s · raw samples: `result.json in the pairrun-results artifact`
</details>
