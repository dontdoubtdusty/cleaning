# Session log

## Open reminders
- [S] Test sync on two devices (board, Needs testing). The other phone checks passed (owner, 2026-12-24).

## Sessions
| # | Date | Version | Done | Next |
|---|---|---|---|---|
| 1 | 2026-12-17 | 0.54.0 | Session log started (owner: every project and folder keeps its own, temporary ones too). Earlier sessions are in the root `claude/session-log.md` and its archive. | - |
| 2 | 2026-12-18 | 0.55.0 | Press and hold a Plain water tag on Rounds to restart that mop's count (per area and task, p.pwr; a plain water mop done today turns regular). Setup > Standard tasks lists every mop's count (fold-out) with Restart each and Restart all counts, for areas out of step; owner turned down linking mops as too fiddly. Undo puts it back. app-check PASS; headless test of hold, restart, undo, done-today case and short tap. | Try it on the phone. Not committed. |
| 3 | 2026-12-20 | 0.55.0 | Contrast Connie re-run on the current version: CONNIE CAN PLAY; every 2026-12-16 barrier still there, plus new contrast-check findings. Report claude/playtests/2026-12-20-contrast-connie.md. No app code changed. | Owner picks which Connie findings go on the board (12 px text, light-theme chip contrast, touch targets, Move up/down beside drag). |
| 4 | 2026-12-20 | 0.56.0 | Color build 0.56.0: flat stainless steel colors and outline logo, graphite done. Checks pass. | Owner reviews the new colors; commit and push the color build only when asked; then the Android widgets plan (Contrast Connie helps). |
| 5 | 2026-12-20 | 0.56.0 | Contrast Connie on the color build: claude/playtests/2026-12-20-contrast-connie-colors.md, CONNIE CAN PLAY; new board (claude/board.md, Board.bat) with the findings in order. Color build 0.56.0 committed and pushed (33870cc); new icon installed on the phone. | Next session: fix the Connie findings in order (root board card): color bible rules first, rebuild, then this board's Connie cards top down. |
| 6 | 2026-12-21 | 0.56.1 | Leaders comparison (all five pillars, speed, coding tricks) covered this app; Catch Up App Upgrade Plan card added to its board with its lines. No app code changed. | Owner decides the rest of the plan's lines (root claude/kit/mobile/catch-up-app-upgrade-plan.md); build approved ones heaviest first after the Connie fixes. |
| 7 | 2026-12-21 | 0.57.0 | Connie step 3, 0.57.0: warn and danger text tones; 48 px targets with whole task rows; 12 px text incl. map labels; half-filled Started swatch; long names wrap; keyboard reorder and Plain water tag; tick toast with Undo, 10 s. Committed and pushed. | Owner tests the Connie fixes card on the phone (Needs testing); then the Catch Up plan decision rounds |
| 6 | 2026-12-21 | 0.56.1 | Connie color fixes 0.56.1: steel Ink fills, Soft steel text, shared focus ring. a11y-check 1 text left (light Delete, small tags card), 0 focus; was 8 text, 5 focus. |
| 8 | 2026-12-21 | 0.58.0 | Owner request: supplies Requested mark (data v18: s.rq), from the Running low cards and inside a supply, dated, sorts last, + clears it with Undo. Catch Up T6: map stripes for overdue rooms (1-6 days light, 7+ dense) with a +Nd badge and the days in the label. check-requested.js 14 of 14 PASS, app-check gate PASS, bad-shape 7/7. Committed and pushed (dc6f378). | Owner: phone-test (board card). |
| 9 | 2026-12-21 | 0.59.0 | 0.59.0 live: search tasks, history CSV, Welcome back, weak-signal opening, snapshot (Catch Up S1-S4, S21). | Test on the phone (board's Needs testing card); then the next plan or a rest. |
| 10 | 2026-12-22 | 0.59.1 | Test scripts that start Edge now delete the throwaway browser profile on exit, with retries (leftovers had filled C:). Ran after the change: pass, nothing left behind. Pushed (576e961); no app change. | Nothing from this. |
| 11 | 2026-12-23 | 0.60.0 | 0.60.0 live: new icon A2, a steel slice with a white sparkle (owner picked it for the three work apps). app-check --gate PASS. | Owner checks the home screen icon changed on the phone. |
| 12 | 2026-12-23 | 0.60.1 | Fonts now ship with the app and are saved for offline use (they came from Google). big-check has no gaps, app-check --gate PASS. | Nothing open from this. |
