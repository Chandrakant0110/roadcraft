import { streetLife } from './street-life.js';
import * as THREE from 'three';
import { createCity, createMarkers } from './city.js';
import { BLOCK, clamp, getMission, groundHeight, MODE_MISSIONS, supportsMode, VEHICLES, WORLDS } from './content.js';
import { createExpressway } from './expressway.js';
import { highwayLength, highwayPoint, highwayPosition } from './expressway-route.js';
import { carReflections, enableSoftSunShadows } from './lighting.js';
import { loadSurfaceMaps } from './surfaces.js';
import { makeCar } from './car.js';
import { makeTraffic, loadVehicleAsset, makeDetailedCar } from './vehicle-assets.js';
import { Simulation } from './simulation.js';

const byId = id => document.getElementById(id);
const ui = Object.fromEntries([
  'announcement', 'banner', 'camera', 'camera-label', 'exit-fullscreen', 'fullscreen', 'gear',
  'health', 'health-label', 'map', 'map-credit', 'map-heading', 'mission', 'mission-description', 'mission-name', 'mission-picker', 'mission-status',
  'paused', 'progress', 'render-error', 'restart', 'resume', 'route-label', 'route-value',
  'rpm', 'scene', 'sound', 'sound-label', 'speed', 'start', 'target-arrow', 'target-distance', 'target-info',
  'time', 'timer-label', 'vehicle', 'view-pause', 'view-replay', 'viewport', 'world',
].map(id => [id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()), byId(id)]));
const modeButtons = Array.from(document.querySelectorAll('[data-mode]'));
const drivingButtons = Array.from(document.querySelectorAll('[data-input]'));
const cameras = ['Chase view', 'Hood view', 'Overhead view'];
const keyBindings = {
  ArrowUp: 'accelerate', KeyW: 'accelerate', ArrowDown: 'brake', KeyS: 'brake',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'hardBrake',
};
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const primaryTouch = window.matchMedia('(pointer: coarse)').matches;
document.body.classList.toggle('touch-primary', primaryTouch);
document.body.classList.toggle('touch-enabled', primaryTouch || navigator.maxTouchPoints > 0);

function makeAudio() {
  let context;
  let engine;
  let harmonic;
  let volume;
  let active = false;
  return {
    async toggle() {
      const AudioContext = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContext) return false;
      if (!context) {
        context = new AudioContext();
        engine = context.createOscillator();
        harmonic = context.createOscillator();
        const filter = context.createBiquadFilter();
        volume = context.createGain();
        engine.type = 'triangle';
        harmonic.type = 'sawtooth';
        filter.type = 'lowpass';
        filter.frequency.value = 165;
        volume.gain.value = 0;
        engine.connect(filter);
        harmonic.connect(filter);
        filter.connect(volume);
        volume.connect(context.destination);
        engine.start();
        harmonic.start();
      }
      if (!active) await context.resume();
      active = !active;
      return active;
    },
    update(sim) {
      if (!context) return;
      const now = context.currentTime;
      const speed = Math.abs(sim.car.speed);
      engine.frequency.setTargetAtTime(23 + sim.rpm / 68, now, .13);
      harmonic.frequency.setTargetAtTime(45 + sim.rpm / 35, now, .13);
      volume.gain.setTargetAtTime(active && sim.state === 'running' ? .023 + speed * .001 : 0, now, .12);
    },
    cue(kind) {
      if (!active || !kind) return;
      const notes = kind === 'complete' ? [523, 659, 784] : kind === 'checkpoint' ? [523, 659] : [76];
      notes.forEach((pitch, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const at = context.currentTime + index * .1;
        oscillator.type = kind === 'crash' ? 'triangle' : 'sine';
        oscillator.frequency.value = pitch;
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(.09, at + .025);
        gain.gain.exponentialRampToValueAtTime(.0001, at + .33);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(at);
        oscillator.stop(at + .35);
      });
    },
  };
}

function drawMap(ctx, sim) {
  const { width, height } = ctx.canvas;
  const screenX = width * .5;
  const screenY = height * .61;
  const scale = 1.40;
  const { car } = sim;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(screenX - car.x * scale, screenY - car.z * scale);
  ctx.scale(scale, scale);
  if (sim.world.coastline) {
    ctx.fillStyle = '#355e69';
    ctx.fillRect(sim.world.coastline, -700, 350, 1200);
  }
  ctx.strokeStyle = '#65796a';
  ctx.beginPath();
  if (sim.world.expressway) {
    const { distance } = highwayPosition(car.x, car.z);
    ctx.lineWidth = 9.5;
    for (const side of [-1, 1]) {
      const start = Math.max(0, distance - 95);
      const finish = Math.min(highwayLength, distance + 95);
      const p = highwayPoint(start, side * 6.65);
      ctx.moveTo(p.x, p.z);
      for (let sample = start + 6; sample <= finish; sample += 6) {
        const next = highwayPoint(sample, side * 6.65);
        ctx.lineTo(next.x, next.z);
      }
    }
  } else {
    ctx.lineWidth = 8;
    for (let x = sim.world.west; x <= sim.world.lastStreet; x += BLOCK) {
      ctx.moveTo(x, sim.world.north);
      ctx.lineTo(x, sim.world.south);
    }
    for (let z = sim.world.north; z <= sim.world.south; z += BLOCK) {
      ctx.moveTo(sim.world.west, z);
      ctx.lineTo(sim.world.lastStreet, z);
    }
  }
  ctx.stroke();

  const target = sim.target();
  if (target) {
    const distance = Math.hypot(target.x - car.x, target.z - car.z);
    const dotX = car.x + (target.x - car.x) * Math.min(1, 66 / distance);
    const dotZ = car.z + (target.z - car.z) * Math.min(1, 66 / distance);
    ctx.strokeStyle = '#afd77c';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(car.x, car.z);
    ctx.lineTo(dotX, dotZ);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#d3ef87';
    ctx.beginPath();
    ctx.arc(dotX, dotZ, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#a8b4aa';
  for (const driver of sim.traffic) {
    if (!driver.enabled) continue;
    ctx.fillRect(driver.x - 1.2, driver.z - 1.2, 2.4, 2.4);
  }

  ctx.translate(car.x, car.z);
  ctx.rotate(car.angle);
  ctx.fillStyle = '#fbfff0';
  ctx.strokeStyle = '#192b23';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, -7);
  ctx.lineTo(4.3, 4.2);
  ctx.lineTo(0, 2.9);
  ctx.lineTo(-4.3, 4.2);
  ctx.closePath();
  ctx.stroke();
  ctx.fill();
  ctx.restore();
}

function setup() {
  const gl = document.createElement('canvas');
  const context = gl.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' });
  if (!context) throw new Error('WebGL 2 unavailable');
  enableSoftSunShadows();
  const renderer = new THREE.WebGLRenderer({ canvas: gl, context });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  ui.scene.append(gl);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, 1, .09, 330);
  let needsRender = true;
  const surfaceMaps = loadSurfaceMaps(() => { needsRender = true; });
  const animateStreet = streetLife(scene, surfaceMaps, () => { needsRender = true; });
  let city = createCity(scene, WORLDS.downtown, surfaceMaps);
  const markers = createMarkers(scene);
  const reflections = carReflections(renderer, scene);
  let player = makeCar(scene, 'hatch', VEHICLES.hatch.color, reflections.texture);
  let vehicleRequest = 0;
  const selectedMissions = { drive: 'checkpoint', park: 'park', free: 'free' };
  const audio = makeAudio();
  const map = ui.map.getContext('2d');
  const keys = new Set();
  const pointers = new Map();
  const input = { accelerate: false, brake: false, left: false, right: false, hardBrake: false };
  const position = new THREE.Vector3();
  const lookingAt = new THREE.Vector3();
  const cameraFocus = new THREE.Vector3();
  let view = 0;
  let snap = true;
  let bannerUntil = 0;
  let mapAt = 0;
  let previousFrame = performance.now();
  let wasState = '';
  let previousCheckpoint = -1;
  let stopFrames = false;
  let elevation = 0;
  const sim = new Simulation(city.solids, notify);
  const trafficModels = sim.traffic.map(driver => makeTraffic(scene, driver.id));
  ui.vehicle.replaceChildren(...Object.entries(VEHICLES).map(([id, spec]) => new Option(spec.name, id)));

  function addDetailedVehicle(id) {
    const request = ++vehicleRequest;
    ui.scene.dataset.carModel = 'loading';
    loadVehicleAsset(id).then(asset => {
      if (request !== vehicleRequest) return;
      const next = makeDetailedCar(scene, id, asset, reflections.texture);
      player.destroy();
      player = next;
      ui.scene.dataset.carModel = id;
      needsRender = true;
    }).catch(error => {
      if (request !== vehicleRequest) return;
      ui.scene.dataset.carModel = 'fallback';
      notify('Detailed car model unavailable');
      console.warn(error);
    });
  }

  function notify(text, tone = '', cue) {
    ui.banner.textContent = text;
    ui.banner.dataset.tone = tone;
    ui.banner.hidden = false;
    ui.announcement.textContent = text;
    bannerUntil = performance.now() + 2700;
    audio.cue(cue);
  }

  function resize() {
    const { clientWidth, clientHeight } = ui.scene;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.fov = camera.aspect < .9 ? 59 : 54;
    camera.updateProjectionMatrix();
    needsRender = true;
  }

  function setText(element, value) {
    if (element.textContent !== value) element.textContent = value;
  }

  function updateHud() {
    const { mode, state, mission } = sim;
    const time = mission.limit ? Math.max(0, Math.ceil(mission.limit - sim.seconds)) : Math.floor(sim.seconds);
    const minutes = Math.floor(time / 60).toString().padStart(2, '0');
    const seconds = (time % 60).toString().padStart(2, '0');
    setText(ui.time, minutes + ':' + seconds);
    ui.time.closest('.stats').classList.toggle('time-low', Boolean(mission.limit && time <= 5));
    ui.rpm.value = Math.round(sim.rpm / 50) * 50;
    setText(ui.speed, String(Math.round(Math.abs(sim.car.speed) * 3.6)));
    setText(ui.gear, sim.gear);

    if (state !== wasState) {
      const actions = { ready: mission.action, running: 'Pause drive', paused: 'Resume drive', complete: 'Play again', failed: 'Try again' };
      const statuses = { ready: mission.ready, running: 'In progress', paused: 'Paused', complete: 'Mission complete', failed: 'Mission failed' };
      setText(ui.start.firstElementChild, actions[state]);
      setText(ui.start.lastElementChild, state === 'running' ? 'Ⅱ' : '→');
      setText(ui.missionStatus.lastElementChild, statuses[state]);
      ui.missionStatus.dataset.state = state;
      ui.paused.hidden = state !== 'paused';
      ui.restart.hidden = state === 'ready';
      ui.viewPause.hidden = state !== 'running';
      ui.viewReplay.hidden = state !== 'complete' && state !== 'failed';
      setText(ui.viewReplay, state === 'failed' ? 'Try again' : 'Play again');
      wasState = state;
    }

    if (mode !== 'free') {
      const condition = sim.health + ' of 3 condition';
      if (ui.health.getAttribute('aria-label') !== condition) {
        ui.health.setAttribute('aria-label', condition);
        Array.from(ui.health.children).forEach((bar, index) => bar.classList.toggle('depleted', index >= sim.health));
      }
    }

    if (mode === 'drive') {
      ui.progress.value = sim.checkpoint;
      setText(ui.routeValue, sim.checkpoint + ' / ' + mission.gates.length);
    } else if (mode === 'park') {
      ui.progress.value = clamp(sim.parkingTime / 1.25, 0, 1);
      if (state === 'complete') setText(ui.routeValue, 'Parked');
      else if (sim.inBay) setText(ui.routeValue, 'Hold still');
      else setText(ui.routeValue, Math.round(Math.hypot(sim.car.x - mission.bay.x, sim.car.z - mission.bay.z)) + ' m away');
    } else {
      setText(ui.routeValue, Math.floor(sim.meters) + ' m');
    }

    const target = sim.target();
    const showTarget = target && (state === 'ready' || state === 'running');
    ui.targetInfo.hidden = !showTarget;
    if (showTarget) {
      const dx = target.x - sim.car.x;
      const dz = target.z - sim.car.z;
      ui.targetArrow.style.transform = 'rotate(' + (Math.atan2(dx, -dz) - sim.car.angle) + 'rad)';
      setText(ui.targetDistance, Math.round(Math.hypot(dx, dz)) + ' m');
    }
  }

  function clearInput() {
    keys.clear();
    pointers.clear();
    for (const button of drivingButtons) button.classList.remove('held');
    for (const action of Object.keys(input)) input[action] = false;
  }

  const limit = byId('limit');
  const tunes = new Map();
  function applyTune() {
    sim.top = limit.valueAsNumber;
    byId('tune-value').textContent = sim.top + ' km/h';
  }
  limit.oninput = () => {
    applyTune();
    tunes.set(sim.vehicleId, sim.top);
    try { localStorage.setItem('roadcraft.top.' + sim.vehicleId, limit.value); } catch {}
  };
  limit.onchange = () => limit.blur();

  function reset(mode = sim.mode, world = sim.worldId, vehicle = sim.vehicleId) {
    if (!supportsMode(world, mode)) mode = 'drive';
    sim.reset(mode, selectedMissions[mode], world, vehicle);
    clearInput();
    player.reset();
    trafficModels.forEach(car => car.reset());
    for (const button of modeButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
      button.disabled = !supportsMode(world, button.dataset.mode);
      button.title = button.disabled ? 'Parking is available in city maps' : '';
    }
    const { mission } = sim;
    elevation = groundHeight(sim.world, sim.car.x, sim.car.z);
    ui.world.value = world;
    ui.vehicle.value = vehicle;
    let saved = tunes.get(vehicle);
    try { saved ??= Number(localStorage.getItem('roadcraft.top.' + vehicle)); } catch {}
    limit.value = saved || sim.vehicle.top;
    applyTune();
    ui.mapCredit.hidden = !sim.world.expressway;
    setText(ui.mapHeading, sim.world.expressway ? 'ME-2' : 'N');
    const showPicker = mode !== 'free';
    ui.missionPicker.hidden = !showPicker;
    ui.missionName.classList.toggle('sr-only', showPicker);
    if (showPicker) {
      ui.mission.replaceChildren(...MODE_MISSIONS[mode].map(id => {
        const option = new Option(getMission(sim.worldId, mode, id).name, id);
        option.selected = id === sim.missionId;
        return option;
      }));
    }
    setText(ui.missionName, mission.name);
    setText(ui.missionDescription, mission.desc);
    setText(ui.routeLabel, mission.route);
    setText(ui.timerLabel, mission.limit ? 'TIME LEFT' : 'TIME');
    setText(ui.healthLabel, mode === 'free' ? 'TRAFFIC' : 'CONDITION');
    ui.health.replaceChildren();
    if (mode === 'free') {
      ui.health.classList.remove('health');
      ui.health.removeAttribute('aria-label');
      ui.health.textContent = 'On';
    } else {
      ui.health.classList.add('health');
      for (let i = 0; i < 3; i++) ui.health.append(document.createElement('i'));
      ui.health.removeAttribute('aria-label');
    }
    ui.progress.hidden = mode === 'free';
    ui.progress.parentElement.classList.toggle('unmetered', mode === 'free');
    ui.progress.max = mission.gates?.length ?? 1;
    ui.banner.hidden = true;
    ui.announcement.textContent = '';
    previousCheckpoint = -1;
    reflections.invalidate();
    wasState = '';
    snap = true;
    needsRender = true;
    mapAt = 0;
    updateHud();
  }

  function toggleDrive() {
    if (sim.state === 'running') {
      sim.pause();
      clearInput();
    } else {
      if (sim.state === 'complete' || sim.state === 'failed') reset();
      sim.play();
    }
    updateHud();
  }

  function cycleCamera() {
    view = (view + 1) % cameras.length;
    setText(ui.cameraLabel, cameras[view]);
    ui.camera.setAttribute('aria-label', 'Change camera, ' + cameras[view].toLowerCase());
    snap = true;
    needsRender = true;
  }

  function isFullscreen() {
    return document.fullscreenElement === ui.viewport || ui.viewport.classList.contains('fullscreen-fallback');
  }

  function refreshFullscreen() {
    const expanded = isFullscreen();
    ui.fullscreen.setAttribute('aria-pressed', String(expanded));
    ui.exitFullscreen.hidden = !expanded;
    document.body.classList.toggle('game-expanded', expanded);
  }

  async function toggleFullscreen() {
    if (isFullscreen()) {
      if (document.fullscreenElement === ui.viewport) await document.exitFullscreen();
      else ui.viewport.classList.remove('fullscreen-fallback');
    } else {
      try {
        await ui.viewport.requestFullscreen();
      } catch {
        ui.viewport.classList.add('fullscreen-fallback');
      }
    }
    refreshFullscreen();
  }

  for (const button of modeButtons) button.addEventListener('click', () => {
    if (sim.mode !== button.dataset.mode) reset(button.dataset.mode);
  });
  ui.mission.addEventListener('change', () => {
    selectedMissions[sim.mode] = ui.mission.value;
    reset();
  });
  ui.world.addEventListener('change', () => {
    const world = ui.world.value;
    if (world === sim.worldId) return;
    city.destroy();
    const district = WORLDS[world];
    city = district.expressway ? createExpressway(scene, district, surfaceMaps) : createCity(scene, district, surfaceMaps);
    sim.solids = city.solids;
    reset(sim.mode, world);
  });
  ui.vehicle.addEventListener('change', () => {
    const vehicle = ui.vehicle.value;
    if (vehicle === sim.vehicleId) return;
    player.destroy();
    player = makeCar(scene, VEHICLES[vehicle].body || vehicle === 'furia' ? 'sedan' : vehicle, VEHICLES[vehicle].color, reflections.texture);
    reset(sim.mode, sim.worldId, vehicle);
    addDetailedVehicle(vehicle);
  });
  const focusDrivingView = () => ui.viewport.focus({ preventScroll: true });
  ui.start.addEventListener('click', () => {
    toggleDrive();
    if (sim.state === 'running') focusDrivingView();
  });
  ui.resume.addEventListener('click', () => {
    toggleDrive();
    focusDrivingView();
  });
  ui.viewPause.addEventListener('click', () => {
    toggleDrive();
    ui.resume.focus({ preventScroll: true });
  });
  ui.viewReplay.addEventListener('click', () => {
    toggleDrive();
    focusDrivingView();
  });
  ui.restart.addEventListener('click', () => {
    reset();
    ui.start.focus({ preventScroll: true });
  });
  ui.camera.addEventListener('click', cycleCamera);
  ui.fullscreen.addEventListener('click', toggleFullscreen);
  ui.exitFullscreen.addEventListener('click', async () => {
    await toggleFullscreen();
    ui.fullscreen.focus({ preventScroll: true });
  });
  document.addEventListener('fullscreenchange', refreshFullscreen);
  ui.sound.addEventListener('click', async () => {
    try {
      const enabled = await audio.toggle();
      ui.sound.setAttribute('aria-pressed', String(enabled));
      setText(ui.soundLabel, enabled ? 'Sound on' : 'Sound off');
    } catch {
      notify('Engine sound unavailable');
    }
  });

  window.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const selecting = event.target instanceof HTMLSelectElement || event.target === limit;
    if (selecting && (event.code.startsWith('Arrow') || event.code === 'Space')) return;
    const action = keyBindings[event.code];
    if (action) {
      if (event.code === 'Space' && event.target instanceof HTMLButtonElement
        && (sim.state !== 'running' || event.target.matches(':focus-visible'))) return;
      event.preventDefault();
      keys.add(event.code);
      if ((action === 'accelerate' || action === 'brake') && sim.state === 'ready') sim.play();
      return;
    }
    if (event.repeat || selecting) return;
    if (event.code === 'KeyC') cycleCamera();
    if (event.code === 'KeyR') reset();
    if (event.code === 'Escape') {
      if (isFullscreen()) {
        event.preventDefault();
        toggleFullscreen();
      } else if (sim.state === 'running' || sim.state === 'paused') {
        event.preventDefault();
        toggleDrive();
      }
    }
  });
  window.addEventListener('keyup', event => keys.delete(event.code));
  window.addEventListener('blur', () => {
    clearInput();
    sim.pause();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInput();
      sim.pause();
      audio.update(sim);
    }
  });
  for (const button of drivingButtons) {
    const action = button.dataset.input;
    button.addEventListener('pointerdown', event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, action);
      button.classList.add('held');
      if ((action === 'accelerate' || action === 'brake') && sim.state === 'ready') sim.play();
    });
    const release = event => {
      pointers.delete(event.pointerId);
      button.classList.toggle('held', [...pointers.values()].includes(action));
    };
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, release);
  }

  new ResizeObserver(resize).observe(ui.scene);
  gl.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    clearInput();
    sim.pause();
    audio.update(sim);
    stopFrames = true;
    renderUnavailable();
  });
  gl.addEventListener('webglcontextrestored', () => {
    ui.renderError.hidden = true;
    ui.start.disabled = false;
    ui.camera.disabled = false;
    reflections.invalidate();
    stopFrames = false;
    needsRender = true;
    previousFrame = performance.now();
    requestAnimationFrame(frame);
  });

  function updateCamera(dt) {
    const { car } = sim;
    const forwardX = Math.sin(car.angle);
    const forwardZ = -Math.cos(car.angle);
    if (view === 0) {
      const narrow = camera.aspect < 1.14;
      const back = narrow ? 7.6 : 6.95;
      const height = (narrow ? 3.65 : 3.53) + (sim.vehicle.height - 1.52) * .55 + elevation;
      position.set(car.x - forwardX * back, height, car.z - forwardZ * back);
      lookingAt.set(car.x + forwardX * 6.7, 1.03, car.z + forwardZ * 6.7);
    } else if (view === 1) {
      const height = sim.vehicle.height - .07 + elevation;
      position.set(car.x + forwardX * 1.35, height, car.z + forwardZ * 1.35);
      lookingAt.set(car.x + forwardX * 12, height - .07, car.z + forwardZ * 12);
    } else {
      position.set(car.x - forwardX * 8, 19, car.z - forwardZ * 8);
      lookingAt.set(car.x + forwardX * 3.5, 0, car.z + forwardZ * 3.5);
    }
    // Shorten camera lag at high speed, especially in hood view.
    const follow = (view === 1 ? 15 : 8) + Math.abs(car.speed) * (view === 1 ? .95 : .19);
    const blend = snap || reducedMotion.matches ? 1 : 1 - Math.exp(-dt * follow);
    camera.position.lerp(position, blend);
    cameraFocus.lerp(lookingAt, blend);
    if (!reducedMotion.matches && sim.impact > .01) {
      camera.position.y += sim.impact * .27 * Math.sin(sim.seconds * 85);
      camera.position.x += sim.impact * .16 * Math.cos(sim.seconds * 67);
    }
    camera.lookAt(cameraFocus);
    snap = false;
  }

  const fps = byId('fps');
  let sampleStart = 0, rendered = 0;
  function frame(now) {
    if (stopFrames) return;
    const dt = clamp((now - previousFrame) / 1000, 0, .10);
    previousFrame = now;
    for (const action of Object.keys(input)) input[action] = false;
    for (const key of keys) input[keyBindings[key]] = true;
    for (const action of pointers.values()) input[action] = true;

    const running = sim.state === 'running';
    if (running) {
      const steps = Math.max(1, Math.ceil(dt * 75));
      for (let index = 0; index < steps; index++) sim.update(dt / steps, input);
    }

    if (!running) {
      sampleStart = 0;
      rendered = 0;
      setText(fps, 'FPS —');
    }
    if (running || needsRender) {
      const { car } = sim;
      const surface = groundHeight(sim.world, car.x, car.z);
      elevation = THREE.MathUtils.lerp(elevation, surface, 1 - Math.exp(-dt * 10));
      player.move(car.x, car.z, car.angle, car.speed, car.steer, sim.braking, running ? dt : 0, car.acceleration, elevation);
      trafficModels.forEach((model, index) => {
        const driver = sim.traffic[index];
        model.group.visible = driver.enabled && Math.hypot(car.x - driver.x, car.z - driver.z) < 125;
        if (!model.group.visible) return;
        const cruise = sim.world.expressway ? driver.highwayCruise : driver.cruise;
        model.move(driver.x, driver.z, driver.angle, driver.speed, 0, driver.speed < cruise - 3, running ? dt : 0);
      });
      if (previousCheckpoint !== sim.checkpoint) {
        markers.show(sim.target(), sim.mission.bay);
        previousCheckpoint = sim.checkpoint;
      }
      const sky = sim.world.coastline ? surfaceMaps.sunsetSkyColor : surfaceMaps.daySkyColor;
      if (sky?.image?.width) scene.background = sky;
      animateStreet(sim,player,trafficModels);
      city.update(car.x, car.z, sim.seconds, car.angle);
      updateCamera(dt);
      reflections.update(car.x, car.z, player.group, markers.group);
      renderer.render(scene, camera);
      if (running) {
        if (!sampleStart) sampleStart = now;
        else rendered++;
        if (now - sampleStart >= 500) {
          setText(fps, 'FPS ' + Math.round(rendered * 1000 / (now - sampleStart)));
          sampleStart = now;
          rendered = 0;
        }
      }
      needsRender = false;
    }
    updateHud();
    if (now >= mapAt) {
      drawMap(map, sim);
      audio.update(sim);
      mapAt = now + 68;
    }
    if (!ui.banner.hidden && now >= bannerUntil) ui.banner.hidden = true;
    requestAnimationFrame(frame);
  }

  resize();
  reset('drive');
  addDetailedVehicle('hatch');
  requestAnimationFrame(frame);
}

function renderUnavailable() {
  ui.renderError.hidden = false;
  ui.start.disabled = true;
  ui.camera.disabled = true;
}

try {
  setup();
} catch (error) {
  console.error(error);
  renderUnavailable();
}
