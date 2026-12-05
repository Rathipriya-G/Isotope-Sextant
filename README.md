# Isotope Sextant

**An alignment-driven cosmic horror navigation game.** Chart a route through a decaying cyclotron array before the particle tide closes around you.

## Play
Open [the game](./index.html) through a static web server. Because the project uses JavaScript ES modules, do not launch it with a restrictive `file://` URL.

- VS Code: install/use Live Server, then open `index.html`.
- Python: run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`.

## Controls
| Input | Action |
|---|---|
| WASD / Arrow keys | Move the pilot |
| Mouse | Aim the sextant reticle |
| Hold E | Calibrate the horizon mirror while aligned |
| Shift | High-speed dash (uses the dash cell) |
| Esc | Pause / resume |
| Enter | Start / continue |
| R | Restart after a run |

## Levels
1. **The Quiet Array** — learn to align the mirror and enter the safe lane while two shoals drift through the calibration chamber.
2. **The Split Horizon** — align two containment rings while navigating four moving shoals and managing a faster containment drain.

## Systems
- Dual independent energy cells: dash energy regenerates while containment energy is lost to hazards and decay.
- Sextant lock requires a steady reticle and a held calibration input.
- Moving shoals cause containment damage; decaying particle traces obstruct navigation.
- Win, loss, pause, intermission, and instant restart states.
- Synthesized sound cues are generated locally with the Web Audio API; audio starts after player interaction.

## Tech
Vanilla JavaScript ES modules, HTML5 Canvas, CSS, no build step and no external runtime dependencies.

## Development
Serve the repository root over HTTP. The canvas is rendered at 960×600 and scales responsively. See [gameplay notes](docs/gameplay.md), [architecture](docs/architecture.md), and [test checklist](docs/testing.md).

## Credits
Created as the G0743 game prototype. All game logic and visuals are original project code.
