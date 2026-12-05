# Playtest checklist

Serve the repository over HTTP (for example, `python -m http.server 8000`) and open it in a current browser. Test laptop and phone layouts separately. Do not mark an item complete until it has been observed in a live playthrough.

## Startup and briefing

- [ ] The title/briefing screen appears before gameplay.
- [ ] If a JavaScript file fails to load, a readable startup error appears instead of a silent blank canvas.
- [ ] Enter and the on-screen START / CONTINUE button start the game.
- [ ] The briefing explains aiming, holding align, reaching the gold ring lane, hazards, and both levels.

## Desktop controls

- [ ] WASD and arrow keys move the pilot.
- [ ] Mouse movement aims the reticle.
- [ ] Holding E when the reticle is steady charges the sextant lock.
- [ ] Shift while moving dashes and consumes the cyan cell.
- [ ] Escape pauses and resumes.
- [ ] R restarts after a win or loss.
- [ ] Releasing focus from the browser does not leave movement or action keys stuck.

## Level 1 — The Quiet Array

- [ ] One ring and two moving shoals appear.
- [ ] The sextant locks only while the reticle is aimed steadily.
- [ ] The pilot must reach the ring perimeter and enter the gold-marked angular lane.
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

## Verification note

Source changes and syntax checks are not a substitute for a full browser playthrough. Record browser/device, date, and unexpected behavior during testing. This branch is intentionally not deployed.
