import * as THREE from 'three';
import { asphaltMaterial, asphaltTile } from './surfaces.js';

function canvasTexture(resources,paint) {
  const canvas=document.createElement('canvas');
  canvas.width=1024;
  canvas.height=256;
  paint(canvas.getContext('2d'));
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  resources.push(map);
  return map;
}

export function cascade(scene,put,solids,{center,length},resources,maps) {
  const start=center-length/2;
  function plane(width,height,material,x,y,z,rx,ry=0,scale=0) {
    const geometry=new THREE.PlaneGeometry(width,height);
    if (scale) {
      const uv=geometry.attributes.uv;
      for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*width/scale,uv.getY(i)*height/scale);
    }
    const mesh=new THREE.Mesh(geometry,material);
    mesh.position.set(x,y,z);
    mesh.rotation.set(rx,ry,0);
    mesh.receiveShadow=true;
    scene.add(mesh);
    resources.push(geometry,material);
  }
  const concrete=(x,y,z,w,h,d,color)=>put(x,y,z,w,h,d,color,'box',false,0,'facade');
  const steel=0xc54a29;
  plane(14,length-18,asphaltMaterial(maps),0,-.003,center,-Math.PI/2,0,asphaltTile);
  concrete(0,-.89,center,16,1.75,length-26,0x91908d);
  for (const s of [-1,1]) {
    solids.push({x:s*133.65,z:center,halfW:127,halfD:length/2-6});
    concrete(s*6.99,.36,center,.68,.74,length-13,0xd0d0c7);
    put(s*6.99,1.02,center,.14,.11,length-13,0x415862);
    put(s*6.14,.011,center,.14,.012,length-21,0xfaf6dc);
    put(s*.13,.011,center,.09,.012,length-21,0xffbc43);
    for(let i=11;i<length-9;i+=4) {
      put(s*6.99,.87,start+i,.11,.34,.12,0x435465);
      put(s*6.63,.55,start+i,.05,.13,.26,0xffb035);
      if(i%8===3) put(s*3.15,.01,start+i,.12,.012,3,0xe3e4d9);
    }
    for(let i=0;i<6;i++) {
      const z=center+(i-2.5)*164;
      concrete(0,-12,z,14,20.5,4,0xada99c);
      put(s*7.6,15,z,1.65,33.7,2.35,steel,'box',true);
      if(s===1) {
        put(0,27,z,15,1.8,2,steel,'box',true);
        put(0,18,z,15,.85,1.4,steel,'box',true);
      }
      for(const dir of [-1,1]) for(let n=1;n<=7;n++) {
        const dz=dir*n*10.5, dy=14+n*2.36;
        put(s*7.62,dy/2,z+dz/2,.13,Math.hypot(dy,dz),.13,0xf9e6c6,'pole',false,0,'basic',null,Math.atan2(-dz,dy));
      }
    }
    const sign=canvasTexture(resources,c=>{
      c.fillStyle='#065747'; c.fillRect(0,0,1024,256);
      c.strokeStyle='#f7fff8'; c.lineWidth=8; c.strokeRect(10,10,1004,236);
      c.fillStyle='#fff'; c.font='bold 96px sans-serif'; c.textAlign='center';
      c.fillText(s===1?'↑   Willow Park':'↑   Downtown',512,120);
      c.font='bold 49px sans-serif'; c.fillText('CASCADE BRIDGE     •     1 km',512,206);
    });
    const z=center+s*(length/2-24);
    put(0,8.3,z,15,.24,.35,0x49555e);
    for(const x of [-7.3,7.3]) put(x,4,z,.3,8.5,.35,0x49555e);
    plane(9,2.25,new THREE.MeshBasicMaterial({map:sign}),0,7.23,z+s*.23,0,s===1?0:Math.PI);
  }

  // Striated water wraps continuously as the falls descend.
  const flow=canvasTexture(resources,c=>{
    c.fillStyle='#83b6c4'; c.fillRect(0,0,1024,256);
    for(let i=0;i<2700;i++) {
      c.fillStyle=i%4?'#ffffff48':'#30659840';
      const y=Math.random()*256,x=Math.random()*1024,w=Math.random()*6,h=8+Math.random()*98;
      for (const offset of [0,-256]) c.fillRect(x,y+offset,w,h);
    }
  });
  flow.wrapS=flow.wrapT=THREE.RepeatWrapping;
  const river=flow.clone();
  river.repeat.set(13,48);
  resources.push(river);
  plane(580,length,new THREE.MeshStandardMaterial({map:river,color:0x388d9f,roughness:.32}),0,-18,center,-Math.PI/2);
  for(const side of [-1,1]) {
    const z=center+side*320;
    // The riverbank curves away from the deck, with a level lip at the cascade.
    const cliff=new THREE.PlaneGeometry(380,80,160,32);
    const {position,uv}=cliff.attributes;
    const colors=[];
    for (let i=0;i<position.count;i++) {
      const dz=position.getX(i), t=uv.getY(i);
      const edge=THREE.MathUtils.smoothstep(Math.abs(dz),19,33);
      const ridge=16*Math.sin(dz*.067)+8*Math.sin(dz*.22)+3*Math.sin(dz*.91);
      const height=26+edge*(13+ridge);
      const rough=Math.sin(dz*1.4+3*t)+Math.cos(dz*.31-9*t)+.7*Math.sin(67*t+dz);
      const depth=31+edge*(Math.abs(dz)*.41+ridge*.3)+rough*1.35-10*(1-t)**3;
      position.setXYZ(i,side*(depth+Math.max(0,t-.88)*250),-21+(height+21)*Math.min(t/.88,1),z+dz);
      uv.setXY(i,dz/13,t*5);
      const color=new THREE.Color(t>.87 || (rough>1.15 && edge>.5) ? 0x588340 : 0x857e72);
      colors.push(...color.multiplyScalar(1+rough*.12).toArray());
    }
    cliff.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    cliff.computeVertexNormals();
    const rock=new THREE.MeshStandardMaterial({side:THREE.DoubleSide,vertexColors:true,map:maps.concreteColor,flatShading:true});
    scene.add(new THREE.Mesh(cliff,rock));
    resources.push(cliff,rock);
    const sheet=new THREE.PlaneGeometry(41,45,48,24);
    const pos=sheet.attributes.position;
    for (let i=0;i<pos.count;i++) {
      const dz=pos.getX(i), t=sheet.attributes.uv.getY(i);
      const depth=26-8*(1-t)**2+Math.pow(t,32)*10+.45*Math.sin(dz*2+t);
      pos.setXYZ(i,side*depth,t*45-19,z+dz);
      sheet.attributes.uv.setXY(i,dz/18,t*2);
    }
    const foam=new THREE.MeshBasicMaterial({map:flow,side:THREE.DoubleSide});
    scene.add(new THREE.Mesh(sheet,foam));
    resources.push(sheet,foam);
    for (let j=0;j<45;j++) put(side*(16+Math.sin(j)*2),-17.7,z+j-22,6,1.6+Math.sin(j*2),4,0xe4fafb,'pole');
  }
  return seconds=>{
    flow.offset.y=seconds*.82%1;
    river.offset.x=seconds*.08%1;
  };
}
