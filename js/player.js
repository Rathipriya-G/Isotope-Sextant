import {PLAYER,WIDTH,HEIGHT,clamp} from './config.js';
import {normalize} from './math.js';

export class Player{
 constructor(){
  this.x=WIDTH/2;this.y=HEIGHT-110;this.radius=PLAYER.radius;
  this.battery=[100,100];this.dashTimer=0;this.invulnerable=0;this.facing=-Math.PI/2;
 }
 update(dt,input,mouse,particles,audio){
  const v=normalize(input.moveX,input.moveY);
  const moving=!!(input.moveX||input.moveY);
  this.facing=Math.atan2(mouse.y-this.y,mouse.x-this.x);
  const dashing=input.dash&&moving&&this.battery[0]>0&&this.dashTimer<=0;
  if(dashing){
   this.dashTimer=.18;
   this.battery[0]=Math.max(0,this.battery[0]-PLAYER.dashCost*dt*2.3);
   particles.trail(this.x,this.y,this.facing);
   audio.dash();
  }
  const speed=dashing?PLAYER.dashSpeed:PLAYER.speed;
  this.x=clamp(this.x+v.x*speed*dt,35,WIDTH-35);
  this.y=clamp(this.y+v.y*speed*dt,80,HEIGHT-35);
  this.dashTimer=Math.max(0,this.dashTimer-dt);
  this.invulnerable=Math.max(0,this.invulnerable-dt);
  this.battery[0]=Math.min(100,this.battery[0]+(dashing?0:8)*dt);
  // Containment is intentionally not regenerated: avoid hazards and finish the
  // calibration objective before the array's energy reserve is depleted.
 }
 damage(){
  if(this.invulnerable>0)return false;
  this.invulnerable=1.0;
  this.battery[1]=Math.max(0,this.battery[1]-24);
  return true;
 }
}
