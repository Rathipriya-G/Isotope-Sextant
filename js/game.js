import { Player } from './player.js';
import { Sextant } from './sextant.js';
import { ParticleField } from './particles.js';
import { createShoals, Ring } from './hazards.js';
import { hitsShoal, trailBlocks, inSafeLane } from './collision.js';
import level1 from './levels/level1.js';
import level2 from './levels/level2.js';

export class Game {
  constructor(input, renderer, audio) {
    this.input = input;
    this.renderer = renderer;
    this.audio = audio;
    this.levelIndex = 0;
    this.elapsed = 0;
    this.score = 0;
    this.completed = 0;
    this.loadLevel(level1);
    this.state = 'title';
  }

  loadLevel(level) {
    this.level = level;
    this.player = new Player();
    this.player.x = level.spawn.x;
    this.player.y = level.spawn.y;
    this.sextant = new Sextant();
    this.particles = new ParticleField();
    this.shoals = createShoals(level);
    this.rings = (level.rings || [level.ring]).map(
      ring => new Ring(ring.x, ring.y, ring.radius, ring.angle)
    );
    this.completed = 0;
    this.elapsed = 0;
    this.score = 0;
    this.state = 'playing';
  }

  start() {
    this.input.paused = false;
    this.state = 'playing';
    this.audio.init();
  }

  update(delta) {
    if (this.state === 'title') {
      if (this.input.down('enter', ' ') || this.input.tap) this.start();
      return;
    }
    if (this.state === 'intermission') {
      if (this.input.down('enter', ' ') || this.input.tap) this.next();
      return;
    }
    if (this.state === 'won' || this.state === 'lost') {
      if (this.input.restart) this.restart();
      return;
    }
    if (this.input.paused) return;

    this.elapsed += delta;
    this.shoals.forEach(shoal => shoal.update(delta, this.elapsed));
    this.player.update(delta, this.input, this.input.pointer, this.particles, this.audio);
    this.sextant.update(delta, this.player, this.input.pointer, this.input, this.audio);
    this.particles.update(delta);

    if (hitsShoal(this.player, this.shoals)) {
      if (this.player.damage()) this.audio.hit();
      if (this.player.battery[1] <= 0) this.state = 'lost';
    }

    if (trailBlocks(this.player, this.particles.trails)) {
      this.player.battery[1] = Math.max(0, this.player.battery[1] - delta * 13);
      if (this.player.battery[1] <= 0) this.state = 'lost';
    }

    this.player.battery[1] = Math.max(0, this.player.battery[1] - this.level.batteryDrain * delta);

    const laneTolerance = this.level.safeLaneTolerance ?? (this.levelIndex === 1 ? 0.48 : 0.38);
    for (let index = 0; index < this.rings.length; index += 1) {
      const ring = this.rings[index];
      if (
        index === this.completed &&
        ring.progress === 0 &&
        this.sextant.locked &&
        inSafeLane(this.player, ring, ring.angle, laneTolerance)
      ) {
        ring.progress = 1;
        this.completed += 1;
        this.score += 250;
        this.particles.burst(ring.x, ring.y);
        this.sextant.reset();
        this.audio.align();
        if (this.completed >= this.level.goal) {
          this.completeLevel();
        }
        break;
      }
    }

    if (this.state === 'playing' && this.player.battery[1] <= 0) {
      this.state = 'lost';
    }
  }

  completeLevel() {
    if (this.levelIndex === 0) {
      this.state = 'intermission';
      this.audio.win();
    } else {
      this.state = 'won';
      this.audio.win();
    }
  }

  next() {
    this.levelIndex = 1;
    this.input.paused = false;
    this.loadLevel(level2);
  }

  restart() {
    this.levelIndex = 0;
    this.input.paused = false;
    this.loadLevel(level1);
  }

  render() {
    this.renderer.draw(this);

    if (this.state === 'title') {
      this.renderer.overlay(
        'ISOTOPE SEXTANT',
        'A SIGNAL IS DECAYING BENEATH THE ARRAY',
        'PRESS ENTER OR TAP START TO PLAY',
        [
          'OBJECTIVE: CALIBRATE THE SEXTANT, THEN ENTER THE GOLD-MARKED RING LANE.',
          'AIM: MOVE THE MOUSE OR TAP THE PLAYFIELD. HOLD E / ALIGN TO LOCK.',
          'MOVE: WASD / ARROWS OR THE ON-SCREEN PAD. SHIFT / DASH TO BURST.',
          'LEVEL 1: ONE RING + TWO SHOALS. REACH THE GOLD MARKER TO ALIGN.',
          'LEVEL 2: TWO RINGS + FOUR SHOALS. COMPLETE BOTH TO WIN.',
          'PHONE: USE THE TOUCH PAD, ALIGN, DASH AND START BUTTONS.'
        ]
      );
    }

    if (this.state === 'intermission') {
      this.renderer.overlay(
        'LEVEL 1 COMPLETE',
        'The first containment ring is stable. A second signal answers.',
        'PRESS ENTER OR TAP START FOR LEVEL 2',
        [
          'LEVEL 2 — THE SPLIT HORIZON',
          'ALIGN BOTH RINGS IN SEQUENCE.',
          'FOUR MOVING SHOALS GUARD THE ROUTE. KEEP YOUR CONTAINMENT CELL ABOVE ZERO.'
        ]
      );
    }

    if (this.state === 'won') {
      this.renderer.overlay(
        'SIGNAL CONTAINED',
        'Both horizons are aligned. The sea has gone quiet.',
        'PRESS R OR START TO PLAY AGAIN'
      );
    }

    if (this.state === 'lost') {
      this.renderer.overlay(
        'CONTAINMENT LOST',
        'The particle tide has swallowed the navigation grid.',
        'PRESS R OR START TO RESTART'
      );
    }

    if (this.input.paused && this.state === 'playing') {
      this.renderer.overlay('PAUSED', 'The instrument waits in the dark.', 'PRESS ESC OR PAUSE TO RESUME');
    }
  }
}
