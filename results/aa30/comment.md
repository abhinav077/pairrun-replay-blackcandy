<!-- pairrun -->
## pairrun · ❔ 2 inconclusive · ✅ 23 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | albums | TTFB | 24 ms | 27 ms | +5% (+1 ms) (±0% … +11%) | Inconclusive |
| ❔ | albums | Server CPU | 40 ms | 44 ms | +5% (+2 ms) (±0% … +13%) | Inconclusive |

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.34 base, −0.36 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.34 base, −0.36 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.32 base, −0.36 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "albums" fell with run order on both sides (τ −0.35 base, −0.33 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "albums" fell with run order on both sides (τ −0.35 base, −0.33 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "albums" fell with run order on both sides (τ −0.31 base, −0.33 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "album" fell with run order on both sides (τ −0.34 base, −0.46 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "album" fell with run order on both sides (τ −0.34 base, −0.46 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "album" fell with run order on both sides (τ −0.28 base, −0.40 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

<details><summary>23 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | −4% (−2 ms) (−10% … ±0%) | 5.2% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −4% (−2 ms) (−10% … ±0%) | 10.0% |
| ✅ | home | TTFB | ±0% (±0 ms) (−7% … +7%) | 11.7% |
| ✅ | home | Main-thread CPU | −2% (−1 ms) (−3% … −1%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−9% … +5%) | 12.3% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 5, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | albums | LCP | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | albums | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | albums | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | albums | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | albums | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | albums | Queries in all | 7, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | album | LCP | ±0% (±0 ms) (−3% … +3%) | 5.0% |
| ✅ | album | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | album | FCP | ±0% (±0 ms) (−3% … +3%) | 10.0% |
| ✅ | album | TTFB | −1% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | album | Main-thread CPU | ±0% (±0 ms) (−2% … +1%) | 5.0% |
| ✅ | album | Server CPU | −2% (−1 ms) (−9% … +3%) | 10.0% |
| ✅ | album | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | album | Queries in all | 9, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

40 pairs (checked at 20, 30 and 40: still unclear at 20 and 30), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
Base: `b1b9cd184fa5438c5c628c31f44bec1322615274` at merge base `b1b9cd1`; PR: `b1b9cd184fa5438c5c628c31f44bec1322615274` at `b1b9cd1`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`www.gravatar.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 59 s · raw samples: `result.json in the pairrun-results artifact`
</details>
