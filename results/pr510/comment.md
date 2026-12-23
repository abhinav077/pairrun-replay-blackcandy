<!-- pairrun -->
## pairrun · ✅ 25 passed

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.41 base, −0.50 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.41 base, −0.50 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "home" fell with run order on both sides (τ −0.50 base, −0.56 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "albums" fell with run order on both sides (τ −0.42 base, −0.48 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "albums" fell with run order on both sides (τ −0.42 base, −0.48 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: TTFB in "albums" fell with run order on both sides (τ −0.49 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "album" fell with run order on PR only (τ −0.46), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ FCP in "album" fell with run order on PR only (τ −0.46), not on base: likely PR's own behaviour, such as something that grows with each run.

ℹ️ TTFB in "album" fell with run order on PR only (τ −0.48), not on base: likely PR's own behaviour, such as something that grows with each run.

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (−7% … +4%) | 9.3% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−7% … +4%) | 10.0% |
| ✅ | home | TTFB | +2% (±0 ms) (−7% … +11%) | 16.1% |
| ✅ | home | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−15% … +6%) | 17.7% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 5, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | albums | LCP | ±0% (±0 ms) (−3% … +4%) | 5.6% |
| ✅ | albums | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | albums | FCP | ±0% (±0 ms) (−3% … +4%) | 10.0% |
| ✅ | albums | TTFB | −1% (±0 ms) (−7% … +6%) | 11.4% |
| ✅ | albums | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | albums | Server CPU | ±0% (±0 ms) (−2% … +13%) | 15.1% |
| ✅ | albums | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | albums | Queries in all | 7, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | album | LCP | +1% (±0 ms) (−6% … +7%) | 10.2% |
| ✅ | album | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | album | FCP | +1% (±0 ms) (−6% … +7%) | 10.2% |
| ✅ | album | TTFB | +8% (+2 ms) (−4% … +18%) | 21.0% |
| ✅ | album | Main-thread CPU | ±0% (±0 ms) (−1% … +2%) | 5.0% |
| ✅ | album | Server CPU | +2% (+1 ms) (−10% … +15%) | 18.5% |
| ✅ | album | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | album | Queries in all | 9, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

30 pairs (checked at 20 and 30: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, INTEL(R) XEON(R) PLATINUM 8573C), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `6122754872a417e831fb160cc7ee36ea901d1ef0` at merge base `6122754`; PR: `eaf0575323ec1ca124cfa0d9b661136ab326ee4a` at `eaf0575`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`www.gravatar.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 4 s · raw samples: `result.json in the pairrun-results artifact`
</details>
