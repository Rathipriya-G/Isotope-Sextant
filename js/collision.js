import {distance} from './math.js';
export function hitsShoal(player,shoals){return shoals.find(s=>distance(player,s)<player.radius+s.radius*.78)||null}
// The gold tick is drawn on the ring's negative-X edge, i.e. angle + PI.
export function inSafeLane(player,ring,angle,tolerance=.38){const d=Math.atan2(player.y-ring.y,player.x-ring.x);let diff=(d-(angle+Math.PI)+Math.PI*3)%(Math.PI*2)-Math.PI;return Math.abs(diff)<tolerance}
export function trailBlocks(player,trails){return trails.some(t=>t.life>1.2&&Math.hypot(player.x-t.x,player.y-t.y)<30)} 
