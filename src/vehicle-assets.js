import { furia } from './furia/model.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VEHICLES } from './content.js';

const loading = new Map();
const loader = new GLTFLoader();
const wheelNames = ['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'];

function loadEncodedModel(id) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('./assets/' + id + '.asset.js', document.baseURI);
    script.onload = () => {
      script.remove();
      const source = globalThis.roadcraftVehicleBytes?.[id];
      if (!source) {
        reject(new Error('Missing vehicle asset'));
        return;
      }
      delete globalThis.roadcraftVehicleBytes[id];
      const decoded = atob(source);
      const data = new Uint8Array(decoded.length);
      for (let i = 0; i < decoded.length; i++) data[i] = decoded.charCodeAt(i);
      loader.parse(data.buffer, '', gltf => resolve(gltf.scene), reject);
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Vehicle asset unavailable'));
    };
    document.head.append(script);
  });
}

export function loadVehicleAsset(id) {
  if (!loading.has(id)) {
    loading.set(id, (id === 'furia' || VEHICLES[id].body ? Promise.resolve().then(() => furia(VEHICLES[id].body)) : loadEncodedModel(id)).catch(error => {
      loading.delete(id);
      throw error;
    }));
  }
  return loading.get(id);
}

export function makeTraffic(scene,id) {
  return makeDetailedCar(scene,id,furia(VEHICLES[id].body,1),null);
}

function contactShadow(spec) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 80;
  const ctx = canvas.getContext('2d');
  ctx.scale(32, 40);
  const fade = ctx.createRadialGradient(1, 1, .31, 1, 1, .99);
  fade.addColorStop(0, 'rgba(12,18,23,.55)');
  fade.addColorStop(.55, 'rgba(12,18,23,.31)');
  fade.addColorStop(1, 'rgba(12,18,23,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 2, 2);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false });
  const geometry = new THREE.PlaneGeometry(spec.width * 1.5, spec.length * 1.23);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = .013;
  return { mesh, resources: [texture, material, geometry] };
}

export function makeDetailedCar(scene, id, asset, reflection) {
  const spec = VEHICLES[id];
  const model = asset.clone(true);
  const scale = new THREE.Vector3();
  const center = new THREE.Vector3();
  const bounds = new THREE.Box3().setFromObject(model);
  bounds.getSize(scale);
  bounds.getCenter(center);
  const steeringWheel = model.getObjectByName('Steering_Wheel');

  const car = new THREE.Group();
  const oriented = new THREE.Group();
  oriented.rotation.y = Math.PI;
  oriented.scale.set(spec.width / scale.x, spec.height / scale.y, spec.length / scale.z);
  const centered = new THREE.Group();
  centered.position.set(-center.x, -bounds.min.y, -center.z);
  oriented.add(centered);
  car.add(oriented);

  const rig = new THREE.Group();
  rig.position.y = .48;
  model.position.y = -.48;
  rig.add(model);
  centered.add(rig);

  const wheels = wheelNames.map((name, index) => {
    const wheel = model.getObjectByName(name);
    if (!wheel) throw new Error('Missing steering rig part ' + name);
    const hinge = new THREE.Group();
    hinge.position.copy(wheel.position);
    wheel.position.set(0, 0, 0);
    centered.add(hinge);
    hinge.add(wheel);
    return { hinge, wheel, front: index < 2, radius: Math.max(.22, hinge.position.y * oriented.scale.y) };
  });

  const materials = new Map();
  const brakes = [];
  const replaceMaterial = material => {
    if (!materials.has(material)) {
      const copy = material.clone();
      if (material.name.startsWith('Paint')) {
        copy.color.set(spec.color);
        copy.envMap = reflection;
        copy.envMapIntensity = 1.32;
      } else if (/^Glass/.test(material.name)) {
        copy.envMap = reflection;
        copy.envMapIntensity = 1.34;
        copy.roughness = Math.max(.12, copy.roughness);
      } else if (material.name === 'LED_Red' && copy.emissive) {
        brakes.push({ material: copy, normal: copy.emissiveIntensity });
      }
      materials.set(material, copy);
    }
    return materials.get(material);
  };
  car.traverse(part => {
    if (!part.isMesh) return;
    part.material = Array.isArray(part.material) ? part.material.map(replaceMaterial) : replaceMaterial(part.material);
    part.castShadow = !part.material.transparent;
    part.receiveShadow = true;
  });

  const doors=[model.getObjectByName('DoorL'),model.getObjectByName('DoorR')];
  const panels=[];
  // The three imported GLBs have a single shell. Animate a matching exterior panel.
  if (!doors[0] && !spec.body && id!=='furia') {
    for (const side of [-1,1]) {
      const hinge=new THREE.Group();
      hinge.position.set(side*spec.width*.448,.32,-.88);
      car.add(hinge);
      doors[side<0?0:1]=hinge;
      for (const [y,h,color] of [[.32,.64,spec.color],[.65+(spec.height-1.12)/2,spec.height-1.12,0x233845],[spec.height-.43,.06,spec.color]]) {
        const panel=new THREE.Mesh(new THREE.BoxGeometry(.07,h,1.24),new THREE.MeshStandardMaterial({color,roughness:.34,metalness:.45}));
        panel.position.set(0,y,.62);
        hinge.add(panel);
        panels.push(panel);
      }
    }
  }
  const shadow = contactShadow(spec);
  car.add(shadow.mesh);
  scene.add(car);
  return {
    group: car,
    openDoor(amount,side) {
      doors.forEach((door,i)=>{
        if (!door) return;
        const sign=i===0 ? -1 : 1;
        const open=side===sign ? amount : 0;
        door.rotation.y=sign*open*1.05;
        if (panels.length) door.visible=open>.01;
      });
    },
    destroy() {
      for (const panel of panels) { panel.geometry.dispose(); panel.material.dispose(); }
      scene.remove(car);
      for (const item of materials.values()) item.dispose();
      for (const item of shadow.resources) item.dispose();
    },
    reset() {
      rig.rotation.set(0, 0, 0);
      for (const { hinge, wheel } of wheels) {
        hinge.rotation.y = 0;
        wheel.rotation.x = 0;
      }
      if (steeringWheel) steeringWheel.rotation.z = 0;
    },
    move(x, z, angle, speed, steer, brake, dt, acceleration = 0, elevation = 0) {
      car.position.set(x, .013 + elevation, z);
      car.rotation.y = -angle;
      const ease = 1 - Math.exp(-dt * 7);
      rig.rotation.x = THREE.MathUtils.lerp(rig.rotation.x, acceleration * -.0033, ease);
      rig.rotation.z = THREE.MathUtils.lerp(rig.rotation.z, steer * Math.min(Math.abs(speed) / 7, 1) * -.13, ease);
      for (const { hinge, wheel, front, radius } of wheels) {
        hinge.rotation.y = front ? -steer : 0;
        wheel.rotation.x += speed * dt / radius;
      }
      if (steeringWheel) steeringWheel.rotation.z = -.83 * steer;
      for (const item of brakes) item.material.emissiveIntensity = brake ? Math.max(2.1, item.normal * 2.2) : item.normal;
    },
  };
}
