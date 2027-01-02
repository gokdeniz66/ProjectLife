import type { Sfx } from '../audio/sfx';
import type { ShotScene } from '../game/shots';
import { glow, lamp, rgba, seeded, skyline, vertical, wet, type G } from './kit';
import { aim, BUCKLE, clamp, CROUCH, DUCK, ease, HANDS, JOLT, KICK, KNEEL, LIE, mix, muzzle, person, running, sack, smoke, span, STAND, TARGETS, tracer, YOU, type Look, type P, type Pose } from './figures';
import { blast, bodycam, cctv, movie, skylight, thermal } from './raid';

/** Scenes in which shots are fired. Seen from the side, in silhouette and light: no blood, no wounds. */

/** `cues` are the sounds and when they fall; a shot or a kick also jolts the picture. `poster` is the moment shown when motion is off. */
export interface Film { end: number; poster: number; cues: { at: number; sfx: Sfx }[]; still: (g: G) => void; live: (g: G, t: number) => void }

/** At most two or three shots a second, for the sake of sensitive eyes. */
const TIMES = { street: [0.9, 1.35, 1.95, 2.4, 3.1], drive: [1.3, 1.72, 2.14, 2.56] };

export function film(s: ShotScene, w: number, h: number): Film {
  const H = Math.min(h * 0.7, w * 0.66);
  const base = h * 0.5 + H * 0.5;
  const bangs = (at: number[]) => [...at.map((x) => ({ at: x, sfx: 'shot' as Sfx })), { at: at.at(-1)! + 1.1, sfx: 'sirenFar' as Sfx }];
  if (s.kind === 'hit' && s.trap) return { end: 4.8, poster: 2.45, cues: [{ at: 2.3, sfx: 'alarm' }], ...contract(s, w, h, H, base, 2.3) };
  if (s.kind === 'hit') return { end: 5.6, poster: 2.45, cues: s.quiet ? [{ at: 2.5, sfx: 'shotQuiet' }] : bangs([2.5]), ...contract(s, w, h, H, base, 2.5) };
  if (s.kind === 'street') return { end: 4.3, poster: 0.95, cues: bangs(TIMES.street), ...shootout(s, w, h, H, base, TIMES.street) };
  if (s.kind === 'drive') return { end: 4.2, poster: 2.16, cues: [...bangs(TIMES.drive), { at: TIMES.drive[1]!, sfx: 'glass' }], ...driveBy(s, w, h, H, base, TIMES.drive) };
  if (s.kind === 'blast') return blast(s, w, h);
  // The same outcome, filmed in another way each time.
  return { side: entry, movie, body: bodycam, air: thermal, roof: skylight, cams: cctv }[s.take ?? 'side'](s, w, h);
}
type Part = Pick<Film, 'still' | 'live'>;

/** A corridor, an open door, and whoever is behind it. */
function contract(s: ShotScene, w: number, h: number, H: number, base: number, fire: number): Part {
  const you = w / 2 - Math.min(w * 0.34, H * 0.66);
  const them = w / 2 + Math.min(w * 0.27, H * 0.56);
  const door = w / 2 - H * 0.06;
  const top = base - H * 1.22;
  const floor = base - H * 0.05;
  const look: Look = s.trap ? { coat: '#141c2b', legs: '#0e141f', skin: '#a98067', head: 'helmet', hair: '#2b211b', badge: true, rim: '#ffd79a' } : { ...TARGETS[s.target ?? 'debtor'] };
  if (s.woman) look.head = 'long';
  const room = (g: G, on: number) => {
    // Back wall, window, a lamp and a table with tea.
    vertical(g, door, 0, w - door, floor, [[0, '#0d0c0e'], [0.3, '#1b1614'], [1, '#2a201a']]);
    g.fillStyle = '#14100e';
    g.fillRect(door, floor, w - door, h - floor);
    const wx = them + H * 0.16;
    const ww = H * 0.34;
    g.save();
    g.beginPath();
    g.rect(wx, top + H * 0.22, ww, H * 0.5);
    g.clip();
    vertical(g, wx, top, ww, H * 0.8, [[0, '#0a1220'], [1, '#1c2a3c']]);
    skyline(g, seeded(s.seed), w, top + H * 0.74, { min: H * 0.1, max: H * 0.34, unit: H * 0.09, color: '#0b121c', lit: 0.3, windows: ['#f2b66d', '#ffd79a', '#8fb4d9'] });
    g.restore();
    g.strokeStyle = '#0b0908';
    g.lineWidth = H * 0.018;
    g.strokeRect(wx, top + H * 0.22, ww, H * 0.5);
    g.beginPath();
    g.moveTo(wx + ww / 2, top + H * 0.22);
    g.lineTo(wx + ww / 2, top + H * 0.72);
    g.stroke();
    g.fillStyle = '#0f0c0a';
    g.fillRect(them + H * 0.17, base - H * 0.33, H * 0.36, H * 0.022);
    for (const k of [0.2, 0.48]) g.fillRect(them + H * k, base - H * 0.33, H * 0.016, H * 0.31);
    g.fillStyle = '#cfc6b4';
    g.fillRect(them + H * 0.27, base - H * 0.365, H * 0.035, H * 0.036);
    if (on <= 0) return;
    const lx = them - H * 0.06;
    g.strokeStyle = '#0b0908';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(lx, 0);
    g.lineTo(lx, top + H * 0.13);
    g.stroke();
    g.save();
    g.beginPath();
    g.rect(door, 0, w - door, h);
    g.clip();
    glow(g, lx, top + H * 0.16, H * 1.05, '#ffcf8e', 0.62 * on);
    glow(g, lx, base, H * 0.6, '#ffb765', 0.2 * on);
    g.restore();
    g.fillStyle = '#2b1d14';
    g.beginPath();
    g.moveTo(lx - H * 0.025, top + H * 0.12);
    g.lineTo(lx + H * 0.025, top + H * 0.12);
    g.lineTo(lx + H * 0.085, top + H * 0.185);
    g.lineTo(lx - H * 0.085, top + H * 0.185);
    g.fill();
    g.fillStyle = `rgba(255,240,210,${on})`;
    g.fillRect(lx - H * 0.05, top + H * 0.183, H * 0.1, H * 0.012);
  };
  const hall = (g: G, on: number) => {
    vertical(g, 0, 0, door, floor, [[0, '#06070a'], [1, '#0e1117']]);
    vertical(g, 0, floor, door, h - floor, [[0, '#0b0d12'], [1, '#050609']]);
    g.fillStyle = 'rgba(255,255,255,.02)';
    for (let x = door - H * 0.3; x > -H; x -= H * 0.42) g.fillRect(x, top + H * 0.3, H * 0.26, H * 0.52);
    // Light falls through the doorway onto the floor.
    if (on > 0) {
      const gr = g.createLinearGradient(door, 0, door - H * 0.95, 0);
      gr.addColorStop(0, `rgba(255,200,130,${0.34 * on})`);
      gr.addColorStop(1, 'rgba(255,200,130,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(door, floor);
      g.lineTo(door - H * 0.95, floor + H * 0.1);
      g.lineTo(door - H * 0.8, floor + H * 0.24);
      g.lineTo(door, floor + H * 0.1);
      g.fill();
    }
    g.fillStyle = '#050608';
    g.fillRect(door - H * 0.035, top, H * 0.05, floor - top + H * 0.06);
    g.fillRect(0, 0, w, top);
    g.fillStyle = `rgba(255,205,140,${0.5 * on})`;
    g.fillRect(door + H * 0.013, top, 1.5, floor - top + H * 0.05);
  };
  const lit = document.createElement('canvas');
  const dark = document.createElement('canvas');
  const still = (c: HTMLCanvasElement, on: number, k: number) => { c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const g = c.getContext('2d')!; g.scale(k, k); room(g, on); hall(g, on); };
  return {
    still: (g) => { const k = Math.min(2, g.getTransform().a || 1); still(lit, 1, k); still(dark, 0, k); },
    live: (g, t) => {
      const since = t - fire;
      if (s.trap) {
        g.drawImage(lit, 0, 0, w, h);
        // A red light turns slowly; you turn faster.
        if (since > 0) glow(g, door, top + H * 0.1, H * 1.6, '#ff3b30', 0.1 + 0.3 * (0.5 - 0.5 * Math.cos(since * 5)));
        person(g, them, base, H * 0.97, -1, since < 0.15 ? STAND : aim(STAND, ease(span(since, 0.15, 0.55))), look, since < 0.15 ? 'none' : 'plain');
        const run = span(since, 0.5, 2.1);
        const x = you - run ** 1.5 * H * 1.7;
        const up = ease(span(t, 0.9, 1.8)) * (1 - ease(span(since, 0.1, 0.5)));
        person(g, x, base + H * 0.03, H, run > 0 ? -1 : 1, run > 0 ? running(x / (H * 0.3)) : aim(STAND, up), { ...YOU, rim: since > 0 ? '#ff6a5a' : '#e9a15b' }, run > 0 ? 'none' : 'plain');
        return;
      }
      // The lamp stutters and dies a moment later.
      const out = since < 1.15 ? 1 : since < 1.25 ? 0.35 : since < 1.4 ? 0.8 : 0;
      g.drawImage(dark, 0, 0, w, h);
      if (out) { g.globalAlpha = out; g.drawImage(lit, 0, 0, w, h); g.globalAlpha = 1; }
      const fall = since < 0.02 ? STAND : since < 0.16 ? mix(STAND, JOLT, ease(span(since, 0.02, 0.16))) : since < 0.62 ? mix(JOLT, BUCKLE, ease(span(since, 0.16, 0.62))) : mix(BUCKLE, LIE, span(since, 0.62, 1) ** 1.7);
      // Before the shot the target looks up, as if something creaked.
      const calm: Pose = { ...STAND, head: [STAND.head[0] - 0.012 * (1 - ease(span(t, 1.5, 1.9))), STAND.head[1] - 0.012 * (1 - ease(span(t, 1.5, 1.9)))] };
      person(g, them, base, H * 0.97, -1, since < 0.02 ? calm : fall, { ...look, rim: out > 0.5 ? look.rim : '#39506c' });
      if (out < 1) { g.fillStyle = `rgba(5,7,11,${0.72 * (1 - out)})`; g.fillRect(door + H * 0.015, top, w, h); }
      const up = ease(span(t, 0.9, 1.8)) * (1 - ease(span(since, 1.5, 2.2)));
      const kick = since > 0 ? Math.exp(-since * 9) * clamp(since * 40) : 0;
      const end = person(g, you, base + H * 0.03, H, 1, aim(STAND, up, kick), { ...YOU, rim: out > 0.5 ? '#e9a15b' : '#45607f' }, s.quiet ? 'quiet' : 'plain');
      tracer(g, end, [them - H * 0.05, base - H * 0.72], since);
      muzzle(g, end, 1, H, since, !!s.quiet);
      smoke(g, end, 1, H, since);
    },
  };
}

/** Wet street at night with cover on both sides. */
function shootout(s: ShotScene, w: number, h: number, H0: number, base: number, shots: number[]): Part {
  const H = H0 * 0.86;
  const bg = document.createElement('canvas');
  const you = w / 2 - Math.min(w * 0.33, H * 0.95);
  const them = w / 2 + Math.min(w * 0.3, H * 0.9);
  const mine: Look = { ...YOU, head: s.mask ? 'mask' : 'shades', long: false };
  const foe: Look = { coat: '#20242b', legs: '#121419', skin: '#7d5d49', head: 'hood', hair: '#14100e', rim: '#8fb4d9' };
  const crate = (g: G, x: number, cw: number, ch: number, rim: string, flip: number) => {
    g.fillStyle = '#0a0c10';
    g.fillRect(x - cw / 2, base + H * 0.03 - ch, cw, ch);
    g.strokeStyle = 'rgba(255,255,255,.05)';
    g.strokeRect(x - cw / 2 + cw * 0.08, base + H * 0.03 - ch * 0.92, cw * 0.84, ch * 0.84);
    g.fillStyle = rgba(rim, 0.6);
    g.fillRect(flip > 0 ? x + cw / 2 - 1.5 : x - cw / 2, base + H * 0.03 - ch, 1.5, ch);
    g.fillRect(x - cw / 2, base + H * 0.03 - ch, cw, 1.2);
  };
  return {
    still: (g) => {
      const k = Math.min(2, g.getTransform().a || 1);
      bg.width = Math.ceil(w * k); bg.height = Math.ceil(h * k);
      const b = bg.getContext('2d')!;
      b.scale(k, k);
      const r = seeded(s.seed);
      vertical(b, 0, 0, w, base, [[0, '#07090d'], [0.7, '#101720'], [1, '#26191d']]);
      skyline(b, r, w, base, { min: H * 0.35, max: H * 1.05, unit: H * 0.2, color: '#0b1016', lit: 0.12, windows: ['#8fb4d9', '#f2b66d'] });
      lamp(b, w / 2 + H * 0.16, base, H * 1.15, '#ffc98a', true);
      wet(b, w, h, base + H * 0.02, 0.5, '#08090d');
    },
    live: (g, t) => {
      g.drawImage(bg, 0, 0, w, h);
      // You, them, you, them, them.
      const side = [1, -1, 1, -1, -1];
      const last = (d: number) => { let a = -1; shots.forEach((x, i) => { if (side[i] === d && t >= x) a = t - x; }); return a; };
      const posed = (d: number, lead: number) => {
        const soon = Math.max(0, ...shots.map((x, i) => (side[i] === d ? 1 - clamp(Math.abs(t - x + 0.05) / lead) : 0)));
        const rise = ease(soon * 1.8);
        const since = last(d);
        const kick = since >= 0 ? Math.exp(-since * 9) * clamp(since * 40) : 0;
        return aim(mix(CROUCH, { ...STAND, neck: [0.03, 0.77], head: [0.06, 0.865], hip: [-0.02, 0.45] }, rise), 0.35 + 0.65 * rise, kick);
      };
      const far = person(g, them + H * 0.34, base - H * 0.02, H * 0.94, -1, aim(CROUCH, 0.7), { ...foe, coat: '#191c22' }, 'plain');
      const b = person(g, them, base, H, -1, posed(-1, 0.5), foe, 'plain');
      const a = person(g, you, base + H * 0.02, H, 1, posed(1, 0.5), mine, 'plain');
      crate(g, you + H * 0.2, H * 0.22, H * 0.4, '#d86252', -1);
      crate(g, them - H * 0.2, H * 0.24, H * 0.37, '#8fb4d9', 1);
      shots.forEach((x, i) => {
        const from = side[i] === 1 ? a : i === 4 ? far : b;
        const d = side[i]!;
        // Nobody is hit on screen: the shots go wide.
        tracer(g, from, [from[0] + d * w * 0.6, from[1] - H * (0.06 + i * 0.03)], t - x);
        muzzle(g, from, d, H, t - x, false);
        smoke(g, from, d, H, t - x);
      });
    },
  };
}

/** A car that drives too slowly, and you going down behind a wall of glass. */
function driveBy(s: ShotScene, w: number, h: number, H: number, base: number, shots: number[]): Part {
  const bg = document.createElement('canvas');
  const you = w / 2 - Math.min(w * 0.26, H * 0.62);
  const shop = (g: G) => { vertical(g, you - H * 0.5, base - H * 1.02, H * 0.9, H * 0.98, [[0, '#33261c'], [1, '#1b1512']]); g.strokeStyle = '#0a0b0e'; g.lineWidth = H * 0.02; g.strokeRect(you - H * 0.5, base - H * 1.02, H * 0.9, H * 0.98); };
  return {
    still: (g) => {
      const k = Math.min(2, g.getTransform().a || 1);
      bg.width = Math.ceil(w * k); bg.height = Math.ceil(h * k);
      const b = bg.getContext('2d')!;
      b.scale(k, k);
      vertical(b, 0, 0, w, base, [[0, '#0b0f16'], [0.7, '#182130'], [1, '#33252a']]);
      skyline(b, seeded(s.seed), w, base, { min: H * 0.7, max: H * 1.25, unit: H * 0.34, color: '#0d1219', lit: 0.2, windows: ['#f2b66d', '#ffd79a', '#8fb4d9'] });
      shop(b);
      glow(b, you, base - H * 0.5, H * 0.8, '#ffc98a', 0.28);
      wet(b, w, h, base + H * 0.02, 0.5, '#08090d');
    },
    live: (g, t) => {
      g.drawImage(bg, 0, 0, w, h);
      const down = ease(span(t, shots[0]! - 0.12, shots[0]! + 0.3));
      person(g, you, base, H * 0.92, 1, mix(STAND, DUCK, down), { ...YOU, head: 'bare', long: false, rim: '#ffc98a' });
      // Glass leaves the window behind you.
      const r = seeded(s.seed + 3);
      for (let i = 0; i < 46; i++) {
        const born = shots[1 + (i % 3)]!;
        const a = t - born;
        const x0 = you + (r() - 0.5) * H * 0.8; const y0 = base - H * (0.35 + r() * 0.6); const vx = (r() - 0.5) * H * 0.5; const vy = -r() * H * 0.3;
        if (a < 0 || a > 1.3) continue;
        const y = Math.min(base + H * 0.02, y0 + vy * a + H * 1.5 * a * a);
        g.fillStyle = `rgba(200,222,240,${0.7 * (1 - a / 1.3)})`;
        g.fillRect(x0 + vx * a, y, H * 0.01, H * 0.006);
      }
      // The car, close to us, passing from right to left.
      const cw = H * 1.25;
      const cx = w / 2 + H * 1.5 - (H * 0.95) * Math.min(t, 2.8) * 0.55 - Math.max(0, t - 2.8) ** 2 * H * 1.3;
      const cy = base + H * 0.17;
      const win: P = [cx - cw * 0.06, cy - H * 0.37];
      g.fillStyle = '#05060a';
      g.beginPath();
      g.moveTo(cx - cw * 0.5, cy);
      g.lineTo(cx - cw * 0.49, cy - H * 0.17);
      g.quadraticCurveTo(cx - cw * 0.44, cy - H * 0.25, cx - cw * 0.27, cy - H * 0.27);
      g.quadraticCurveTo(cx - cw * 0.17, cy - H * 0.44, cx - cw * 0.06, cy - H * 0.45);
      g.lineTo(cx + cw * 0.16, cy - H * 0.45);
      g.quadraticCurveTo(cx + cw * 0.3, cy - H * 0.43, cx + cw * 0.37, cy - H * 0.28);
      g.quadraticCurveTo(cx + cw * 0.5, cy - H * 0.26, cx + cw * 0.5, cy - H * 0.14);
      g.lineTo(cx + cw * 0.5, cy);
      g.fill();
      g.strokeStyle = 'rgba(143,180,217,.5)';
      g.lineWidth = 1.5;
      g.stroke();
      g.fillStyle = '#141b26';
      g.beginPath();
      g.moveTo(cx - cw * 0.21, cy - H * 0.28);
      g.quadraticCurveTo(cx - cw * 0.14, cy - H * 0.41, cx - cw * 0.05, cy - H * 0.42);
      g.lineTo(cx + cw * 0.03, cy - H * 0.42);
      g.lineTo(cx + cw * 0.03, cy - H * 0.28);
      g.fill();
      for (const k of [-0.3, 0.3]) { g.fillStyle = '#020304'; g.beginPath(); g.arc(cx + cw * k, cy, H * 0.085, 0, 7); g.fill(); g.fillStyle = '#242a33'; g.beginPath(); g.arc(cx + cw * k, cy, H * 0.04, 0, 7); g.fill(); }
      glow(g, cx - cw * 0.5, cy - H * 0.15, H * 0.5, '#ffe2b0', 0.5);
      for (const x of shots) { muzzle(g, win, -1, H, t - x, false); tracer(g, win, [you - H * 0.3, base - H * (0.6 + (x % 0.3))], t - x); smoke(g, win, -1, H, t - x); }
    },
  };
}

/** A trap house cut open: the street on the left, the door, and the room behind it. */
function entry(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const H = Math.min(h * 0.58, w * 0.52);
  const base = h * 0.5 + H * 0.52;
  const width = Math.min(w, H * 3.3);
  const left = w / 2 - width / 2;
  const door = left + width * 0.31;
  const right = Math.min(w, left + width + H * 0.1);
  const top = base - H * 1.25;
  const table = door + (right - door) * 0.5;
  const ambush = then === 'ambush';
  const holds = then === 'holds';
  const kicks = holds ? [1, 1.7, 2.4] : [1, 1.7];
  const open = holds ? 99 : 1.75;
  const light = open + 0.85;
  const cues: Film['cues'] = kicks.map((at) => ({ at, sfx: 'kick' }));
  if (!holds) cues.push({ at: open, sfx: 'crash' });
  if (s.by === 'police') cues.push({ at: 0.2, sfx: 'siren' });
  if (ambush) cues.push({ at: light, sfx: 'switch' }, { at: light + 0.5, sfx: 'shot' }, { at: light + 0.98, sfx: 'shot' });
  if (then === 'loot') cues.push({ at: 3.75, sfx: 'bag' });
  if (then === 'away') cues.push({ at: 1.45, sfx: 'glass' });
  if (then === 'fight') cues.push({ at: 3.35, sfx: 'glass' }, { at: 3.6, sfx: 'kick' }, { at: 4.05, sfx: 'kick' }, { at: 4.35, sfx: 'kick' });
  cues.sort((a, b) => a.at - b.at);

  const mask: Look = { ...YOU, head: 'mask', long: false };
  const hooded: Look = { coat: '#232830', legs: '#14171d', skin: '#8d684f', head: 'hood', hair: '#14100e', rim: '#8fb4d9' };
  const officer: Look = { coat: '#141c2b', legs: '#0e141f', skin: '#a98067', head: 'helmet', hair: '#2b211b', badge: true, rim: '#7fa6ff' };
  const home: Look = { coat: '#3a3f47', legs: '#1b1f27', skin: '#7d5d49', head: 'bare', hair: '#14100e', rim: '#ffc98a' };
  const host = (i: number): Look => ({ coat: ['#4a3a34', '#33414a', '#3f3a4a'][i]!, legs: '#1d1c20', skin: ['#a98067', '#8d684f', '#b08a70'][i]!, head: i === 1 ? 'hood' : 'bare', hair: '#1a1411', rim: '#ffc98a', stout: i === 0 ? 1.2 : 1 });
  const intruder = s.by === 'police' ? officer : s.by === 'rippers' ? hooded : mask;

  const paint = (g: G, on: number) => {
    vertical(g, 0, 0, w, h, [[0, '#050609'], [1, '#050609']]);
    // Street
    vertical(g, 0, top, door, base - top, [[0, '#0a0e14'], [1, '#1a212b']]);
    skyline(g, seeded(s.seed), door, base, { min: H * 0.35, max: H * 0.95, unit: H * 0.22, color: '#0b1016', lit: 0.16, windows: ['#8fb4d9', '#f2b66d'] });
    // Room
    vertical(g, door, top, right - door, base - top, [[0, on ? '#241c19' : '#0b0c10'], [1, on ? '#35281f' : '#101218']]);
    g.fillStyle = 'rgba(255,255,255,.025)';
    for (let x = door + H * 0.12; x < right; x += H * 0.16) g.fillRect(x, top, H * 0.07, base - top);
    // Window with the curtains drawn, in the far wall on the right.
    const wx = right - H * 0.5;
    g.fillStyle = '#16202e';
    g.fillRect(wx, base - H * 0.95, H * 0.36, H * 0.52);
    g.fillStyle = on ? '#4a2f2b' : '#15151b';
    for (const k of [0, 0.25]) g.fillRect(wx + H * k, base - H * 0.99, H * 0.11, H * 0.6);
    // Shelves with boxes
    g.fillStyle = '#0f0d0d';
    for (const k of [0.62, 0.84]) g.fillRect(door + H * 0.14, base - H * k, H * 0.42, H * 0.016);
    const r = seeded(s.seed + 9);
    for (const k of [0.62, 0.84]) for (let i = 0; i < 4; i++) { const bh = H * (0.05 + r() * 0.06); g.fillStyle = on ? ['#5a4634', '#6b5540', '#46505a'][Math.floor(r() * 3)]! : '#171a20'; g.fillRect(door + H * (0.16 + i * 0.1), base - H * k - bh, H * 0.075, bh); }
    vertical(g, 0, base - 1, w, h - base, [[0, '#14120f'], [0.4, '#07080a'], [1, '#050609']]);
    vertical(g, 0, base - 1, door, h - base, [[0, '#11161e'], [0.4, '#07080a'], [1, '#050609']]);
    if (on) {
      g.save();
      g.beginPath();
      g.rect(door, top, right - door, h);
      g.clip();
      glow(g, table, top + H * 0.2, H * 1.15, '#ffc98a', 0.55);
      g.restore();
    }
    // Walls and roof in section
    g.fillStyle = '#030406';
    g.fillRect(0, 0, w, top);
    g.fillRect(door - H * 0.03, top, H * 0.06, H * 0.3);
    if (right < w) g.fillRect(right, top, w - right, base - top);
  };
  const furniture = (g: G, on: number, bag: boolean) => {
    g.strokeStyle = '#0b0908';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(table, top);
    g.lineTo(table, top + H * 0.14);
    g.stroke();
    g.fillStyle = '#2b1d14';
    g.fillRect(table - H * 0.09, top + H * 0.14, H * 0.18, H * 0.035);
    if (on) { g.fillStyle = '#ffedcd'; g.fillRect(table - H * 0.07, top + H * 0.175, H * 0.14, H * 0.01); }
    const ty = base - H * 0.36;
    g.fillStyle = '#17100c';
    g.fillRect(table - H * 0.33, ty, H * 0.66, H * 0.028);
    for (const k of [-0.29, 0.27]) g.fillRect(table + H * k, ty, H * 0.022, H * 0.36);
    // Stacks of money, and closed packets nobody needs to look into.
    for (let i = 0; i < 5; i++) { const n = 2 + ((i * 7) % 4); for (let k = 0; k < n; k++) { g.fillStyle = on ? (k % 2 ? '#7f9a73' : '#93ad85') : '#20262b'; g.fillRect(table - H * (0.02 - i * 0.058), ty - H * 0.016 * (k + 1), H * 0.05, H * 0.013); } }
    g.fillStyle = on ? '#8a7a63' : '#1b1e24';
    if (bag) { g.fillStyle = on ? '#27303d' : '#12151b'; sack(g, table - H * 0.2, ty, H); } else for (let i = 0; i < 3; i++) g.fillRect(table - H * (0.29 - i * 0.075), ty - H * 0.045, H * 0.065, H * 0.044);
  };
  const lit = document.createElement('canvas');
  const dark = document.createElement('canvas');
  return {
    end: holds ? 4.6 : then === 'loot' ? 6.3 : ambush ? 5.4 : 5, poster: holds ? 2.45 : ambush ? light + 0.45 : 3.4, cues,
    still: (g) => {
      const k = Math.min(2, g.getTransform().a || 1);
      for (const [c, on] of [[lit, 1], [dark, 0]] as const) { c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const q = c.getContext('2d')!; q.scale(k, k); paint(q, on); }
    },
    live: (g, t) => {
      const on = ambush ? (t >= light ? 1 : 0) : then === 'fight' && t > 3.35 ? 0 : 1;
      g.drawImage(on ? lit : dark, 0, 0, w, h);
      // Blue light sweeps the street, slowly.
      if (s.by === 'police') { const b = Math.max(0, Math.sin(t * 2.9)); g.save(); g.beginPath(); g.rect(0, top, t > open ? right : door, h); g.clip(); glow(g, left, base - H * 0.5, H * 1.5, '#3b6bff', 0.16 + 0.34 * b); g.restore(); }

      const rim = (o: Look, x: number): Look => ({ ...o, rim: x > door && on ? '#ffc98a' : o.rim });
      const pace = (x: number) => x / (H * 0.3);
      const you = then === 'empty' || s.by === 'crew' ? null : home;

      /* the people inside */
      if (s.by === 'crew') {
        const spots = [table + H * 0.1, table + H * 0.44, table + H * 0.72].map((x) => Math.min(right - H * 0.12, x));
        spots.forEach((x, i) => {
          let p: Pose = i === 1 ? STAND : { ...STAND, handF: [0.12, 0.56] };
          if (ambush) p = aim(STAND, 1, [light + 0.5, light + 0.98].reduce((a, f, n) => (i === n + 1 && t >= f ? Math.exp(-(t - f) * 9) : a), 0));
          else if (t > open + 0.15 + i * 0.12) p = mix(p, i === 2 ? KNEEL : HANDS, ease(span(t, open + 0.15 + i * 0.12, open + 0.6 + i * 0.12)));
          if (ambush && i === 0) return;
          const end = person(g, x, base, H * 0.97, -1, p, on ? host(i) : { ...host(i), coat: '#0e1015', legs: '#0b0c10', skin: '#14161b', rim: '#26303d' }, ambush ? 'plain' : 'none');
          if (ambush) { const f = light + (i === 1 ? 0.5 : 0.98); muzzle(g, end, -1, H, t - f, false); tracer(g, end, [door + H * 0.02, end[1] - H * 0.18], t - f); smoke(g, end, -1, H, t - f); }
        });
      }
      const taken = then === 'loot' && t > 3.75;
      if (you) {
        const start = table + H * 0.1;
        if (then === 'away' || then === 'caught') {
          // The window is on the right. One gets there in time, the other does not.
          const go = ease(span(t, 0.9, 1.55));
          const goal = right - H * 0.3;
          const x = start + (goal - start) * go;
          if (then === 'away') {
            const jump = span(t, 1.45, 1.85);
            if (jump < 1) { g.save(); g.globalAlpha = 1 - jump ** 3; person(g, x + jump * H * 0.12, base - Math.sin(jump * Math.PI * 0.6) * H * 0.34, H * (0.97 - jump * 0.14), 1, go > 0 ? running(pace(x)) : STAND, rim(you, x)); g.restore(); }
          } else person(g, x, base, H * 0.97, t > 2.5 ? -1 : 1, t < 1.6 ? (go > 0 ? running(pace(x)) : STAND) : mix(STAND, HANDS, ease(span(t, 2.4, 2.8))), rim(you, x));
        } else if (then === 'fight') {
          const k = ease(span(t, 2.2, 3.1));
          const guard: Pose = { ...STAND, neck: [0.03, 0.8], head: [0.05, 0.895], elbowF: [0.13, 0.67], handF: [0.2, 0.8], elbowB: [0.08, 0.66], handB: [0.14, 0.77] };
          person(g, start - H * 0.1 * k, base, H * 0.97, -1, mix(STAND, guard, k), rim(on ? you : { ...you, coat: '#0e1015', legs: '#0b0c10', skin: '#14161b' }, door + 1));
        } else {
          const give = holds ? mix(STAND, { ...STAND, neck: [-0.02, 0.81], head: [-0.01, 0.9] }, ease(span(t, 1, 1.3))) : mix(STAND, s.by === 'police' ? KNEEL : HANDS, ease(span(t, open + 0.1, open + 0.75)));
          person(g, start + H * 0.28, base, H * 0.97, -1, give, rim(you, door + 1));
        }
      }
      furniture(g, on, s.by === 'crew' && !taken);

      /* the door: a slab that swings into the room, or takes the blows */
      const swing = span(t, open, open + 0.22);
      const hitAt = kicks.reduce((a, k) => (t >= k ? t - k : a), 9);
      const shake = Math.exp(-hitAt * 16) * H * 0.02;
      const dw = H * 0.03 + Math.sin((swing * Math.PI) / 2) * H * 0.3;
      g.fillStyle = s.then === 'holds' ? '#3c444e' : '#2b211b';
      g.beginPath();
      g.moveTo(door - H * 0.015 + shake, base - H * 0.95);
      g.lineTo(door - H * 0.015 + dw + shake, base - H * (0.95 + swing * 0.05));
      g.lineTo(door - H * 0.015 + dw + shake, base + H * swing * 0.05);
      g.lineTo(door - H * 0.015 + shake, base);
      g.fill();
      g.strokeStyle = 'rgba(255,205,140,.35)';
      g.lineWidth = 1;
      g.stroke();
      if (swing > 0 && t < open + 0.9) {
        const r = seeded(s.seed + 5);
        for (let i = 0; i < 18; i++) { const a = t - open; const vx = (0.3 + r() * 1.3) * H; const vy = (r() - 0.7) * H; g.fillStyle = `rgba(150,112,80,${0.8 * (1 - a / 0.9)})`; g.fillRect(door + vx * a, base - H * (0.3 + r() * 0.5) + vy * a + H * 1.6 * a * a, H * 0.03, H * 0.008); }
      }

      /* the people who come in */
      const n = 3;
      for (let i = n - 1; i >= 0; i--) {
        const wait = door - H * (0.25 + i * 0.27);
        const stop = then === 'loot' ? [table - H * 0.27, Math.max(door + H * 0.28, table - H * 0.62), door + H * 0.06][i]! : ambush ? door + H * (0.42 - i * 0.27) : then === 'caught' ? [right - H * 0.84, right - H * 1.14, door + H * 0.06][i]! : [table - H * 0.28, door + H * 0.38, door + H * 0.1][i]!;
        const from = open + 0.18 + i * 0.22;
        const k = span(t, from, from + 0.85);
        let x = wait + (stop - wait) * (1 - (1 - k) ** 1.6);
        let dir = 1;
        let p: Pose = { ...STAND };
        const mine = s.by === 'crew' && i === 0;
        const armed = s.by !== 'rippers';
        if (i === 0) for (const q of kicks) { const a = t - q; if (a > -0.3 && a < 0.3) p = mix(STAND, KICK, ease(a < 0 ? 1 + a / 0.3 : 1 - a / 0.3)); }
        if (k > 0 && k < 1) p = armed ? aim(running(pace(x), 1), 0.85) : running(pace(x));
        else if (k >= 1) p = armed ? aim(STAND, 1) : then === 'fight' ? { ...STAND, elbowF: [0.12, 0.66], handF: [0.2, 0.77] } : STAND;
        if (holds && t > 3.1) { const b = span(t, 3.1 + i * 0.12, 4.8); x = wait - b * H * 1.1; dir = -1; p = running(pace(x) * 0.8); }
        if (ambush && t > light + 0.55) { const b = span(t, light + 0.55 + (2 - i) * 0.08, light + 1.7); x = stop - b * b * H * 2.2; dir = -1; p = running(pace(x)); }
        let carry = false;
        if (then === 'loot' && t > 3.4) {
          if (mine && t < 4.1) p = mix(aim(STAND, 1), { ...STAND, neck: [0.06, 0.78], head: [0.1, 0.865], elbowF: [0.16, 0.6], handF: [0.16, 0.42] }, ease(span(t, 3.4, 3.7)));
          const b = span(t, 4.1 + (mine ? 0 : 0.35 + i * 0.1), 5.9);
          if (b > 0) { x = stop - b ** 1.3 * H * 3; dir = -1; p = running(pace(x), mine ? 1 : 0.4); }
          carry = mine && t > 3.75;
        }
        const show = rim(on || x < door ? intruder : { ...intruder, rim: s.by === 'police' ? '#7fa6ff' : '#45607f' }, x);
        const gun = armed && !carry && !(ambush && dir < 0) ? 'plain' : 'none';
        const end = person(g, x, base + H * 0.015 * (n - i), H, dir, p, show, gun);
        if (carry) { g.fillStyle = '#27303d'; sack(g, end[0], end[1] + H * 0.17, H); }
        // Torches
        if (s.by === 'police' && k > 0 && i < 2) { const gr = g.createLinearGradient(end[0], 0, end[0] + H * 0.9, 0); gr.addColorStop(0, 'rgba(225,235,255,.3)'); gr.addColorStop(1, 'rgba(225,235,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(end[0], end[1]); g.lineTo(end[0] + H * 0.9, end[1] - H * 0.2); g.lineTo(end[0] + H * 0.9, end[1] + H * 0.26); g.fill(); }
      }
      g.fillStyle = '#030406';
      g.fillRect(0, 0, Math.max(0, left - H * 0.2), h);
    },
  };
}

