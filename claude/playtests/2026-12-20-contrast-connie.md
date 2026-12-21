Contrast Connie | Big Shiny Rounds 0.55.0 | re-run after the 2026-12-16 run (0.54.0): app-check, contrast-check on the CSS, the new Plain water hold (Rounds) and Restart buttons (Setup) read in the code | about 15 minutes

How it was run: `app-check.js cleaning` (dark), `claude/tools/contrast-check.js cleaning`, and the 0.55.0 change (commit 8a84cc9) read line by line. Everything since 0.54.0 except the Plain water restart is README and shared `sync.js` text, so the 0.54.0 findings were checked for still being there, not played again. Not checked: a real phone, Android's font size setting, a screen reader.

## Blockers
None.

## Barriers
All seven from 2026-12-16 are still there, unchanged:
1. Light theme text under contrast on Today's tiles ("Done today", "Still due" 4.1:1, "Hide list" 3.2:1). contrast-check also lists the small tags in light: `.tag` (Plain water, Early and others) #2f8fff on #daeaff 2.65:1, `.tag.wh.lt` 2.05:1, `.dchip.td` 2.08:1, the flag button when on 2.23:1.
2. Small text: Map room counts 9 px and names 10 px, tags 10 px, bottom-bar labels 11 px, version 10 px.
3. Touch targets: app-check now counts 92 under 48 px (85 before; the new Restart buttons in Setup add to it); the Daily card header is still 20 px tall, under the 24 px floor.
4. Reordering is drag only (decided 350 ms hold, 2026-12-15; the missing keyboard way is the point, not the hold).
5. The Map legend's Due and Started swatches look the same under deuteranopia, and the rooms don't use those colours anyway.
6. Keyboard focus is the browser's thin default ring; no `:focus-visible` rule in the CSS.
7. At 200 % text the header cuts the logo and the version runs under the gear.

## New in 0.55.0
1. Rough spot: restarting a mop's count from Rounds is press and hold only (500 ms on a `<span>` tag that can't take focus). Who: keyboard-only days, tremor. Not a barrier, because Setup > Standard tasks > Each mop's count has a real Restart button per mop and Restart all counts, both reachable by Tab. Smallest fix: none needed; maybe a word on the tag's first sight that it can be held, since nothing on screen says so (only the Setup help text does).
2. Rough spot: the tag shrinks a little while held, and there is a haptic tick, but no progress cue. With haptics off and a slow hand she can't tell how long is left. A confirm dialog follows, so nothing happens by mistake.

## Rough spots (unchanged)
- Undo lasts 5 seconds and holds the last action only (the new Restart uses the same toast).
- Ticking a task on Rounds gives no message.
- Three labels cut short at 320 px (Office hallway and 4 offices, All-purpose cleaner, Toilet bowl cleaner), one at 412 px (Microfiber cloths for windows).

## What already works for her
- The new hold asks before it acts ("Restart plain water count?"), and Undo puts it back.
- The Setup Restart buttons are real buttons with text, so a screen reader and the keyboard both get them.
- Overdue, Needed and early or late states are in words, not just colour. Reduced motion stops transitions and confetti. Toasts are in a polite live region. No unnamed controls. Opens offline; nothing by sound only; no flashing.

CONNIE CAN PLAY
