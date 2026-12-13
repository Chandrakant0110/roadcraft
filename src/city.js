import * as THREE from 'three';

export const BLOCK = 58;
export const ROAD = 6.8;
export const BOUNDS = { left: -122, right: 122, top: -238, bottom: 122 };
export const CHECKPOINTS = Object.freeze([{ x: 0, z: -58 }, { x: 0, z: -148 }]);
export const BAY = Object.freeze({ x: 5.08, z: -36, width: 2.74, length: 8.8 });
export const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export const lerp = (a, b, t) => a + (b - a) * t;
export const roadDistance = (x, z) => Math.min(Math.abs(x - Math.round(x / BLOCK) * BLOCK), Math.abs(z - Math.round(z / BLOCK) * BLOCK));

const geometries = {
  box: new THREE.BoxGeometry(1, 1, 1),
  pole: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
  leaf: new THREE.IcosahedronGeometry(0.65, 1),
};
const surfaces = new THREE.MeshLambertMaterial();
const buildingColors = [0xd0b695, 0xcaa487, 0xe1cbb0, 0xb3b5a3, 0xe2d4b7, 0xaabfbe, 0xc29a7d];
const awningColors = [0xae6c4c, 0x567f69, 0xb99752, 0x5c828a];

function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function batchGeometry(scene) {
  const batches = new Map();
  const scratch = new THREE.Object3D();
  const color = new THREE.Color();

  return {
    put(x, y, z, width, height, depth, tint, shape = 'box', shadow = false, angle = 0) {
      const key = shape + (shadow ? '-shadow' : '');
      if (!batches.has(key)) batches.set(key, { shape, shadow, parts: [] });
      batches.get(key).parts.push([x, y, z, width, height, depth, tint, angle]);
    },
    finish() {
      for (const { shape, shadow, parts } of batches.values()) {
        const mesh = new THREE.InstancedMesh(geometries[shape], surfaces, parts.length);
        for (const [index, [x, y, z, sx, sy, sz, tint, angle]] of parts.entries()) {
          scratch.position.set(x, y, z);
          scratch.scale.set(sx, sy, sz);
          scratch.rotation.y = angle;
          scratch.updateMatrix();
          mesh.setMatrixAt(index, scratch.matrix);
          mesh.setColorAt(index, color.set(tint));
        }
        mesh.castShadow = shadow;
        mesh.receiveShadow = true;
        scene.add(mesh);
      }
    },
  };
}

function createSky(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = 8;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, 0, 128);
  gradient.addColorStop(0, '#79b4c7');
  gradient.addColorStop(0.50, '#afd1d7');
  gradient.addColorStop(0.71, '#dce0cb');
  gradient.addColorStop(1, '#dce0cb');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 8, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  scene.background = texture;
  scene.fog = new THREE.Fog(0xc9d9d4, 64, 181);
}

function streets(put) {
  for (let x = -116; x <= 116; x += BLOCK) {
    for (let z = -232; z <= 116; z += BLOCK) {
      // Crosswalks sit on the four approaches, outside the junction.
      for (let stripe = -2; stripe <= 2; stripe++) {
        for (const end of [-1, 1]) {
          put(x + stripe * 1.83, .001, z + end * 8.0, .69, .014, 1.92, 0xd6d6c4);
          put(x + end * 8.0, .001, z + stripe * 1.83, 1.92, .014, .69, 0xd6d6c4);
        }
      }
      if (z < 116) {
        for (const edge of [-1, 1]) {
          put(x + edge * 6.3, 0, z + 29, .10, .014, 37, 0xa8ad9e);
          put(x + edge * .18, 0, z + 29, .095, .016, 37, 0xd6ac5b);
        }
        for (let offset = 13; offset < 48; offset += 6.7) {
          for (const edge of [-1, 1]) put(x + edge * 3.95, .002, z + offset, .085, .012, 2.25, 0xaab2a6);
        }
      }
      if (x < 116) {
        for (const edge of [-1, 1]) {
          put(x + 29, 0, z + edge * 6.3, 37, .014, .10, 0xa8ad9e);
          put(x + 29, 0, z + edge * .18, 37, .016, .095, 0xd6ac5b);
        }
      }
    }
  }
}

function asphalt(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  const random = randomSource(62);
  for (let index = 0; index < image.data.length; index += 4) {
    const noise = Math.round((random() - .5) * 17);
    image.data[index] = 69 + noise;
    image.data[index + 1] = 77 + noise;
    image.data[index + 2] = 75 + noise;
    image.data[index + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(34, 49);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(270, 389), new THREE.MeshLambertMaterial({ map: texture }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -.009, -58);
  mesh.receiveShadow = true;
  scene.add(mesh);
}

function tree(put, x, z, size, variant) {
  const colors = [0x778b51, 0x688452, 0x8d9a55, 0x5d7754, 0x9ba36a];
  const tint = colors[variant % colors.length];
  put(x, .98 * size, z, .21 * size, 1.95 * size, .21 * size, 0x6a5d42, 'pole', true);
  put(x, 2.92 * size, z, 2.17 * size, 2.63 * size, 2.01 * size, tint, 'leaf', true, variant);
  put(x + .66 * size, 2.52 * size, z + .20, 1.48 * size, 1.56 * size, 1.42 * size, tint, 'leaf', true, -variant);
  put(x - .67 * size, 2.62 * size, z - .25, 1.54 * size, 1.63 * size, 1.50 * size, colors[(variant + 1) % colors.length], 'leaf', true);
  put(x, .24, z, 1.75 * size, .27, 1.75 * size, 0xb5aa8e);
  put(x, .38, z, 1.48 * size, .045, 1.48 * size, 0x717b53);
}

function lamp(put, x, z, side) {
  put(x, 2.83, z, .14, 5.3, .14, 0x546260, 'pole', true);
  put(x - side * .54, 5.43, z, 1.20, .115, .12, 0x546260);
  put(x - side * 1.12, 5.40, z, .73, .10, .29, 0x4b5c59);
  put(x - side * 1.12, 5.34, z, .53, .04, .22, 0xffedb1);
}

function signal(put, x, z, green) {
  put(x, 1.98, z, .12, 3.62, .12, 0x485957, 'pole', true);
  put(x, 3.82, z, .43, .81, .25, 0x344443);
  [green ? 0x8a5b4f : 0xf86e53, 0x997248, green ? 0xc1e972 : 0x617b4b].forEach((tint, index) => {
    for (const face of [-1, 1]) put(x, 4.06 - index * .22, z + face * .132, .21, .145, .035, tint);
  });
}

function building(put, solids, random, x, z, w, d, floors, tint, streetSide, colorChoice) {
  const height = floors * 2.67 + .77;
  const trim = colorChoice === 5 ? 0x8eaaa7 : 0xe3d5b9;
  const windowTint = colorChoice === 5 ? 0x668988 : 0x72817c;
  put(x, height / 2, z, w, height, d, tint, 'box', true);
  solids.push({ x, z, halfW: w / 2, halfD: d / 2 });
  put(x, height - .10, z, w + .29, .30, d + .29, trim);
  put(x, height + .37, z - d * .20, w * .35, .82, d * .31, 0x9a9b87, 'box', true);
  const numX = Math.floor(w / 2.5);
  const numZ = Math.floor(d / 2.6);
  for (let floor = 0; floor < floors; floor++) {
    const y = 1.72 + floor * 2.67;
    for (const side of [-1, 1]) {
      for (let column = 0; column < numX; column++) {
        const px = x + ((column + .5) / numX - .5) * (w - .62);
        const py = floor === 0 ? 1.32 : y;
        const glass = random() > .25 ? windowTint : 0x9ba59a;
        put(px, py, z + side * (d / 2 + .035), 1.57, floor === 0 ? 1.60 : 1.39, .10, trim);
        put(px, py, z + side * (d / 2 + .101), 1.36, floor === 0 ? 1.43 : 1.20, .042, glass);
        if (floor === 0) put(px, py, z + side * (d / 2 + .126), .045, 1.42, .036, trim);
      }
      for (let column = 0; column < numZ; column++) {
        const pz = z + ((column + .5) / numZ - .5) * (d - .57);
        const glass = random() > .29 ? windowTint : 0xa5ada0;
        put(x + side * (w / 2 + .036), y, pz, .105, floor === 0 ? 1.90 : 1.36, 1.52, trim);
        put(x + side * (w / 2 + .102), y, pz, .042, floor === 0 ? 1.73 : 1.18, 1.33, glass);
      }
    }
    if (floor === 0 || colorChoice === 5) put(x, y + 1.28, z, w + .13, .075, d + .13, trim);
  }
  if (streetSide) {
    const face = x + streetSide * (w / 2);
    const awning = awningColors[colorChoice % awningColors.length];
    put(face + streetSide * .60, 2.76, z, 1.38, .22, d * .76, awning, 'box', true);
    for (let stripe = -2; stripe <= 2; stripe++) {
      put(face + streetSide * 1.30, 2.73, z + stripe * d * .128, .028, .25, d * .06, 0xead9ac);
    }
    put(face + streetSide * .04, 3.54, z, .14, .52, d * .42, awning);
    put(face + streetSide * .12, 3.54, z, .04, .045, d * .30, trim);
  }
}

function blocks(scene, solids) {
  const random = randomSource(5479);
  for (let x = -116; x < 116; x += BLOCK) {
    for (let z = -232; z < 116; z += BLOCK) {
      const { put, finish } = batchGeometry(scene);
      const cx = x + BLOCK / 2;
      const cz = z + BLOCK / 2;
      put(cx, .055, cz, BLOCK - ROAD * 2, .25, BLOCK - ROAD * 2, 0xc2bda9);
      for (const offset of [-1, 1]) {
        put(cx + offset * 21.45, .189, cz, .20, .042, 43.3, 0xd8d0b6);
        put(cx, .189, cz + offset * 21.45, 43.3, .042, .20, 0xd8d0b6);
      }

      const districtPark = (x === 0 && z === -58) || (x === -58 && z === -116) || (x === 58 && z === 0);
      if (districtPark) {
        put(cx, .187, cz, 36, .052, 34, 0x9ba376);
        put(cx, .218, cz, 36, .03, 2.7, 0xcabd9d);
        put(cx, .218, cz, 2.7, .03, 34, 0xcabd9d);
        for (const tx of [-13, -6, 6, 13]) {
          for (const tz of [-11, 9]) tree(put, cx + tx, cz + tz, 1 + random() * .47, Math.floor(random() * 5));
        }
        for (const side of [-1, 1]) {
          put(cx + side * 6, .58, cz + 3.0, 2.20, .17, .59, 0x8c694b);
          put(cx + side * 6, .77, cz + 3.30, 2.20, .45, .12, 0x8c694b);
          put(cx + side * 6, .31, cz + 3.0, 1.60, .48, .19, 0x4c5650);
        }
      } else {
        for (const sideX of [-1, 1]) {
          for (const sideZ of [-1, 1]) {
            const bx = cx + sideX * 10.25 + random() * 1.2;
            const bz = cz + sideZ * 10.1 + random() * 1.3;
            const width = 13.2 + random() * 4.5;
            const depth = 13.4 + random() * 3.7;
            const choice = Math.floor(random() * buildingColors.length);
            const floors = 2 + Math.floor(random() * (choice === 5 ? 7 : 4));
            building(put, solids, random, bx, bz, width, depth, floors, buildingColors[choice], sideX, choice);
          }
        }
      }

      for (const side of [-1, 1]) {
        const px = cx + side * 20.1;
        tree(put, px, cz + .2, .97 + random() * .37, Math.floor(random() * 5));
        tree(put, px, cz + 17.9, .83 + random() * .31, Math.floor(random() * 5));
        lamp(put, px, cz - 17, side);
        signal(put, px, cz + 20.2, side > 0);
      }
      finish();
    }
  }
}

export function createCity(scene) {
  createSky(scene);
  const ambient = new THREE.HemisphereLight(0xe4f4ff, 0xa69572, 2.15);
  const sun = new THREE.DirectionalLight(0xffe2b5, 2.10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -42;
  sun.shadow.camera.right = 42;
  sun.shadow.camera.top = 42;
  sun.shadow.camera.bottom = -42;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 178;
  sun.shadow.normalBias = .047;
  sun.shadow.bias = -.00018;
  scene.add(ambient, sun, sun.target);

  const solids = [];
  const { put, finish } = batchGeometry(scene);
  asphalt(scene);
  streets(put);
  finish();
  blocks(scene, solids);

  let lastX = Infinity;
  let lastZ = Infinity;
  return {
    solids,
    relocateLight(x, z) {
      if (Math.abs(lastX - x) < 6 && Math.abs(lastZ - z) < 6) return;
      lastX = x;
      lastZ = z;
      sun.position.set(x - 42, 67, z - 32);
      sun.target.position.set(x, 0, z);
    },
  };
}

function markerPart(parent, material, width, height, depth, x, y, z) {
  const mesh = new THREE.Mesh(geometries.box, material);
  mesh.scale.set(width, height, depth);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export function createMarkers(scene) {
  const paint = new THREE.MeshBasicMaterial({ color: 0xd8ff85 });
  const beam = new THREE.MeshBasicMaterial({ color: 0xbcff71, opacity: .48, transparent: true, depthWrite: false });
  const checkpoint = new THREE.Group();
  markerPart(checkpoint, paint, 10.6, .03, .28, 0, .024, 0);
  for (const side of [-1, 1]) {
    markerPart(checkpoint, paint, .23, .09, 1.72, side * 5.3, .073, 0);
    markerPart(checkpoint, beam, .16, 2.4, .16, side * 5.3, 1.27, 0);
  }

  const post = new THREE.MeshBasicMaterial({ color: 0x355348 });
  const parking = new THREE.Group();
  parking.position.set(BAY.x, 0, BAY.z);
  for (const side of [-1, 1]) {
    markerPart(parking, paint, .125, .018, BAY.length, side * BAY.width / 2, .018, 0);
    markerPart(parking, paint, BAY.width, .018, .12, 0, .018, side * BAY.length / 2);
  }
  markerPart(parking, post, .10, 1.63, .10, 1.98, 1, 0);

  const sign = document.createElement('canvas');
  sign.width = 64;
  sign.height = 64;
  const ctx = sign.getContext('2d');
  ctx.fillStyle = '#254c3e';
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = '#d8ff85';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 56, 56);
  ctx.fillStyle = '#effbcf';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('P', 32, 35);
  const texture = new THREE.CanvasTexture(sign);
  texture.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
  panel.position.set(1.98, 1.99, 0);
  panel.scale.set(.81, .81, 1);
  parking.add(panel);
  scene.add(checkpoint, parking);

  return {
    show(mode, index) {
      const target = CHECKPOINTS[index];
      checkpoint.visible = mode === 'drive' && Boolean(target);
      if (target) checkpoint.position.set(target.x, 0, target.z);
      parking.visible = mode === 'park';
    },
  };
}
