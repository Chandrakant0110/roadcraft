import { Driver } from './driver.js';
import { peopleFor, movePeople } from './people.js';
import { fleet } from './fleet.js';
import { BLOCK, clamp, getMission, lerp, MODE_MISSIONS, ROAD, roadDistance, VEHICLES, WORLDS } from './content.js';
import { highwayLength, highwayPoint, highwayPosition, highwayShoulder, medianWidth } from './expressway-route.js';

const types = Object.keys(fleet);
const turnRadius = 3.45;
const turnStart = -6;
const turnEnd = turnStart + turnRadius * Math.PI / 2;
const highwayDrivers = [
  [-10.25, 1, 174, 20], [-3.05, 1, 249, 18], [-6.65, 1, 68, 16],
  [10.25, -1, 246, 23], [6.65, -1, 324, 19], [3.05, -1, 418, 22],
  [-6.65, 1, 427, 21], [-10.25, 1, 576, 18], [6.65, -1, 680, 20],
  [-3.05, 1, 804, 23], [10.25, -1, 923, 22], [-6.65, 1, 1070, 18],
  [3.05, -1, 1231, 20], [-10.25, 1, 1392, 19],
];

const lanes = [
  ['z',  2.55, -1, -108,  9.4],
  ['z',  2.55, -1,   82,  8.7],
  ['z', -2.55,  1,  -17,  8.0],
  ['z', -2.55,  1, -117, 10.8],
  ['z', -2.55,  1, -206,  8.6],
  ['x',  2.55,  1,  -11,  7.6],
  ['x', -2.55, -1,  -25,  8.7],
  ['x', -55.45, 1,   70,  9.3],
  ['x', -60.55,-1,  -30,  7.5],
  ['x',-113.45, 1,  -43,  9.8],
  ['z', 55.45,  1,  -41,  7.9],
  ['z',-55.45, -1,  -17,  8.7],
  ['z', 60.55, -1,   55,  9.8],
  ['x',-171.45, 1,   -6,  9.9],
];

function place(candidate) {
  if (candidate.harborTurn && candidate.along > turnStart) {
    const curve = Math.min(Math.PI / 2, (candidate.along - turnStart) / turnRadius);
    candidate.x = turnStart + turnRadius * Math.sin(curve);
    candidate.z = candidate.lane + turnRadius * (1 - Math.cos(curve)) + Math.max(0, candidate.along - turnEnd);
    candidate.angle = Math.PI / 2 + curve;
    candidate.southbound = candidate.along >= turnEnd;
    return;
  }
  candidate.angle = candidate.initialAngle;
  candidate.southbound = false;
  candidate.x = candidate.axis === 'z' ? candidate.lane : candidate.along;
  candidate.z = candidate.axis === 'x' ? candidate.lane : candidate.along;
}

function blocked(x, z, angle, solids, bounds, car) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  const radius = car.width * .46;
  const offset = car.length / 2 - radius;
  for (const end of [-1, 1]) {
    const px = x + end * offset * sin;
    const pz = z - end * offset * cos;
    if (px - radius < bounds.left || px + radius > bounds.right || pz - radius < bounds.top || pz + radius > bounds.bottom) return 'District boundary';
    for (const item of solids) {
      if (item.radius) {
        if (end === 1 || item.hit) continue;
        // Closest point on the oriented car footprint, including the doors.
        const dx=item.x-x, dz=item.z-z;
        if (Math.abs(dx)>4 || Math.abs(dz)>4) continue;
        const across=Math.max(0,Math.abs(dx*cos+dz*sin)-car.width/2);
        const along=Math.max(0,Math.abs(dx*sin-dz*cos)-car.length/2);
        if (across*across+along*along < item.radius**2) return item.kind==='pole' ? item : 'Tree contact';
        continue;
      }
      if (Math.abs(px - item.x) < item.halfW + radius && Math.abs(pz - item.z) < item.halfD + radius) return 'Hit an obstacle';
    }
  }
  return '';
}

function expresswayObstacle(x, z, angle, car) {
  const r = car.width * .46;
  const offset = car.length / 2 - r;
  for (const sign of [-1, 1]) {
    const probe = highwayPosition(x + sign * offset * Math.sin(angle), z - sign * offset * Math.cos(angle));
    if (probe.distance < 2.2 || probe.distance > highwayLength - 2.2) return 'End of the mapped segment';
    if (Math.abs(probe.offset) - r < medianWidth) return 'Median barrier';
    if (Math.abs(probe.offset) + r > highwayShoulder) return 'Guardrail contact';
  }
  return '';
}

function contact(a, candidate, car, npcSize = fleet[candidate.id]) {
  const dx = candidate.x - a.x;
  const dz = candidate.z - a.z;
  if (Math.abs(dx) > 6 || Math.abs(dz) > 6) return false;
  const sinA = Math.sin(a.angle);
  const cosA = Math.cos(a.angle);
  const sinB = Math.sin(candidate.angle);
  const cosB = Math.cos(candidate.angle);
  const forward = Math.abs(sinA * sinB + cosA * cosB);
  const side = Math.abs(sinA * cosB - cosA * sinB);
  return Math.abs(dx * sinA - dz * cosA) * 2 < car.length + npcSize.length * forward + npcSize.width * side
    && Math.abs(dx * cosA + dz * sinA) * 2 < car.width + npcSize.width * forward + npcSize.length * side
    && Math.abs(dx * sinB - dz * cosB) * 2 < npcSize.length + car.length * forward + car.width * side
    && Math.abs(dx * cosB + dz * sinB) * 2 < npcSize.width + car.width * forward + car.length * side;
}

function parkingFit(car, spec, bay) {
  const sin = Math.abs(Math.sin(car.angle));
  const cos = Math.abs(Math.cos(car.angle));
  const halfW = (spec.width * cos + spec.length * sin) / 2;
  const halfD = (spec.length * cos + spec.width * sin) / 2;
  return cos > .964 && Math.abs(car.x - bay.x) + halfW < bay.width / 2
    && Math.abs(car.z - bay.z) + halfD < bay.length / 2;
}

export class Simulation {
  constructor(solids, notify, effect=()=>{}) {
    this.effect=effect;
    this.solids = solids;
    this.notify = notify;
    this.car = {};
    this.traffic = lanes.map(([axis, lane, direction, start, cruise], index) => ({
      axis, lane, direction, start, cruise, id: types[index % types.length],
      initialAngle: axis === 'z' ? (direction < 0 ? 0 : Math.PI) : direction * Math.PI / 2,
    }));
    this.reset('drive', 'checkpoint', 'downtown', 'hatch');
  }

  reset(mode = this.mode, id = mode === this.mode ? this.missionId : MODE_MISSIONS[mode][0],
    world = this.worldId, vehicle = this.vehicleId) {
    this.mode = mode;
    this.missionId = id;
    this.worldId = world;
    this.world = WORLDS[world];
    this.vehicleId = vehicle;
    this.vehicle = VEHICLES[vehicle];
    this.top = this.vehicle.top;
    for (const item of this.solids) if (item.kind==='pole') item.hit=null;
    this.impact = 0;
    this.crossings = [];
    if (!this.world.expressway) {
      for (let x = this.world.west + 2*BLOCK; x <= this.world.lastStreet; x += 2*BLOCK) {
        for (let z = this.world.north + BLOCK; z < this.world.south; z += BLOCK) {
          // Only the west approach. Keep walkers out of the main northbound route.
          this.crossings.push({x:x-8,z,phase:Math.abs(x*3+z*7)%19,offset:-8,active:false});
        }
      }
    }
    this.barriers = [];
    if (mode === 'free' && !this.world.expressway) {
      for (let x=this.world.west;x<=this.world.lastStreet;x+=BLOCK) {
        for (let z=this.world.north+BLOCK/2;z<this.world.south;z+=BLOCK) {
          this.barriers.push({x:x+4.94,z,hit:Infinity,push:0});
        }
      }
    }
    this.mission = getMission(world, mode, id);
    this.state = 'ready';
    this.seconds = 0;
    this.health = 3;
    this.checkpoint = 0;
    this.parkingTime = 0;
    this.inBay = false;
    this.reversedIntoBay = false;
    this.meters = 0;
    this.cooldown = 0;
    this.gear = 'N';
    this.rpm = 850;
    this.braking = false;
    this.reverseDelay = 0;
    Object.assign(this.car, this.mission.spawn, { speed: 0, slip: 0, steer: 0, acceleration: 0 });
    this.driver = new Driver(this);
    this.people = peopleFor(this.world,this.crossings);
    if (this.world.link) {
      const offset=this.world.link.offset;
      this.people.push(...peopleFor(this.world,[]).map(p=>({...p,base:p.base+offset,z:p.z+offset})));
    }
    this.nearby = [];
    movePeople(this,0);
    for (const [index, driver] of this.traffic.entries()) {
      if (this.world.expressway) {
        const [lane, flow, progress, cruise] = highwayDrivers[index];
        Object.assign(driver, { enabled: true, highwayLane: lane, flow, progress, highwayCruise: cruise, speed: cruise });
        this.placeHighwayDriver(driver);
        continue;
      }
      const coast = Boolean(this.world.coastline);
      driver.harborTurn = coast && driver.axis === 'x' && driver.direction > 0;
      driver.enabled = !coast || driver.harborTurn || driver.axis === 'z' && driver.lane < this.world.bounds.right;
      driver.along = driver.harborTurn && driver.start > turnStart
        ? this.world.bounds.left + 16 : driver.start;
      if (this.world.link && this.missionId==='bridge' && index<5) {
        driver.along=this.world.link.center+(index-2)*180;
      }
      driver.speed = driver.cruise;
      place(driver);
    }
  }

  play() {
    if (this.state === 'ready' || this.state === 'paused') this.state = 'running';
  }

  pause() {
    if (this.state === 'running') this.state = 'paused';
  }

  target() {
    return this.mission.gates?.[this.checkpoint] ?? this.mission.bay ?? null;
  }

  placeHighwayDriver(driver) {
    const { x, z, angle } = highwayPoint(driver.progress, driver.highwayLane);
    Object.assign(driver, { x, z, angle: driver.flow > 0 ? angle : angle + Math.PI });
  }

  moveHighwayTraffic(dt) {
    const player = highwayPosition(this.car.x, this.car.z);
    const pedestrian = this.driver.outside && highwayPosition(this.driver.x,this.driver.z);
    for (const driver of this.traffic) {
      let cruise = driver.highwayCruise;
      if (pedestrian && Math.abs(pedestrian.offset-driver.highwayLane)<1.55) {
        const gap=(pedestrian.distance-driver.progress)*driver.flow;
        if (gap>0) cruise=Math.min(cruise,Math.max(0,(gap-4.5)*1.1));
      }
      const distance = (player.distance - driver.progress) * driver.flow;
      if (Math.abs(player.offset - driver.highwayLane) < 1.92 && distance > -2 && distance < 32) {
        cruise = Math.min(cruise, Math.max(0, (distance - 6) * 1.05));
      }
      for (const other of this.traffic) {
        if (other === driver || other.highwayLane !== driver.highwayLane) continue;
        const gap = (other.progress - driver.progress) * driver.flow;
        if (gap > 0 && gap < 31) cruise = Math.min(cruise, Math.max(0, (gap - 7) * 1.1));
      }
      driver.speed = lerp(driver.speed, cruise, 1 - Math.exp(-dt * (cruise < driver.speed ? 4.8 : 1.9)));
      driver.progress += driver.speed * dt * driver.flow;
      if (driver.progress < 0) driver.progress += highwayLength;
      if (driver.progress > highwayLength) driver.progress -= highwayLength;
      this.placeHighwayDriver(driver);
    }
  }

  moveTraffic(dt) {
    if (this.world.expressway) {
      this.moveHighwayTraffic(dt);
      return;
    }
    for (const c of this.crossings) {
      const phase = (this.seconds+c.phase)%32;
      const step = phase%16;
      const side = phase < 16 ? 1 : -1;
      c.active = step >= 2 && step < 15;
      c.offset = side * (clamp((step-3)*1.5,0,16)-8);
      c.direction = side;
    }
    for (const driver of this.traffic) {
      if (!driver.enabled) continue;
      let target = driver.cruise;
      const northSouth = driver.axis === 'z' || driver.southbound;
      if (!northSouth) {
        for (const c of this.crossings) {
          if (!c.active || Math.abs(driver.z-c.z)>4) continue;
          const distance = (c.x-driver.x)*driver.direction;
          if (distance>0 && distance<18) {
            target = Math.min(target, Math.max(0,(distance-fleet[driver.id].length/2-1.6)*1.45));
          }
        }
      }
      if (this.driver.outside) {
        const dx=this.driver.x-driver.x, dz=this.driver.z-driver.z;
        const ahead=dx*Math.sin(driver.angle)-dz*Math.cos(driver.angle);
        if (ahead>0 && Math.abs(dx*Math.cos(driver.angle)+dz*Math.sin(driver.angle))<1.5) {
          target=Math.min(target,Math.max(0,(ahead-3.4)*1.3));
        }
      }
      const along = northSouth ? this.car.z : this.car.x;
      const side = northSouth ? this.car.x : this.car.z;
      const driverAlong = northSouth ? driver.z : driver.x;
      const driverSide = northSouth ? driver.x : driver.z;
      const gap = (along - driverAlong) * driver.direction;
      if (Math.abs(side - driverSide) < 1.88 && gap > -2.2 && gap < 15) {
        target = Math.min(target, Math.max(0, (gap - (this.vehicle.length + fleet[driver.id].length)/2 - .8) * 1.14));
      }
      for (const other of this.traffic) {
        if (other === driver || !other.enabled || other.direction !== driver.direction) continue;
        if ((other.axis === 'z' || other.southbound) !== northSouth) continue;
        if (Math.abs((northSouth ? other.x : other.z) - driverSide) > 1.0) continue;
        const gapAhead = ((northSouth ? other.z : other.x) - driverAlong) * driver.direction;
        if (gapAhead > 0 && gapAhead < 15) target = Math.min(target, Math.max(0, (gapAhead - (fleet[driver.id].length + fleet[other.id].length)/2 - .85) * 1.12));
      }
      driver.speed = lerp(driver.speed, target, 1 - Math.exp(-dt * (target < driver.speed ? 5.5 : 2)));
      driver.along += driver.speed * dt * driver.direction;
      const bounds = driver.axis==='z' && Math.abs(driver.lane)<6 && this.world.link
        ? this.world.travelBounds : this.world.bounds;
      const low = driver.axis === 'z' ? bounds.top : bounds.left;
      const high = driver.harborTurn ? bounds.bottom - driver.lane - turnRadius + turnEnd
        : driver.axis === 'z' ? bounds.bottom : bounds.right;
      if (driver.along > high + 8) driver.along = low - 8;
      if (driver.along < low - 8) driver.along = high + 8;
      place(driver);
    }
  }

  collide(reason, speed) {
    if (reason!=='District boundary' && Math.hypot(this.car.speed,this.car.slip)*3.6>=120) {
      this.state='busted';
      this.car.speed=this.car.slip=0;
      this.impact=1;
      this.effect('crash');
      return;
    }
    this.car.speed *= speed > 4 ? -.23 : 0;
    this.car.slip *= -.18;
    if (this.cooldown > 0 || speed < .9) return;
    this.impact = Math.min(1, speed / 24);
    this.cooldown = 1.35;
    if (this.mode !== 'free') this.health--;
    if (!this.health) {
      this.state = 'failed';
      this.notify('Car too damaged. Try again.', 'alert', 'crash');
    } else {
      const message = this.mode === 'free' ? reason : reason + ' · ' + this.health + ' condition left';
      this.notify(message, 'alert', 'crash');
    }
  }

  update(dt, input) {
    if (this.state !== 'running' || dt <= 0) return;
    this.seconds += dt;
    if (this.mission.limit && this.seconds >= this.mission.limit) {
      this.seconds = this.mission.limit;
      this.state = 'failed';
      this.car.speed = 0;
      this.gear = 'N';
      this.notify('Time ran out. Try again.', 'alert', 'crash');
      return;
    }
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.impact *= Math.exp(-dt * 6);
    this.moveTraffic(dt);
    const { car } = this;
    const spec = this.vehicle;
    if (this.driver.outside || this.driver.transition) {
      this.driver.update(dt,input);
      movePeople(this,dt);
      return;
    }
    const priorSpeed = car.speed;
    const speedLimit = !this.world.expressway && roadDistance(car.x, car.z) > ROAD ? 8 : this.top / 3.6;
    const { accelerate, brake, hardBrake, left, right } = input;
    this.braking = hardBrake || brake && car.speed > .25 || accelerate && car.speed < -.25;

    const pace = Math.abs(car.speed);
    const brakeForce = (18 + .36 * pace) * (.85 + .015 * spec.grip);
    if (!brake) this.reverseDelay = 0;
    if (hardBrake) {
      car.speed = Math.sign(car.speed) * Math.max(0, pace - brakeForce * 1.65 * dt);
      car.slip *= Math.exp(-14 * dt);
    } else if (brake) {
      if (car.speed > 0) {
        car.speed = Math.max(0, car.speed - brakeForce * dt);
        this.reverseDelay = .38;
      } else if (this.reverseDelay > 0 || accelerate) {
        this.reverseDelay -= dt;
      } else {
        car.speed = Math.max(-6.2, car.speed - 3.7 * dt);
      }
    } else if (accelerate && !brake) {
      const thrust = car.speed < -.3 ? 12 : 8.6 * spec.power * (1 - .63 * clamp(car.speed / speedLimit, 0, 1));
      car.speed += thrust * dt;
      if (car.speed > speedLimit) car.speed = Math.max(speedLimit, car.speed - 11 * dt);
    } else {
      const drag = Math.min(Math.abs(car.speed), dt * (1.85 + .19 * pace));
      car.speed -= Math.sign(car.speed) * drag;
    }

    const turn = clamp((input.wheel || 0) + Number(!!right) - Number(!!left), -1, 1);
    const maxSteer = spec.agility * Math.min(.58, Math.atan(32 * spec.wheelbase / Math.max(1, pace * pace)));
    car.steer = lerp(car.steer, turn * maxSteer, 1 - Math.exp(-dt * (turn ? 10 : 16)));
    this.gear = car.speed < -.14 ? 'R' : car.speed > .14 || accelerate ? 'D' : 'N';

    // Limit lateral acceleration at speed and retain sideways momentum as grip recovers.
    const velocity = Math.abs(car.speed);
    const yawLimit = Math.min(1.85, 24 / Math.max(1, velocity));
    const yaw = clamp(car.speed * Math.tan(car.steer) / spec.wheelbase, -yawLimit, yawLimit);
    const angle = car.angle + yaw * dt;
    const grip = hardBrake ? 2.1 : speedLimit === 8 ? 5 : spec.grip;
    car.slip = (car.slip - car.speed * yaw * dt) * Math.exp(-grip * dt);
    const x = car.x + (Math.sin(angle) * car.speed + Math.cos(angle) * car.slip) * dt;
    const z = car.z + (-Math.cos(angle) * car.speed + Math.sin(angle) * car.slip) * dt;
    let obstacle = this.world.expressway ? expresswayObstacle(x, z, angle, spec)
      : blocked(x, z, angle, this.solids, this.world.travelBounds ?? this.world.bounds, spec);
    const pose = { x, z, angle };
    const vehicle = this.traffic.find(driver => {
      if (!driver.enabled || !contact(pose, driver, spec)) return false;
      if (!contact(car, driver, spec)) return true;
      const oldGap = Math.hypot(car.x - driver.x, car.z - driver.z);
      return Math.hypot(x - driver.x, z - driver.z) <= oldGap;
    });
    if (obstacle?.kind==='pole') {
      obstacle.hit={time:this.seconds,angle:angle+(car.speed<0?Math.PI:0)};
      if (Math.hypot(car.speed,car.slip)*3.6<120 && !vehicle) {
        car.speed*=.84;
        this.impact=.45;
        this.notify('Pole knocked down','alert','crash');
        obstacle=null;
      } else obstacle='Pole contact';
    }
    if (obstacle || vehicle) {
      this.collide(obstacle || 'Traffic collision', Math.hypot(car.speed - (vehicle ? vehicle.speed * Math.cos(vehicle.angle - angle) : 0),
        car.slip - (vehicle ? vehicle.speed * Math.sin(vehicle.angle - angle) : 0)));
    } else {
      for (const item of this.barriers) {
        if (item.hit !== Infinity || Math.abs(item.x-x)>4 || Math.abs(item.z-z)>4) continue;
        if (!contact(pose,{x:item.x,z:item.z,angle:Math.PI/2},spec, {length:1.95,width:.28})) continue;
        item.hit = this.seconds;
        item.push = clamp(-Math.cos(angle)*car.speed*.33,-9,9);
        car.speed *= .84;
        this.impact = Math.min(.65,Math.abs(car.speed)/32);
        this.notify('Barrier smashed', 'success', 'crash');
      }
      this.meters += Math.hypot(car.x - x, car.z - z);
      car.x = x;
      car.z = z;
      car.angle = angle;
    }

    movePeople(this,dt);
    car.acceleration = clamp((car.speed - priorSpeed) / dt, -22, 12);
    const speed = Math.abs(car.speed);
    const ratio = speed < 5.9 ? 655 : speed < 11.6 ? 403 : speed < 18.2 ? 271 : speed < 26 ? 208 : speed < 38 ? 137 : speed < 52 ? 99 : 67;
    const engineRpm = clamp(850 + speed * ratio + (accelerate ? 350 : 0), 850, 6400);
    this.rpm = lerp(this.rpm, engineRpm, 1 - Math.exp(-dt * 8));

    if (this.state !== 'running') return;
    if (this.mission.gates) {
      const { x: gx, z: gz, axis, angle: heading, spread = 6.15, instruction } = this.target();
      const dx = car.x - gx;
      const dz = car.z - gz;
      const longitudinal = heading !== undefined ? dx * Math.sin(heading) - dz * Math.cos(heading) : axis === 'x' ? dx : dz;
      const lateral = heading !== undefined ? dx * Math.cos(heading) + dz * Math.sin(heading) : axis === 'x' ? dz : dx;
      if (Math.abs(longitudinal) < 2 && Math.abs(lateral) < spread) {
        this.checkpoint++;
        if (this.checkpoint === this.mission.gates.length) this.complete('Route complete');
        else this.notify(instruction || 'Checkpoint cleared', 'success', 'checkpoint');
      }
    } else if (this.mission.bay) {
      const { bay } = this.mission;
      const fits = parkingFit(car, spec, bay);
      if (!fits) this.reversedIntoBay = false;
      else if (car.speed < -.3) this.reversedIntoBay = true;
      this.inBay = fits && (!bay.reverse || this.reversedIntoBay) && Math.abs(car.speed) < .52;
      this.parkingTime = this.inBay ? this.parkingTime + dt : 0;
      if (this.parkingTime >= 1.25) this.complete('Parked successfully');
    }
  }

  complete(message) {
    this.state = 'complete';
    this.car.speed = 0;
    this.gear = 'N';
    this.notify(message, 'success', 'complete');
  }
}
