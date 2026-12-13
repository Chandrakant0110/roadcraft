import assert from 'node:assert/strict';
import {Simulation} from '../src/simulation.js';
import {VEHICLES} from '../src/content.js';
const sim = new Simulation([],()=>{});
const gas = {accelerate:true,left:false,right:false};
for(const id in VEHICLES){
  sim.reset('free','free','downtown',id);
  sim.traffic=[];
  sim.play();
  for(let i=0;i<3000;i++){
    sim.car.z=0;
    sim.update(.01,gas);
  }
  assert.equal(Math.round(sim.car.speed*3.6),VEHICLES[id].top);
  sim.update(.01,{...gas,right:true});
  assert(sim.car.slip<0);
  sim.car.z=sim.world.travelBounds.top+sim.vehicle.length/2+.1;
  sim.update(.01,gas);
  assert(sim.car.speed<0 && sim.impact>0);
}
const run=new Simulation([],()=>{});
run.play();
for(let i=0;i<2000;i++)run.update(.01,gas);
assert.equal(run.state,'complete');
console.log('Speed, grip, rebound and checkpoint tests passed');
const smash = new Simulation([],()=>{});
smash.reset('free','free','downtown','furia');
smash.traffic=[];
smash.play();
const barrier=smash.barriers.find(b=>b.x===4.94 && b.z<0);
Object.assign(smash.car,{x:barrier.x,z:barrier.z+3,speed:40});
for(let i=0;i<10;i++) smash.update(.01,gas);
assert(Number.isFinite(barrier.hit) && smash.car.speed<36 && smash.health===3);
smash.reset();
assert(smash.barriers.every(b=>b.hit===Infinity));
for (const hardBrake of [false,true]) {
  const stop = new Simulation([],()=>{});
  stop.traffic=[];
  stop.play();
  stop.car.speed = 100/3.6;
  const input = {left:false,right:false,brake:true,accelerate:true,hardBrake};
  while (stop.car.speed>0 && stop.seconds<3) stop.update(.005,input);
  assert.equal(stop.car.speed,0);
  assert(stop.meters < (hardBrake ? 11 : 18));
  console.log(hardBrake?'Hard':'Normal',stop.meters.toFixed(1),'m',stop.seconds.toFixed(2),'s');
  for(let i=0;i<30;i++) stop.update(.01,{...input,accelerate:false});
  assert.equal(stop.car.speed,0);
}
const cross = new Simulation([],()=>{});
const traffic = cross.traffic.find(d=>d.axis==='x' && d.lane===2.55);
cross.traffic=[traffic];
traffic.x=traffic.along=-23;
cross.seconds=3;
cross.play();
for(let i=0;i<350;i++) cross.update(.01,gas);
assert(traffic.x < -11 && traffic.speed<.5);
cross.seconds=15;
for(let i=0;i<130;i++) cross.update(.01,gas);
assert(traffic.x > -8);
console.log('Crosswalk stop and restart passed');
for (const direction of [-1,1]) {
  const sim=new Simulation([],()=>{});
  sim.traffic=[];
  sim.play();
  const p=sim.people.find(p=>p.c && p.c.x===-8 && p.c.z===0);
  Object.assign(sim.car,{x:p.x,z:p.z+direction*2.2,speed:direction*6});
  sim.update(.01,{...gas,accelerate:false});
  assert(p.hit && Math.abs(sim.car.speed)<4);
  sim.car.speed=0;
  for(let i=0;i<25;i++)sim.update(.01,{...gas,accelerate:false});
  assert(p.lift>0 && p.fall>0);
  for(let i=0;i<260;i++)sim.update(.01,{...gas,accelerate:false});
  assert(!p.hit && p.fall===0);
}
console.log('Forward and reverse pedestrian response passed');
const treeRun=new Simulation([{x:2.55,z:22,radius:.2}],()=>{});
treeRun.traffic=[];
treeRun.play();
treeRun.car.speed=28;
for(let i=0;i<10;i++) treeRun.update(.012,gas);
assert(treeRun.car.z>24 && treeRun.car.speed<0 && treeRun.health===2);
console.log('Tree trunk collision passed');
const sounds=[];
for (const world of ['downtown','willow','harbor','samruddhi']) {
  const test=new Simulation([],()=>{},cue=>sounds.push(cue));
  test.reset('free','free',world,'hatch');
  assert(test.driver.placeBeside());
  test.play();
  const stopped={...gas,accelerate:false};
  const wait=n=>{for(let i=0;i<n;i++) test.update(.01,stopped)};
  test.driver.toggle();
  wait(50);
  assert(test.driver.door>.9);
  wait(200);
  assert.deepEqual(sounds.splice(0),['car_door_open','car_door_close','engine_start']);
  assert(!test.driver.outside && !test.driver.transition && test.driver.door===0);
  test.car.speed=10;
  test.driver.toggle();
  assert(!test.driver.transition);
  test.car.speed=0;
  test.driver.toggle();
  wait(140);
  assert(test.driver.outside && !test.driver.transition);
  assert.deepEqual(sounds.splice(0),['car_door_open','car_door_close']);
  for(let i=0;i<245;i++)test.update(.01,gas);
  assert(test.driver.distance>3);
  test.driver.toggle();
  assert(!test.driver.transition);
}
console.log('Entry, exit, proximity, speed lock and ignition sequence passed');

for(const kind of ['tree','pole']){
  const post={x:2.55,z:22,radius:.16,kind};
  const hit=new Simulation([post],()=>{});
  hit.traffic=[];
  hit.play();
  hit.car.speed=40;
  for(let i=0;i<12;i++) hit.update(.01,gas);
  assert.equal(hit.state,'busted');
  assert.equal(!!post.hit,kind==='pole');
  hit.reset('free','free','downtown','hatch');
  assert(!post.hit);
  hit.play();
  hit.car.speed=18;
  for(let i=0;i<45;i++) hit.update(.01,gas);
  assert.equal(hit.car.z<22,kind==='pole');
}

for(const world of ['downtown','willow']){
  const crossing=new Simulation([],()=>{});
  crossing.reset('free','bridge',world,'hatch');
  crossing.traffic=[];
  crossing.play();
  const start=crossing.car.z;
  for(let i=0;i<4000&&Math.abs(crossing.car.z-start)<1050;i++) crossing.update(.01,gas);
  assert(Math.abs(crossing.car.z-start)>=1050);
  assert.equal(crossing.state,'running');
}
console.log('Breakable poles, high-speed impacts and both bridge approaches passed');
