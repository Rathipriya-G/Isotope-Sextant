import {GAME} from './config.js';
import {angleTo,angleDifference,clamp} from './math.js';
export class Sextant{
 constructor(){this.angle=-Math.PI/2;this.target=-Math.PI/2;this.alignment=0;this.locked=false;this.lockPulse=0}
 update(dt,player,mouse,input,audio){this.target=angleTo(player,mouse);const diff=angleDifference(this.angle,this.target);this.angle+=diff*clamp(dt*5,0,1);
  const targetDiff=Math.abs(angleDifference(this.angle,this.target));const onTarget=targetDiff<GAME.alignmentTolerance;
  if(input.align&&onTarget){this.alignment=clamp(this.alignment+GAME.alignmentRate*dt,0,1);if(this.alignment>=1&&!this.locked){this.locked=true;this.lockPulse=.5;audio.align()}}
  else if(!this.locked)this.alignment=Math.max(0,this.alignment-dt*.22);
  this.lockPulse=Math.max(0,this.lockPulse-dt);
 }
 reset(){this.alignment=0;this.locked=false;this.lockPulse=0}
}