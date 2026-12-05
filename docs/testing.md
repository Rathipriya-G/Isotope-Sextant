# Playtest checklist

Serve the repository over HTTP (for example, python -m http.server 8000) and open it in a current browser. Test laptop and phone layouts separately. Do not mark an item complete until it has been observed in a live playthrough.

## Start briefing
- [ ] Title/briefing screen appears before gameplay.
- [ ] Instructions describe aiming, holding align, entering the gold-marked ring side, hazards, and both levels.
- [ ] Enter and the on-screen START / CONTINUE button start the game.

## Desktop controls
- [ ] WASD and arrow keys move the pilot.
- [ ] Mouse movement aims the reticle.
- [ ] Holding E when the reticle is steady charges the sextant lock.
- [ ] Shift while moving dashes and consumes the cyan cell.
- [ ] Escape pauses and resumes without flickering.
- [ ] R restarts after a win or loss.

## Level 1 — The Quiet Array
- [ ] One ring and two moving shoals appear.
- [ ] Align the sextant, then enter the gold-marked side of the ring.
- [ ] HUD reaches 1/1 and the Level 2 briefing appears.

## Level 2 — The Split Horizon
- [ ] Continue from the intermission using Enter or START / CONTINUE.
- [ ] Two rings and four moving shoals appear.
- [ ] The first ring must be completed before the second ring counts.
- [ ] Complete both rings and confirm the win screen appears.

## Phone / touch controls
- [ ] Touch controls appear below the canvas on a touch-screen device.
- [ ] Direction pad moves the pilot in all four directions.
- [ ] Tapping the playfield moves the aiming reticle to that location.
- [ ] Holding HOLD TO ALIGN charges the sextant.
- [ ] Holding HOLD TO DASH while moving triggers a dash.
- [ ] PAUSE / RESUME and START / CONTINUE work.
- [ ] The page does not scroll when dragging on the game canvas or controls.

## Failure and restart
- [ ] Shoal contact reduces containment energy.
- [ ] Containment reaching zero shows the loss screen.
- [ ] R or START / CONTINUE starts a fresh Level 1 run.

## Notes
The repository has no automated browser test suite. Record browser/device, date, and unexpected behavior during playtesting. Source-level checks are not a substitute for testing the full game in a browser.
