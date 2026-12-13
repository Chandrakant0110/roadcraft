import * as THREE from 'three';
import { highwayLength, highwayPoint, highwayShoulder, medianWidth } from './expressway-route.js';
import { outdoorLight } from './lighting.js';
import { asphaltMaterial, asphaltTile } from './surfaces.js';

const verge = highwayShoulder + .75;
const fieldOffsets = [-290, -235, -187, -148, -113, -83, -59, -38, -26, -17.5, -verge, verge, 17.5, 26, 38, 59, 83, 113, 148, 187, 235, 290];

function ground(distance, offset) {
  const away = Math.abs(offset);
  if (away < 18) return -.23;
  const rise = Math.min(1, (away - 18) / 105);
  const ridge = Math.sin(offset * .024 + distance * .0042) * Math.cos(distance * .0057);
  return -.23 + rise * (3.05 * ridge + rise * 7.25 * Math.max(0, Math.cos(offset * .017 - distance * .0087)));
}

function stripGeometry(ranges, left, right, leftHeight, rightHeight, tile = 1) {
  const vertices = [];
  const coords = [];
  const indices = [];
  for (const [from, to, step] of ranges) {
    const divisions = Math.max(1, Math.ceil((to - from) / step));
    for (let index = 0; index <= divisions; index++) {
      const distance = THREE.MathUtils.lerp(from, to, index / divisions);
      const a = highwayPoint(distance, left);
      const b = highwayPoint(distance, right);
      const start = vertices.length / 3;
      vertices.push(a.x, leftHeight, a.z, b.x, rightHeight, b.z);
      coords.push(0, distance / tile, Math.max(.1, right - left) / tile, distance / tile);
      if (index < divisions) indices.push(start, start + 1, start + 2, start + 1, start + 3, start + 2);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(coords, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function addMesh(layer, geometry, material, casts = false) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = casts;
  mesh.receiveShadow = true;
  layer.add(mesh);
  return mesh;
}

function fields(layer) {
  const colors = [0x8b895d, 0x8c8b61, 0x80845d, 0x9e8c67, 0xa1a069, 0x737d52, 0x879061];
  const palette = colors.map(value => new THREE.Color(value));
  const vertices = [];
  const tint = [];
  const indices = [];
  const segments = Math.ceil((highwayLength + 115) / 14);
  for (let step = 0; step <= segments; step++) {
    const distance = -55 + step * 14;
    for (const [index, offset] of fieldOffsets.entries()) {
      const p = highwayPoint(distance, offset);
      const shade = palette[Math.abs(Math.floor(step / 6) * 3 + Math.floor(index / 2) * 11) % palette.length];
      const fine = Math.sin(step * 31 + index * 79) * .047 + 1;
      const edge = Math.abs(offset) === verge;
      vertices.push(p.x, ground(distance, offset) - (edge ? .04 : 0), p.z);
      tint.push(shade.r * fine, shade.g * fine, shade.b * fine);
      if (index === fieldOffsets.length - 1 || step === segments) continue;
      const a = vertices.length / 3 - 1;
      const b = a + fieldOffsets.length;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  addMesh(layer, geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, envMapIntensity: .52 }));
}

function road(layer, maps) {
  const full = [[0, highwayLength, 6]];
  const pavement = asphaltMaterial(maps);
  const white = new THREE.MeshStandardMaterial({ color: 0xe6e3d2, roughness: .88 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xd9b54e, roughness: .89 });
  const vergeMaterial = new THREE.MeshStandardMaterial({ color: 0x9d9277, roughness: .97 });
  const barrier = new THREE.MeshStandardMaterial({ color: 0x9b9990, roughness: .88, side: THREE.DoubleSide });
  const metal = new THREE.MeshStandardMaterial({ color: 0x949c9f, metalness: .56, roughness: .5, side: THREE.DoubleSide });
  addMesh(layer, stripGeometry(full, -verge, verge, -.14, -.14), vergeMaterial);
  addMesh(layer, stripGeometry(full, -highwayShoulder, highwayShoulder, 0, 0, asphaltTile), pavement);
  addMesh(layer, stripGeometry(full, -medianWidth, medianWidth, .042, .042), barrier);
  addMesh(layer, stripGeometry(full, -.28, .28, .36, .36), barrier, true);
  addMesh(layer, stripGeometry(full, -.53, -.28, .042, .36), barrier, true);
  addMesh(layer, stripGeometry(full, .28, .53, .36, .042), barrier, true);
  const dashes = [];
  for (let distance = 5; distance + 4 < highwayLength; distance += 13) dashes.push([distance, distance + 4.0, 2.6]);
  for (const side of [-1, 1]) {
    for (const offset of [4.85, 8.43]) {
      const line = side * offset;
      addMesh(layer, stripGeometry(dashes, line - .057, line + .057, .011, .011), white);
    }
    const edge = side * 12.05;
    addMesh(layer, stripGeometry(full, edge - .07, edge + .07, .012, .012), white);
    const inside = side * 1.51;
    addMesh(layer, stripGeometry(full, inside - .064, inside + .064, .012, .012), yellow);
    const guardrail = side * 13.28;
    addMesh(layer, stripGeometry(full, guardrail, guardrail, .38, .58), metal, true);
    addMesh(layer, stripGeometry(full, guardrail - .022, guardrail + .022, .58, .58), metal);
  }
}

function scenery(layer) {
  const parts = { box: [], leaf: [], trunk: [] };
  const random = seed => {
    const value = Math.sin(seed * 84.13 + 16.89) * 43758.5453;
    return value - Math.floor(value);
  };
  function add(shape, distance, offset, y, width, height, depth, color, rotation = 0) {
    const point = highwayPoint(distance, offset);
    parts[shape].push([point.x, y, point.z, width, height, depth, color, -point.angle + rotation]);
  }
  for (let distance = 4; distance < highwayLength; distance += 5.8) {
    for (const side of [-1, 1]) {
      add('box', distance, side * 13.32, .241, .075, .66, .093, 0x606768);
      if (Math.round(distance / 5.8) % 3 === 0) {
        add('box', distance, side * 13.19, .55, .079, .059, .14, 0xe4d39c);
      }
    }
  }
  for (let segment = 0; segment < 165; segment++) {
    const distance = random(segment * 3) * (highwayLength + 36) - 18;
    const offset = (segment % 2 ? -1 : 1) * (20.5 + Math.pow(random(segment * 3 + 1), 1.55) * 145);
    const height = 1.7 + random(segment * 5 + 19) * 2.45;
    const base = ground(distance, offset);
    const colors = [0x556642, 0x72794a, 0x666d43, 0x697e4c, 0x82864e];
    add('trunk', distance, offset, base + height * .44, .13, height * .94, .13, 0x665e48);
    add('leaf', distance, offset, base + height, height * 1.02, height * .67, height * .82, colors[segment % 5], random(segment));
    add('leaf', distance - height * .25, offset + height * .27, base + height * .91, height * .65, height * .51, height * .62, colors[(segment + 2) % 5], random(segment + 2));
  }
  for (const distance of [1.1, highwayLength - 1.1]) {
    for (let post = -12.5; post <= 12.5; post += .86) {
      add('box', distance, post, .37, .85, .72, .42, Math.round(post / .86) % 2 ? 0xe5b456 : 0x343a38);
    }
  }
  for (let distance = 85; distance < highwayLength; distance += 171) {
    const side = distance % 2 ? -1 : 1;
    const offset = side * 24;
    const base = ground(distance, offset);
    add('trunk', distance, offset, base + 3.8, .18, 7.6, .18, 0x76776c);
    add('box', distance, offset, base + 7.42, 4.2, .12, .15, 0x76776c);
    add('box', distance, offset, base + 6.81, 2.72, .105, .1, 0x76776c);
  }

  const mat = new THREE.MeshStandardMaterial({ roughness: .94 });
  const shapes = { box: new THREE.BoxGeometry(1, 1, 1), trunk: new THREE.CylinderGeometry(.42, .58, 1, 7), leaf: new THREE.IcosahedronGeometry(.69, 2) };
  const stamp = new THREE.Object3D();
  const color = new THREE.Color();
  for (const [shape, entries] of Object.entries(parts)) {
    const instances = new THREE.InstancedMesh(shapes[shape], mat, entries.length);
    for (const [index, [x, y, z, sx, sy, sz, tint, angle]] of entries.entries()) {
      stamp.position.set(x, y, z);
      stamp.scale.set(sx, sy, sz);
      stamp.rotation.y = angle;
      stamp.updateMatrix();
      instances.setMatrixAt(index, stamp.matrix);
      instances.setColorAt(index, color.set(tint));
    }
    instances.castShadow = true;
    instances.receiveShadow = true;
    layer.add(instances);
  }
}

function sign(layer, distance, line, detail) {
  const position = highwayPoint(distance, -7);
  const metal = new THREE.MeshStandardMaterial({ color: 0x7d8586, roughness: .48, metalness: .47 });
  const stand = new THREE.Group();
  stand.position.set(position.x, 0, position.z);
  stand.rotation.y = -position.angle;
  layer.add(stand);
  for (const side of [-1, 1]) {
    const pole = addMesh(stand, new THREE.BoxGeometry(.16, 5.95, .18), metal, true);
    pole.position.set(side * 6.19, 2.95, 0);
  }
  const cross = addMesh(stand, new THREE.BoxGeometry(12.5, .23, .25), metal, true);
  cross.position.y = 5.94;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#205747';
  ctx.fillRect(0, 0, 1024, 320);
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#f0f6e7';
  ctx.strokeRect(13, 13, 998, 294);
  ctx.fillStyle = '#fafdf5';
  ctx.textAlign = 'center';
  ctx.font = 'bold 96px system-ui, sans-serif';
  ctx.fillText(line, 512, 124);
  ctx.font = 'bold 73px system-ui, sans-serif';
  ctx.fillText(detail, 512, 228);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshStandardMaterial({ map: texture, roughness: .64, emissiveMap: texture, emissive: 0x404840, emissiveIntensity: .22 });
  const board = addMesh(stand, new THREE.PlaneGeometry(6.95, 2.055), material, true);
  board.position.set(0, 5.75, .23);
}

export function createExpressway(scene, world, maps) {
  const layer = new THREE.Group();
  const lighting = outdoorLight(scene, world);
  scene.add(layer);
  fields(layer);
  road(layer, maps);
  scenery(layer);
  sign(layer, 167, 'समृद्धी महामार्ग', 'SAMRUDDHI   ·   ME-2');
  sign(layer, 352, 'ME-2   EAST', 'NAGPUR   ↑');
  return {
    solids: [],
    update(x, z, seconds, heading) {
      lighting.update(x, z, heading);
    },
    destroy() {
      const geometries = new Set();
      const materials = new Set();
      layer.traverse(part => {
        if (part.isInstancedMesh) part.dispose();
        if (part.geometry) geometries.add(part.geometry);
        if (part.material) materials.add(part.material);
      });
      for (const geometry of geometries) geometry.dispose();
      for (const material of materials) {
        if (material.emissiveMap) material.emissiveMap.dispose();
        material.dispose();
      }
      scene.remove(layer);
      lighting.destroy();
    },
  };
}
