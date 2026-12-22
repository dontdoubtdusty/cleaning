# Big Shiny Rounds

Cleaning rounds that run in your browser. It's part of the Big apps, alongside [Big Minty Finances](https://github.com/dontdoubtdusty/budget), [Big Saucy Recipes](https://github.com/dontdoubtdusty/cooking), [Big Skinny Health](https://github.com/dontdoubtdusty/diet), [Big Nudgy Reminders](https://github.com/dontdoubtdusty/reminders), [Big Healthy Habits](https://github.com/dontdoubtdusty/habits) and [Big Tidy Home](https://github.com/dontdoubtdusty/backroom-cleanup). Unlike the others, it is not part of [Big Juicy Suite](https://github.com/dontdoubtdusty/suite). It's one file (`index.html`) with no build step and no server.

## Features

- More than one property: tap the property name at the top to switch or add one. Each has its own floors, areas, tasks, supplies and history.
- Your building set up as floors and areas, in the order you walk them. Tap **Edit area** on any area's checklist in Rounds to change it right there, and the back button takes you straight back to where you were.
- A map of each floor (Rounds > Map): every room is drawn where it sits in real life, colored by what's left to do. Rooms with an overdue weekly or monthly task get orange stripes (closer and redder past a week) and a badge with the days late. Tap one for its checklist. Lay it out under Setup > Edit map on a pegboard 12 pegs across: drag rooms onto the pegs (drop one on another to swap them), drag a corner peg to resize, make L-shaped rooms, and add labels like Entrance or Closet.
- Sub areas: split an area into parts with their own checklists, like a hallway and each of four offices (Setup > the area > Sub areas). Each sub area gets the standard tasks and its own extras, and a new one starts with a copy of the last one's tasks. On Rounds they show together under the area, each with its own heading and "All done" button; on the map the area stays one room.
- General tasks for things that aren't tied to a room, done once for the whole property (cleaning your tools, a litter walk): Setup > General. They have the same frequencies and times of day as any task, get no standard tasks, and never show on the map. On Today they're listed with "General" where the floor and area go, and they join a focus floor's card; on Rounds they're the first card. The summary lists them under General.
- One standard task set (sweep, mop, dust, windows and door glass) that every area gets, with per-area extras and the option to turn a standard task off in a specific area. How often each standard task is done is set per area (Setup > the area), so the lobby can be mopped daily while a study lounge is mopped weekly. New areas start with them all daily.
- As-needed tasks (a spill, a burned-out bulb) are there to tick whenever they come up: last in each area's checklist on Rounds, and in the As needed card on Today. Tap **Flag** on one and it becomes due now: it counts in Still due, turns orange ("Needed") and goes to the top of the As needed card, and it stays due (even past today) until you check it off. Tap **Needed** to clear the flag. Once you do one, it counts in Done today and the area's tally.
- Each task has a frequency: daily, weekly, monthly or as needed. Rounds only shows what's due, and the card at the top of Today and Rounds counts what's still due and what you've done today.
- Each task can also have a time of day: anytime, early (like mopping) or later (like vacuuming). It's set per area next to how often, the same way. Early tasks come first in each area's checklist and later ones last, with a small tag. The lists on Today follow the same order within each area (Early, Anytime, Later) and carry the same tag. After the time early tasks should be done by (Settings, 12pm to start), any early task still due gets an orange tag. It never hides a task or changes what's due.
- Long-press any task on Rounds to remove tasks without opening the area: tap more tasks (in any area) to add them, then **Remove**. A standard task is switched off in that area and an extra task is deleted; history keeps their names, and **Undo** puts them all back.
- **Search** at the top of Rounds: type part of a task or area name to find it in every area, and tick it off right there
- When you set where a supply is kept, the places you've already typed for other supplies are offered as suggestions, so a closet is spelled the same way every time. You can still type a new place.
- Mark a running-low supply as **Requested** once you've asked for more, from the Running low card or inside the supply. It shows the date, sorts below the ones still to ask for, and clears itself when you count the supply up with +.
- The same works on Supplies: long-press a supply, tap any others, then **Remove** to delete them all at once, with **Undo**.
- Plain water mop: turn it on under **Setup > Standard tasks** and set how often (every 4 mops to start). Any task with "mop" in its name counts (except Dust Mop, which is dry), and each area counts its own mops. That time, the mop task shows a Plain water tag on Rounds, and the history, summary and printed report say "Mop (plain water)". Under the setting, every mop is listed with where its count stands. Tap **Restart** next to one to start its count over (say two bathrooms are out of step), or **Restart all counts** to line them all up. On Rounds, pressing and holding a Plain water tag (or Enter on it with a keyboard) does the same for that mop.
- Completed tasks are hidden in the Rounds checklists to start. One **Show completed tasks** button under the Rounds tabs shows or hides them in every list at once, and they are hidden again the next time you open the app.
- Every task you check off is stamped with the date and time
- Did a weekly or monthly task early, or again (mopped on Thursday when it was last done Monday)? Weekly and monthly tasks you've already done stay on Rounds, checked off with the date, in any area that still has something to do (**All tasks** and the map show every area). Tap the date next to the task, pick today or an earlier day and tap **Mark done**. The next due date counts from then. **Undo** removes just that entry.
- Finished a weekly or monthly task late (you missed Thursday's mop and did it Friday)? Tick it and Big Shiny asks whether to keep the usual day (next due Thursday again) or count from today. The history still shows the day you really did it. If it's more than a week late, the usual day is the next one after today (a mop due Nov 19 and done Nov 27 offers Thursday, Dec 3). **Done** for a whole area counts from today without asking.
- One-time tasks for anything you're asked to do once that isn't part of an area ("move boxes out of the lobby"). Add them on Today; they also show on Rounds until they're done. Checking one off stamps it with the time, adds it to History and the printed report, and you can add a note to it like any other task. Tap the calendar icon to give one an optional due day and time: dated ones sort to the top, and overdue ones turn red.
- Tours and move-ins: when someone is being shown a unit or moving in, add it on Today under **Tours & move-ins**, choosing Tour or Move-in, with the area, day, time and an optional label like "Unit 312". The area gets a badge with the time on its Rounds checklist and on the floor map (a clock for tours, a box in a different color for move-ins), so you know to steer clear or have it ready. Both can be edited or deleted, and drop off once their day has passed.
- End of the day: tap **Clock out** at the bottom of Today when you're done working, or **Day off** when you're not working today. The card at the top of Today and Rounds then says you're done instead of counting what's due, and the Shiny card in Big Juicy Suite goes quiet too. It clears itself the next morning, and **Clock back in** (or Undo) takes it back. Anything you didn't get to stays due for tomorrow.
- Wet floor signs: tap **Wet floor sign** on an area's checklist in Rounds when you put one out. The area gets a sign badge on Rounds and on the floor map, and Today lists every sign still out with when it went out, so you remember to pick them up. Tap **Picked up** (or **Picked up sign** on the checklist) to clear it, with Undo.
- **Mark clean** on any area's checklist: done with an area but didn't need to do everything (no trash to take out)? Check what you did, then tap Mark clean. Only the checked tasks go in the history as done, with one "Area marked clean" entry. The Log tab lists what was skipped under it; the printed report and shared summary show just "Area marked clean", and the rest stop being due until tomorrow (weekly and monthly ones come back tomorrow, since they weren't done). Undo from the toast, or delete the entry in the Log.
- An optional note on any area (where the key is, which closet has the mop sink), shown at the top of that area's checklist on Rounds. Add it from the area's checklist or under Setup.
- Notes on any completed task ("out of soap", "light out by the door")
- Overdue weekly and monthly tasks show on Today. The Overdue card shows the first eight, with a **Show all** button for the rest. The tasks due now are listed on Today as cards: **Daily**, **Weekly**, **Monthly** and **As needed**, each with a count (Daily starts open, and the rest remember whether you opened them). Every task due right now is in one, with the floor and area under it, and overdue weekly and monthly ones come first. As-needed tasks are always listed so you can tick one whenever it comes up. Tap the **Still due** tile to hide or show the cards. Pick a **Focus floor today** above them and a new card appears on top with just that floor's tasks (Daily, then Weekly, then Monthly); the cards below keep the other floors. Tap another floor to swap, or the same one again to clear it. Once a floor is picked, its sections (areas) show too: pick a **Focus section** and it gets its own card above the floor's (each focus card lists Daily, Weekly, Monthly, then As needed), so even a building with one floor can use it. It only lasts for that day. A floor or section with nothing left due (all done or marked clean) turns green with a check, and so does a focus card once it's empty.
- Back after a week or more with a pile of overdue tasks? A **Welcome back** card offers **Start from today**: they stay due but stop counting as overdue
- History of everything you've done, with a **Print report** button that gives a clean page for a supervisor (or Save as PDF from the print screen)
- **Download as a spreadsheet (CSV)** on Log: the history in the range you picked, one row per task checked off
- Share a plain-text summary of what got done (grouped by floor and area, with notes) by text or email: **Share today's summary** on Today, or **Share** on the Log tab for any date range. Where sharing isn't available it's copied instead.
- Supplies with counts, units, where they're kept, and a "running low" warning level
- History is kept for 3, 6 or 12 months (Settings), so storage never fills up
- Light, dark, automatic and Day/Night themes, haptics, backups, and optional sync across devices, all shared with the other Big apps

## Using it

Create a new repo (for example `rounds`), upload these files, then turn on GitHub Pages (**Settings → Pages → Deploy from a branch → `main` / root**) and open the link it gives you.

### Install it as an app

- **iPhone or iPad (Safari):** tap Share, then **Add to Home Screen**.
- **Android (Chrome):** tap the menu, then **Install app** (or **Add to Home screen**).

### Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app |
| `sync.js` | Optional sync across devices (shared by all the Big apps) |
| `guard.js` | Asks the browser to keep the saved data, and keeps a short log of problems shown in Settings (shared by the Big apps) |
| `feedback.js` | Haptic ticks and button press feedback (shared by all the Big apps) |
| `manifest.webmanifest` | The app's name, colors and icons, used when it's installed |
| `sw.js` | Saves a copy of the app so it opens offline |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | The app icon at each size browsers and phones ask for |
