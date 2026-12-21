Jimmy Reddit | Big Shiny Rounds 0.54.0 | README, CHANGELOG, every screen in light and dark, all toast and helper text in index.html, the icon | about 20 minutes

How it was run: `node claude/tools/wording-check.js cleaning` first (WORDING WARN, 4 stacked lists of three, no tic words), then the README, then the app as a new user in a 412 px phone browser, then every toast and helper line pulled from `index.html`.

## The review he would post
"Installed a 'cleaning rounds' app. First thing it says: 'Your building is loaded from your notes. The extra tasks ... are starting guesses, so check them in Setup.' What notes, buddy? I have no notes. You can literally hear the chatbot reporting back to whoever prompted it. Then it hands me 95 tasks for somebody else's four-floor building, and Erase all data gives me the same building again. Blue gradient hero card, glowing pill buttons, every card with the same rounded top stripe. To be fair the buttons say normal things. Downvoted."

## Tells, worst first
1. The welcome card talks to its maker, not the user. Where: Today, first open (`index.html` line 679). "Loaded from your notes" and "starting guesses" read like an assistant's hand-off message to the person who gave it the notes; a stranger has no notes. Why it reads as AI: it is the exact voice of "here's what I generated, please review". Smallest change: write it for whoever opens the app ("This is an example building. Change it in Setup, or start empty.") or show it only on the owner's device.
2. The look is the stock AI app look. Where: Today and Rounds, both themes (screens in the app-check shots). Blue-to-light-blue gradient hero tile with a soft circle in the corner, gradient two-tone wordmark, glowing gradient pill buttons ("Check Setup", "Due now"), every card the same radius with the same colored top stripe. Why: it matches what generators produce when asked for "a friendly modern app". Smallest change: one handmade touch that is clearly this app's: drop the hero glow, give the cards a flat edge, or use the floor map style (pegboard, mono labels) somewhere on Today. Note: the look is shared by all Big apps, so this is a family question, not a Shiny one.
3. README reads like a feature dump. Where: `README.md` Features, 30 bullets, several over 100 words (the Overdue bullet is a wall), most opening the same way ("X: ...", "Tap **Y** ..."); wording-check flags 4 stacked lists of three (README lines 12, 31, 36; CHANGELOG line 21). "Using it" tells a user to create a repo and upload files. Smallest change: lead with three lines on what it is for and a screenshot; move setup-a-repo steps out; split the longest bullets.
4. The icon is a citrus slice. Where: `icon-512.png`. Not an AI tell, but a cleaning app shaped like a lemon only makes sense inside the Big Juicy family; on its own it looks picked at random. Smallest change: none needed if it ships only with the Suite.

## What he could not fault
- Toasts and buttons are short and specific: "Picked up the sign", "Started your day again", "There's no room for that shape here", "Done for today. Nice!".
- Empty states sound like a person: "Nothing extra right now. Add anything you're asked to do that isn't part of an area."
- No em dashes, none of the tic words, no placeholder seams, names stay the same across screens (Rounds, Mark clean, Wet floor sign).
- The floor map's pegboard look is unusual and reads as hand-made.

JIMMY DOWNVOTE
