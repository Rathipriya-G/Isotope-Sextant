export const level2 = {
  id: 2,
  name: 'THE SPLIT HORIZON',
  subtitle: 'Dual containment // decay rate elevated',
  duration: 0,
  goal: 2,
  safeLaneTolerance: 0.48,
  rings: [
    { x: 310, y: 235, radius: 94, angle: -Math.PI / 3 },
    { x: 665, y: 355, radius: 102, angle: Math.PI / 3 }
  ],
  shoals: [
    { x: 210, y: 350, r: 34, phase: 1, speed: 0.9 },
    { x: 490, y: 180, r: 38, phase: 2, speed: -0.75 },
    { x: 760, y: 260, r: 32, phase: 0, speed: 1.0 },
    { x: 520, y: 460, r: 27, phase: 3, speed: 0.68 }
  ],
  spawn: { x: 480, y: 520 },
  hint: 'LEVEL 2 · TWO RINGS, FOUR SHOALS — ALIGN BOTH GOLD-MARKED LANES',
  batteryDrain: 1.35
};

export default level2;
