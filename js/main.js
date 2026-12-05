import { Input } from './input.js';
import { AudioFX } from './audio.js';
import { Renderer } from './renderer.js';
import { Game } from './game.js';

const canvas = document.querySelector('#game');
const status = document.querySelector('#game-status');

function reportError(error) {
  const message = error instanceof Error ? error.message : String(error);
  if (status) {
    status.hidden = false;
    status.textContent = 'GAME STOPPED\n' + message + '\nReload the page after checking the game files.';
  }
  console.error('Isotope Sextant:', error);
}

try {
  if (!canvas) throw new Error('The game canvas was not found in index.html.');
  const context = canvas.getContext('2d');
  if (!context) throw new Error('This browser could not create a 2D canvas context.');

  const input = new Input(canvas);
  const audio = new AudioFX();
  const renderer = new Renderer(context);
  const game = new Game(input, renderer, audio);

  let previousFrame = performance.now();
  function frame(now) {
    try {
      const delta = Math.min((now - previousFrame) / 1000, 0.033);
      previousFrame = now;
      game.update(delta);
      game.render();
      input.endFrame();
      requestAnimationFrame(frame);
    } catch (error) {
      reportError(error);
    }
  }

  requestAnimationFrame(frame);
  canvas.addEventListener('pointerdown', () => audio.init(), { once: true });
  if (status) status.hidden = true;
} catch (error) {
  reportError(error);
}
