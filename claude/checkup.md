# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js cleaning` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-11-29, v0.48.0)
| Number | Value |
|---|---|
| Total size (no .git) | 222 KB |
| index.html | 152 KB, 1,269 lines |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 |
| Empty catch blocks | 14 |
| fetch calls without a timeout | 1 (sync) |
| Unreferenced files | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 632 / 307 |
| Warm first paint / load, avg (ms) | 159 (worst 204) / 149 (worst 231) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 4.07 / 6.30 / 7.70 |
| JS heap | 2.1 MB |
| DOM nodes after 60 redraws (counts discarded nodes too) | 115,467 |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
1. Slowest redraw of the Big apps: R() avg 4.07 ms, worst 7.7 ms with seed data (half a 60 fps frame). Fine now; a big real property could double it. Recheck on the phone if it ever feels slow.
2. The Suite keeps a copy of the progress rules (`shinyProg`). The checkup compared it with a stale local 0.48.0; GitHub had 0.50.0, whose `nextDue` honours a kept usual day (`e.nd`). Suite 0.14.3 copies that. Recheck whenever the due rules change.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.48.0 | bloat, health, speed | 0.50.1 (rebased onto the cloud session's 0.50.0): badge.png removed; unreadable save kept | unused badge.png |
