export const level1 = {
  id: 1,
  name: 'THE QUIET ARRAY',
  subtitle: 'Calibration chamber // low particle density',
  duration: 0,
  goal: 1,
  safeLaneTolerance: 0.38,
  ring: { x: 480, y: 270, radius: 118, angle: -Math.PI / 2 },
  shoals: [
    { x: 300, y: 260, r: 28, phase: 0, speed: 0.7 },
    { x: 670, y: 340, r: 32, phase: 2, speed: 0.55 }
  ],
  spawn: { x: 480, y: 505 },
  hint: 'LEVEL 1 · ALIGN THE MIRROR, THEN REACH THE GOLD RING MARKER',
  batteryDrain: 0.85
};

export default level1;
