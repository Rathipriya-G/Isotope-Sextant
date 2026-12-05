# Playtest checklist

Use a desktop browser and serve the repository over HTTP (for example, `python -m http.server 8000`).

## Start and controls
- [ ] Open the game and confirm the title screen appears.
- [ ] Press Enter and confirm the game starts.
- [ ] Move with WASD and arrow keys.
- [ ] Aim with the mouse and hold E to calibrate when the reticle is steady.
- [ ] Hold Shift while moving to dash; confirm the dash cell is consumed and recharges.
- [ ] Press Escape to pause and resume.

## Level 1 — The Quiet Array
- [ ] Confirm one containment ring and two moving shoals appear.
- [ ] Align the sextant and enter the ring safe lane.
- [ ] Confirm the ring lock counter reaches 1/1.
- [ ] Confirm the intermission screen offers the second level.

## Level 2 — The Split Horizon
- [ ] Press Enter at intermission.
- [ ] Confirm two containment rings and four moving shoals appear.
- [ ] Complete both ring alignments.
- [ ] Confirm the win screen appears after 2/2 ring locks.

## Failure and restart
- [ ] Contact a shoal and confirm containment energy decreases.
- [ ] Allow containment energy to reach zero and confirm the loss screen.
- [ ] Press R and confirm a fresh Level 1 run begins.

## Notes
The project is a canvas game with no automated browser test suite. Record browser, date, and any unexpected behavior when running this checklist. A checklist item should be marked complete only after observing it in a live playthrough.
