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
  sim.car.z=sim.world.bounds.top+2.5;
  sim.update(.01,gas);
  assert(sim.car.speed<0 && sim.impact>0);
}
const run=new Simulation([],()=>{});
run.play();
for(let i=0;i<2000;i++)run.update(.01,gas);
assert.equal(run.state,'complete');
console.log('Speed, grip, rebound and checkpoint tests passed');
