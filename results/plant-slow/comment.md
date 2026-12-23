<!-- pairrun -->
## pairrun · ⛔ 1 regression · ⚠️ 2 warnings · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | albums | LCP | 56 ms | 152 ms | +173% (+97 ms) (+160% … +182%) | Regression |
| ⚠️ | albums | FCP | 56 ms | 152 ms | +173% (+97 ms) (+160% … +182%) | Slower |
| ⚠️ | albums | TTFB | 21 ms | 120 ms | +440% (+95 ms) (+364% … +474%) | Slower |

📍 **albums** · LCP +173% (+97 ms) (+160% … +182%), FCP, TTFB → `app/controllers/albums_controller.rb:11` *(in your diff)*, near line 10

🖼️ **albums:** LCP element `div.c-player.c-backdrop > div.c-player__control > div.c-player__control__main.o-flex > button.c-button.c-button--icon` (the same on base)

🐢 **albums** · slower on the server: `GET /albums` (`AlbumsController#index`, `app/controllers/albums_controller.rb:10`) 19 ms → 118 ms

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +4% (+2 ms) (−4% … +10%) | 10.6% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +4% (+2 ms) (−4% … +10%) | 10.6% |
| ✅ | home | TTFB | +3% (+1 ms) (−9% … +15%) | 17.9% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−2% … +3%) | 5.0% |
| ✅ | home | Server CPU | +5% (+2 ms) (−4% … +14%) | 25.6% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 5, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | albums | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | albums | Main-thread CPU | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | albums | Server CPU | −3% (−1 ms) (−10% … +3%) | 10.0% |
| ✅ | albums | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | albums | Queries in all | 7, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | album | LCP | ±0% (±0 ms) (−3% … +4%) | 7.8% |
| ✅ | album | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | album | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | album | TTFB | +1% (±0 ms) (−8% … +7%) | 14.8% |
| ✅ | album | Main-thread CPU | +1% (±0 ms) (−1% … +3%) | 5.0% |
| ✅ | album | Server CPU | +4% (+2 ms) (−2% … +13%) | 14.0% |
| ✅ | album | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | album | Queries in all | 9, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- albums · open: base `diagnostics/albums-base-130.step-1.png`, PR `diagnostics/albums-pr-131.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `b1b9cd184fa5438c5c628c31f44bec1322615274` at merge base `b1b9cd1`; PR: `a5747defb09072c4b831b2436d26482efea035e1` at `a5747de`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`www.gravatar.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 6 min 3 s · raw samples: `result.json in the pairrun-results artifact`
</details>
