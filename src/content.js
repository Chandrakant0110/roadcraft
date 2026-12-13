import { fleet } from './fleet.js';
import { highwayPoint } from './expressway-route.js';

export const BLOCK = 58;
export const ROAD = 6.8;


export const VEHICLES = {
  hatch: { top: 165, grip: 9, name: 'Metro Hatch', color: 0x2a6556, length: 4.09, width: 2.01, wheelbase: 2.62, power: 1, agility: 1, height: 1.52 },
  sedan: { top: 245, grip: 10.5, name: 'Apex Sedan', color: 0x963a29, length: 4.65, width: 2.02, wheelbase: 2.84, power: 1.13, agility: 1.04, height: 1.36 },
  suv: { top: 195, grip: 7.8, name: 'Ridge SUV', color: 0x566b88, length: 4.62, width: 2.14, wheelbase: 2.79, power: .86, agility: .91, height: 1.83 },
  ...fleet,
  furia: { name: 'Orsini Furia', top: 310, grip: 12, color: 0xff6019, length: 4.8, width: 2.04, wheelbase: 2.78, power: 1.65, agility: 1.08, height: 1.13 },
};

export const WORLDS = {
  downtown: {
    bounds: { left: -238, right: 238, top: -586, bottom: 238 },
    west: -232, north: -580, south: 232, lastStreet: 232, start: { x: 2.55, z: 27, angle: 0 },
    sun: [-.67, .62, -.37], sunColor: 0xffe9cd, haze: 0xb7cad4,
    zenith: 0x3475aa, horizon: 0xc6d9e1, fogNear: 65, fogFar: 225,
  },
  harbor: {
    bounds: { left: -122, right: 8.8, top: -238, bottom: 122 },
    west: -116, north: -232, south: 116, lastStreet: 0, coastline: 11.2, start: { x: 2.55, z: 27, angle: 0 },
    sun: [.64, .41, -.65], sunColor: 0xffd4a4, haze: 0xd1dcdc,
    zenith: 0x487eaf, horizon: 0xe6dfce, fogNear: 84, fogFar: 258,
  },
  samruddhi: {
    expressway: true, start: highwayPoint(119, -6.65),
    sun: [-.76, .48, -.36], sunColor: 0xffdfb1, haze: 0xd0d2bd,
    zenith: 0x4c87b3, horizon: 0xe4ded0, fogNear: 125, fogFar: 320,
  },
};

WORLDS.willow = { ...WORLDS.downtown, residential:true, sun:[.54,.57,-.77], sunColor:0xffdfba };

// Both districts share a 58 m grid, with 17 blocks of river between them.
for (const [a,b,offset] of [['downtown','willow',-31*BLOCK],['willow','downtown',31*BLOCK]]) {
  const w=WORLDS[a];
  w.link={to:b,offset,center:(w.north+w.south+offset)/2,length:17*BLOCK};
  w.travelBounds={...w.bounds,top:w.bounds.top+Math.min(0,offset),bottom:w.bounds.bottom+Math.max(0,offset)};
}

const gate = (x, z, axis = 'z', instruction = '') => ({ x, z, axis, instruction });
const highwayGate = (distance, lane = -6.65, spread = 5.13, instruction = '') => ({
  ...highwayPoint(distance, lane), spread, instruction,
});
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
  samruddhi: {
    checkpoint: { name: 'Expressway checkpoints', desc: 'Drive on the left carriageway and clear two gates on ME-2.', gates: [highwayGate(265), highwayGate(441)] },
    delivery: { name: 'Lane change drill', desc: 'Follow the lane-specific gates. Check for passing traffic before you move over.', gates: [
      highwayGate(231, -10.2, 1.5, 'Move to the lane nearest the median'),
      highwayGate(368, -3.05, 1.5, 'Return to the middle lane'),
      highwayGate(528, -6.65, 1.5),
    ] },
    sprint: { name: 'Expressway time trial', desc: 'Clear three gates before the clock runs out. Stay on the left carriageway.', limit: 26, gates: [
      highwayGate(207), highwayGate(327), highwayGate(477),
    ] },
  },
};

export const MODE_MISSIONS = { drive: ['checkpoint', 'delivery', 'sprint'], park: ['park', 'reverse'], free: ['free'] };
export function supportsMode(world, mode) {
  return !WORLDS[world].expressway || mode !== 'park';
}
const modeInfo = {
  drive: { ready: 'Ready to drive', action: 'Start drive', route: 'Checkpoints' },
  park: { ready: 'Ready to park', action: 'Start parking', route: 'Parking bay' },
  free: { ready: 'Ready to explore', action: 'Start exploring', route: 'Distance driven' },
};
const free = { name: 'Free roam', desc: 'Walk up to the car. Press F or tap Enter car. Click to look around or swipe on touch.' };

export function getMission(world, mode, id) {
  const worldInfo = WORLDS[world];
  if (mode==='free' && worldInfo.link && id==='bridge') {
    const south=worldInfo.residential;
    return {...modeInfo.free, name:'Cascade Bridge',spawn:south ? {x:-2.55,z:203,angle:Math.PI} : {x:2.55,z:-551,angle:0},
      desc:'Enter the car and go straight across the river to '+(south?'Downtown':'Willow Park')+'.'};
  }
  const mission = mode === 'free'
    ? free
    : missions[world === 'willow' ? 'downtown' : world][id];
  return { spawn: worldInfo.start, ...modeInfo[mode], ...mission };
}

export const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export const lerp = (a, b, t) => a + (b - a) * t;
export const roadDistance = (x, z) => Math.min(Math.abs(x - Math.round(x / BLOCK) * BLOCK), Math.abs(z - Math.round(z / BLOCK) * BLOCK));

export function groundHeight(world, x, z) {
  if (world.expressway) return 0;
  if (world.coastline && x > ROAD) return .205;
  return roadDistance(x, z) > ROAD ? .18 : 0;
}
