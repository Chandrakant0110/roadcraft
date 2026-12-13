import * as THREE from 'three';
import { VEHICLES } from './content.js';

const box = new THREE.BoxGeometry(1, 1, 1);
const tireGeometry = new THREE.CylinderGeometry(.379, .379, .244, 28);
const rimGeometry = new THREE.CylinderGeometry(.260, .260, .255, 24);
const brakeGeometry = new THREE.CylinderGeometry(.217, .217, .259, 22);
const hubGeometry = new THREE.CylinderGeometry(.074, .074, .293, 14);
const underCar = new THREE.PlaneGeometry(1, 1);
const surface = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const rubber = surface(0x171b1e, .88);
const dark = surface(0x161c20, .62);
const grill = surface(0x283239, .49, .34);
const chrome = surface(0xaaaeb4, .23, .75);
const windowSeal = new THREE.MeshStandardMaterial({ color: 0x161c20, roughness: .71, side: THREE.DoubleSide });
const rimDark = surface(0x313c45, .37, .54);
const brakeDisc = surface(0x505a63, .42, .58);
const lightBody = surface(0x6e211a, .26, .13);
const plate = surface(0xe4d9b3, .57);
const headlamp = new THREE.MeshStandardMaterial({ color: 0xf6ead5, emissive: 0xffebca, emissiveIntensity: .42, roughness: .28, metalness: .16 });
const running = new THREE.MeshStandardMaterial({ color: 0xae2317, emissive: 0xf73221, emissiveIntensity: .61, roughness: .27 });
const braking = new THREE.MeshStandardMaterial({ color: 0xfa4330, emissive: 0xff3a21, emissiveIntensity: 2.40, roughness: .24 });

const profiles = {
  hatch: {
    body: [[-2.06, .79, .39, .78], [-1.83, .91, .32, .89], [-1.46, .98, .32, .94], [-.55, .98, .32, .97],
      [1.24, .97, .32, .98], [1.77, .94, .33, .94], [2.04, .79, .42, .79]],
    cabin: [[-.87, .84, .82, .93], [-.24, .74, .86, 1.44], [-.03, .73, .86, 1.53],
      [.92, .72, .86, 1.51], [1.28, .75, .86, 1.42], [1.65, .82, .85, .96]],
    axle: 1.27, lamps: .34, wheel: 1,
  },
  sedan: {
    body: [[-2.06, .78, .36, .67], [-1.82, .93, .28, .78], [-1.38, .98, .27, .84], [-.55, .97, .27, .90],
      [1.18, .98, .28, .91], [1.81, .92, .32, .88], [2.04, .83, .41, .74]],
    cabin: [[-1.02, .83, .75, .87], [-.33, .73, .77, 1.29], [-.11, .71, .79, 1.36],
      [.48, .71, .80, 1.35], [.88, .73, .79, 1.23], [1.45, .81, .77, .89]],
    axle: 1.25, lamps: .48, wheel: 1.02,
  },
  suv: {
    body: [[-2.06, .84, .48, .91], [-1.87, .96, .41, 1.06], [-1.58, .99, .36, 1.15], [-.60, .97, .36, 1.15],
      [1.31, .99, .36, 1.15], [1.87, .97, .39, 1.08], [2.04, .88, .49, .93]],
    cabin: [[-.88, .88, .99, 1.11], [-.34, .77, 1.02, 1.72], [-.18, .76, 1.02, 1.82],
      [1.09, .76, 1.02, 1.82], [1.40, .79, 1.02, 1.72], [1.70, .87, 1.00, 1.13]],
    axle: 1.25, lamps: .29, wheel: 1.16,
  },
};

function part(group, material, width, height, depth, x, y, z) {
  const mesh = new THREE.Mesh(box, material);
  mesh.scale.set(width, height, depth);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function shellGeometry(sections) {
  const vertices = sections.flatMap(([z, w, floor, roof]) => [
    -w * .78, floor, z, w * .78, floor, z,
    w * .97, floor + .09, z, w, floor + .20, z, w * .998, roof - .13, z, w * .96, roof - .045, z,
    w * .83, roof, z, -w * .83, roof, z, -w * .96, roof - .045, z, -w * .998, roof - .13, z,
    -w, floor + .20, z, -w * .97, floor + .09, z,
  ]);
  const sides = 12;
  const indices = [];
  for (let row = 0; row < sections.length - 1; row++) {
    for (let column = 0; column < sides; column++) {
      const a = row * sides + column;
      const b = row * sides + (column + 1) % sides;
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }
  const geometry = new THREE.BufferGeometry();
  const last = (sections.length - 1) * sides;
  for (let column = 1; column < sides - 1; column++) indices.push(0, column + 1, column, last, last + column, last + column + 1);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function glassPanel(group, material, corners, owned) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(corners.flat(), 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry, material));
  owned.push(geometry);
}

function windshield(group, material, a, b, outward, owned) {
  const corners = [a, b].map(([z, w, , roof]) => [z + outward * .011, w * .83, roof + .025]);
  const [[az, aw, ay], [bz, bw, by]] = corners;
  const outer = [[-aw, ay, az], [aw, ay, az], [bw, by, bz], [-bw, by, bz]];
  const centerY = (ay + by) / 2;
  const centerZ = (az + bz) / 2;
  glassPanel(group, windowSeal, outer.map(([x, y, z]) => [
    x * 1.029, centerY + (y - centerY) * 1.056, centerZ + (z - centerZ) * 1.056 - outward * .003,
  ]), owned);
  glassPanel(group, material, outer, owned);
}

function sectionAt(profile, z) {
  const index = Math.max(0, profile.findIndex(row => row[0] >= z) - 1);
  const first = profile[index];
  const second = profile[index + 1];
  const t = (z - first[0]) / (second[0] - first[0]);
  return first.map((value, coordinate) => THREE.MathUtils.lerp(value, second[coordinate], t));
}

function sideWindow(group, material, profile, side, positions, owned) {
  glassPanel(group, material, positions.map(([z, high]) => {
    const [, width, floor, roof] = sectionAt(profile, z);
    return [side * (width + .008), high ? roof - .115 : floor + .16, z];
  }), owned);
}

function shadeMaterial() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.scale(32, 48);
  const fade = ctx.createRadialGradient(1, 1, .37, 1, 1, 1);
  fade.addColorStop(0, 'rgba(13,20,27,.63)');
  fade.addColorStop(.65, 'rgba(13,20,27,.35)');
  fade.addColorStop(1, 'rgba(13,20,27,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 2, 2);
  return new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -1, toneMapped: false,
  });
}

const generated = new Map();
let roadShadow;

function modelGeometry(id) {
  if (!generated.has(id)) {
    const profile = profiles[id];
    generated.set(id, { body: shellGeometry(profile.body), cabin: shellGeometry(profile.cabin) });
  }
  return generated.get(id);
}

function buildWheels(group, profile, detailed) {
  const tires = [];
  for (const side of [-1, 1]) {
    for (const axle of [-1, 1]) {
      const hinge = new THREE.Group();
      hinge.position.set(side * .88, .383 * profile.wheel, axle * profile.axle);
      hinge.scale.setScalar(profile.wheel);
      const wheel = new THREE.Group();
      for (const [geometry, material] of [[tireGeometry, rubber], [rimGeometry, detailed ? rimDark : chrome], [hubGeometry, rimDark]]) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.z = Math.PI / 2;
        mesh.castShadow = material === rubber;
        mesh.receiveShadow = true;
        wheel.add(mesh);
      }
      if (detailed) {
        const rotor = new THREE.Mesh(brakeGeometry, brakeDisc);
        rotor.rotation.z = Math.PI / 2;
        wheel.add(rotor);
        for (let n = 0; n < 5; n++) {
          const angle = n * Math.PI * .4;
          const spoke = part(wheel, chrome, .038, .147, .043, side * .14, Math.cos(angle) * .143, Math.sin(angle) * .143);
          spoke.rotation.x = angle;
        }
      }
      hinge.add(wheel);
      group.add(hinge);
      tires.push({ hinge, wheel, front: axle < 0 });
    }
  }
  return tires;
}

export function makeCar(scene, id, color = VEHICLES[id].color, reflection = null) {
  const profile = profiles[id];
  const spec = VEHICLES[id];
  const detailed = Boolean(reflection);
  const paint = detailed
    ? new THREE.MeshPhysicalMaterial({ color, roughness: .30, metalness: .29, clearcoat: .94, clearcoatRoughness: .13, envMap: reflection, envMapIntensity: 1.36 })
    : surface(color, .39, .20);
  const tintGlass = new THREE.MeshStandardMaterial({
    color: 0x364b58, roughness: .16, metalness: .64, envMap: reflection, envMapIntensity: 1.5, side: THREE.DoubleSide,
  });
  const owned = [paint, tintGlass];
  const group = new THREE.Group();
  const model = new THREE.Group();
  model.scale.set(spec.width / 2.01, 1, spec.length / 4.09);
  group.add(model);

  const suspension = new THREE.Group();
  suspension.position.y = .48;
  const cabin = new THREE.Group();
  cabin.position.y = -.48;
  suspension.add(cabin);
  model.add(suspension);

  roadShadow ??= shadeMaterial();
  const shadow = new THREE.Mesh(underCar, roadShadow);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = .013;
  shadow.scale.set(3.18, 5.3, 1);
  model.add(shadow);

  const shells = modelGeometry(id);
  for (const geometry of [shells.body, shells.cabin]) {
    const mesh = new THREE.Mesh(geometry, paint);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    cabin.add(mesh);
  }

  const roof = profile.cabin;
  const [frontSill, frontTop, roofStart, roofEnd, rearTop, rearSill] = roof;
  windshield(cabin, tintGlass, sectionAt(roof, frontSill[0] + .10), sectionAt(roof, frontTop[0] - .042), -1, owned);
  windshield(cabin, tintGlass, sectionAt(roof, rearTop[0] + .040), sectionAt(roof, rearSill[0] - .065), 1, owned);
  const lampY = profile.body.at(-1)[3] - .055;
  for (const side of [-1, 1]) {
    sideWindow(cabin, tintGlass, roof, side, [[frontSill[0] + .19, false], [frontTop[0] - .045, true], [roofStart[0] + .28, true], [roofStart[0] + .28, false]], owned);
    sideWindow(cabin, tintGlass, roof, side, [[roofStart[0] + .37, false], [roofStart[0] + .37, true], [roofEnd[0] + .12, true], [rearSill[0] - .14, false]], owned);
    const mirrorHeight = frontSill[3] + .026;
    part(cabin, dark, .104, .051, .14, side * .956, mirrorHeight, frontSill[0] + .087);
    part(cabin, paint, .20, .098, .175, side * 1.012, mirrorHeight + .052, frontSill[0] + .088);
    part(cabin, grill, .135, .063, .022, side * 1.032, mirrorHeight + .046, frontSill[0] + .176);
    part(cabin, dark, .034, .063, 2.33, side * .97, profile.body[3][2] + .098, .05);
    for (const offset of [.19, .87]) part(cabin, chrome, .031, .026, .145, side * .983, profile.body[3][3] - .11, offset);
    if (id === 'suv') part(cabin, dark, .063, .048, 1.56, side * .50, 1.85, .46);
  }

  const bumperHeight = profile.body.at(-1)[2] + .076;
  const nose = profile.body[0][3];
  part(cabin, dark, 1.53, .14, .13, 0, bumperHeight, 2.01);
  part(cabin, chrome, id === 'sedan' ? 1.41 : 1.21, .018, .052, 0, bumperHeight - .040, 2.076);
  part(cabin, grill, 1.51, .115, .16, 0, profile.body[0][2] + .09, -2.016);
  part(cabin, grill, .85, .105, .084, 0, nose - .117, -2.058);
  part(cabin, chrome, .79, .015, .018, 0, nose - .116, -2.098);
  part(cabin, chrome, .86, .025, .037, 0, lampY + .009, 2.047);
  part(cabin, plate, .425, .142, .031, 0, bumperHeight + .140, 2.059);
  if (detailed) {
    for (const x of [-.120, -.067, .007, .065, .122]) part(cabin, dark, .023, .053, .012, x, bumperHeight + .139, 2.080);
  }
  const tail = [];
  for (const side of [-1, 1]) {
    part(cabin, lightBody, profile.lamps + .032, id === 'suv' ? .183 : .136, .069, side * .62, lampY, 2.008);
    tail.push(part(cabin, running, profile.lamps, id === 'suv' ? .139 : .063, .049, side * .62, lampY + .011, 2.042));
    part(cabin, chrome, profile.lamps * .51, .018, .052, side * .65, lampY - .036, 2.042);
    part(cabin, headlamp, .311, .067, .061, side * .65, nose - .093, -2.05);
  }
  const tires = buildWheels(model, profile, detailed);
  scene.add(group);

  return {
    group,
    destroy() {
      scene.remove(group);
      for (const resource of owned) resource.dispose();
    },
    reset() {
      suspension.rotation.set(0, 0, 0);
      for (const { wheel, hinge } of tires) {
        wheel.rotation.x = 0;
        hinge.rotation.y = 0;
      }
    },
    move(x, z, angle, speed, steer, brake, dt, acceleration = 0, elevation = 0) {
      group.position.set(x, .01 + elevation, z);
      group.rotation.y = -angle;
      const easing = 1 - Math.exp(-dt * 7);
      suspension.rotation.x = THREE.MathUtils.lerp(suspension.rotation.x, acceleration * .0033, easing);
      suspension.rotation.z = THREE.MathUtils.lerp(suspension.rotation.z, steer * Math.min(Math.abs(speed) / 7, 1) * .13, easing);
      for (const { hinge, wheel, front } of tires) {
        hinge.rotation.y = front ? -steer : 0;
        wheel.rotation.x -= speed * dt / (.379 * profile.wheel);
      }
      for (const light of tail) light.material = brake ? braking : running;
    },
  };
}
