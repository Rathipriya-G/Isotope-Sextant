import {WIDTH,HEIGHT} from './config.js';
import {Player} from './player.js';import {Sextant} from './sextant.js';import {ParticleField} from './particles.js';import {createShoals,Ring} from './hazards.js';import {hitsShoal,trailBlocks,inSafeLane} from './collision.js';import level1 from './levels/level1.js';import level2 from './levels/level2.js';
export class Game{
 constructor(input,renderer,audio){this.input=input;this.renderer=renderer;this.audio=audio;this.levelIndex=0;this.elapsed=0;this.score=0;this.completed=0;this.loadLevel(level1);this.state='title'}
 loadLevel(level){this.level=level;this.player=new Player();this.player.x=level.spawn.x;this.player.y=level.spawn.y;this.sextant=new Sextant();this.particles=new ParticleField();this.shoals=createShoals(level);this.rings=(level.rings||[level.ring]).map(r=>new Ring(r.x,r.y,r.radius,r.angle));this.completed=0;this.elapsed=0;this.score=0;this.state='playing'}
 start(){this.state='playing';this.audio.init()}
 update(dt){if(this.state==='title'){if(this.input.down('enter',' ')||this.input.tap)this.start();return}if(this.state==='intermission'){if(this.input.down('enter',' ')||this.input.tap)this.next();return}if(this.state==='won'||this.state==='lost'){if(this.input.restart)this.restart();return}if(this.input.paused)return;
  this.elapsed+=dt;this.shoals.forEach(s=>s.update(dt,this.elapsed));this.player.update(dt,this.input,this.input.pointer,this.particles,this.audio);this.sextant.update(dt,this.player,this.input.pointer,this.input,this.audio);this.particles.update(dt);
  if(hitsShoal(this.player,this.shoals)){if(this.player.damage())this.audio.hit();if(this.player.battery[1]<=0)this.state='lost'}
  if(trailBlocks(this.player,this.particles.trails)){this.player.battery[1]=Math.max(0,this.player.battery[1]-dt*13);if(this.player.battery[1]<=0)this.state='lost'}
  this.player.battery[1]=Math.max(0,this.player.battery[1]-this.level.batteryDrain*dt);
  for(let i=0;i<this.rings.length;i++){const r=this.rings[i];if(r.progress===0&&this.sextant.locked&&inSafeLane(this.player,r,r.angle)){r.progress=1;this.completed++;this.score+=250;this.particles.burst(r.x,r.y);this.sextant.reset();this.audio.align();if(this.completed>=this.level.goal)this.completeLevel()}}
  if(this.player.battery[1]<=0)this.state='lost';
 }
 completeLevel(){if(this.levelIndex===0){this.state='intermission';this.audio.win()}else{this.state='won';this.audio.win()}}
 next(){this.levelIndex=1;this.loadLevel(level2)}
 restart(){this.levelIndex=0;this.loadLevel(level1)}
 render(){this.renderer.draw(this);if(this.state==='title')this.renderer.overlay('ISOTOPE SEXTANT','A SIGNAL IS DECAYING BENEATH THE ARRAY','PRESS ENTER TO INITIALIZE');if(this.state==='intermission')this.renderer.overlay('ARRAY CALIBRATED','Containment ring one is stable. A second signal answers.','PRESS ENTER FOR THE SPLIT HORIZON');if(this.state==='won')this.renderer.overlay('SIGNAL CONTAINED','Both horizons are aligned. The sea has gone quiet.','PRESS R TO RUN THE ARRAY AGAIN');if(this.state==='lost')this.renderer.overlay('CONTAINMENT LOST','The particle tide has swallowed the navigation grid.','PRESS R TO RESTART');if(this.input.paused&&this.state==='playing')this.renderer.overlay('PAUSED','The instrument waits in the dark.','PRESS ESC TO RESUME')}
}