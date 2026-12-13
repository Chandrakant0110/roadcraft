import * as THREE from 'three';
import { buildSupercarV2 } from './supercar_v2.js';
import { SUPERCAR_V2 } from './specs_v2.js';

// Keep the original geometry in model space for Roadcraft's steering and suspension rig.
export function furia() {
  const model = new THREE.Group();
  const car = buildSupercarV2(SUPERCAR_V2, 2);
  const palette = {
    paint: { name:'Paint', metalness:.43, roughness:.23 },
    tint: { name:'Glass', color:0x162534, metalness:.55, roughness:.15 },
    carbon: { color:0x232329, metalness:.32, roughness:.38 },
    metal: { metalness:.75, roughness:.29 },
    lamp_tail: { emissive:0xff1600, color:0xbb1100 },
    lamp_brake: { name:'LED_Red', color:0xd30900, emissive:0xff1000, emissiveIntensity:.35 },
    lamp_ind: { color:0xff9100 },
    lamp_drl: { emissive:0xe3f6ff },
  };
  const materials = new Map();
  function add(parent, geo, key) {
    if (!geo?.tris) return;
    if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({
      vertexColors:true, side:THREE.DoubleSide, ...palette[key],
    }));
    parent.add(new THREE.Mesh(geo.build(), materials.get(key)));
  }
  for (const {parts} of [car, ...car.extras]) {
    for (const [name,geo] of parts.map) add(model,geo,name.split(':').pop());
  }
  for (const {x,z,r,front} of car.anchors.wheels) {
    const wheel = new THREE.Group();
    wheel.name = 'Wheel_' + (front ? 'F' : 'R') + (x > 0 ? 'L' : 'R');
    wheel.position.set(x,r,z);
    const hub = new THREE.Group();
    if (x < 0) hub.rotation.y = Math.PI;
    const parts = front ? car.wheel : car.wheelR;
    add(hub,parts.tyre,'matte');
    add(hub,parts.rim,'metal');
    wheel.add(hub);
    model.add(wheel);
    const caliper = new THREE.Group();
    caliper.position.copy(wheel.position);
    caliper.rotation.y = hub.rotation.y;
    add(caliper,parts.fixed,'paint');
    model.add(caliper);
  }
  return model;
}
