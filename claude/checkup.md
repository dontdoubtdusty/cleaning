# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js cleaning` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-12-21, v0.59.0; last run 2026-11-29, v0.48.0)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git) | 302 KB | 222 KB |
| index.html | 173 KB, 1,425 lines | 152 KB, 1,269 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 0 of 223 | 0 |
| Empty catch blocks | 20 (index.html 8, shared files 12) | 14 |
| fetch calls without a timeout | 0 of its own; net.js falls back after 1.5 s | 1 (sync) |
| Shared files vs kit masters | sync, feedback, guard, net identical | not checked |
| Unreferenced files | none | badge.png |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 opens) | 0 |
| Cold first paint / load (ms) | 720 / 434 | 632 / 307 |
| Warm first paint / load, avg (ms) | 133 (worst 248) / 157 (worst 225) | 159 (worst 204) / 149 (worst 231) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 4.16 / 6.20 / 8.10 | 4.07 / 6.30 / 7.70 |
| JS heap | 2.7 MB | 2.1 MB |
| DOM nodes after 60 redraws | 114,799 | 115,467 |
| app-check (CPU 4x slower), every tab | PASS (414 controls) | new |
| check-requested / check-small | ALL PASS / ALL PASS | new |
| check-unreadable / check-bad-shape | PASS 7 of 7 / PASS 48 of 48 (all apps) | PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. Feature checks take `<app folder> <empty output folder>`; run without them they stop at once with a "path" error, which is not a failure of the app.

## Open list
1. Slowest redraw of the Big apps: R() avg 4.16 ms, worst 8.1 ms with seed data (about 16 to 32 ms on a budget phone). Unchanged since 0.48.0. A big real property could double it; recheck on the phone if it ever feels slow.
2. JS heap 2.1 to 2.7 MB since 0.48.0 (11 releases of features); small, watch it.
(Fixed 2026-12-22 in 0.59.1: two copies open at once no longer overwrite each other (storage listener; check: suite/claude/check-two-windows.js); a broken backup no longer replaces the data (check: suite/claude/check-bad-backup.js).)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.48.0 | bloat, health, speed | 0.50.1 (rebased onto the cloud session's 0.50.0): badge.png removed; unreadable save kept | unused badge.png |
| 2026-12-21 | v0.59.0 | bloat, health, speed | nothing zero-risk found | slowest redraw of the Big apps (unchanged) |
