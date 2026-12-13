import { SPECS } from './furia/specs.js';

// Body dimensions are in metres. Each traffic design doubles as a selectable car.
function design(name, base, color, top, power, changes = {}) {
  const body = {...SPECS[base], ...changes, type:base};
  return {name, body, color, top, power, length:body.L, width:body.W, height:body.H,
    wheelbase:body.wb, grip:10.5-(body.H-1.4)*4, agility:2.75/body.wb};
}
export const fleet = {
  cab: design('Civic Cab','taxi',0xffba11,175,.95),
  sport: design('Vega GT','sedan',0xb11423,265,1.42,{H:1.32,roofEndZ:-.69,rwBaseZ:-1.92,doors:2,spokes:8}),
  trail: design('Trail 4x4','suv',0x265842,180,.96,{H:1.91,wr:.415,yb:.28}),
  pico: design('Pico Mini','hatch',0x42acd1,155,.92,{L:3.84,wb:2.34,fo:.76,W:1.69,roofEndZ:-1.25,rwBaseZ:-1.77}),
  tour: design('Grand Tour','suv',0xbdb4a1,220,1.17,{H:1.53,wr:.34,yb:.17,rails:false,roofEndZ:-1.65}),
  hauler: design('Atlas Truck','pickup',0x275688,190,1.03),
  patrol: design('Night Patrol','cruiser',0x242d3c,230,1.25),
  lift: design('Arrow Liftback','hatch',0xdf4b1f,215,1.21,{H:1.39,roofEndZ:-.92,rwBaseZ:-1.91,doors:2}),
  saloon: design('Regent LX','sedan',0x632544,240,1.16,{L:5.18,wb:3.14,W:1.97,roofEndZ:-1.28,rwBaseZ:-1.93}),
  van: design('Summit Van','suv',0xede9da,165,.85,{H:2.01,L:5.12,wb:3.08,roofEndZ:-2.14,rwBaseZ:-2.48,wsTopZ:.65,rails:false}),
  ranch: design('Ranch Sport','pickup',0xc8813f,205,1.18,{L:5.01,wb:3.07,H:1.71,wr:.37,cladding:false}),
  comet: design('Comet RS','hatch',0x99bf45,225,1.27,{W:1.93,H:1.4,wr:.35,spokes:9,cladding:true}),
};
