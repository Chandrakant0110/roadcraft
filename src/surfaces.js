import * as THREE from 'three';

export const asphaltTile = 3.8;

export function loadSurfaceMaps(repaint) {
  const sources = globalThis.roadcraftSurfaceImages ?? {};
  const loader = new THREE.TextureLoader();
  return Object.fromEntries(Object.entries(sources).map(([name, uri]) => {
    const texture = loader.load(uri, repaint);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    if (name.endsWith('SkyColor')) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
    }
    texture.anisotropy = 8;
    if (name.endsWith('Color')) texture.colorSpace = THREE.SRGBColorSpace;
    return [name, texture];
  }));
}

export function asphaltMaterial(maps) {
  return new THREE.MeshStandardMaterial({
    color: maps.asphaltColor ? 0xf2f0eb : 0x454649,
    map: maps.asphaltColor,
    normalMap: maps.asphaltNormal,
    normalScale: new THREE.Vector2(.31, .31),
    roughnessMap: maps.asphaltRoughness,
    roughness: .92,
    envMapIntensity: .52,
  });
}

export function concreteMaterial(maps) {
  const material = new THREE.MeshStandardMaterial({
    map: maps.concreteColor,
    normalMap: maps.concreteNormal,
    normalScale: new THREE.Vector2(.41, .41),
    roughnessMap: maps.concreteRoughness,
    roughness: .96,
    envMapIntensity: .76,
  });

  // Match each facade's texel density to world dimensions even when boxes
  // share an instanced geometry and have different widths and heights.
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <uv_vertex>', `
      #include <uv_vertex>
      #ifdef USE_INSTANCING
        vec3 m = (instanceMatrix * vec4(position, 1.0)).xyz;
        vec2 wallUv = (abs(normal.x) > 0.5 ? m.zy : (abs(normal.y) > 0.5 ? m.xz : m.xy)) / 4.0;
        #ifdef USE_MAP
          vMapUv = wallUv;
        #endif
        #ifdef USE_NORMALMAP
          vNormalMapUv = wallUv;
        #endif
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = wallUv;
        #endif
      #endif
    `);
    if (!maps.concreteNormal) return;
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
      #ifdef USE_MAP
        vec3 aggregate = texture2D(map, vMapUv).rgb;
        diffuseColor.rgb *= clamp(aggregate * 1.04 + 0.43, 0.0, 1.2);
      #endif
    `);
  };
  material.customProgramCacheKey = () => maps.concreteNormal ? 'cement' : 'masonry';
  return material;
}
