# Changelog

## 0.60.1 (2026-12-23)
- The app's fonts now come with it instead of from Google, so it looks the same with no connection.

## 0.60.0 (2026-12-23)
- New icon: a steel slice with a white sparkle.

## 0.59.1 (2026-12-22)
- If the app is open twice (the installed app and a browser tab, or inside Big Juicy Suite), a change made in one no longer gets wiped out when the other saves: each picks up the other's changes.
- A backup file that turns out to be broken no longer replaces your data: the restore stops with a message and everything stays as it was.

## 0.59.0 (2026-12-21)
- Opens faster on a weak signal: if the internet hasn't answered within 1.5 seconds, the app opens from the copy saved on your phone (it used to wait as long as the signal took). A newer version still shows up the next time it loads.
- Opens to your last screen at once: the app shows how its start screen looked last time while it loads, then the real one replaces it. On a weak signal Big Minty's screen filled in at 1.6 seconds instead of 3.1.
- **Search tasks** on Rounds: type part of a task or area name to find it in every area, and check it off right there.
- **Download as a spreadsheet (CSV)** on Log: the history in the range you picked, one row per check-off, with floor, area, task and notes.
- **Welcome back** after a week or more away with weekly or monthly tasks overdue: "Start from today" turns the pile into tasks that are simply due, not overdue.

## 0.58.1 (2026-12-21)
- All tasks scrolls more smoothly: area cards that are off screen are skipped until you scroll to them (the slowest redraws dropped from about 50 to 67 ms to 40 to 48 ms on a slowed-down test phone). Printing still shows every card.

## 0.58.0 (2026-12-21)
- Mark a supply as **Requested** once you've put in a request for it: from the Running low card on Today or Supplies, or inside the supply. It shows the date you requested it, and requested supplies sort below the ones still to ask for. Counting it up with + clears the mark (the order came in), with Undo.
- On the map, a room with a weekly or monthly task past due gets orange stripes, closer and redder once it's a week or more late, plus a "+3d" badge with the days.

## 0.57.0 (2026-12-21)
- Ticking a task on Rounds now says so ("Mop done") with an **Undo**. Undo stays 10 seconds instead of 5, and waits while your finger or keyboard is on it.
- Buttons, boxes and section headers are at least 48 px, easier to hit with a thumb. A task's whole row ticks it, not only its name. The Daily header was 20 px tall.
- Room names and counts on the map, tags, the bottom bar and the version are 12 px now, up from 9 to 11.
- Small labels read more clearly: the time-of-day, skipped, low, late and moved tags, the "!" badge, the flag, the done-today and overdue chips, the Remove button and the Delete links.
- The map legend's Started swatch is half filled, so it differs from Due by shape, not only by shade.
- Long names (rooms, supplies like "Microfiber cloths for windows") wrap to a second line instead of being cut off.
- With a keyboard: rows in Setup move with the up and down arrow keys on their drag handle, and Enter on a Plain water tag asks to restart that mop's count. The tag fills up while you hold it, so you can see the hold working.

## 0.56.1 (2026-12-21)
- Colors follow the new color bible rules: dark mode's steel fills are steel Ink #4f5d6e like light mode, so white text passes (was #6b7a8c, 4.39:1).
- Steel text in dark mode uses Soft steel #a3b1c2 (room headers were 2.99:1, card headings 3.39:1, the date chip 3.94:1).
- One shared two-tone focus ring replaces the browser default and the field glows, so it shows on every background.

## 0.56.0 (2026-12-20)
- Big Shiny is stainless steel now: steel gray and flat, with no shine or gradients on buttons. The logo and home screen icon are a steel-gray outline, the look for work apps, so it stands apart from the home apps.
- The floor plan is steel, and rooms use the shared Big apps colors. Done rooms and checks are graphite, the same in every Big app.

## 0.55.0 (2026-12-18)
- Setup > Standard tasks lists every mop with where its plain water count stands. Restart one, or all of them at once, to put them back in step.
- Press and hold a Plain water tag on Rounds to start that mop's count over: the tag goes away and the next plain water mop is a full round of mops away. Undo puts it back.

## 0.54.0 (2026-12-15)
- To move a row on a phone, press and hold its dots for a moment before dragging. Scrolling past the dots no longer moves things by accident.

## 0.53.0 (2026-12-13)
- When two devices change your data before they sync, the newer change still wins, but the other one is no longer lost: it is kept on the device as a spare copy you can put back from Settings (Restore it). Restoring keeps what it replaced, so it can be undone.
- A phone whose clock runs slow no longer loses its newest changes to another device.

## 0.52.1 (2026-12-12)
- If the app’s saved data is ever damaged, the app still opens (keeping a copy of the damaged data) instead of showing a blank screen.

## 0.52.0 (2026-12-12)
- Everything fits on narrow phones, with nothing running off the right edge.
- Settings shows whether your phone is keeping the app’s saved data, and lists recent problems.

## 0.51.0 (2026-12-09)
- Today lists each area's early tasks first, then anytime, then later ones, with the same small tag as Rounds.

## Earlier versions
- Daily, weekly and monthly cleaning rounds by floor and area, a log, supplies with low-stock warnings, setup and syncing between devices.
