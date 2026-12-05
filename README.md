# Isotope Sextant

**An alignment-driven cosmic navigation game.** Chart a route through a decaying cyclotron array before the particle tide closes around you.

## Project status

This version is being prepared on the `feature/two-level-game-final` branch. It is **not deployed by this change**. Wait for explicit approval before publishing it.

## Before you start

The game opens with a briefing screen. Read the instructions, then press **Enter** or tap **START / CONTINUE**.

## Objective

1. Aim the sextant reticle toward the gold marker on the ring.
2. Hold **E** (or **HOLD TO ALIGN** on a phone) until the sextant locks.
3. Move to the ring perimeter and enter the gold-marked lane to record the alignment.
4. Avoid moving shoals and keep the gold containment bar above zero.

## Levels

- **Level 1 — The Quiet Array:** one containment ring and two moving shoals. Complete the ring to unlock Level 2.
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

On a phone, use the direction pad to move and tap different places in the playfield to aim. Touch controls appear below the game on touch-screen devices.

## Energy and hazards

- The cyan dash cell recharges when you are not dashing.
- The gold containment cell drains over time and when hazards hit you.
- Shoals and fresh dash trails are dangerous. Keep moving and avoid contact.
- If containment reaches zero, the run ends. Restart to try again.

## Run locally

Serve the repository over HTTP instead of opening the HTML file directly.

- VS Code: use Live Server and open `index.html`.
- Python: run `python -m http.server 8000` in the project folder, then visit `http://localhost:8000`.

The project uses vanilla JavaScript ES modules, HTML5 Canvas, and CSS. No build step or external runtime dependencies are required.
