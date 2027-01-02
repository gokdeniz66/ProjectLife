/** Small synthesised instruments. All sound in the game is generated here, so there is nothing to license or download. */
export type Ctx = BaseAudioContext;
export const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

let noiseFor: WeakMap<Ctx, AudioBuffer> = new WeakMap();
export function noise(ctx: Ctx): AudioBuffer {
  let b = noiseFor.get(ctx);
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    noiseFor.set(ctx, b);
  }
  return b;
}

export function impulse(ctx: Ctx, seconds = 3.2, decay = 2.6): AudioBuffer {
  const n = Math.floor(ctx.sampleRate * seconds);
  const b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const k = i / n;
      lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.45 * k);
      d[i] = lp * (1 - k) ** decay;
    }
  }
  return b;
}

export function piano(ctx: Ctx, out: AudioNode, t: number, midi: number, vel = 0.5, len = 4) {
  const f = hz(midi);
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(7000, f * (4 + vel * 7)), t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.6), t + len * 0.7);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.34, t + 0.006);
  g.gain.exponentialRampToValueAtTime(vel * 0.1, t + 0.5);
  g.gain.exponentialRampToValueAtTime(0.0005, t + len);
  lp.connect(g).connect(out);
  const parts: [number, number, OscillatorType][] = [[1, 0.8, 'triangle'], [2.002, 0.28, 'sine'], [3.006, 0.12, 'sine'], [1.0015, 0.35, 'sine']];
  for (const [mult, amp, type] of parts) {
    const o = ctx.createOscillator();
    const a = ctx.createGain();
    o.type = type;
    o.frequency.value = f * mult;
    a.gain.value = amp;
    o.connect(a).connect(lp);
    o.start(t);
    o.stop(t + len + 0.05);
  }
}

export function pad(ctx: Ctx, out: AudioNode, t: number, midi: number, len: number, vel = 0.3, bright = 900, type: OscillatorType = 'sawtooth') {
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.Q.value = 0.4;
  lp.frequency.setValueAtTime(bright * 0.5, t);
  lp.frequency.linearRampToValueAtTime(bright, t + len * 0.5);
  lp.frequency.linearRampToValueAtTime(bright * 0.45, t + len + 1.5);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.09, t + Math.min(2.2, len * 0.4));
  g.gain.setValueAtTime(vel * 0.09, t + len * 0.8);
  g.gain.linearRampToValueAtTime(0, t + len + 1.8);
  lp.connect(g).connect(out);
  for (const det of [-7, 6]) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = hz(midi);
    o.detune.value = det;
    o.connect(lp);
    o.start(t);
    o.stop(t + len + 1.9);
  }
}

export function bass(ctx: Ctx, out: AudioNode, t: number, midi: number, len: number, vel = 0.5) {
  const o = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const g = ctx.createGain();
  const a2 = ctx.createGain();
  o.type = 'sine';
  o2.type = 'triangle';
  a2.gain.value = 0.3;
  o.frequency.value = hz(midi);
  o2.frequency.value = hz(midi);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.3, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(g);
  o2.connect(a2).connect(g);
  g.connect(out);
  for (const x of [o, o2]) { x.start(t); x.stop(t + len + 0.05); }
}

export function pluck(ctx: Ctx, out: AudioNode, t: number, midi: number, vel = 0.4) {
  const o = ctx.createOscillator();
  const m = ctx.createOscillator();
  const mg = ctx.createGain();
  const g = ctx.createGain();
  const f = hz(midi);
  o.frequency.value = f;
  m.frequency.value = f * 2;
  mg.gain.setValueAtTime(f * 1.3 * vel, t);
  mg.gain.exponentialRampToValueAtTime(1, t + 0.35);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.22, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0006, t + 1.7);
  m.connect(mg).connect(o.frequency);
  o.connect(g).connect(out);
  for (const x of [o, m]) { x.start(t); x.stop(t + 1.8); }
}

export function burst(ctx: Ctx, out: AudioNode, t: number, type: BiquadFilterType, from: number, to: number, len: number, vel: number, attack = 0.002, q = 0.8) {
  const s = ctx.createBufferSource();
  const f = ctx.createBiquadFilter();
  const g = ctx.createGain();
  s.buffer = noise(ctx);
  f.type = type;
  f.Q.value = q;
  // A filter that stays put is much cheaper than one that moves.
  if (from === to) f.frequency.value = from;
  else { f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len); }
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0005, t + len);
  s.connect(f).connect(g).connect(out);
  s.start(t, Math.random() * 2);
  s.stop(t + len + 0.02);
}

export function thump(ctx: Ctx, out: AudioNode, t: number, from = 110, to = 42, len = 0.32, vel = 0.5) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + len * 0.6);
  g.gain.setValueAtTime(vel, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + len);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}

/** Endless rain: filtered noise with a slow swell. Returns a stop function. */
export function rain(ctx: Ctx, out: AudioNode, level: number) {
  const s = ctx.createBufferSource();
  const hp = ctx.createBiquadFilter();
  const lp = ctx.createBiquadFilter();
  const g = ctx.createGain();
  const lfo = ctx.createOscillator();
  const lg = ctx.createGain();
  s.buffer = noise(ctx);
  s.loop = true;
  hp.type = 'highpass';
  hp.frequency.value = 500;
  lp.type = 'lowpass';
  lp.frequency.value = 5200;
  g.gain.value = level;
  lfo.frequency.value = 0.07;
  lg.gain.value = level * 0.35;
  lfo.connect(lg).connect(g.gain);
  s.connect(hp).connect(lp).connect(g).connect(out);
  s.start();
  lfo.start();
  return () => { s.stop(); lfo.stop(); };
}

let curve: Float32Array<ArrayBuffer> | null = null;
/** An 808: a long low sine, driven a little so small speakers can still show it. `to` slides it to another note. */
export function sub(ctx: Ctx, out: AudioNode, t: number, midi: number, len: number, vel = 0.5, to?: number) {
  if (!curve) { curve = new Float32Array(1025); for (let i = 0; i < 1025; i++) curve[i] = Math.tanh((i / 512 - 1) * 2.6); }
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const drive = ctx.createWaveShaper();
  const lp = ctx.createBiquadFilter();
  const v = ctx.createGain();
  drive.curve = curve;
  lp.type = 'lowpass';
  lp.frequency.value = 900;
  v.gain.value = vel * 0.5;
  o.frequency.setValueAtTime(hz(midi) * 2.2, t);
  o.frequency.exponentialRampToValueAtTime(hz(midi), t + 0.045);
  if (to !== undefined) {
    o.frequency.setValueAtTime(hz(midi), t + len * 0.55);
    o.frequency.exponentialRampToValueAtTime(hz(to), t + len * 0.75);
  }
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(1, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.35, t + len * 0.85);
  g.gain.linearRampToValueAtTime(0, t + len);
  o.connect(g).connect(drive).connect(lp).connect(v).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}

export function snare(ctx: Ctx, out: AudioNode, t: number, vel = 0.3) {
  thump(ctx, out, t, 240, 150, 0.12, vel * 0.8);
  burst(ctx, out, t, 'highpass', 1500, 1500, 0.17, vel);
}

export function clap(ctx: Ctx, out: AudioNode, t: number, vel = 0.3) {
  for (const d of [0, 0.011, 0.023]) burst(ctx, out, t + d, 'bandpass', 1400, 1400, d ? 0.16 : 0.03, vel * 1.6, 0.001, 1.1);
}

/** A cold music-box bell. */
export function bell(ctx: Ctx, out: AudioNode, t: number, midi: number, vel = 0.4, len = 1) {
  const end = Math.max(0.6, len) + 0.5;
  for (const [mult, amp, short] of [[1, 1, 1], [2.01, 0.35, 0.6], [5.4, 0.12, 0.2]] as const) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = hz(midi) * mult;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vel * 0.2 * amp, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0004, t + end * short);
    o.connect(g).connect(out);
    o.start(t);
    o.stop(t + end * short + 0.02);
  }
}

/** A soft electric piano, for dusty chords. */
export function keys(ctx: Ctx, out: AudioNode, t: number, midi: number, len: number, vel = 0.4) {
  const o = ctx.createOscillator();
  const m = ctx.createOscillator();
  const mg = ctx.createGain();
  const g = ctx.createGain();
  const f = hz(midi);
  o.frequency.value = f;
  m.frequency.value = f;
  mg.gain.setValueAtTime(f * 1.1, t);
  mg.gain.exponentialRampToValueAtTime(f * 0.15, t + len * 0.6);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vel * 0.13, t + 0.012);
  g.gain.exponentialRampToValueAtTime(vel * 0.035, t + len * 0.9);
  g.gain.linearRampToValueAtTime(0, t + len + 0.1);
  m.connect(mg).connect(o.frequency);
  o.connect(g).connect(out);
  for (const x of [o, m]) { x.start(t); x.stop(t + len + 0.12); }
}
