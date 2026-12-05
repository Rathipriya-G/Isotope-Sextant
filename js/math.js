export const TAU=Math.PI*2;
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lerp=(a,b,t)=>a+(b-a)*t;
export const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const angleTo=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
export function angleDifference(a,b){let d=(b-a+Math.PI)%TAU;if(d<0)d+=TAU;return d-Math.PI}
export function normalize(x,y){const n=Math.hypot(x,y)||1;return{x:x/n,y:y/n}}
export function circleHit(a,b){return distance(a,b)<a.radius+b.radius}
export function pointInCircle(p,c,r){return Math.hypot(p.x-c.x,p.y-c.y)<r}