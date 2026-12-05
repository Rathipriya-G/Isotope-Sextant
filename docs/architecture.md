# Architecture

The game is split into small browser-native ES modules.

- `main.js` creates the canvas context, input, audio, renderer and game loop.
- `game.js` owns state transitions, level loading, objective checks and update order.
- `player.js` models movement, dash energy, containment and invulnerability.
- `sextant.js` tracks reticle bearing and calibration progress.
- `hazards.js` defines moving shoals and containment rings.
- `particles.js` manages dash traces and impact bursts.
- `collision.js` isolates hazard and safe-lane geometry.
- `renderer.js` draws the starfield, grid, entities, reticle, HUD and overlays.
- `levels/` contains data-only definitions for each stage.

## Frame lifecycle
A requestAnimationFrame loop caps delta time to avoid large simulation jumps. Each active frame updates hazards, player, sextant and particles, then resolves collisions, decay and ring objectives before rendering. The renderer is intentionally separate from the simulation.
