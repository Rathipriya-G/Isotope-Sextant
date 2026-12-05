# Isotope Sextant

**An alignment-driven cosmic horror navigation game.** Chart a route through a decaying cyclotron array before the particle tide closes around you.

## Play online
[Launch Isotope Sextant](https://rathipriya-g.github.io/Isotope-Sextant/)

## Before you start
The game begins with a briefing screen. Read the objective and controls, then press **Enter** or tap **START / CONTINUE**.

### Objective
1. Aim the sextant reticle at the gold marker on the ring.
2. Hold **E** (or **HOLD TO ALIGN** on a phone) until the sextant locks.
3. Move into the gold-marked side of that ring to record the alignment.
4. Avoid moving shoals and keep the gold containment bar above zero.

### Levels
- **Level 1 — The Quiet Array:** one containment ring and two moving shoals. Complete the first ring to unlock Level 2.
- **Level 2 — The Split Horizon:** two rings that must be completed in sequence, with four moving shoals. Complete both rings to win.

## Controls

| Action | Laptop / desktop | Phone / tablet |
|---|---|---|
| Move | WASD or arrow keys | On-screen direction pad |
| Aim | Move the mouse | Tap the playfield |
| Align | Hold E | Hold **HOLD TO ALIGN** |
| Dash | Hold Shift while moving | Hold **HOLD TO DASH** while moving |
| Pause / resume | Esc | **PAUSE / RESUME** |
| Start / continue | Enter | **START / CONTINUE** |
| Restart after win/loss | R | **START / CONTINUE** |

On a phone, use the direction pad to move and tap different places in the playfield to aim. The touch controls appear below the game on touch-screen devices.

## Energy and hazards
- The cyan dash cell recharges when you are not dashing.
- The gold containment cell drains over time and when hazards hit you.
- Shoals and fresh dash trails are dangerous. Keep moving and avoid contact.
- If containment reaches zero, the run ends. Restart to try again.

## Run locally
This project uses JavaScript ES modules, so serve it over HTTP instead of opening the HTML file directly.

- VS Code: use Live Server and open index.html.
- Python: run python -m http.server 8000 in the project folder, then visit http://localhost:8000.

## Tech
Vanilla JavaScript ES modules, HTML5 Canvas, and CSS. No build step or external runtime dependencies are required.

See gameplay notes (docs/gameplay.md), architecture (docs/architecture.md), and playtest checklist (docs/testing.md).
