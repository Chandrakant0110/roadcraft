import * as THREE from 'three';

const box = new THREE.BoxGeometry(1, 1, 1);
const tireGeometry = new THREE.CylinderGeometry(.379, .379, .235, 16);
const rimGeometry = new THREE.CylinderGeometry(.233, .233, .244, 14);
const hubGeometry = new THREE.CylinderGeometry(.096, .096, .251, 12);
const material = (color, flat = false) => flat ? new THREE.MeshBasicMaterial({ color }) : new THREE.MeshLambertMaterial({ color });

const rubber = material(0x252928);
const wheels = material(0xb5bdb6);
const wheelHub = material(0x515a57);
const trim = material(0x283c3b);
const glass = material(0x365762);
const headlamp = material(0xfff1c5, true);
const running = material(0xc24035, true);
const braking = material(0xff5233, true);
const plate = material(0xe8db9a);
const dark = material(0x1c2727);
const materials = new Map();

function paintFor(color) {
  if (!materials.has(color)) {
    const tint = new THREE.Color(color);
    materials.set(color, { body: material(tint), top: material(tint.clone().lerp(new THREE.Color(0xcfdac1), .18)) });
  }
  return materials.get(color);
}

function part(group, surface, width, height, depth, x, y, z) {
  const mesh = new THREE.Mesh(box, surface);
  mesh.scale.set(width, height, depth);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

// Section rings define both the sloped hood and beveled rear corners.
function shellGeometry(sections) {
  const vertices = sections.flatMap(([z, width, floor, roof]) => [
    -width * .88, floor, z, width * .88, floor, z,
    width, floor + .14, z, width, roof - .07, z, width * .91, roof, z,
    -width * .91, roof, z, -width, roof - .07, z, -width, floor + .14, z,
  ]);
  const indices = [];
  for (let row = 0; row < sections.length - 1; row++) {
    for (let col = 0; col < 8; col++) {
      const a = row * 8 + col;
      const b = row * 8 + (col + 1) % 8;
      indices.push(a, b, a + 8, b, b + 8, a + 8);
    }
  }
  const last = (sections.length - 1) * 8;
  for (let col = 1; col < 7; col++) indices.push(0, col + 1, col, last, last + col, last + col + 1);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  const faceted = geometry.toNonIndexed();
  faceted.computeVertexNormals();
  geometry.dispose();
  return faceted;
}

const bodyShell = shellGeometry([
  [-2.06, .79, .38, .81], [-1.80, .94, .33, .91], [-.59, .98, .33, 1.00],
  [1.40, .97, .33, 1.00], [1.92, .89, .37, .93], [2.03, .76, .41, .80],
]);
const cabinShell = shellGeometry([
  [-.80, .83, .90, 1.02], [-.28, .75, .94, 1.47], [-.09, .74, .94, 1.52],
  [.87, .72, .94, 1.50], [1.24, .75, .94, 1.42], [1.62, .82, .91, 1.00],
]);
const tintGlass = new THREE.MeshLambertMaterial({ color: 0x496b72, side: THREE.DoubleSide });

function windowPanel(group, corners) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(corners.flat(), 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry, tintGlass));
}

export function makeCar(scene, color, hero = false) {
  const { body, top } = paintFor(color);
  const group = new THREE.Group();
  const bodyMesh = new THREE.Mesh(bodyShell, body);
  const cabinMesh = new THREE.Mesh(cabinShell, top);
  bodyMesh.castShadow = true;
  cabinMesh.castShadow = true;
  group.add(bodyMesh, cabinMesh);

  windowPanel(group, [[-.63, 1.044, -.77], [.63, 1.044, -.77], [.64, 1.435, -.321], [-.64, 1.435, -.321]]);
  windowPanel(group, [[-.633, 1.389, 1.28], [.633, 1.389, 1.28], [.675, 1.045, 1.601], [-.675, 1.045, 1.601]]);
  for (const side of [-1, 1]) {
    windowPanel(group, [[side * .839, 1.004, -.70], [side * .765, 1.421, -.27], [side * .758, 1.447, .32], [side * .832, 1.009, .31]]);
    windowPanel(group, [[side * .832, 1.009, .39], [side * .750, 1.459, .40], [side * .748, 1.416, 1.07], [side * .823, 1.006, 1.46]]);
    part(group, dark, .073, .070, .15, side * .981, .923, -.57);
    part(group, top, .19, .084, .163, side * 1.032, .953, -.57);
    part(group, trim, .026, .060, 2.64, side * .967, .65, .13);
    part(group, top, .029, .029, .22, side * .97, .901, .53);
    part(group, trim, .067, .044, 1.0, side * .46, 1.522, .39);
  }
  part(group, trim, 1.55, .16, .17, 0, .51, 1.992);
  part(group, wheels, 1.46, .044, .10, 0, .408, 2.021);
  part(group, trim, 1.60, .14, .16, 0, .53, -2.015);
  part(group, dark, .67, .101, .065, 0, .68, -2.053);
  part(group, glass, .75, .051, .044, 0, .79, 2.034);
  part(group, plate, .43, .14, .034, 0, .635, 2.064);
  if (hero) {
    for (const x of [-.105, -.036, .045, .125]) part(group, dark, .033, .053, .013, x, .637, 2.085);
  }

  const tail = [];
  const tires = [];
  for (const side of [-1, 1]) {
    part(group, trim, .35, .16, .065, side * .64, .746, 2.004);
    tail.push(part(group, running, .295, .106, .062, side * .64, .752, 2.032));
    part(group, headlamp, .301, .101, .061, side * .64, .735, -2.05);
    for (const ax of [-1, 1]) {
      const hinge = new THREE.Group();
      hinge.position.set(side * .888, .393, ax * 1.26);
      const wheel = new THREE.Group();
      for (const [geometry, surface] of [[tireGeometry, rubber], [rimGeometry, wheels], [hubGeometry, wheelHub]]) {
        const mesh = new THREE.Mesh(geometry, surface);
        mesh.rotation.z = Math.PI / 2;
        mesh.castShadow = surface === rubber;
        wheel.add(mesh);
      }
      hinge.add(wheel);
      group.add(hinge);
      tires.push({ hinge, wheel, front: ax < 0 });
    }
  }
  scene.add(group);
  return {
    group,
    reset() {
      for (const { wheel, hinge } of tires) {
        wheel.rotation.x = 0;
        hinge.rotation.y = 0;
      }
    },
    move(x, z, angle, speed, steer, brake, dt) {
      group.position.set(x, .012, z);
      group.rotation.y = -angle;
      for (const { hinge, wheel, front } of tires) {
        hinge.rotation.y = front ? -steer : 0;
        wheel.rotation.x -= speed * dt / .379;
      }
      for (const light of tail) light.material = brake ? braking : running;
    },
  };
}
