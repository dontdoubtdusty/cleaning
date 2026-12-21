Lost Larry | Big Shiny Rounds 0.54.0 | fresh install, every tab, Settings, ticking tasks, Mark clean, Map, Supplies | about 20 minutes

How it was run: headless Edge as a 412 by 915 phone with touch, empty storage, real taps over the DevTools protocol, a screenshot after each step. Larry never read the README. Times are estimates from the run, not a stopwatch.

## Timeline
1. 0:00 Opens the app. Sees "Welcome to Big Shiny: Your building is loaded from your notes" and 95 tasks due across Floors 1 to 4. Thinks: "What notes? I never gave it anything. Is this somebody else's building?" Confused about 2 minutes (see confusion 1).
2. 0:30 Taps Done next to Sweep on Today. Expected it to tick. Right: the row went, Done today went to 1.
3. 1:00 Taps Floor 2 under Focus floor today. Expected a filter. Right: a Floor 2 card and section chips appeared on top.
4. 2:00 Rounds tab. Sees "Mark clean" and "Mark all done" next to each other. Guesses they do the same thing. Wrong (confusion 3), about 1 minute.
5. 3:00 Taps Mark clean on Trash room with nothing ticked. Toast "Trash room marked clean, skipped 4", the room says Done in green, and Floor 1 went from 0/13 to 1/9. Unsure whether the room counts as cleaned.
6. 4:00 Ticks Sweep in 101-108 hall. The row disappears at once, no message, and Mop slides up under his thumb. Thinks the tap missed; taps again and ticks Mop too (confusion 2), about 1 minute.
7. 5:00 Map. Legend says blue is Due, teal is Started, green is Done. The finished Trash room is light blue, the started hall is teal-green, the untouched hall is gray. Gives up reading the colors and reads the 1/4 counts instead (confusion 4), about 1 minute.
8. 6:00 Log. Expected a list of what he did. Right, with the skipped tasks under "Area marked clean".
9. 7:00 Supplies. Taps + on Gloves twice: count 2. Right. Taps the name: a form opens (Name, Where it's kept, Count, Unit "bottles", Warn at, Delete). Looks for Save or Close, finds none; guesses tapping the name again closes it.
10. 9:00 Setup. Wants to make the building his own: four floors of halls he doesn't have. Finds no "start empty". Settings > Advanced > Erase all data gives the same four floors back (confusion 1 again). Deleting a floor says "Move or delete the areas on Floor 1 first", so it is 22 areas one by one. This is where he would quit.
11. 12:00 Settings. "Auto" and "Day/Night" both sound like "changes by itself"; no hint which is which.
12. 15:00 Today, bottom: Clock out and Day off are clear from the text under them. Right.

## Confusions, worst first
1. A new install gets someone else's building, and there is no way to start empty. Where: Today welcome card (`index.html` line 679, `seed()` line 345); Settings > Advanced > Erase all data (line 1091) re-seeds the same building. What he thought: the app copied a stranger's data or is a demo he must clear. What was true: the seed is the owner's own building. Lasted over 2 minutes and made him want to quit. Smallest fix: on a first open, ask "Start with an empty building or the example?"; make Erase all data start empty; word the welcome for any reader.
2. Ticking a task on Rounds hides it at once with no message or Undo, and the next task moves under the finger. Where: Rounds > Due now, any checklist (`tick()` line 895 shows a toast only when the whole area is done). He tapped again and ticked a second task by mistake. Smallest fix: a short "Done: Sweep, Undo" toast like the other actions, or keep the row a moment before hiding it.
3. "Mark clean" and "Mark all done" side by side with no hint of the difference. Where: every area card on Rounds (line 737). He guessed they were the same. Mark clean with nothing ticked marks the room Done in green and drops its tasks from the floor's total (13 to 9). Smallest fix: one line under the buttons ("Mark clean: only what you ticked counts, the rest waits for tomorrow"), or rename to "Skip the rest".
4. The Map legend does not match the rooms. Where: Rounds > Map (lines 228, 854). The legend shows three fixed colors; the sentence under it says each room has its own color and gets more solid as it fills. A finished room was light blue, not green. Smallest fix: drop the three swatches, or show solid/half/outline swatches that match the sentence.
5. Settings: "Auto" and "Day/Night" are not explained (line 880). Smallest fix: a line under the buttons ("Auto follows your phone; Day/Night goes dark at sunset").
6. Supplies: an opened item has no Close or Save, and the Unit hint says "bottles" for gloves (line 783). Smallest fix: a Close button; a neutral hint such as "box, bottle".

## Guesses that were right
- The bottom tabs, the gear for Settings, the Done buttons on Today, and the counts going down after each tick.
- Focus floor today (a filter for one floor), Clock out and Day off (the text under them says what they do).
- Supplies + and -, and the Log listing what was done with skipped tasks shown.
- The Undo on the "marked clean" toast.

LARRY GOT LOST
