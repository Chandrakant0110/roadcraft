import road from '../assets/map/samruddhi.json' with { type: 'json' };

const [longitude, latitude] = road.geometry.coordinates[0];
const eastScale = 111320 * Math.cos(latitude * Math.PI / 180);
const northScale = 110574;
const layoutScale = .148;
const projected = road.geometry.coordinates.map(([lon, lat]) => [
  (lon - longitude) * eastScale, (lat - latitude) * northScale,
]);
const [east, north] = projected.at(-1);
const magnitude = Math.hypot(east, north);
const e = east / magnitude;
const n = north / magnitude;

const nodes = projected.map(([x, y]) => ({
  x: (x * n - y * e) * layoutScale,
  z: (-x * e - y * n) * layoutScale,
}));
let length = 0;
const segments = nodes.slice(1).map((end, index) => {
  const start = nodes[index];
  const dx = end.x - start.x;
  const dz = end.z - start.z;
  const size = Math.hypot(dx, dz);
  const segment = { ...start, dx, dz, size, enter: length };
  length += size;
  return segment;
});

function centerAt(distance) {
  const segment = segments.find(part => distance <= part.enter + part.size) ?? segments.at(-1);
  const t = (distance - segment.enter) / segment.size;
  return { x: segment.x + segment.dx * t, z: segment.z + segment.dz * t };
}

export function highwayPoint(distance, offset = 0) {
  const { x, z } = centerAt(distance);
  const back = centerAt(distance - 7);
  const forward = centerAt(distance + 7);
  const angle = Math.atan2(forward.x - back.x, back.z - forward.z);
  return { x: x + Math.cos(angle) * offset, z: z + Math.sin(angle) * offset, angle };
}

export function highwayPosition(x, z) {
  let closest;
  let best = Infinity;
  for (const segment of segments) {
    const dx = x - segment.x;
    const dz = z - segment.z;
    const t = Math.max(0, Math.min(1, (segment.dx * dx + segment.dz * dz) / segment.size ** 2));
    const differenceX = dx - segment.dx * t;
    const differenceZ = dz - segment.dz * t;
    const squared = differenceX ** 2 + differenceZ ** 2;
    if (squared >= best) continue;
    best = squared;
    closest = {
      distance: segment.enter + segment.size * t,
      offset: (-segment.dz * differenceX + segment.dx * differenceZ) / segment.size,
    };
  }
  return closest;
}

export const highwayLength = length;
export const highwayShoulder = 13.15;
export const medianWidth = 1.1;
