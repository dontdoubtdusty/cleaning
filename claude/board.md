# Big Shiny Rounds board

## Doing
## Needs testing
- **Small pieces, 0.59.0** [Catch Up S1-S4, S21]: built, not pushed. On the phone: search on Rounds and tick a task from the results; Log > Download as a spreadsheet (CSV). Open it on a weak signal (it should open from the phone in about 1.5 s), and close and reopen: the start screen should be there at once.
- **Supplies Requested and overdue map, 0.58.0** [Catch Up T6; owner request]: built 2026-12-21, pushed and live. On the phone: on a low supply tap **Requested?** (Today's Running low card or inside the supply), see the date and that it sorts last; tap + on it and the mark clears (Undo brings it back). On Rounds > Map, a room with an overdue weekly or monthly task has orange stripes and a "+Nd" badge, denser past a week. Check: `node cleaning/claude/check-requested.js cleaning <empty folder>`.
## Up next
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 3 round progress ring, 4 high contrast, 5 landscape, 7 overdue not by color alone, 8 gentle wording (missed round), 9 vibration (task ticked); 6 is already a card here. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 S3 S4 T1 T2 T3; own M4 redraw only what changed, S20 QR code per area, S21 search tasks, S22 photo on a task note, T6 map shading by how overdue. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
