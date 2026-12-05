export const WIDTH=960,HEIGHT=600;
export const COLORS={bg:'#06111a',cyan:'#70f4e4',blue:'#4b9eae',gold:'#f4c879',red:'#ff6478',white:'#d9f0ec',muted:'#72909a',purple:'#a78bfa'};
export const PLAYER={radius:12,speed:190,dashSpeed:510,dashCost:28,batteryMax:100};
export const GAME={alignmentTolerance:.16,alignmentRate:1.45,trailLife:4.8,invulnerability:1.0};
export const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));