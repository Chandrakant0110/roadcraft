import * as THREE from 'three';

const rgb = hex => [hex >> 16 & 255, hex >> 8 & 255, hex & 255];
const blend = (a, b, t) => a + (b - a) * t;
const unit = value => Math.max(0, Math.min(1, value));
const smooth = value => value * value * (3 - 2 * value);

// Filter the directional depth map with a penumbra estimated from its blockers.
export function enableSoftSunShadows() {
  const source = THREE.ShaderChunk.shadowmap_pars_fragment;
  const start = source.indexOf('#if defined( SHADOWMAP_TYPE_PCF )', source.indexOf('float getShadow('));
  const end = source.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )', start);
  if (start < 0 || end < 0) return;
  const filter = `#if defined( SHADOWMAP_TYPE_PCF )
    vec2 texel = 1.0 / shadowMapSize;
    vec2 disk[12] = vec2[12](
      vec2(-0.52, -0.85), vec2(0.13, -0.94), vec2(0.71, -0.68),
      vec2(0.97, -0.16), vec2(0.82, 0.53), vec2(0.32, 0.91),
      vec2(-0.31, 0.94), vec2(-0.86, 0.51), vec2(-0.93, -0.12),
      vec2(-0.29, -0.26), vec2(0.37, -0.21), vec2(-0.03, 0.42)
    );
    float blockerGap = 0.0;
    float blockers = 0.0;
    for (int i = 0; i < 9; ++i) {
      vec2 sampleUv = shadowCoord.xy + disk[i] * texel * 5.3;
      float depth = unpackRGBAToDepth(texture2D(shadowMap, sampleUv));
      #ifdef USE_REVERSED_DEPTH_BUFFER
        float gap = depth - shadowCoord.z;
      #else
        float gap = shadowCoord.z - depth;
      #endif
      float occludes = step(0.00021, gap);
      blockerGap += max(0.0, gap) * occludes;
      blockers += occludes;
    }
    float radius = clamp(0.90 + blockerGap / max(1.0, blockers) * shadowRadius, 0.9, 8.0);
    shadow = texture2DCompare(shadowMap, shadowCoord.xy, shadowCoord.z) * 2.0;
    for (int i = 0; i < 12; ++i) {
      shadow += texture2DCompare(shadowMap, shadowCoord.xy + disk[i] * texel * radius, shadowCoord.z);
    }
    shadow *= 1.0 / 14.0;
    vec2 edge = min(shadowCoord.xy, 1.0 - shadowCoord.xy);
    shadow = mix(1.0, shadow, smoothstep(0.0, 0.052, min(edge.x, edge.y)));
  `;
  THREE.ShaderChunk.shadowmap_pars_fragment = source.slice(0, start) + filter + source.slice(end);
}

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
  const lightRight = new THREE.Vector3(0, 1, 0).cross(direction).normalize();
  const lightUp = new THREE.Vector3().crossVectors(direction, lightRight);
  const sky = skyTexture(world, direction);
  scene.background = sky;
  scene.environment = sky;
  scene.environmentIntensity = .64;
  scene.fog = new THREE.Fog(world.haze, world.fogNear, world.fogFar);

  const ambient = new THREE.HemisphereLight(0xd9edff, 0x97826d, .68);
  const sun = new THREE.DirectionalLight(world.sunColor, world.coastline ? 3.35 : 3.55);
  const extent = 46;
  const resolution = matchMedia('(pointer: coarse)').matches ? 2048 : 3072;
  const texel = extent * 2 / resolution;
  const far = 176;
  sun.castShadow = true;
  sun.shadow.mapSize.set(resolution, resolution);
  Object.assign(sun.shadow.camera, { left: -extent, right: extent, top: extent, bottom: -extent, near: .8, far });
  sun.shadow.normalBias = .021;
  sun.shadow.bias = -.000115;
  sun.shadow.radius = far * .008 / texel;
  scene.add(ambient, sun, sun.target);

  return {
    update(x, z, heading) {
      const target = sun.target.position;
      target.set(x + Math.sin(heading) * 13, 0, z - Math.cos(heading) * 13);
      const horizontal = target.dot(lightRight);
      const vertical = target.dot(lightUp);
      target.addScaledVector(lightRight, Math.round(horizontal / texel) * texel - horizontal);
      target.addScaledVector(lightUp, Math.round(vertical / texel) * texel - vertical);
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
