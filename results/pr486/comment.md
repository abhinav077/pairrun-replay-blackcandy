<!-- pairrun -->
## pairrun · ✅ 25 passed

<details><summary>25 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | +4% (+2 ms) (−4% … +10%) | 10.6% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +4% (+2 ms) (−4% … +10%) | 10.6% |
| ✅ | home | TTFB | ±0% (±0 ms) (−8% … +11%) | 23.6% |
| ✅ | home | Main-thread CPU | +2% (+1 ms) (+1% … +4%) | 5.0% |
| ✅ | home | Server CPU | −2% (−1 ms) (−8% … +4%) | 13.6% |
| ✅ | home | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 5, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | albums | LCP | −3% (−2 ms) (−6% … ±0%) | 5.2% |
| ✅ | albums | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | albums | FCP | −3% (−2 ms) (−6% … ±0%) | 10.0% |
| ✅ | albums | TTFB | −3% (−1 ms) (−8% … +1%) | 10.0% |
| ✅ | albums | Main-thread CPU | −1% (±0 ms) (−3% … +2%) | 5.0% |
| ✅ | albums | Server CPU | +1% (±0 ms) (−4% … +7%) | 12.6% |
| ✅ | albums | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | albums | Queries in all | 7, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | album | LCP | −3% (−2 ms) (−7% … +3%) | 7.5% |
| ✅ | album | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | album | FCP | −3% (−2 ms) (−7% … +3%) | 10.0% |
| ✅ | album | TTFB | −2% (−1 ms) (−10% … +4%) | 12.3% |
| ✅ | album | Main-thread CPU | ±0% (±0 ms) (−2% … +2%) | 5.0% |
| ✅ | album | Server CPU | −4% (−2 ms) (−9% … +3%) | 10.0% |
| ✅ | album | Requests in all | 6, unchanged (every run) | any change in every run |
| ✅ | album | Queries in all | 9, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `a5e33cb28477d84ffea42e92748254a6c7d8e086` at merge base `a5e33cb`; PR: `06ed064626e3358abc5a7e3bbdf6d6d2fad2b57d` at `06ed064`. Started with plain commands; the side not being measured was paused.
Server spans: SQLite queries from OpenTelemetry (the app's own OpenTelemetry).
Third parties blocked on both sides: 1 domain (`www.gravatar.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 7 min 39 s · raw samples: `result.json in the pairrun-results artifact`
</details>
