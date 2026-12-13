import { buildCar } from './details.js';
import { Geo } from './body.js';
import * as THREE from 'three';
import { buildSupercarV2 } from './supercar_v2.js';
import { SUPERCAR_V2 } from './specs_v2.js';

// Keep the original geometry in model space for Roadcraft's steering and suspension rig.
export function furia(body, level = 2) {
  const model = new THREE.Group();
  const car = body ? buildCar(body,level) : buildSupercarV2(SUPERCAR_V2, 2);
  const palette = {
    glass: { name:'Glass', transparent:true, opacity:.39, depthWrite:false, color:0x486079, metalness:.32, roughness:.18 },
    trim: {color:0x1a1d24, roughness:.52},
    dark: {color:0x090c11},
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
  const doors = {};
  if (level===2) for (const side of ['L','R']) {
    const hinge=new THREE.Group(), pivot=car.anchors.door;
    hinge.name='Door'+side;
    hinge.position.set((side==='L'?1:-1)*Math.abs(pivot.xHinge),pivot.yHinge ?? 0,pivot.zHinge);
    model.add(hinge);
    doors['d'+side]=hinge;
  }
  const batches = new Map();
  for (const {parts} of [car, ...(car.extras ?? [])]) {
    for (const [name,geo] of parts.map) {
      const key = name.split(':').pop();
      if (key === 'decal') continue;
      const hinge=doors[name.split(':')[0]];
      if (hinge && geo.tris) {
        add(hinge,geo,key);
        hinge.children.at(-1).position.copy(hinge.position).multiplyScalar(-1);
        continue;
      }
      if (!batches.has(key)) batches.set(key,new Geo());
      batches.get(key).merge(geo);
    }
  }
  for (const [key,geo] of batches) add(model,geo,key);
  for (const {x,z,r,front} of car.anchors.wheels) {
    const wheel = new THREE.Group();
    wheel.name = 'Wheel_' + (front ? 'F' : 'R') + (x > 0 ? 'L' : 'R');
    wheel.position.set(x,r ?? body.wr,z);
    const hub = new THREE.Group();
    if (x < 0) hub.rotation.y = Math.PI;
    const parts = front ? car.wheel : (car.wheelR ?? car.wheel);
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
