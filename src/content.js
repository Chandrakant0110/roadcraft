export const BLOCK = 58;
export const ROAD = 6.8;
export const TOP_SPEED = 24.7;

export const VEHICLES = {
  hatch: { name: 'Metro Hatch', color: 0x2a6556, length: 4.09, width: 2.01, wheelbase: 2.62, power: 1, agility: 1, height: 1.52 },
  sedan: { name: 'Apex Sedan', color: 0x963a29, length: 4.65, width: 2.02, wheelbase: 2.84, power: 1.13, agility: 1.04, height: 1.36 },
  suv: { name: 'Ridge SUV', color: 0x566b88, length: 4.62, width: 2.14, wheelbase: 2.79, power: .86, agility: .91, height: 1.83 },
};

export const WORLDS = {
  downtown: {
    bounds: { left: -122, right: 122, top: -238, bottom: 122 },
    lastStreet: 116, start: { x: 2.55, z: 27, angle: 0 },
    sun: [-.67, .62, -.37], sunColor: 0xffe9cd, haze: 0xb7cad4,
    zenith: 0x3475aa, horizon: 0xc6d9e1, fogNear: 65, fogFar: 225,
  },
  harbor: {
    bounds: { left: -122, right: 8.8, top: -238, bottom: 122 },
    lastStreet: 0, coastline: 11.2, start: { x: 2.55, z: 27, angle: 0 },
    sun: [.64, .41, -.65], sunColor: 0xffd4a4, haze: 0xd1dcdc,
    zenith: 0x487eaf, horizon: 0xe6dfce, fogNear: 84, fogFar: 258,
  },
};

const gate = (x, z, axis = 'z', instruction = '') => ({ x, z, axis, instruction });
const bay = (z, reverse = false) => ({ x: 5.08, z, width: 2.92, length: 8.8, reverse });
const position = (x, z, angle = 0) => ({ x, z, angle });
const deliveryGates = finishZ => [
  gate(0, -58, 'z', 'Turn left at this junction'),
  gate(-45, -58, 'x', 'Turn right at the next junction'),
  gate(-58, finishZ),
];

const missions = {
  downtown: {
    checkpoint: { name: 'Checkpoint run', desc: 'Clear both checkpoints and watch for cross traffic.', gates: [gate(0, -58), gate(0, -148)] },
    delivery: { name: 'Cross-town delivery', desc: 'Use the junction directions and minimap to clear three gates.', gates: deliveryGates(-108) },
    sprint: { name: 'Timed avenue run', desc: 'Clear three checkpoints before the clock runs out.', limit: 25, gates: [gate(0, -42), gate(0, -107), gate(0, -179)] },
    park: { name: 'Precision parking', desc: 'Pull into the marked bay. Straighten up and come to a full stop.', bay: bay(-36), spawn: position(2.55, -17) },
    reverse: { name: 'Reverse into the bay', desc: 'Hold Brake or S to reverse into the bay behind you. Stop fully inside the lines.', bay: bay(-72, true), spawn: position(5.08, -82) },
  },
  harbor: {
    checkpoint: { name: 'Waterfront run', desc: 'Stay on the shoreline road and clear both checkpoints.', gates: [gate(0, -54), gate(0, -143)] },
    delivery: { name: 'Warehouse delivery', desc: 'Use the junction directions to reach the warehouses through three gates.', gates: deliveryGates(-129) },
    sprint: { name: 'Timed harbor run', desc: 'Clear three waterfront checkpoints before the clock runs out.', limit: 24, gates: [gate(0, -29), gate(0, -93), gate(0, -169)] },
    park: { name: 'Quayside parking', desc: 'Pull into the marked bay by the promenade and come to a full stop.', bay: bay(-39), spawn: position(2.55, -17) },
    reverse: { name: 'Reverse at the marina', desc: 'Reverse into the marked bay behind you. Hold still once you’re inside.', bay: bay(-82, true), spawn: position(5.08, -92) },
  },
};

export const MODE_MISSIONS = { drive: ['checkpoint', 'delivery', 'sprint'], park: ['park', 'reverse'], free: ['free'] };
const modeInfo = {
  drive: { ready: 'Ready to drive', action: 'Start drive', route: 'Checkpoints' },
  park: { ready: 'Ready to park', action: 'Start parking', route: 'Parking bay' },
  free: { ready: 'Ready to explore', action: 'Start exploring', route: 'Distance driven' },
};
const free = { name: 'Free roam', desc: 'Explore the district at your own pace.' };

export function getMission(world, mode, id) {
  const worldInfo = WORLDS[world];
  const mission = mode === 'free' ? free : missions[world][id];
  return { spawn: worldInfo.start, ...modeInfo[mode], ...mission };
}

export const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export const lerp = (a, b, t) => a + (b - a) * t;
export const roadDistance = (x, z) => Math.min(Math.abs(x - Math.round(x / BLOCK) * BLOCK), Math.abs(z - Math.round(z / BLOCK) * BLOCK));

export function groundHeight(world, x, z) {
  if (world.coastline && x > ROAD) return .205;
  return roadDistance(x, z) > ROAD ? .18 : 0;
}
