import * as THREE from 'three';

const rgb = hex => [hex >> 16 & 255, hex >> 8 & 255, hex & 255];
const blend = (a, b, t) => a + (b - a) * t;
const unit = value => Math.max(0, Math.min(1, value));
const smooth = value => value * value * (3 - 2 * value);

function hash(x, y) {
  let n = Math.imul(x + 437, 374761393) + Math.imul(y + 791, 668265263);
  n = Math.imul(n ^ n >>> 13, 1274126177);
  return ((n ^ n >>> 16) >>> 0) / 4294967295;
}

function cloudNoise(x, y, span) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const tx = smooth(x - i);
  const ty = smooth(y - j);
  return blend(
    blend(hash(i % span, j), hash((i + 1) % span, j), tx),
    blend(hash(i % span, j + 1), hash((i + 1) % span, j + 1), tx),
    ty,
  );
}

function skyTexture(world, direction) {
  const canvas = document.createElement('canvas');
  const w = canvas.width = 768;
  const h = canvas.height = 384;
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(w, h);
  const sky = rgb(world.zenith);
  const horizon = rgb(world.horizon);
  const sunlight = rgb(world.sunColor);
  const cloudOffset = world.coastline ? .16 : 0;

  for (let row = 0; row < h; row++) {
    const v = 1 - (row + .5) / h;
    const latitude = (v - .5) * Math.PI;
    const y = Math.sin(latitude);
    const horizontal = Math.cos(latitude);
    const tint = Math.pow(unit(y * 1.55), .58);
    const cloudFade = smooth(unit(y * 10)) * (1 - smooth(unit((y - .52) * 2.7)));
    for (let col = 0; col < w; col++) {
      const u = (col + .5) / w;
      const longitude = (u - .5) * 2 * Math.PI;
      const x = Math.cos(longitude) * horizontal;
      const z = Math.sin(longitude) * horizontal;
      const facing = unit(x * direction.x + y * direction.y + z * direction.z);
      const glow = Math.pow(facing, 14) * .46 + Math.pow(facing, 185) * .36;
      const disc = smooth(unit((facing - .99958) * 7300));
      const azimuth = (u + cloudOffset) % 1;
      const noise = cloudNoise(azimuth * 12, v * 22, 12) * .47
        + cloudNoise(azimuth * 24, v * 43, 24) * .29
        + cloudNoise(azimuth * 48, v * 85, 48) * .16
        + cloudNoise(azimuth * 96, v * 163, 96) * .08;
      const cloud = smooth(unit((noise - .50) * 4.0)) * cloudFade * .84;
      const base = (row * w + col) * 4;
      for (let channel = 0; channel < 3; channel++) {
        const blue = blend(horizon[channel], sky[channel], tint);
        const air = blend(blue, sunlight[channel], glow);
        const high = blend(air, 248 - 17 * channel * glow, cloud);
        const ground = blend(horizon[channel], 79 + 6 * channel, unit(-y * 2.4));
        image.data[base + channel] = y >= 0 ? blend(high, 255, disc) : ground;
      }
      image.data[base + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function outdoorLight(scene, world) {
  const direction = new THREE.Vector3(...world.sun).normalize();
  const sky = skyTexture(world, direction);
  scene.background = sky;
  scene.environment = sky;
  scene.environmentIntensity = .64;
  scene.fog = new THREE.Fog(world.haze, world.fogNear, world.fogFar);

  const ambient = new THREE.HemisphereLight(0xd9edff, 0x97826d, .68);
  const sun = new THREE.DirectionalLight(world.sunColor, world.coastline ? 3.35 : 3.55);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -39, right: 39, top: 39, bottom: -39, near: .8, far: 177 });
  sun.shadow.normalBias = .028;
  sun.shadow.bias = -.00013;
  sun.shadow.radius = 1.6;
  scene.add(ambient, sun, sun.target);

  return {
    update(x, z) {
      const anchorX = Math.round(x / 2) * 2;
      const anchorZ = Math.round(z / 2) * 2;
      sun.target.position.set(anchorX, 0, anchorZ);
      sun.position.copy(sun.target.position).addScaledVector(direction, 83);
    },
    destroy() {
      sun.shadow.dispose();
      scene.remove(ambient, sun, sun.target);
      sky.dispose();
    },
  };
}

export function carReflections(renderer, scene) {
  const target = new THREE.WebGLCubeRenderTarget(128, {
    type: renderer.extensions.has('EXT_color_buffer_float') ? THREE.HalfFloatType : THREE.UnsignedByteType,
  });
  const camera = new THREE.CubeCamera(.20, 115, target);
  let previousX = Infinity;
  let previousZ = Infinity;

  return {
    texture: target.texture,
    invalidate() {
      previousX = Infinity;
      previousZ = Infinity;
    },
    update(x, z, player, overlays) {
      if (Math.hypot(x - previousX, z - previousZ) < 18) return;
      previousX = x;
      previousZ = z;
      const saveShadows = renderer.shadowMap.autoUpdate;
      const savePlayer = player.visible;
      const saveOverlays = overlays.visible;
      renderer.shadowMap.autoUpdate = false;
      player.visible = false;
      overlays.visible = false;
      camera.position.set(x, 1.56, z);
      try {
        camera.update(renderer, scene);
      } finally {
        player.visible = savePlayer;
        overlays.visible = saveOverlays;
        renderer.shadowMap.autoUpdate = saveShadows;
      }
    },
  };
}
