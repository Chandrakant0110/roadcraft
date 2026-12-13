import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Branches and foliage share a root pivot, so a whole grove needs two draws.
export function treeShapes() {
  const wood = [], leaves = [];
  const up = new THREE.Vector3(0,1,0);
  function limb(a,b,r,t) {
    const delta = b.clone().sub(a);
    const cylinder = new THREE.CylinderGeometry(t,r,delta.length(),6);
    cylinder.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up,delta.normalize()));
    cylinder.translate(...a.clone().lerp(b,.5).toArray());
    wood.push(cylinder);
  }
  limb(new THREE.Vector3(),new THREE.Vector3(.07,4.45,0),.18,.039);
  for (let i=0;i<16;i++) {
    const theta = i*2.4, reach = 1.65-.072*i;
    const root = new THREE.Vector3(.04,1.55+i*.17,0);
    const end = new THREE.Vector3(Math.cos(theta)*reach,root.y+.81+.28*Math.sin(3*i),Math.sin(theta)*reach);
    limb(root,end,.073-i*.002,.02);
    for (let j=0;j<5;j++) {
      const spread = theta+(j-2)*.91;
      const plane = new THREE.PlaneGeometry(1.68,1.78);
      plane.translate(0,.79,0);
      plane.rotateX(.48+.82*((j+i)%4)/3);
      plane.rotateY(Math.PI/2-spread);
      plane.translate(...root.clone().lerp(end,.64+.09*j).toArray());
      leaves.push(plane);
    }
  }
  return {wood:mergeGeometries(wood),leaf:mergeGeometries(leaves)};
}

export function foliage(map) {
  return new THREE.MeshLambertMaterial({map,alphaTest:.31,side:THREE.DoubleSide,emissiveMap:map,emissive:0xb1bc91});
}
