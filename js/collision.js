import { distance } from './math.js';

export function hitsShoal(player, shoals) {
  return shoals.find(shoal => distance(player, shoal) < player.radius + shoal.radius * 0.78) || null;
}

// The gold tick is drawn on the ring's negative-X edge (angle + PI).
// The player must reach the ring perimeter as well as the correct angular lane.
export function inSafeLane(player, ring, angle, tolerance = 0.38) {
  const radiusFromCenter = distance(player, ring);
  const nearPerimeter = Math.abs(radiusFromCenter - ring.radius) <= 38;
  if (!nearPerimeter) return false;

  const playerAngle = Math.atan2(player.y - ring.y, player.x - ring.x);
  const markerAngle = angle + Math.PI;
  const difference = Math.atan2(
    Math.sin(playerAngle - markerAngle),
    Math.cos(playerAngle - markerAngle)
  );
  return Math.abs(difference) <= tolerance;
}

export function trailBlocks(player, trails) {
  return trails.some(trail => trail.life > 1.2 && Math.hypot(player.x - trail.x, player.y - trail.y) < 30);
}
