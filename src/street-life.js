import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { BLOCK, VEHICLES } from './content.js';

// Pose shared GLBs once for seats, then reuse their static skinned geometry.
function seated(person) {
  const copy = clone(person);
  for (const side of ['L','R']) {
    copy.getObjectByName('thigh'+side).rotation.x = -1.42;
    copy.getObjectByName('shin'+side).rotation.x = 1.14;
    copy.getObjectByName('upperarm'+side).rotation.x = -.87;
    copy.getObjectByName('forearm'+side).rotation.x = -.83;
  }
  copy.updateMatrixWorld(true);
  let mesh;
  copy.traverse(part=>{ if (part.isSkinnedMesh) mesh=part; });
  const geometry = mesh.geometry.clone();
  const position = geometry.attributes.position;
  const vertex = new THREE.Vector3();
  for (let i=0;i<position.count;i++) {
    mesh.getVertexPosition(i,vertex);
    position.setXYZ(i,vertex.x,vertex.y-.98,vertex.z);
  }
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return new THREE.Mesh(geometry,mesh.material);
}

function walk({model,bones}, x, z, heading, stride, elevation) {
  model.visible = true;
  model.position.set(x,elevation+.036*stride*stride,z);
  model.rotation.y = heading;
  for (const s of ['L','R']) {
    const swing = s==='L' ? stride : -stride;
    bones['thigh'+s].rotation.x = swing*.39;
    bones['shin'+s].rotation.x = Math.max(0,swing)*.36;
    bones['upperarm'+s].rotation.x = -swing*.32;
    bones['forearm'+s].rotation.x = -.26;
  }
}

export function streetLife(scene, maps, repaint) {
  const loader = new GLTFLoader();
  const walkers = [];
  const seats = [];
  const drivers = new WeakMap();
  function occupy(group,id,index) {
    if (!seats.length || drivers.has(group)) return;
    const spec = VEHICLES[id];
    const driver = seats[index%seats.length].clone();
    driver.rotation.y = Math.PI;
    driver.scale.setScalar(.87);
    driver.position.set(-.36,spec.height-.84,-(spec.body?.bPillarZ ?? 0)+.09);
    group.add(driver);
    drivers.set(group,driver);
  }
  for (const data of Object.values(globalThis.roadcraftWalkers)) {
    const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
    loader.parse(bytes.buffer, '', ({scene:person}) => {
      seats.push(seated(person));
      for (let i=0;i<5;i++) {
        const model = clone(person);
        const bones = {};
        model.traverse(part => {
          if (part.isBone) bones[part.name] = part;
          if (part.isMesh) part.castShadow = true;
        });
        model.visible = false;
        scene.add(model);
        walkers.push({model,bones,slot:i});
      }
      walkers.sort((a,b)=>a.slot-b.slot);
      repaint();
    }, console.warn);
  }
  delete globalThis.roadcraftWalkers;

  const plank = new THREE.BoxGeometry(1.95,.25,.12);
  const timber = new THREE.MeshStandardMaterial({map:maps.weathered_brown_planksColor});
  const paint = new THREE.MeshStandardMaterial({color:0xff5d13});
  const pool = [];
  function makeBarrier() {
    const group = new THREE.Group();
    for (let i=0;i<6;i++) {
      const board = new THREE.Mesh(plank,i===2 ? paint : timber);
      board.castShadow = true;
      group.add(board);
    }
    scene.add(group);
    return group;
  }

  return (sim,player,traffic) => {
    occupy(player.group,sim.vehicleId,0);
    traffic.forEach(({group},i) => {
      if (group.visible) occupy(group,sim.traffic[i].id,i);
    });
    const {world,car,seconds:t} = sim;
    let n=0;
    if (!world.expressway) {
      for (const c of sim.crossings) {
        if (n>=walkers.length || Math.hypot(c.x-car.x,c.z-car.z)>74) continue;
        const curb = Math.abs(c.offset)>6.8;
        walk(walkers[n++],c.x,c.z+c.offset,c.direction<0 ? Math.PI : 0,
          Math.abs(c.offset)<8 ? Math.sin(c.offset*4.8) : 0,curb ? .19 : .01);
      }
      const cx = Math.round(car.x/BLOCK)*BLOCK;
      const cz = Math.round(car.z/BLOCK)*BLOCK;
      for (const dx of [0,-BLOCK,BLOCK]) for (const dz of [0,-BLOCK,BLOCK]) {
        const z = cz+dz;
        if (z < world.north || z >= world.south) continue;
        for (const side of [-1,1]) {
          const x = cx+dx+side*7.73;
          if (x <= world.west || x >= world.lastStreet || Math.hypot(x-car.x,z+29-car.z)>70 || n>=walkers.length) continue;
          const phase = (t*1.25 + Math.abs(z*.39+x*.83) + (side>0?35:2))%68;
          walk(walkers[n++],x,z+12+Math.min(phase,68-phase),phase<34 ? 0 : Math.PI,Math.sin(phase*4.8),.19);
        }
      }
    }
    for (;n<walkers.length;n++) walkers[n].model.visible = false;
    for (let i=0;i<Math.max(pool.length,sim.barriers.length);i++) {
      const group = pool[i] ??= makeBarrier();
      const item = sim.barriers[i];
      group.visible = !!item && t-item.hit<2 && Math.hypot(item.x-car.x,item.z-car.z)<110;
      if (!group.visible) continue;
      group.position.set(item.x,0,item.z);
      const age = Math.max(0,t-item.hit);
      group.children.forEach((board,j)=>{
        const post = j>=4;
        const height = post ? .56 : .22+j*.25;
        board.scale.x = post ? .58 : 1;
        board.position.set((post ? (j===4 ? -.76 : .76) : 0) + (j-2.5)*age,
          Math.max(.13,height+age*(3+j*.72-6*age)),(post ? .14 : 0)+item.push*age*(1+j*.13));
        board.rotation.set(age*(j+2),age*(j-2),(post ? Math.PI/2 : 0)+age*(4-j));
      });
    }
  };
}
