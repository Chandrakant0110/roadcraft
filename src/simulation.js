import { BAY, BOUNDS, CHECKPOINTS, ROAD, clamp, lerp, roadDistance } from './city.js';

const SPAWNS = {
  drive: { x: 2.55, z: 27, angle: 0 },
  park: { x: 2.55, z: -17, angle: 0 },
  free: { x: 2.55, z: 27, angle: 0 },
};
const colorCycle = [0xbc7354, 0x6e99ac, 0xdcc29b, 0xa1a99a, 0xab674b, 0x657f76, 0xd2c5a9, 0xb88c4e];
const carLength = 4.09;
const carWidth = 2.01;
const wheelbase = 2.62;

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
  candidate.x = candidate.axis === 'z' ? candidate.lane : candidate.along;
  candidate.z = candidate.axis === 'x' ? candidate.lane : candidate.along;
}

function blocked(x, z, angle, solids) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  for (const end of [-1, 1]) {
    const px = x + end * 1.13 * sin;
    const pz = z - end * 1.13 * cos;
    if (px - .91 < BOUNDS.left || px + .91 > BOUNDS.right || pz - .91 < BOUNDS.top || pz + .91 > BOUNDS.bottom) return 'City boundary';
    for (const item of solids) {
      if (Math.abs(px - item.x) < item.halfW + .88 && Math.abs(pz - item.z) < item.halfD + .88) return 'Hit an obstacle';
    }
  }
  return '';
}

function contact(a, candidate) {
  const dx = candidate.x - a.x;
  const dz = candidate.z - a.z;
  if (Math.abs(dx) > 4.3 || Math.abs(dz) > 4.3) return false;
  const sinA = Math.sin(a.angle);
  const cosA = Math.cos(a.angle);
  const sinB = Math.sin(candidate.angle);
  const cosB = Math.cos(candidate.angle);
  const forward = Math.abs(sinA * sinB + cosA * cosB);
  const side = Math.abs(sinA * cosB - cosA * sinB);
  const longReach = (carLength * (1 + forward) + carWidth * side) / 2;
  const sideReach = (carWidth * (1 + forward) + carLength * side) / 2;
  return Math.abs(dx * sinA - dz * cosA) < longReach
    && Math.abs(dx * cosA + dz * sinA) < sideReach
    && Math.abs(dx * sinB - dz * cosB) < longReach
    && Math.abs(dx * cosB + dz * sinB) < sideReach;
}

function parkingFit(car) {
  const sin = Math.abs(Math.sin(car.angle));
  const cos = Math.abs(Math.cos(car.angle));
  const halfW = (carWidth * cos + carLength * sin) / 2;
  const halfD = (carLength * cos + carWidth * sin) / 2;
  return cos > .964 && Math.abs(car.x - BAY.x) + halfW < BAY.width / 2
    && Math.abs(car.z - BAY.z) + halfD < BAY.length / 2;
}

export class Simulation {
  constructor(solids, notify) {
    this.solids = solids;
    this.notify = notify;
    this.car = {};
    this.traffic = lanes.map(([axis, lane, direction, start, cruise], index) => ({
      axis, lane, direction, start, cruise, color: colorCycle[index % colorCycle.length],
      angle: axis === 'z' ? (direction < 0 ? 0 : Math.PI) : direction * Math.PI / 2,
    }));
    this.reset('drive');
  }

  reset(mode = this.mode) {
    this.mode = mode;
    this.state = 'ready';
    this.seconds = 0;
    this.health = 3;
    this.checkpoint = 0;
    this.parkingTime = 0;
    this.inBay = false;
    this.meters = 0;
    this.cooldown = 0;
    this.gear = 'N';
    this.braking = false;
    Object.assign(this.car, SPAWNS[mode], { speed: 0, steer: 0 });
    for (const driver of this.traffic) {
      driver.along = driver.start;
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
    if (this.mode === 'drive') return CHECKPOINTS[this.checkpoint];
    if (this.mode === 'park') return BAY;
    return null;
  }

  moveTraffic(dt) {
    for (const driver of this.traffic) {
      let target = driver.cruise;
      const along = driver.axis === 'z' ? this.car.z : this.car.x;
      const side = driver.axis === 'z' ? this.car.x : this.car.z;
      const gap = (along - driver.along) * driver.direction;
      if (Math.abs(side - driver.lane) < 1.88 && gap > -2.2 && gap < 15) {
        target = Math.min(target, Math.max(0, (gap - 4.85) * 1.14));
      }
      for (const other of this.traffic) {
        if (other === driver || other.axis !== driver.axis || other.lane !== driver.lane || other.direction !== driver.direction) continue;
        const gapAhead = (other.along - driver.along) * driver.direction;
        if (gapAhead > 0 && gapAhead < 15) target = Math.min(target, Math.max(0, (gapAhead - 5.2) * 1.12));
      }
      driver.speed = lerp(driver.speed, target, 1 - Math.exp(-dt * (target < driver.speed ? 5.5 : 2)));
      driver.along += driver.speed * dt * driver.direction;
      const low = driver.axis === 'z' ? BOUNDS.top : BOUNDS.left;
      const high = driver.axis === 'z' ? BOUNDS.bottom : BOUNDS.right;
      if (driver.along > high + 8) driver.along = low - 8;
      if (driver.along < low - 8) driver.along = high + 8;
      place(driver);
    }
  }

  collide(reason, speed) {
    this.car.speed = 0;
    if (this.cooldown > 0 || speed < .9) return;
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
    if (this.state !== 'running') return;
    this.seconds += dt;
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.moveTraffic(dt);
    const { car } = this;
    const speedLimit = roadDistance(car.x, car.z) > ROAD ? 8 : 24.7;
    const { accelerate, brake, hardBrake, left, right } = input;
    this.braking = hardBrake || brake && car.speed > .25 || accelerate && car.speed < -.25;

    if (hardBrake) {
      car.speed = Math.sign(car.speed) * Math.max(0, Math.abs(car.speed) - 21 * dt);
    } else if (brake && !accelerate) {
      const change = car.speed > .2 ? 13.5 : 3.7;
      car.speed = Math.max(-6.2, car.speed - change * dt);
    } else if (accelerate && !brake) {
      const thrust = car.speed < -.3 ? 12 : 7.7 * (1 - .63 * clamp(car.speed / speedLimit, 0, 1));
      car.speed += thrust * dt;
      if (car.speed > speedLimit) car.speed = Math.max(speedLimit, car.speed - 11 * dt);
    } else {
      const drag = Math.min(Math.abs(car.speed), dt * (1.10 + .15 * Math.abs(car.speed)));
      car.speed -= Math.sign(car.speed) * drag;
    }

    const turn = Number(right) - Number(left);
    const maxSteer = lerp(.58, .17, clamp(Math.abs(car.speed) / 24.7, 0, 1));
    car.steer = lerp(car.steer, turn * maxSteer, 1 - Math.exp(-dt * 8));
    this.gear = car.speed < -.14 ? 'R' : car.speed > .14 || accelerate ? 'D' : 'N';

    const angle = car.angle + car.speed * Math.tan(car.steer) / wheelbase * dt;
    const x = car.x + Math.sin(angle) * car.speed * dt;
    const z = car.z - Math.cos(angle) * car.speed * dt;
    const obstacle = blocked(x, z, angle, this.solids);
    const pose = { x, z, angle };
    const vehicle = this.traffic.find(driver => {
      if (!contact(pose, driver)) return false;
      if (!contact(car, driver)) return true;
      const oldGap = Math.hypot(car.x - driver.x, car.z - driver.z);
      return Math.hypot(x - driver.x, z - driver.z) <= oldGap;
    });
    if (obstacle || vehicle) {
      this.collide(obstacle || 'Traffic collision', Math.max(Math.abs(car.speed), vehicle?.speed ?? 0));
    } else {
      this.meters += Math.hypot(car.x - x, car.z - z);
      car.x = x;
      car.z = z;
      car.angle = angle;
    }

    if (this.state !== 'running') return;
    if (this.mode === 'drive') {
      const target = this.target();
      if (Math.abs(car.z - target.z) < 2.0 && Math.abs(car.x - target.x) < 6.15) {
        this.checkpoint++;
        if (this.checkpoint === CHECKPOINTS.length) this.complete('Both checkpoints cleared');
        else this.notify('Checkpoint cleared', 'success', 'checkpoint');
      }
    } else if (this.mode === 'park') {
      this.inBay = parkingFit(car) && Math.abs(car.speed) < .52;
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
