import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { groundHeight } from './content.js';

export function createAvatar(scene,repaint) {
  let actor, mixer, idle, walk, last=0, seated=false, heading=0;
  const bytes=Uint8Array.from(atob(globalThis.driverGLB),c=>c.charCodeAt(0));
  delete globalThis.driverGLB;
  new GLTFLoader().parse(bytes.buffer,'',gltf=>{
    actor=gltf.scene;
    actor.visible=false;
    actor.traverse(m=>{
      if (!m.isMesh) return;
      m.castShadow=true;
      m.frustumCulled=false;
      m.material.side=THREE.FrontSide;
    });
    mixer=new THREE.AnimationMixer(actor);
    const clip=name=>mixer.clipAction(gltf.animations.find(a=>a.name===name)).play();
    idle=clip('idle');
    walk=clip('walk').setEffectiveWeight(0);
    scene.add(actor);
    repaint();
  },console.error);

  // Rotate limbs in model space so the seated pose works with the imported bind axes.
  function aim(boneName,endName,direction) {
    const bone=actor.getObjectByName(boneName), end=actor.getObjectByName(endName);
    const q=bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
    const axis=end.getWorldPosition(new THREE.Vector3()).sub(bone.getWorldPosition(new THREE.Vector3())).normalize();
    const target=new THREE.Vector3(...direction).normalize();
    bone.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(axis.applyQuaternion(q),target.applyQuaternion(q)));
  }

  return (sim,car)=>{
    if (!actor) return;
    const d=sim.driver;
    const dt=Math.min(.1,Math.max(0,sim.seconds-last));
    last=sim.seconds;
    actor.visible=true;
    if (!d.outside) {
      if (!seated || actor.parent!==car) {
        actor.removeFromParent();
        actor.rotation.set(0,0,0);
        actor.scale.setScalar(.86);
        actor.position.set(0,0,0);
        walk.setEffectiveWeight(0);
        idle.setEffectiveWeight(1);
        mixer.setTime(0);
        for (const side of ['L','R']) {
          aim('thigh_'+side,'calf_'+side,[0,.11,1]);
          aim('calf_'+side,'foot_'+side,[0,-1,.42]);
          aim('upperarm_'+side,'forearm_'+side,[0,-.65,1]);
          aim('forearm_'+side,'hand_'+side,[0,.38,1]);
        }
        car.add(actor);
        actor.rotation.y=Math.PI;
        actor.position.set(-.36,sim.vehicle.height-1.62,-(sim.vehicle.body?.bPillarZ??0)+.08);
        seated=true;
      }
      return;
    }
    if (seated || actor.parent!==scene) {
      scene.add(actor);
      actor.scale.setScalar(1);
      idle.reset().play();
      mixer.update(0);
      heading=d.facing;
      seated=false;
    }
    const delta=d.facing-heading;
    heading+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*16));
    const weight=THREE.MathUtils.damp(walk.weight,d.transition || d.moving ? 1 : 0,15,dt);
    walk.setEffectiveWeight(weight).setEffectiveTimeScale(d.running ? 1.58 : 1);
    idle.setEffectiveWeight(1-weight);
    mixer.update(dt);
    actor.rotation.set(0,Math.PI-heading,0);
    actor.position.set(d.x,groundHeight(sim.world,d.x,d.z)+.012,d.z);
  };
}
