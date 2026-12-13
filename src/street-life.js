import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { BLOCK } from './content.js';

// One pool across district changes. Each path stays on a single sidewalk.
export function streetLife(scene, maps, repaint) {
  const loader = new GLTFLoader();
  const walkers = [];
  for (const data of Object.values(globalThis.roadcraftWalkers)) {
    const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0));
    loader.parse(bytes.buffer, '', ({scene:person}) => {
      for (let i=0;i<3;i++) {
        const model = clone(person);
        const bones = {};
        model.traverse(part => {
          if (part.isBone) bones[part.name] = part;
          if (part.isMesh) part.castShadow = true;
        });
        model.visible = false;
        scene.add(model);
        walkers.push({model,bones});
      }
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

  return sim => {
    const {world,car,seconds:t} = sim;
    let n=0;
    if (!world.expressway) {
      const cx = Math.round(car.x/BLOCK)*BLOCK;
      const cz = Math.round(car.z/BLOCK)*BLOCK;
      for (const dx of [0,-BLOCK,BLOCK]) for (const dz of [0,-BLOCK,BLOCK]) {
        const z = cz+dz;
        if (z < world.north || z >= world.south) continue;
        for (const side of [-1,1]) {
          const x = cx+dx+side*7.73;
          if (x <= world.west || x >= world.lastStreet || Math.hypot(x-car.x,z+29-car.z)>70 || n>=walkers.length) continue;
          const {model,bones} = walkers[n++];
          const phase = (t*1.25 + Math.abs(z*.39+x*.83) + (side>0?35:2))%68;
          const stride = Math.sin(phase*4.8);
          model.visible = true;
          model.position.set(x,.19+.036*stride*stride,z+12+Math.min(phase,68-phase));
          model.rotation.y = phase<34 ? 0 : Math.PI;
          for (const s of ['L','R']) {
            const swing = s==='L' ? stride : -stride;
            bones['thigh'+s].rotation.x = swing*.39;
            bones['shin'+s].rotation.x = Math.max(0,swing)*.36;
            bones['upperarm'+s].rotation.x = -swing*.32;
            bones['forearm'+s].rotation.x = -.26;
          }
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
