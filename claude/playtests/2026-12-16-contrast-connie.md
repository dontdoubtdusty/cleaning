Contrast Connie | Big Shiny Rounds 0.54.0 | app-check in dark and light themes, Map and Today under deuteranopia and protanopia, keyboard-only pass of Today, a 206 px viewport for 200 % zoom | about 25 minutes

How it was run: `app-check.js cleaning` (dark, the default) and `app-check.js cleaning --with <light-theme save>`; Edge's vision deficiency emulation on the Map; Tab key through the first screen with the focus style read after each press; a 206 by 457 viewport as a 412 px phone at 200 % text. Not checked: Android's own font-size setting on a real phone (px sizes; headless cannot apply it), a screen reader.

## Blockers
None. Everything she needs for a round can be done by touch and by keyboard, and nothing depends on sound or on color alone.

## Barriers
1. Light theme text below contrast. Where: Today, the two tiles: "Done today" 4.1:1, "Still due" 4.1:1, "Hide list" 3.2:1 (app-check with the light theme). Who: low vision, bright sunlight. Fix: darken the tile label color and the link color in the light theme.
2. Small text on the Map and tags. Where: Rounds > Map room counts 9 px and room names 10 px (`index.html` lines 237, 249 and the `.rl` rule), the Early / Later / Needed / Plain water tags 10 px, the bottom-bar labels 11 px, the version 10 px. app-check only sees the tabs' first view, so the Map's 9 px text is not in its list. Who: big-text users, anyone holding a phone at arm's length. Fix: 12 px minimum; let a room show only its count when the name does not fit.
3. Touch targets. Where: everywhere; app-check counts 85 controls under 48 px (Settings gear 40x40, property chip 160x36, Dismiss 34x39, floor chips 84x42) and one under 24: the Daily card header (354x20). The Done buttons on Today sit about 43 px apart. Who: shaky hands, gloves (a cleaner's whole day). Fix: 48 px rows on Today and Rounds; a taller Daily header.
4. Reordering is drag only. Where: Setup floors, areas, standard tasks (the dots need a 350 ms hold since 0.54.0). No keyboard way and no up/down buttons. Who: keyboard-only days, tremor. Fix: Move up / Move down in the item's menu, or arrow keys on a focused handle.
5. The Map legend cannot be read with red-green colorblindness, and is wrong for everyone. Where: Rounds > Map (line 854). Under deuteranopia the "Due" and "Started" swatches look the same blue-gray; and the rooms do not use the legend colors anyway (each room has its own color). The room counts (0/4) and the check mark carry the real meaning, so she can still use it. Fix: drop the swatches or make them match the rule (outline / half / solid).
6. Keyboard focus is hard to see. Where: Today, Tab through the Done buttons: the browser's default thin dark ring on a blue button on a dark card. Who: keyboard users. Fix: a 2 px light outline with an offset (`:focus-visible`).
7. At 200 % text the page stops shrinking at about 249 px. Where: a 206 px viewport: the header's logo is cut at the left and the version runs under the gear; the rest fits. Fix: let the header wrap or hide the version under 260 px.

## Rough spots
- Undo lasts 5 seconds and holds only the last action (`toast()` line 451). Slow readers and screen reader users may miss it. Not a blocker: History and Show completed tasks let her put things back.
- Ticking a task on Rounds gives no message at all, only the row vanishing (Lost Larry and Chaos Chick hit the same).
- Three labels are cut short at 320 px (Office hallway and 4 offices, All-purpose cleaner, Toilet bowl cleaner) and one at 412 px (Microfiber cloths for windows). Known leftover from the 2026-11-29 checkup.

## What already works for her
- Overdue, Needed and early-late states carry words ("overdue", "Needed", "Overdue" on one-time tasks), not just red or orange.
- Reduced motion is honored: transitions and the confetti both stop with the system setting.
- Toasts are in a polite live region (`role="status"`), so a screen reader hears them.
- Every control has a name (app-check found no unnamed controls); dark theme has no contrast failures on the first screen.
- Opens offline, nothing is sound-only, no timers she has to beat, no flashing.
- Fits 280 px and landscape without sideways scrolling.

CONNIE CAN PLAY
