import { treeShapes, foliage } from './trees.js';
import * as THREE from 'three';

import { cascade } from './cascade.js';
import { BLOCK, ROAD, WORLDS } from './content.js';
import { outdoorLight } from './lighting.js';
import { asphaltMaterial, asphaltTile, concreteMaterial } from './surfaces.js';

const geometries = {
  box: new THREE.BoxGeometry(1, 1, 1),
  pole: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
  ...treeShapes(),
};
// Reuse one geometry per house across all lots and map switches.
const unpack = (data, Type) => new Type(Uint8Array.from(atob(data), c => c.charCodeAt(0)).buffer);
const houses = globalThis.houses.map(([pos,normal,uv,index],i) => {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(unpack(pos,Float32Array),3));
  geo.setAttribute('normal',new THREE.BufferAttribute(unpack(normal,Float32Array),3));
  geo.setAttribute('uv',new THREE.BufferAttribute(unpack(uv,Float32Array),2));
  geo.setIndex(new THREE.BufferAttribute(unpack(index,Uint16Array),1));
  geo.computeBoundingBox();
  const size = geo.boundingBox.getSize(new THREE.Vector3());
  const center = geo.boundingBox.getCenter(new THREE.Vector3());
  geo.translate(-center.x,-geo.boundingBox.min.y,-center.z);
  const scale = Math.min(11,16/Math.max(size.x,size.z));
  geo.scale(scale,scale,scale);
  geometries['house'+i] = geo;
  return {shape:'house'+i, halfW:size.z*scale/2, halfD:size.x*scale/2};
});
delete globalThis.houses;

function neighborhood(put,solids,random,cx,cz) {
  put(cx,.195,cz,38,.04,38,0x799353);
  for (const side of [-1,1]) for (const row of [-1,1]) {
    const house = houses[Math.floor(random()*houses.length)];
    const x = cx+side*10, z = cz+row*9.6;
    put(x,.22,z,1,1,1,0xffffff,house.shape,true,side*Math.PI/2,'home');
    solids.push({x,z,halfW:house.halfW,halfD:house.halfD});
    put(cx+side*17,.22,z,5,.035,1.65,0xd1c7aa);
    put(x,.58,z+row*8.6,16,.77,.6,0x456736);
    put(cx+side*18,.74,z-2,.11,1,.11,0x474443);
    put(cx+side*18,1.25,z-2,.49,.31,.36,0x983927);
  }
}

const surfaces = {
  basic: new THREE.MeshStandardMaterial({ roughness: .89 }),
  glass: new THREE.MeshStandardMaterial({ roughness: .19, metalness: .50, envMapIntensity: 1.25 }),
};
const buildingColors = [0xd0b695, 0xcaa487, 0xe1cbb0, 0xb3b5a3, 0xe2d4b7, 0xaabfbe, 0xc29a7d];
const awningColors = [0xae6c4c, 0x567f69, 0xb99752, 0x5c828a];

function randomSource(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function batchGeometry(scene, materials = surfaces) {
  const batches = new Map();
  const scratch = new THREE.Object3D();
  const color = new THREE.Color();

  return {
    put(x, y, z, width, height, depth, tint, shape = 'box', shadow = false, angle = 0, surface = 'basic', post, pitch=0) {
      const key = shape + (shadow ? '-shadow' : '') + surface;
      if (!batches.has(key)) batches.set(key, { shape, shadow, surface, parts: [] });
      batches.get(key).parts.push([x, y, z, width, height, depth, tint, angle, post,pitch]);
    },
    finish() {
      for (const { shape, shadow, surface, parts } of batches.values()) {
        const mesh = new THREE.InstancedMesh(geometries[shape], materials[surface], parts.length);
        for (const [index, [x, y, z, sx, sy, sz, tint, angle, post,pitch]] of parts.entries()) {
          scratch.position.set(x, y, z);
          scratch.scale.set(sx, sy, sz);
          scratch.rotation.set(pitch,angle,0);
          scratch.updateMatrix();
          mesh.setMatrixAt(index, scratch.matrix);
          post?.parts.push({mesh,index,base:scratch.matrix.clone()});
          mesh.setColorAt(index, color.set(tint));
        }
        mesh.castShadow = shadow;
        mesh.receiveShadow = true;
        scene.add(mesh);
      }
    },
  };
}

function streets(put, world) {
  for (let x = world.west; x <= world.lastStreet; x += BLOCK) {
    for (let z = world.north; z <= world.south; z += BLOCK) {
      // Crosswalks sit on the four approaches, outside the junction.
      for (let stripe = -2; stripe <= 2; stripe++) {
        for (const end of [-1, 1]) {
          put(x + stripe * 1.83, .001, z + end * 8.0, .69, .014, 1.92, 0xd6d6c4);
          if (x < world.lastStreet || end < 0) put(x + end * 8.0, .001, z + stripe * 1.83, 1.92, .014, .69, 0xd6d6c4);
        }
      }
      if (z < world.south) {
        for (const edge of [-1, 1]) {
          put(x + edge * 6.3, 0, z + 29, .10, .014, 37, 0xa8ad9e);
          put(x + edge * .18, 0, z + 29, .095, .016, 37, 0xd6ac5b);
        }
        for (let offset = 13; offset < 48; offset += 6.7) {
          for (const edge of [-1, 1]) put(x + edge * 3.95, .002, z + offset, .085, .012, 2.25, 0xaab2a6);
        }
      }
      if (x < world.lastStreet) {
        for (const edge of [-1, 1]) {
          put(x + 29, 0, z + edge * 6.3, 37, .014, .10, 0xa8ad9e);
          put(x + 29, 0, z + edge * .18, 37, .016, .095, 0xd6ac5b);
        }
      }
    }
  }
}

function asphalt(scene, world, resources, maps) {
  const left = world.west - 19;
  const length = world.south - world.north + 41;
  const right = world.coastline ?? world.lastStreet + 19;
  const width = right - left;
  const geometry = new THREE.PlaneGeometry(width, length);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * width / asphaltTile, uv.getY(i) * length / asphaltTile);
  const material = asphaltMaterial(maps);
  resources.push(geometry, material);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set((left + right) / 2, -.009, (world.north + world.south) / 2);
  mesh.receiveShadow = true;
  scene.add(mesh);
}

function tree(put, solids, x, z, size, variant) {
  const colors = [0xc7df9e,0x99ba83,0xffe7a4,0x91b386,0xd7dba0];
  solids.push({x,z,radius:.18*size,kind:"tree"});
  const width = size*(.8+variant*.074);
  put(x,.18,z,width,size,width,0x59432d,'wood',true,variant);
  put(x,.18,z,width,size,width,colors[variant%5],'leaf',true,variant,'leaves');
  put(x, .24, z, 1.75 * size, .27, 1.75 * size, 0xb5aa8e);
  put(x, .38, z, 1.48 * size, .045, 1.48 * size, 0x717b53);
}

function breakable(put,solids,draw,x,z,value) {
  const post={x,z,localZ:z,radius:.14,kind:'pole',parts:[]};
  solids.push(post);
  draw((...args)=>{args[11]=post;put(...args);},x,z,value);
}

function animatePosts(posts,seconds) {
  for (const p of posts) {
    if (!p.hit && !p.tilt) continue;
    const t=p.hit ? Math.min(1,(seconds-p.hit.time)/.6) : 0;
    const tilt=t*t*(Math.PI/2);
    if (tilt===p.tilt) continue;
    p.tilt=tilt;
    const transform=new THREE.Matrix4().makeTranslation(p.x,.18,p.localZ);
    if (p.hit) {
      const a=p.hit.angle;
      transform.multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(-Math.cos(a),0,-Math.sin(a)),tilt));
    }
    transform.multiply(new THREE.Matrix4().makeTranslation(-p.x,-.18,-p.localZ));
    for (const {mesh,index,base} of p.parts) {
      mesh.setMatrixAt(index,new THREE.Matrix4().multiplyMatrices(transform,base));
      mesh.instanceMatrix.needsUpdate=true;
    }
  }
}

function lamp(put, x, z, side) {
  put(x, 2.83, z, .14, 5.3, .14, 0x546260, 'pole', true);
  put(x - side * .54, 5.43, z, 1.20, .115, .12, 0x546260);
  put(x - side * 1.12, 5.40, z, .73, .10, .29, 0x4b5c59);
  put(x - side * 1.12, 5.34, z, .53, .04, .22, 0xffedb1);
}

function signal(put, x, z, green) {
  put(x, 1.98, z, .12, 3.62, .12, 0x485957, 'pole', true);
  put(x, 3.82, z, .43, .81, .25, 0x344443);
  [green ? 0x8a5b4f : 0xf86e53, 0x997248, green ? 0xc1e972 : 0x617b4b].forEach((tint, index) => {
    for (const face of [-1, 1]) put(x, 4.06 - index * .22, z + face * .132, .21, .145, .035, tint);
  });
}

const shops = ['KITE   COFFEE', 'NORTH   BANK', 'MANGO   MART', 'STUDIO   09', 'RUSH   AUTO', 'LUNA   HOTEL'];
function signMaterial(name, index, resources) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = ['#a6381e','#152d37','#006855','#442641','#c84b1f','#1a374e'][index];
  ctx.fillRect(0,0,512,96);
  ctx.fillStyle = '#fff3cf';
  ctx.fillRect(14,10,484,2);
  ctx.fillRect(14,84,484,2);
  ctx.font = 'bold 45px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(name,256,64,465);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const sign = new THREE.MeshBasicMaterial({map, toneMapped:false});
  resources.push(map,sign);
  return sign;
}

function tower(put, solids, x, z, height, tint) {
  const w = 23, d = 27;
  solids.push({x,z,halfW:14,halfD:16});
  put(x,2,z,28,4,32,0x345369,'box',true,0,'glass');
  put(x,4,z,29,.7,33,0xd8cbb9);
  put(x,4+height/2,z,w,height,d,tint,'box',true,0,'glass');
  for (let y=5;y<height+4;y+=3.5) {
    put(x,y,z,w+.4,.38,d+.4,0x879da6);
  }
  for (const side of [-1,1]) {
    for(let i=-3;i<=3;i++) {
      put(x+side*11.65,4+height/2,z+i*4,.45,height,.45,0xc7c7ba);
      put(x+i*3.5,4+height/2,z+side*13.65,.45,height,.45,0xb0bcb9);
    }
    for(let i=-2;i<=2;i++) put(x+side*14,2,z+i*7,.71,4,.71,0xd6d0be);
  }
  put(x,height+4,z,24,1,28,0x293948);
  put(x,height+6,z,14,4,16,0x586676);
  put(x,height+11,z,.28,12,.28,0x545f68,'pole');
}

function building(put, solids, random, x, z, w, d, floors, tint, streetSide, colorChoice) {
  const height = floors * 2.67 + .77;
  const trim = colorChoice === 5 ? 0x8eaaa7 : 0xe3d5b9;
  const windowTint = colorChoice === 5 ? 0x638999 : 0x68777d;
  put(x, height / 2, z, w, height, d, 0xffffff, 'box', true, 0, ['brick','stone','brown','facade'][colorChoice%4]);
  solids.push({ x, z, halfW: w / 2, halfD: d / 2 });
  put(x, height - .10, z, w + .29, .30, d + .29, trim);
  put(x, .37, z, w + .13, .39, d + .13, 0x918b7e);
  for (const side of [-1, 1]) {
    for (const corner of [-1, 1]) {
      put(x + side * (w / 2 + .04), height / 2, z + corner * (d / 2 - .29), .15, height - .65, .32, trim);
    }
  }
  put(x, height + .37, z - d * .20, w * .35, .82, d * .31, 0x9a9b87, 'box', true);
  const numX = Math.floor(w / 2.5);
  const numZ = Math.floor(d / 2.6);
  for (let floor = 0; floor < floors; floor++) {
    const y = 1.72 + floor * 2.67;
    for (const side of [-1, 1]) {
      for (let column = 0; column < numX; column++) {
        const px = x + ((column + .5) / numX - .5) * (w - .62);
        const py = floor === 0 ? 1.32 : y;
        const glass = random() > .25 ? windowTint : 0x9ba59a;
        put(px, py, z + side * (d / 2 + .035), 1.57, floor === 0 ? 1.60 : 1.39, .10, trim);
        put(px, py, z + side * (d / 2 + .101), 1.36, floor === 0 ? 1.43 : 1.20, .042, glass, 'box', false, 0, 'glass');
        if (floor === 0) put(px, py, z + side * (d / 2 + .126), .045, 1.42, .036, trim);
      }
      for (let column = 0; column < numZ; column++) {
        const pz = z + ((column + .5) / numZ - .5) * (d - .57);
        const glass = random() > .29 ? windowTint : 0xa5ada0;
        put(x + side * (w / 2 + .036), y, pz, .105, floor === 0 ? 1.90 : 1.36, 1.52, trim);
        put(x + side * (w / 2 + .102), y, pz, .042, floor === 0 ? 1.73 : 1.18, 1.33, glass, 'box', false, 0, 'glass');
      }
    }
    if (floor === 0 || colorChoice === 5) put(x, y + 1.28, z, w + .13, .075, d + .13, trim);
  }
  if (streetSide) {
    const face = x + streetSide * (w / 2);
    const awning = awningColors[colorChoice % awningColors.length];
    put(face + streetSide * .60, 2.76, z, 1.38, .22, d * .76, awning, 'box', true);
    for (let stripe = -2; stripe <= 2; stripe++) {
      put(face + streetSide * 1.30, 2.73, z + stripe * d * .128, .028, .25, d * .06, 0xead9ac);
    }
    const shop = Math.floor(Math.abs(x*13+z*17)) % shops.length;
    put(face + streetSide * .35, 3.32, z, 6.1, 1.07, .2, 0xffffff, 'box', false, streetSide*Math.PI/2, 'shop'+shop);
    put(face + streetSide * .19, 1.44, z, .24, 2.54, d*.79, 0x24394a, 'box', false, 0, 'glass');
    for (let i=-3;i<=3;i++) put(face+streetSide*.36,1.44,z+i*d*.13,.14,2.54,.10,0xd6bc95);
    if (colorChoice%2===0) {
      for (let i=2;i<floors;i++) {
        const y=i*2.67+.84;
        put(face+streetSide*.66,y,z,1.4,.18,d*.69,0xd8cbb5,'box',true);
        put(face+streetSide*1.3,y+.53,z,.08,.91,d*.69,0x406071,'box',false,0,'glass');
        put(face+streetSide*1.3,y+1,z,.12,.08,d*.69,0x212831);
      }
    }

  }
}

function blocks(scene, solids, world, materials) {
  const random = randomSource(world.coastline ? 8179 : 5479);
  for (let x = world.west; x < world.lastStreet; x += BLOCK) {
    for (let z = world.north; z < world.south; z += BLOCK) {
      const section = new THREE.Group();
      section.userData.center = [x+29,z+29];
      scene.add(section);
      const { put, finish } = batchGeometry(section, materials);
      const cx = x + BLOCK / 2;
      const cz = z + BLOCK / 2;
      put(cx, .055, cz, BLOCK - ROAD * 2, .25, BLOCK - ROAD * 2, 0xc2bda9,'box',false,0,'facade');
      for (const offset of [-1, 1]) {
        put(cx + offset * 21.45, .189, cz, .20, .042, 43.3, 0xd8d0b6);
        put(cx, .189, cz + offset * 21.45, 43.3, .042, .20, 0xd8d0b6);
        for (let joint = -18; joint <= 18; joint += 3) {
          put(cx + offset * 20.65, .182, cz + joint, 2.05, .005, .035, 0xa9a495);
          put(cx + joint, .182, cz + offset * 20.65, .035, .005, 2.05, 0xa9a495);
        }
      }

      const districtPark = (x === 0 && z === -58) || (x === -58 && z === -116) || (x === 58 && z === 0);
      const outskirts = x < -116 || x >= 116 || z < -232 || z >= 116;
      if (!world.coastline && (world.residential ? !districtPark && z>=-232 : z>=58)) {
        neighborhood(put,solids,random,cx,cz);
      } else if (!world.coastline && ((x===-58 && z===-58) || (x===0 && z===-116) ||
        (outskirts && random() < .73))) {
        tower(put,solids,cx,cz,24+Math.floor(random()*17)*3.5,random()<.5?0x426579:0x345468);
      } else if (districtPark || (outskirts && random()<.55)) {
        put(cx, .187, cz, 36, .052, 34, 0x9ba376);
        put(cx, .218, cz, 36, .03, 2.7, 0xcabd9d);
        put(cx, .218, cz, 2.7, .03, 34, 0xcabd9d);
        for (const tx of [-13, -6, 6, 13]) {
          for (const tz of [-11, 9]) tree(put, solids, cx + tx, cz + tz, 1 + random() * .47, Math.floor(random() * 5));
        }
        for (const side of [-1, 1]) {
          put(cx + side * 6, .58, cz + 3.0, 2.20, .17, .59, 0x8c694b);
          put(cx + side * 6, .77, cz + 3.30, 2.20, .45, .12, 0x8c694b);
          put(cx + side * 6, .31, cz + 3.0, 1.60, .48, .19, 0x4c5650);
        }
      } else if (world.coastline && x === -58 && z < 0 && z !== -116) {
        warehouse(put, solids, cx, cz, 0xb08870);
      } else {
        for (const sideX of [-1, 1]) {
          for (const sideZ of [-1, 1]) {
            const bx = cx + sideX * 10.25 + random() * 1.2;
            const bz = cz + sideZ * 10.1 + random() * 1.3;
            const width = 13.2 + random() * 4.5;
            const depth = 13.4 + random() * 3.7;
            const choice = Math.floor(random() * buildingColors.length);
            const floors = 2 + Math.floor(random() * (choice === 5 ? 7 : 4));
            building(put, solids, random, bx, bz, width, depth, floors, buildingColors[choice], sideX, choice);
          }
        }
      }

      for (const side of [-1, 1]) {
        const px = cx + side * 20.0;
        tree(put, solids, px, cz + .2, .97 + random() * .37, Math.floor(random() * 5));
        tree(put, solids, px, cz + 17.9, .83 + random() * .31, Math.floor(random() * 5));
        breakable(put, solids, lamp, px, cz - 17, side);
        breakable(put, solids, signal, px, cz + 20.2, side > 0);
      }
      finish();
    }
  }
}

function warehouse(put, solids, x, z, color) {
  put(x, 2.8, z, 31, 5.6, 29, color, 'box', true, 0, 'facade');
  put(x, 5.70, z, 32, .32, 30, 0x736e64, 'box', true);
  put(x, .34, z, 32, .34, 30, 0x9b978d);
  solids.push({ x, z, halfW: 15.5, halfD: 14.5 });
  for (const section of [-9, -3, 3, 9]) {
    put(x + 15.52, 1.58, z + section, .08, 2.85, 3.6, 0x575f5c);
    put(x + 15.57, 3.96, z + section, .08, .89, 3.33, 0x657787, 'box', false, 0, 'glass');
    for (let bar = 0; bar < 6; bar++) put(x + 15.57, .35 + .48 * bar, z + section, .04, .032, 3.50, 0x899590);
  }
  put(x + 16.4, 3.30, z, 2.07, .18, 25.5, 0x636f6a, 'box', true);
  for (const offset of [-11.3, 11.3]) {
    put(x + 17.06, 1.70, z + offset, .14, 3.42, .15, 0x4b5755, 'pole', true);
  }
}

function harbor(scene, world, resources, solids) {
  const { put, finish } = batchGeometry(scene);
  const coast = world.coastline;
  put(8.98, .06, -58, 4.35, .29, 376, 0xc6c1b5);
  put(coast - .16, -.30, -58, .48, 1.12, 376, 0x9d9d94);
  put(coast - .23, .28, -58, .43, .16, 376, 0xd5cfc0);
  put(coast - .34, 1.14, -58, .083, .092, 376, 0x4c5555);
  put(coast - .34, .81, -58, .061, .068, 376, 0x4c5555);
  for (let z = -241; z < 125; z += 3.75) {
    put(coast - .34, .75, z, .10, .96, .10, 0x4c5555, 'pole', true);
    put(8.71, .207, z, 3.55, .013, .055, 0x9d9b91);
  }
  for (let z = -218; z < 118; z += 22) {
    breakable(put, solids, lamp, 7.4, z, 1);
    put(9.77, .53, z + 7, .53, .15, 2.28, 0x886b4e);
    put(10.01, .76, z + 7, .12, .46, 2.28, 0x886b4e);
  }

  for (const z of [-166, -88, -22, 39]) {
    put(17.4, -.26, z, 12.8, .58, 4.15, 0x887b65);
    for (const x of [12, 16.1, 20.7, 23.3]) {
      for (const side of [-1, 1]) put(x, .08, z + side * 1.82, .23, 1.88, .23, 0x5c5143, 'pole', true);
    }
    put(18.5, -.35, z - 5, 2.65, .76, 6.32, 0xe3dfd1, 'box', true);
    put(18.5, .28, z - 5.5, 1.88, .67, 2.53, 0x727b82, 'box', false, 0, 'glass');
    put(18.5, .67, z - 5.48, 2.02, .13, 2.65, 0xf6f0e4);
  }

  for (const z of [-216, -136]) {
    put(30, -.39, z, 38, .88, 17.0, 0x8b9994);
    const containerColors = [0x8d4537, 0x315969, 0xb79b6d, 0x5d6564];
    for (let stack = 0; stack < 5; stack++) {
      const x = 18 + stack * 5.8;
      const tint = containerColors[stack % containerColors.length];
      put(x, 1.35, z + 1.8, 5.47, 2.59, 2.55, tint, 'box', true);
      if (stack % 2) put(x, 3.93, z + 1.8, 5.47, 2.59, 2.55, containerColors[(stack + 1) % containerColors.length], 'box', true);
      for (let slat = -4; slat <= 4; slat++) put(x + .55 * slat, 1.35, z + 3.092, .062, 2.37, .03, 0x697775);
    }
    for (const offset of [-3, 3]) {
      put(34, 5.3, z + offset, .57, 10.6, .57, 0xab833f, 'box', true);
      put(39, 10.8, z + offset, 13, .55, .55, 0xab833f, 'box', true);
    }
    put(43.6, 7.95, z, .12, 5.5, .12, 0x4a5555);
  }
  finish();

  const size = 128;
  const data = new Uint8Array(size * size * 4);
  function wave(x, y) {
    const tau = Math.PI * 2;
    return Math.sin((x * 5 + y * 3) * tau) * .32
      + Math.sin((x * 7 - y * 11) * tau + .7) * .26
      + Math.cos((x * 13 + y * 8) * tau) * .18
      + Math.sin((x * 13 - y * 16) * tau + 1.8) * .12
      + Math.cos((x * 19 + y * 11) * tau) * .08;
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const height = wave(x / size, y / size);
      data[i] = 128 + (height - wave((x + 1) / size, y / size)) * 135;
      data[i + 1] = 128 + (height - wave(x / size, (y + 1) / size)) * 135;
      data[i + 2] = 245;
      data[i + 3] = 255;
    }
  }
  const waves = new THREE.DataTexture(data, size, size);
  waves.wrapS = waves.wrapT = THREE.RepeatWrapping;
  waves.repeat.set(23, 25);
  waves.magFilter = THREE.LinearFilter;
  waves.minFilter = THREE.LinearMipmapLinearFilter;
  waves.generateMipmaps = true;
  waves.needsUpdate = true;

  const waterGeometry = new THREE.PlaneGeometry(446, 480);
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x347585, normalMap: waves, normalScale: new THREE.Vector2(.52, .48),
    roughness: .25, metalness: .32, envMapIntensity: 1.45,
  });
  resources.push(waves, waterGeometry, waterMaterial);
  const water = new THREE.Mesh(waterGeometry, waterMaterial);
  water.rotation.x = -Math.PI / 2;
  water.position.set(coast + 223, -.54, -65);
  water.receiveShadow = true;
  scene.add(water);
  return seconds => waves.offset.set(seconds * .083 % 1, seconds * .052 % 1);
}

export function createCity(scene, world, maps = {}) {
  const layer = new THREE.Group();
  const sun = outdoorLight(scene, world);
  const facade = concreteMaterial(maps);
  const resources = [facade];
  maps.houseColor.flipY = false;
  const home = new THREE.MeshStandardMaterial({map:maps.houseColor,roughness:.81,side:THREE.DoubleSide});
  resources.push(home);
  const leaves = foliage(maps.oakColor);
  resources.push(leaves);
  const materials = { ...surfaces, facade, home, leaves };
  for (const [key,src] of Object.entries({brick:'red_brick_03',stone:'sandstone_blocks_08',brown:'brown_brick_02'})) {
    const wall = concreteMaterial({concreteColor:maps[src+'Color']});
    materials[key] = wall;
    resources.push(wall);
  }
  shops.forEach((name,i)=>materials['shop'+i]=signMaterial(name,i,resources));
  scene.add(layer);
  const solids = [];
  const { put, finish } = batchGeometry(layer);
  asphalt(layer, world, resources, maps);
  streets(put, world);
  finish();
  blocks(layer, solids, world, materials);
  let far, water;
  if (world.link) {
    far=new THREE.Group();
    far.position.z=world.link.offset;
    layer.add(far);
    const other=WORLDS[world.link.to];
    const roads=batchGeometry(far);
    asphalt(far,other,resources,maps);
    streets(roads.put,other);
    roads.finish();
    const obstacles=[];
    blocks(far,obstacles,other,materials);
    for (const item of obstacles) {
      item.z+=far.position.z;
      solids.push(item);
    }
    const span=batchGeometry(layer,materials);
    water=cascade(layer,span.put,solids,world.link,resources,maps);
    span.finish();
  }
  const animate = world.coastline ? harbor(layer, world, resources, solids) : null;
  const posts=solids.filter(item=>item.kind==='pole');

  return {
    solids,
    update(x, z, seconds, heading) {
      for (const section of layer.children) {
        const center = section.userData.center;
        if (center) section.visible = Math.hypot(x-center[0],z-center[1]) < world.fogFar + 32;
      }
      if (far) {
        const local=z-far.position.z;
        far.visible=local>world.north-260 && local<world.south+260;
        if (far.visible) for (const section of far.children) {
          const center=section.userData.center;
          if (center) section.visible=Math.hypot(x-center[0],local-center[1])<world.fogFar+32;
        }
        water(seconds);
      }
      animatePosts(posts,seconds);
      sun.update(x, z, heading);
      animate?.(seconds);
    },
    destroy() {
      layer.traverse(node => { if (node.isInstancedMesh) node.dispose(); });
      for (const resource of resources) resource.dispose();
      scene.remove(layer);
      sun.destroy();
    },
  };
}

function markerPart(parent, material, width, height, depth, x, y, z) {
  const mesh = new THREE.Mesh(geometries.box, material);
  mesh.scale.set(width, height, depth);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

export function createMarkers(scene) {
  const paint = new THREE.MeshBasicMaterial({ color: 0xd8ff85 });
  const beam = new THREE.MeshBasicMaterial({ color: 0xbcff71, opacity: .48, transparent: true, depthWrite: false });
  const group = new THREE.Group();
  const checkpoint = new THREE.Group();
  markerPart(checkpoint, paint, 10.6, .03, .28, 0, .024, 0);
  for (const side of [-1, 1]) {
    markerPart(checkpoint, paint, .23, .09, 1.72, side * 5.3, .073, 0);
    markerPart(checkpoint, beam, .16, 2.4, .16, side * 5.3, 1.27, 0);
  }

  const post = new THREE.MeshBasicMaterial({ color: 0x355348 });
  const parking = new THREE.Group();
  const bayEdges = [-1, 1].map(() => ({
    side: markerPart(parking, paint, .125, .018, 1, 0, .018, 0),
    end: markerPart(parking, paint, 1, .018, .12, 0, .018, 0),
  }));
  markerPart(parking, post, .10, 1.63, .10, 1.98, 1, 0);

  const sign = document.createElement('canvas');
  sign.width = 64;
  sign.height = 64;
  const ctx = sign.getContext('2d');
  ctx.fillStyle = '#254c3e';
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = '#d8ff85';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, 56, 56);
  ctx.fillStyle = '#effbcf';
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('P', 32, 35);
  const texture = new THREE.CanvasTexture(sign);
  texture.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
  panel.position.set(1.98, 1.99, 0);
  panel.scale.set(.81, .81, 1);
  parking.add(panel);
  group.add(checkpoint, parking);
  scene.add(group);

  return {
    group,
    show(target, bay) {
      checkpoint.visible = Boolean(target && !bay);
      parking.visible = Boolean(bay);
      if (checkpoint.visible) {
        checkpoint.position.set(target.x, 0, target.z);
        checkpoint.rotation.y = target.angle === undefined ? (target.axis === 'x' ? Math.PI / 2 : 0) : -target.angle;
        checkpoint.scale.x = target.spread ? target.spread / 5.3 : 1;
      }
      if (bay) {
        parking.position.set(bay.x, 0, bay.z);
        for (const [index, { side, end }] of bayEdges.entries()) {
          const sign = index === 0 ? -1 : 1;
          side.position.x = sign * bay.width / 2;
          side.scale.z = bay.length;
          end.position.z = sign * bay.length / 2;
          end.scale.x = bay.width;
        }
      }
    },
  };
}
