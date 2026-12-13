import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { groundHeight, VEHICLES } from './content.js';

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
  let avatar;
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
      if (!avatar) {
        const model=clone(person), bones={};
        model.traverse(part=>{
          if (part.isBone) bones[part.name]=part;
          if (part.isMesh) part.castShadow=true;
        });
        model.visible=false;
        scene.add(model);
        avatar={model,bones};
      }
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
    const driver=sim.driver;
    const seat=drivers.get(player.group);
    if (seat) seat.visible=!driver.outside;
    player.openDoor?.(driver.door,driver.side);
    if (avatar) {
      avatar.model.visible=driver.outside;
      if (driver.outside) {
        walk(avatar,driver.x,driver.z,Math.PI-driver.facing,driver.stride,
          groundHeight(sim.world,driver.x,driver.z)+.02);
        avatar.bones.spine1.rotation.x=driver.transition ? .4 : 0;
      }
    }
    traffic.forEach(({group},i) => {
      if (group.visible) occupy(group,sim.traffic[i].id,i);
    });
    const {car,seconds:t} = sim;
    // Keep the same character through the impact, fall and recovery.
    const visible = sim.nearby.slice(0,walkers.length);
    for (const w of walkers) {
      if (!visible.includes(w.person)) {
        w.person=null;
        w.model.visible=false;
      }
    }
    for (const p of visible) {
      const w=walkers.find(w=>w.person===p) ?? walkers.find(w=>!w.person);
      w.person=p;
      walk(w,p.x,p.z,p.heading,p.stride,p.y+(p.lift||0));
      const fall=p.fall||0;
      w.model.rotation.order='YXZ';
      w.model.rotation.x=fall*1.51;
      w.model.position.y+=fall*.22;
      w.bones.upperarmL.rotation.z=fall*1.18;
      w.bones.upperarmR.rotation.z=-fall*1.18;
      w.bones.shinL.rotation.x+=fall*.6;
      w.bones.thighR.rotation.x-=fall*.4;
    }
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
