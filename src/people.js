import { BLOCK, clamp, groundHeight } from './content.js';

export function peopleFor(world,crossings) {
  const people = crossings.map(c=>({x:c.x,z:c.z+c.offset,c}));
  if (world.expressway) return people;
  for (let road=world.west; road<=world.lastStreet; road+=BLOCK) {
    for (const side of [-1,1]) {
      const x = road+side*7.73;
      if (x<=world.west || x>=world.lastStreet) continue;
      for (let z=world.north;z<world.south;z+=BLOCK) {
        people.push({x,z,base:z+12,phase:Math.abs(z*.39+x*.83)+(side>0?35:2)});
      }
    }
  }
  return people;
}

export function movePeople(sim,dt) {
  const {car,world,seconds:t,vehicle} = sim;
  const sin=Math.sin(car.angle), cos=Math.cos(car.angle);
  const near=sim.nearby;
  near.length=0;
  for (const p of sim.people) {
    if (p.hit) {
      const h=p.hit, age=t-h.start;
      const u=Math.min(1,age/h.duration);
      const recovery=clamp((age-h.duration-.75)/.85,0,1);
      const travel=h.distance*(2*u-u*u);
      const x=h.x+h.dx*travel, z=h.z+h.dz*travel;
      p.x=x; p.z=z;
      p.lift=4*u*(1-u)*h.height;
      p.fall=Math.min(1,u*2)*(1-recovery);
      p.stride=0;
      if (recovery===1) {
        p.hit=null;
        p.returning=true;
      }
    } else {
      const phase=(t*1.25+p.phase)%68;
      const x=p.c?.x ?? p.homeX ?? p.x;
      const z=p.c ? p.c.z+p.c.offset : p.base+Math.min(phase,68-phase);
      const d=Math.hypot(x-p.x,z-p.z);
      if (p.returning && d>.1) {
        p.heading=Math.atan2(x-p.x,z-p.z);
        const step=Math.min(1,dt*2.8/d);
        p.x+=(x-p.x)*step; p.z+=(z-p.z)*step;
        p.stride=Math.sin(t*9);
      } else {
        p.returning=false;
        p.x=x; p.z=z;
        p.heading=(p.c ? p.c.direction<0 : phase>=34) ? Math.PI : 0;
        p.stride=p.c ? (Math.abs(p.c.offset)<8 ? Math.sin(p.c.offset*4.8) : 0) : Math.sin(phase*4.8);
      }
    }
    const dx=p.x-car.x,dz=p.z-car.z;
    const eye=sim.driver.outside ? sim.driver : car;
    p.distance=(p.x-eye.x)**2+(p.z-eye.z)**2;
    if (p.distance>74*74) continue;
    near.push(p);
    p.y=groundHeight(world,p.x,p.z)+.01;
    if (!dt || p.hit || p.distance>14 || Math.abs(car.speed)<.35) continue;
    const forward=(dx*sin-dz*cos)*Math.sign(car.speed);
    const lateral=dx*cos+dz*sin;
    if (forward<-.3 || forward>vehicle.length/2+.27 || Math.abs(lateral)>vehicle.width/2+.25) continue;
    const force=clamp(Math.abs(car.speed)/24,0,1);
    const heading=car.angle+(car.speed<0 ? Math.PI : 0)+Math.sign(lateral||1)*Math.sign(car.speed)*.43;
    p.homeX ??= p.x;
    p.heading=Math.PI-heading;
    p.hit={start:t,x:p.x,z:p.z,dx:Math.sin(heading),dz:-Math.cos(heading),
      height:.22+force*1.35,distance:1.8+force*6,duration:.46+force*.63};
    car.speed*=.57;
    car.slip*=.45;
    sim.impact=.22+force*.65;
    sim.notify('Pedestrian contact','alert','crash');
  }
  near.sort((a,b)=>a.distance-b.distance);
}
