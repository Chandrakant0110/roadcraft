import {clamp} from './content.js';
import {highwayPosition, highwayLength, highwayShoulder, medianWidth} from './expressway-route.js';

export function sidePoint(car, distance, along=0) {
  return {x:car.x+distance*Math.cos(car.angle)+along*Math.sin(car.angle),
          z:car.z+distance*Math.sin(car.angle)-along*Math.cos(car.angle)};
}

function inside(x,z,car,width,length) {
  const dx=x-car.x,dz=z-car.z;
  return Math.abs(dx*Math.cos(car.angle)+dz*Math.sin(car.angle))<width/2+.29
    && Math.abs(dx*Math.sin(car.angle)-dz*Math.cos(car.angle))<length/2+.29;
}

function clear(sim,x,z) {
  if (sim.world.expressway) {
    const probe=highwayPosition(x,z);
    if (probe.distance<2 || probe.distance>highwayLength-2 || Math.abs(probe.offset)<medianWidth+.34 || Math.abs(probe.offset)>highwayShoulder-.34) return false;
  } else {
    const b=sim.world.travelBounds ?? sim.world.bounds;
    if (x<b.left+.3 || x>b.right-.3 || z<b.top+.3 || z>b.bottom-.3) return false;
    for (const s of sim.solids) {
      if (s.hit) continue;
      if (Math.abs(s.x-x)<(s.radius??s.halfW)+.3 && Math.abs(s.z-z)<(s.radius??s.halfD)+.3) return false;
    }
  }
  return !inside(x,z,sim.car,sim.vehicle.width,sim.vehicle.length)
    && !sim.traffic.some(d=>d.enabled && inside(x,z,d,2.15,5.4));
}

export class Driver {
  constructor(sim) {
    this.sim=sim;
    this.outside=false;
    this.step=0;
    this.stride=0;
    this.door=0;
    this.side=-1;
    this.yaw=sim.car.angle;
    this.pitch=0;
    this.facing=this.yaw;
    this.transition=null;
  }
  get distance() {
    return Math.hypot(this.x-this.sim.car.x,this.z-this.sim.car.z);
  }
  placeBeside() {
    for (const side of [-1,1]) {
      const pos=sidePoint(this.sim.car,side*(this.sim.vehicle.width/2+.8),-.35);
      if (!clear(this.sim,pos.x,pos.z)) continue;
      Object.assign(this,pos,{side,outside:true,facing:this.sim.car.angle,yaw:this.sim.car.angle,pitch:0});
      return true;
    }
    return false;
  }
  toggle() {
    const {car,vehicle,state,notify}=this.sim;
    if (state!=='running' || this.transition) return;
    const entering=this.outside;
    if (entering) {
      const dx=this.x-car.x,dz=this.z-car.z;
      this.side=dx*Math.cos(car.angle)+dz*Math.sin(car.angle)>0 ? 1 : -1;
      const door=sidePoint(car,this.side*vehicle.width/2);
      if (Math.hypot(this.x-door.x,this.z-door.z)>2.1) return notify('Walk closer to a front door');
    } else {
      if (Math.abs(car.speed)>.25) return notify('Stop the car before getting out');
      if (!this.placeBeside()) return notify('No room to get out');
      this.outside=false;
    }
    Object.assign(car,{speed:0,slip:0,steer:0,acceleration:0});
    this.sim.gear='N';
    this.sim.rpm=0;
    this.transition={entering,time:0,x:this.x,z:this.z};
    this.sim.effect('car_door_open');
  }
  update(dt,input) {
    const sim=this.sim, tr=this.transition;
    if (tr) {
      const prev=tr.time, t=tr.time+=dt;
      this.door=clamp(Math.min(t/.35,(1.24-t)/.35),0,1);
      const amount=clamp((t-.34)/.54,0,1);
      const u=tr.entering ? amount : 1-amount;
      const seat=sidePoint(sim.car,this.side*.37);
      this.x=tr.x+(seat.x-tr.x)*u;
      this.z=tr.z+(seat.z-tr.z)*u;
      this.facing=sim.car.angle-this.side*1.35;
      this.stride=Math.sin(u*Math.PI);
      this.outside=u<.63;
      if (prev<1.16 && t>=1.16) sim.effect('car_door_close');
      if (tr.entering && prev<1.5 && t>=1.5) sim.effect('engine_start');
      if (t>=(tr.entering?2.27:1.25)) {
        this.transition=null;
        this.outside=!tr.entering;
        this.stride=0;
        this.facing=sim.car.angle;
        sim.rpm=tr.entering?850:0;
      }
      return;
    }
    sim.rpm=0;
    const f=Number(!!input.accelerate)-Number(!!input.brake), r=Number(!!input.right)-Number(!!input.left);
    const step=dt*(input.run?3.95:1.65)/Math.max(1,Math.hypot(f,r));
    const dx=step*(Math.sin(this.yaw)*f+Math.cos(this.yaw)*r);
    const dz=step*(-Math.cos(this.yaw)*f+Math.sin(this.yaw)*r);
    const x=this.x,z=this.z;
    if (dx && clear(sim,x+dx,z)) this.x+=dx;
    if (dz && clear(sim,this.x,z+dz)) this.z+=dz;
    const moved=Math.hypot(this.x-x,this.z-z);
    this.moving=moved>.0001;
    this.running=this.moving && input.run;
    if (moved) this.facing=Math.atan2(this.x-x,z-this.z);
    this.step+=moved*4.4;
    this.stride=moved ? Math.sin(this.step) : 0;
  }
}
