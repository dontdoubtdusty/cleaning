# Big Shiny Rounds board

## Doing
## Needs testing
- **Connie fixes, 0.57.0** [Accessibility]: built in 0.57.0. Darker warn and danger text on tags, chips, flag, "!" badge, Remove and Delete; 48 px targets with whole task rows ticking; 12 px text, map room labels too (none cut off); half-filled Started swatch; long names wrap; rows move with up/down arrows on the handle; Enter on a Plain water tag, and the tag fills while held; each tick toasts with Undo, which lasts 10 s and waits while focused. The Today tiles already passed (5.4:1 light), so nothing changed there. Not done: at 200% text the header still cuts the logo. Test: tick a few tasks on a phone (is a toast per tick too chatty?), the map at 320 px, Setup reorder with a keyboard.
- **Connie color fixes** [Accessibility]: built in 0.56.1. Steel Ink fills in both themes, Soft steel text in dark mode, shared two-tone focus ring. Check: Today, Rounds, Log, Supplies and Setup in dark mode; Tab through Setup to see the ring.
## Up next
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 3 round progress ring, 4 high contrast, 5 landscape, 7 overdue not by color alone, 8 gentle wording (missed round), 9 vibration (task ticked); 6 is already a card here. Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 S3 S4 T1 T2 T3; own M4 redraw only what changed, S20 QR code per area, S21 search tasks, S22 photo on a task note, T6 map shading by how overdue. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
