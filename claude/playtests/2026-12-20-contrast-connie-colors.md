Contrast Connie | Big Shiny Rounds 0.56.0 (color build, not committed) | Today, Rounds, Log, Supplies and Setup in light and dark, keyboard focus, deuteranopia and protanopia, after the move to the color bible | about 20 minutes

How it was run:
- `app-check.js cleaning`, plain and with `--vision deuteranopia` / `--vision protanopia`.
- `a11y-check.js cleaning --skip Add`, with the starter property (95 tasks due). It covers every bottom tab in light and dark, text against every gradient stop, and 25 Tab stops per tab with the focus mark measured.
- `contrast-check.js` on the CSS.
- Every close-up was looked at before this was written.

## Blockers
None.

## Barriers
1. **Dark steel buttons and tiles: white on `#6b7a8c`, 4.39:1**, just under 4.5. This covers Check Setup, Done, Due now, "95 tasks due", and the "Nothing checked off yet" line at 92%. Print report, faded to 40% while it is off, is lower still. The bible gives Shiny flat `#6b7a8c` in dark mode. One step darker would pass.
2. **Steel text in dark mode.**
   - Room headers such as "Main building", and their "+": 2.99:1, 14 px bold.
   - Section headings History, Supplies, Property, Standard tasks and 7 more: 3.39:1, 20 px semi-bold.
   - The date chip: 3.94:1.
3. **Focus.**
   - There is no `:focus-visible` rule. In dark mode the browser's near-black ring is 1.1 to 1.28:1 on 58 controls.
   - Setup's text fields only glow at 18% (1.23 to 1.3:1).
   - The on/off toggles reach 1.91:1 light and 2.34:1 dark.
4. **Small tags under contrast** (contrast-check):
   - `.tag.wh.lt`: 1.91:1
   - "low" tag: 2.89:1
   - "!" badge: 2.48:1
   - picked-bar ✕: 3.91:1 light, 2.77:1 dark
   - flag on: 2.23:1
   - done-today chip: 1.94:1
   - overdue chip: 2.93:1
   - dark steel tags and progress bars: about 3.0:1
   - the dark violet "moved" tag: 2.64:1
   - the light-mode Delete, `#e5484d` on white: 3.91:1

## Still there from 2026-12-20 (not re-run this time)
- Text under 12 px.
- 92 targets under 48 px. The Daily header is 20 px tall.
- Reordering is drag only (the hold was decided 2026-12-15).
- The Map legend's Due and Started swatches look alike under deuteranopia.
- Labels are cut short at 320 px, and "Microfiber cloths for windows" at 412 px.
- At 200% text, the header cuts the logo.

## What already works for her
- Light mode passes almost everywhere. The flat steel `#4f5d6e` carries white text at 6.7:1.
- Tasks are named, not colored. The color-blind views of Today read the same.

## Not checked
- a real phone
- Android's font size setting
- TalkBack
- focus after a redraw
- holds and timing
- the print report

CONNIE CAN PLAY
