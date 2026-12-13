// Engine orders follow crank speed. A higher layer carries acceleration on small speakers.
export function makeAudio() {
  let ctx, master, motor, tone, road, squeal, noise;
  let enabled=true, level=.8;
  const voices=[];
  const effects={};
  let exhaust, exhaustMix;
  const playing=new Set();
  function gain(parent, value=0) {
    const g=ctx.createGain();
    g.gain.value=value;
    g.connect(parent);
    return g;
  }
  function noiseLayer(hz,q) {
    const out=gain(master);
    const filter=ctx.createBiquadFilter();
    filter.type='bandpass';
    filter.frequency.value=hz;
    filter.Q.value=q;
    noise.connect(filter).connect(out);
    return out;
  }
  function init() {
    const Context=window.AudioContext || window.webkitAudioContext;
    ctx=new Context();
    const compressor=ctx.createDynamicsCompressor();
    compressor.threshold.value=-13;
    compressor.ratio.value=5;
    compressor.attack.value=.004;
    compressor.release.value=.16;
    // Preserve quiet detail while rounding off overlapping starter and throttle peaks.
    const limiter=ctx.createWaveShaper();
    limiter.curve=Float32Array.from({length:4097},(_,i)=>{
      const x=i/2048-1;
      return Math.abs(x)<.72 ? x : Math.sign(x)*(.72+.25*Math.tanh((Math.abs(x)-.72)/.25));
    });
    compressor.connect(limiter).connect(ctx.destination);
    master=gain(compressor,level);
    motor=gain(master);
    for (const [name,data] of Object.entries(globalThis.carSounds)) {
      const samples=new Int16Array(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer);
      const buffer=ctx.createBuffer(1,samples.length,24000);
      buffer.copyToChannel(Float32Array.from(samples,n=>n/32768),0);
      effects[name]=buffer;
    }
    exhaust=ctx.createBufferSource();
    exhaust.buffer=effects.rev;
    exhaust.loop=true;
    exhaustMix=gain(master);
    exhaust.connect(exhaustMix);
    exhaust.start();
    tone=ctx.createBiquadFilter();
    tone.type='lowpass';
    tone.connect(motor);
    for (const [type,amount] of [['triangle',.64],['sawtooth',.31],['triangle',.32],['sawtooth',.16]]) {
      const voice=ctx.createOscillator();
      voice.type=type;
      voice.connect(gain(tone,amount));
      voice.start();
      voices.push(voice);
    }
    const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const channel=buffer.getChannelData(0);
    for (let i=0;i<channel.length;i++) channel[i]=2*Math.random()-1;
    noise=ctx.createBufferSource();
    noise.buffer=buffer;
    noise.loop=true;
    noise.start();
    road=noiseLayer(540,.64);
    squeal=noiseLayer(1790,4);
  }
  function set(param,value,delay=.045) {
    param.setTargetAtTime(value,ctx.currentTime,delay);
  }
  return {
    start() {
      if (!enabled) return;
      try {
        if (!ctx) init();
        if (ctx.state!=='running') ctx.resume().catch(console.warn);
      } catch (error) { console.warn(error); }
    },
    configure(on,volume) {
      enabled=on;
      level=volume;
      if (master) set(master.gain,on ? level : 0,.012);
    },
    update(sim) {
      if (!master) return;
      const running=enabled && sim.state==='running' && !sim.driver.outside && !sim.driver.transition;
      if (sim.state!=='running') for (const fx of playing) fx.stop();
      const speed=Math.abs(sim.car.speed);
      const load=Math.min(1,Math.max(0,sim.car.acceleration/7));
      const order=sim.vehicleId==='furia'? 3 : sim.vehicle.height>1.7 ? 1.65 : 2;
      const base=sim.rpm*order/60;
      [1,2.005,3,5.01].forEach((ratio,i)=>set(voices[i].frequency,base*ratio));
      set(exhaust.playbackRate,Math.max(.21,base/120),.07);
      set(exhaustMix.gain,running ? .15+.55*load : 0);
      set(tone.frequency,440+load*970+sim.rpm*.17);
      set(motor.gain,running ? .29+.21*load+.09*Math.min(1,speed/30) : 0);
      set(road.gain,running ? Math.min(.22,speed*.004) : 0);
      const skid=Math.abs(sim.car.slip)+(sim.braking ? speed*.14 : 0);
      set(squeal.gain,running ? Math.min(.48,Math.max(0,skid-1.6)*.12) : 0);
    },
    cue(kind) {
      if (!enabled || !master || !kind) return;
      if (effects[kind]) {
        const fx=ctx.createBufferSource();
        fx.buffer=effects[kind];
        fx.connect(master);
        playing.add(fx);
        fx.onended=()=>playing.delete(fx);
        fx.start();
        return;
      }
      const crash=kind==='crash';
      const notes=crash ? [165] : kind==='complete' ? [523,659,784] : [523,659];
      notes.forEach((pitch,i)=>{
        const at=ctx.currentTime+i*.1;
        const source=ctx.createOscillator();
        const out=gain(master);
        source.frequency.value=pitch;
        if (crash) {
          source.type='triangle';
          source.frequency.exponentialRampToValueAtTime(44,at+.24);
          const burst=ctx.createBufferSource();
          burst.buffer=noise.buffer;
          burst.connect(gain(out,.48));
          burst.start(at,0,.18);
        }
        out.gain.setValueAtTime(0,at);
        out.gain.linearRampToValueAtTime(crash ? .87 : .16,at+.009);
        out.gain.exponentialRampToValueAtTime(.0001,at+.48);
        source.connect(out);
        source.start(at);
        source.stop(at+.5);
      });
    },
  };
}
