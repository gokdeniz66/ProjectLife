import type { Sfx } from '../audio/sfx';
import type { ShotScene } from '../game/shots';
import { aim, clamp, ease, HANDS, KICK, KNEEL, mix, muzzle, person, running, sack, smoke, span, STAND, YOU, type Look, type Pose } from './figures';
import { glow, moon, rgba, seeded, skyline, stars, vertical, wet, type G } from './kit';
import { beam, camera, cutTo, dust, front, mist, pulse, shards, slowed, van, vignette, type Front, type Take } from './lens';
import type { Film } from './shots';

/**
 * Other ways to see a door go in. The same outcome can be filmed as an action scene, by a body camera, from a drone,
 * through the roof or on security cameras. Each film takes the same outcome words (`then`), so any of them fits any ending.
 */
type Cue = Film['cues'][number];
const cue = (at: number, sfx: Sfx): Cue => ({ at, sfx });
const order = (c: Cue[]) => c.sort((a, b) => a.at - b.at);
const buffer = (g: G, w: number, h: number, paint: (b: G) => void) => {
  const k = Math.min(2, g.getTransform().a || 1);
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * k); c.height = Math.ceil(h * k);
  const b = c.getContext('2d')!;
  b.scale(k, k);
  paint(b);
  return c;
};
const MASK: Look = { ...YOU, head: 'mask', long: false };
const HOOD: Look = { coat: '#232830', legs: '#14171d', skin: '#8d684f', head: 'hood', hair: '#14100e', rim: '#8fb4d9' };
const OFFICER: Look = { coat: '#141c2b', legs: '#0e141f', skin: '#a98067', head: 'helmet', hair: '#2b211b', badge: true, rim: '#9dbcff' };
const HOME: Look = { coat: '#3a3f47', legs: '#1b1f27', skin: '#7d5d49', head: 'bare', hair: '#14100e', rim: '#ffc98a' };
const LOCALS: Look[] = [
  { coat: '#4a3a34', legs: '#1d1c20', skin: '#a98067', head: 'bare', hair: '#1a1411', rim: '#ffc98a', stout: 1.2 },
  { coat: '#33414a', legs: '#1d1c20', skin: '#8d684f', head: 'hood', hair: '#1a1411', rim: '#ffc98a' },
  { coat: '#3f3a4a', legs: '#1d1c20', skin: '#b08a70', head: 'bare', hair: '#1a1411', rim: '#ffc98a' },
];
const outsider = (s: ShotScene) => (s.by === 'police' ? OFFICER : s.by === 'rippers' ? HOOD : MASK);
const facing = (s: ShotScene): Front['head'] => (s.by === 'police' ? 'helmet' : s.by === 'rippers' ? 'hood' : 'mask');
/** The colours of a film: cold blue for the police, neon for everyone else. */
const TONES = [['#ff4d8d', '#35c6ff'], ['#ff7a3d', '#4aa8ff'], ['#b45cff', '#3df0c5']] as const;
const tone = (s: ShotScene): readonly [string, string] => (s.by === 'police' ? ['#3b6bff', '#9dc2ff'] : TONES[s.seed % TONES.length]!);

/* ------------------------------------------------------------------ the action scene */

/** Four cuts: they come, the lock gives, the door bursts in slow motion, and how it ends. */
export function movie(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const holds = then === 'holds';
  const H = Math.min(h * 0.66, w * 0.95);
  const ground = h * 0.5 + H * 0.5;
  const [a, b] = tone(s);
  const police = s.by === 'police';
  const B = 1.7;
  const C = holds ? 4.2 : 3;
  const D = holds ? 4.2 : 4.9;
  const end = holds ? 6.2 : 7.2;
  const knocks = holds ? [0.35, 1.15, 1.95] : [0.55];
  const cues: Cue[] = [cue(0.05, police ? 'siren' : 'whoosh'), ...knocks.map((k) => cue(B + k, 'kick'))];
  if (!holds) cues.push(cue(C - 0.1, 'whoosh'), cue(C + 0.3, 'crash'));
  if (then === 'ambush') cues.push(cue(D + 0.25, 'switch'), cue(D + 0.75, 'shot'), cue(D + 1.2, 'shot'));
  if (then === 'loot') cues.push(cue(D + 0.5, 'bag'), cue(D + 1.1, 'bag'));
  if (then === 'away') cues.push(cue(D + 0.1, 'glass'), cue(D + 0.5, 'whoosh'));
  if (then === 'fight') cues.push(cue(D + 0.35, 'kick'), cue(D + 0.95, 'kick'), cue(D + 1.5, 'glass'));
  let city: HTMLCanvasElement;
  let roofs: HTMLCanvasElement;

  const arrive = (g: G, u: number, t: number) => {
    camera(g, w, h, 1.04 + u * 0.1, w / 2, h * 0.5, (1 - u) * 0.012);
    g.drawImage(city, 0, 0, w, h);
    const on = ease(t * 3);
    const blue = police ? pulse(t) : -1;
    const vs = H * 0.72;
    for (const d of police ? [-1, 1] : [0]) van(g, w / 2 + d * Math.min(w * 0.3, H * 0.66), ground - H * 0.1, vs, on, blue);
    mist(g, s.seed, t, w, ground - H * 0.1, H * 0.7, police ? '#4f78d8' : a, 0.16);
    for (const d of [-1, 1]) beam(g, w / 2 + d * H * (police ? 0.44 : 0.24), ground - H * 0.34, Math.PI / 2 + d * -0.35, 0.34, H * 1.2, '#ffe9c4', 0.2 * on);
    const n = police ? 5 : 3;
    const gap = Math.min(w / (n + 0.4), H * 0.3);
    // Slow walk towards the camera, out of the light.
    const walk = slowed(t, 0.25, 9, 0.5) * 2.1;
    const near = 0.72 + u * 0.24;
    [...Array(n).keys()].sort((x, y) => Math.abs(y - (n - 1) / 2) - Math.abs(x - (n - 1) / 2)).forEach((i) => {
      const off = i - (n - 1) / 2;
      const size = H * near * (1 - Math.abs(off) * 0.05);
      front(g, w / 2 + off * gap * (0.9 + u * 0.22), ground + H * (0.02 + u * 0.1) - Math.abs(off) * H * 0.03, size, { rim: police ? '#9dc2ff' : a, rim2: police ? '#3b6bff' : b, head: facing(s), arms: police ? (off === 0 ? 'ram' : 'gun') : 'down', walk: walk + i * 0.45, coat: '#07090d' });
    });
    dust(g, s.seed, 46, t, 0, h * 0.2, w, h * 0.7, '#dfe8ff', 0.5);
  };

  const lock = (g: G, _u: number, t: number) => {
    const hit = knocks.reduce((x, k) => (t >= k ? t - k : x), -1);
    const count = knocks.filter((k) => t >= k).length;
    const last = hit >= 0;
    const jolt = last ? Math.exp(-hit * 11) * H * 0.03 : 0;
    const cx = w / 2;
    const cy = h / 2;
    camera(g, w, h, 1 + t * 0.05 + (last ? Math.exp(-hit * 7) * 0.08 : 0), cx, cy, last ? Math.sin(hit * 40) * Math.exp(-hit * 9) * 0.012 : 0);
    // Extreme close-up: wood or steel, a lock, and light through the gap.
    const steel = holds;
    vertical(g, -w, -h, w * 3, h * 3, steel ? [[0, '#1b2027'], [0.5, '#39424e'], [1, '#15191f']] : [[0, '#1c130e'], [0.5, '#3d281b'], [1, '#150e0a']]);
    const r = seeded(s.seed + 1);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${steel ? '190,210,235' : '0,0,0'},${0.03 + r() * 0.06})`; g.fillRect(-w * 0.2 + r() * w * 1.4, -h * 0.2, 1 + r() * 2, h * 1.4); }
    const gap = cx + H * 0.34;
    const spread = H * (0.012 + (steel ? 0 : count * 0.05 * ease(hit * 9)));
    g.fillStyle = '#020203'; g.fillRect(gap - H * 0.02, -h, H * 0.05 + spread, h * 3);
    glow(g, gap, cy, H * (0.5 + count * 0.25), police ? '#7fa6ff' : b, 0.5 + 0.25 * (police ? pulse(t) : 0));
    g.fillStyle = rgba(police ? '#cfdcff' : '#ffe6c4', 0.85); g.fillRect(gap + H * 0.005, -h, spread * 0.5 + 1, h * 3);
    // Lock plate and handle
    g.save();
    g.translate(cx + H * 0.16 - jolt * 0.6, cy);
    g.rotate(steel ? 0 : count * 0.16 * ease(hit * 8));
    g.fillStyle = '#0d0f13'; g.beginPath(); g.roundRect(-H * 0.06, -H * 0.17, H * 0.12, H * 0.34, H * 0.02); g.fill();
    g.strokeStyle = 'rgba(210,220,235,.4)'; g.lineWidth = 1.5; g.stroke();
    g.fillStyle = '#8a93a0'; g.beginPath(); g.arc(0, H * 0.07, H * 0.026, 0, 7); g.fill();
    g.fillStyle = '#050608'; g.fillRect(-H * 0.006, H * 0.06, H * 0.012, H * 0.035);
    g.fillStyle = '#aab3c0'; g.beginPath(); g.roundRect(-H * 0.2, -H * 0.085, H * 0.21, H * 0.03, H * 0.015); g.fill();
    g.restore();
    // What hits it: a steel ram, or the sole of a boot.
    for (const k of knocks) {
      const q = t - k;
      if (q < -0.28 || q > 0.45) continue;
      const near = q < 0 ? ease(1 + q / 0.28) : 1 - ease(q / 0.45);
      const x = cx - H * (0.95 - near * 0.88);
      if (police) {
        const gr = g.createLinearGradient(0, cy - H * 0.2, 0, cy + H * 0.2); gr.addColorStop(0, '#5b6675'); gr.addColorStop(0.35, '#1a1f27'); gr.addColorStop(1, '#07080b');
        g.fillStyle = gr; g.beginPath(); g.roundRect(x - H * 1.2, cy - H * 0.17, H * 1.15, H * 0.34, H * 0.03); g.fill();
        g.fillStyle = '#0b0d11'; g.beginPath(); g.roundRect(x - H * 0.09, cy - H * 0.21, H * 0.1, H * 0.42, H * 0.02); g.fill();
        g.strokeStyle = 'rgba(160,190,255,.6)'; g.lineWidth = 2; g.stroke();
      } else {
        g.save(); g.translate(x, cy); g.rotate(-0.12);
        g.fillStyle = '#0c0d11'; g.beginPath(); g.roundRect(-H * 0.2, -H * 0.3, H * 0.24, H * 0.6, H * 0.1); g.fill();
        g.strokeStyle = rgba(a, 0.7); g.lineWidth = 2; g.stroke();
        g.fillStyle = '#23262d'; for (let i = -4; i < 5; i++) g.fillRect(-H * 0.16, i * H * 0.055 - H * 0.01, H * 0.16, H * 0.022);
        g.fillStyle = '#0a0b0e'; g.fillRect(-H * 1.2, -H * 0.02, H * 1.02, H * 0.26);
        g.restore();
      }
    }
    if (last) {
      const q = slowed(hit, 0.06, 1.6, 0.35);
      shards(g, s.seed + count, steel ? 14 : 44, cx + H * 0.1, cy, q, H * 0.9, steel ? ['#ffd79a', '#ffb765', '#fff2d6'] : ['#6b4a33', '#a8795a', '#3d281b', '#c9a183'], 1.1);
      if (steel) for (let i = 0; i < count; i++) { const gr = g.createRadialGradient(cx - H * 0.1 + i * H * 0.09, cy - H * 0.06 + i * H * 0.07, 0, cx - H * 0.1 + i * H * 0.09, cy, H * 0.15); gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(0.75, 'rgba(200,215,235,.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(cx - H * 0.5, cy - H * 0.4, H, H * 0.8); }
    }
    vignette(g, w, h, 0.75);
  };

  const burst = (g: G, u: number, t: number) => {
    const q = slowed(t, 0.42, 1.1, 0.2);
    const open = ease(span(q, 0.28, 0.5));
    const crew = s.by === 'crew';
    camera(g, w, h, 1.02 + u * 0.13, w / 2, h * 0.48, Math.sin(t * 1.3) * 0.006);
    g.fillStyle = '#050508'; g.fillRect(-w, -h, w * 3, h * 3);
    const dh = H * 0.72;
    const dw = dh * 0.46;
    const fy = h * 0.5 + dh * 0.42;
    const dx = w / 2;
    // Back wall, floor and side walls in perspective.
    vertical(g, dx - H * 0.8, fy - dh * 1.25, H * 1.6, dh * 1.25, [[0, '#0b0c11'], [1, '#17161b']]);
    g.fillStyle = '#0a0a0e'; g.beginPath(); g.moveTo(dx - H * 0.8, fy); g.lineTo(dx + H * 0.8, fy); g.lineTo(dx + w * 1.4, h * 1.5); g.lineTo(dx - w * 1.4, h * 1.5); g.fill();
    const lightc = police ? '#a9c4ff' : crew ? b : '#ffd2a0';
    // The open doorway
    g.fillStyle = open > 0 ? rgba(lightc, 0.25 + 0.6 * open) : '#07080b'; g.fillRect(dx - dw / 2, fy - dh, dw, dh);
    if (open > 0) {
      glow(g, dx, fy - dh * 0.5, H * 1.1, lightc, 0.55 * open);
      if (police) glow(g, dx, fy - dh * 0.5, H * 0.9, '#3b6bff', 0.35 * pulse(t));
      const gr = g.createLinearGradient(0, fy, 0, h * 1.1); gr.addColorStop(0, rgba(lightc, 0.5 * open)); gr.addColorStop(1, rgba(lightc, 0));
      g.fillStyle = gr; g.beginPath(); g.moveTo(dx - dw / 2, fy); g.lineTo(dx + dw / 2, fy); g.lineTo(dx + dw * 1.9, h * 1.15); g.lineTo(dx - dw * 1.9, h * 1.15); g.fill();
    }
    // People come through the light, one after the other.
    for (let i = 2; i >= 0; i--) {
      const k = span(q, 0.5 + i * 0.17, 1.3 + i * 0.17);
      if (k <= 0) continue;
      const size = dh * (0.86 + k * 0.42 - i * 0.03);
      const side = [0, -1, 1][i]!;
      front(g, dx + side * k * H * 0.3, fy + k * H * 0.16, size, { rim: lightc, rim2: police ? '#3b6bff' : a, head: facing(s), arms: s.by === 'rippers' ? 'down' : 'gun', walk: q * 2.4 + i * 0.6, coat: '#05070a' });
      if (police) { const tx = dx + side * k * H * 0.3; const ty = fy + k * H * 0.16 - size * 0.71; glow(g, tx, ty, H * 0.3, '#e6eeff', 0.9); beam(g, tx, ty, Math.PI / 2 - side * 0.5 + Math.sin(t * 1.7 + i * 2) * 0.35, 0.2, H * 1.5, '#dfe9ff', 0.34); }
    }
    // The door itself flies past the camera.
    if (open < 1 || q < 0.95) {
      const f = span(q, 0.28, 0.95);
      const z = 1 + f * f * 5;
      g.save(); g.translate(dx + f * H * 0.5, fy - dh * 0.5 + f * H * 0.3); g.rotate(f * 0.9); g.scale(z * (1 - f * 0.55), z); g.globalAlpha = 1 - f ** 3;
      vertical(g, -dw / 2, -dh / 2, dw, dh, [[0, '#2c1d14'], [1, '#170f0b']]);
      g.strokeStyle = rgba(lightc, 0.7 * open); g.lineWidth = 2; g.strokeRect(-dw / 2, -dh / 2, dw, dh);
      g.fillStyle = 'rgba(0,0,0,.35)'; for (const y of [-0.42, 0.04]) g.fillRect(-dw * 0.36, dh * y, dw * 0.72, dh * 0.38);
      g.restore();
    }
    shards(g, s.seed + 4, 70, dx, fy - dh * 0.5, q - 0.3, H * 1.2, ['#7d5a40', '#b98d68', '#3d281b', '#e6c9a6'], 1.1);
    mist(g, s.seed + 2, t, w, fy, H * 0.6, lightc, 0.1 * open);
    dust(g, s.seed, 90, q, dx - H * 0.7, h * 0.1, H * 1.4, h * 0.85, '#ffffff', 0.8 * open);
    if (s.by !== 'crew' && then !== 'empty') {
      // Over your shoulder: you were sitting at the table.
      const up = ease(span(q, 0.3, 0.8));
      g.save(); g.filter = 'none'; front(g, dx - Math.min(w * 0.27, H * 0.5), h * 0.5 + H * (1.12 - up * 0.16), H * 1.5, { rim: '#1a1f2a', rim2: lightc, head: 'back', arms: then === 'hands' && q > 0.9 ? 'up' : 'down', coat: '#030407' }); g.restore();
    } else if (crew) for (const d of [-1, 1]) front(g, dx + d * Math.min(w * 0.33, H * 0.62), h * 0.5 + H * 1.06, H * 1.35, { rim: d < 0 ? '#1a1f2a' : lightc, rim2: d < 0 ? lightc : '#1a1f2a', head: 'back', arms: q > 0.85 && then === 'loot' ? 'up' : 'down', coat: '#030407' });
    vignette(g, w, h, 0.7);
  };

  const last = (g: G, u: number, t: number) => {
    if (then === 'away') {
      // Roof to roof, in slow motion, with the blue light far below.
      const q = slowed(t, 0.5, 1.1, 0.35);
      camera(g, w, h, 1.08, w * 0.5 + (u - 0.5) * H * 0.16, h * 0.5);
      g.drawImage(roofs, 0, 0, w, h);
      const y = h * 0.5 + H * 0.3;
      const gapL = w / 2 - H * 0.3; const gapR = w / 2 + H * 0.36;
      glow(g, w / 2, h * 0.5 + H * 0.75, H * 0.8, police ? '#3b6bff' : a, 0.35 + 0.35 * pulse(t));
      const k = span(q, 0, 1.3);
      const x = gapL - H * 0.95 + k * H * 2.1;
      const air = span(x, gapL - H * 0.05, gapR + H * 0.1);
      const up = Math.sin(air * Math.PI) * H * 0.26;
      const leap: Pose = { ...running(0.35), kneeF: [0.2, 0.42], footF: [0.33, 0.3], kneeB: [-0.16, 0.3], footB: [-0.36, 0.34], handF: [0.3, 0.86], elbowF: [0.2, 0.74], handB: [-0.26, 0.72], elbowB: [-0.12, 0.66] };
      for (let i = 3; i >= 0; i--) { g.globalAlpha = i ? 0.1 : 1; person(g, x - i * H * 0.05 * (0.3 + air), y - up, H * 0.5, 1, air > 0 && air < 1 ? mix(running(x / (H * 0.15)), leap, ease(Math.min(air, 1 - air) * 4)) : running(x / (H * 0.15)), { ...HOME, coat: '#0a0c11', legs: '#07080c', skin: '#14161b', rim: '#cfdcff' }); }
      g.globalAlpha = 1;
      g.fillStyle = '#04050a'; g.fillRect(-w, y, gapL + w, h); g.fillRect(gapR, y + H * 0.02, w * 2, h);
      g.fillStyle = 'rgba(190,210,255,.35)'; g.fillRect(-w, y, gapL + w, 1.5); g.fillRect(gapR, y + H * 0.02, w * 2, 1.5);
      vignette(g, w, h, 0.6);
      return;
    }
    if (holds) {
      // Through the spyhole.
      const r = Math.min(w, h) * 0.38;
      g.fillStyle = '#020203'; g.fillRect(0, 0, w, h);
      g.save(); g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.clip();
      vertical(g, 0, h / 2 - r, w, r * 2, [[0, '#0b0f18'], [0.6, '#1a2433'], [1, '#07090d']]);
      glow(g, w / 2 + r * 0.5, h / 2 - r * 0.5, r * 1.4, a, 0.5); glow(g, w / 2 - r * 0.6, h / 2, r, b, 0.3);
      for (let i = 2; i >= 0; i--) {
        const go = span(t, 0.5 + i * 0.2, 1.7);
        const near = 1 - ease(go) * 0.72;
        front(g, w / 2 + [0, -0.36, 0.38][i]! * r * (1 + go), h / 2 + r * (0.95 - go * 0.45), r * 1.75 * near, { rim: a, rim2: b, head: go > 0.08 ? 'back' : 'hood', arms: 'down', coat: '#06070b', ...(go > 0 ? { walk: t * 4.5 + i } : {}) });
      }
      g.restore();
      const gr = g.createRadialGradient(w / 2, h / 2, r * 0.6, w / 2, h / 2, r * 1.02); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.9, 'rgba(0,0,0,.75)'); gr.addColorStop(1, '#000');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(200,215,235,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(w / 2, h / 2, r * 0.99, 3.6, 5); g.stroke();
      return;
    }
    if (then === 'ambush') {
      // The light goes on. They were already standing there.
      const on = t > 0.25 ? 1 : 0;
      const fire = [0.75, 1.2];
      camera(g, w, h, 1.03 + u * 0.1, w / 2, h / 2);
      vertical(g, -w, -h, w * 3, h * 3, on ? [[0, '#150f0d'], [0.5, '#3a271b'], [1, '#0b0807']] : [[0, '#040406'], [1, '#040406']]);
      if (on) { glow(g, w / 2, h * 0.5 - H * 0.55, H * 1.3, '#ffcf8e', 0.75); g.fillStyle = '#fff0cf'; g.fillRect(w / 2 - H * 0.07, h * 0.5 - H * 0.56, H * 0.14, H * 0.02); }
      const gap = Math.min(w * 0.27, H * 0.42);
      for (const i of [-1, 1, 0]) front(g, w / 2 + i * gap, ground + H * 0.1 - Math.abs(i) * H * 0.05, H * (1 - Math.abs(i) * 0.06), { rim: on ? '#ffcf8e' : '#20242d', head: i === 0 ? 'bare' : 'hood', arms: 'gun', coat: on ? '#1a1512' : '#050608', wide: i === 0 ? 1.12 : 1 });
      fire.forEach((f, i) => { const q = t - f; if (q < 0) return; const x = w / 2 + (i ? 1 : -1) * gap; const y = ground - H * 0.71; const k = Math.exp(-q * 9); glow(g, x, y, H * 0.8, '#ffb765', 0.7 * k); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgba(255,232,180,${0.9 * k})`; g.beginPath(); for (let j = 0; j < 14; j++) { const r = H * (j % 2 ? 0.05 : 0.15) * (0.6 + k); g.lineTo(x + Math.cos(j * 0.449) * r, y + Math.sin(j * 0.449) * r); } g.fill(); g.restore(); smoke(g, [x, y], 1, H, q); });
      // You turn and run: dark, close, out of the frame.
      const run = span(t, 0.95, 2.1);
      if (run > 0) for (const i of [0, 1]) front(g, w / 2 + (i ? 1 : -1) * (H * 0.2 + run * w * 0.5), h * 0.5 + H * (0.98 + run * 0.1), H * (1.15 + run * 0.5), { rim: '#ffcf8e', head: 'mask', arms: 'down', walk: t * 5 + i, coat: '#030406' });
      vignette(g, w, h, 0.75);
      return;
    }
    if (then === 'loot') {
      // Close on the bag, then tail lights.
      if (t < 1.35) {
        camera(g, w, h, 1 + t * 0.06, w / 2, h * 0.5);
        vertical(g, -w, -h, w * 3, h * 3, [[0, '#0e0b0c'], [0.55, '#241a15'], [1, '#0a0808']]);
        glow(g, w / 2, h * 0.15, H * 1.2, '#ffcf8e', 0.6);
        glow(g, w * 0.1, h * 0.6, H * 0.8, a, 0.25); glow(g, w * 0.92, h * 0.6, H * 0.8, b, 0.25);
        const ty = h * 0.5 + H * 0.28;
        g.fillStyle = '#120c09'; g.fillRect(-w, ty, w * 3, h); g.fillStyle = 'rgba(255,215,160,.4)'; g.fillRect(-w, ty, w * 3, 1.5);
        g.fillStyle = '#05060a'; g.beginPath(); g.ellipse(w / 2, ty - H * 0.3, H * 0.36, H * 0.07, 0, 0, 7); g.fill();
        // Bundles drop in one by one.
        for (let i = 0; i < 9; i++) { const q = t - 0.12 - i * 0.13; if (q < 0 || q > 0.34) continue; const k = q / 0.34; const x = w / 2 + (((i * 37) % 11) / 11 - 0.5) * H * 0.4; const y = ty - H * (0.95 - k * k * 0.66); g.save(); g.translate(x, y); g.rotate((i % 3 - 1) * 0.5 + k * 1.2); g.fillStyle = '#8fb082'; g.fillRect(-H * 0.075, -H * 0.03, H * 0.15, H * 0.06); g.fillStyle = '#e9e1c8'; g.fillRect(-H * 0.014, -H * 0.03, H * 0.028, H * 0.06); g.restore(); }
        g.fillStyle = '#1b2431'; g.beginPath(); g.moveTo(w / 2 - H * 0.36, ty - H * 0.3); g.quadraticCurveTo(w / 2, ty - H * 0.2, w / 2 + H * 0.36, ty - H * 0.3); g.lineTo(w / 2 + H * 0.41, ty); g.lineTo(w / 2 - H * 0.41, ty); g.fill();
        g.strokeStyle = rgba(a, 0.7); g.lineWidth = 2; g.stroke();
        g.strokeStyle = '#8b97a8'; g.lineWidth = H * 0.016; g.beginPath(); g.moveTo(w / 2 - H * 0.18, ty - H * 0.24); g.quadraticCurveTo(w / 2, ty - H * 0.02, w / 2 + H * 0.18, ty - H * 0.24); g.stroke();
      } else {
        const q = t - 1.35;
        camera(g, w, h, 1.1 - q * 0.05, w / 2, h * 0.5);
        g.drawImage(city, 0, 0, w, h);
        const z = Math.exp(-q * 1.5);
        const vy = ground - H * 0.42 * (1 - z) - H * 0.04; const vs = H * 0.9 * z;
        g.fillStyle = '#06070a'; g.beginPath(); g.roundRect(w / 2 - vs * 0.5, vy - vs * 0.95, vs, vs * 0.9, vs * 0.07); g.fill(); g.strokeStyle = rgba(b, 0.45); g.lineWidth = 1.4; g.stroke();
        for (const d of [-1, 1]) { glow(g, w / 2 + d * vs * 0.4, vy - vs * 0.3, vs * 0.8 + H * 0.06, '#ff3b30', 0.85); beam(g, w / 2 + d * vs * 0.4, vy - vs * 0.05, Math.PI / 2, 0.16, H * 0.55, '#ff3b30', 0.3); }
        mist(g, s.seed, t, w, ground, H * 0.5, a, 0.14);
      }
      vignette(g, w, h, 0.7);
      return;
    }
    // Everything else ends in the same dark room, with light from behind the camera or through the window.
    camera(g, w, h, 1.02 + u * 0.08, w / 2, h * 0.52);
    vertical(g, -w, -h, w * 3, h * 3, [[0, '#07080c'], [0.55, '#14151b'], [1, '#060609']]);
    const wy = h * 0.5 - H * 0.46; const ww = H * 0.72; const wh = H * 0.6;
    g.save(); g.beginPath(); g.rect(w / 2 - ww / 2, wy, ww, wh); g.clip();
    vertical(g, w / 2 - ww / 2, wy, ww, wh, [[0, '#101a2c'], [1, police ? '#2b4687' : '#4d2c4f']]);
    skyline(g, seeded(s.seed + 6), w, wy + wh, { min: H * 0.1, max: H * 0.34, unit: H * 0.11, color: '#090d15', lit: 0.3, windows: ['#f2b66d', '#8fb4d9'] });
    g.restore();
    glow(g, w / 2, wy + wh * 0.5, H * 0.9, police ? '#3b6bff' : a, 0.28 + 0.3 * pulse(t));
    g.strokeStyle = '#030406'; g.lineWidth = H * 0.025; g.strokeRect(w / 2 - ww / 2, wy, ww, wh); g.beginPath(); g.moveTo(w / 2, wy); g.lineTo(w / 2, wy + wh); g.stroke();
    if (then === 'fight') {
      const q = slowed(t, 0.5, 1.1, 0.45);
      const dark = (o: Look): Look => ({ ...o, coat: '#07080c', legs: '#050609', skin: '#0d0e13', rim: a });
      const sw = Math.sin(q * 6.5);
      const push = Math.max(0, sw) * H * 0.05;
      const hitF: Pose = { ...STAND, neck: [0.08, 0.79], head: [0.12, 0.88], kneeF: [0.1, 0.27], footF: [0.12, 0], footB: [-0.16, 0], elbowF: [0.24, 0.76], handF: [0.39, 0.82] };
      const guard: Pose = { ...STAND, neck: [0.02, 0.8], head: [0.03, 0.89], footB: [-0.14, 0], elbowF: [0.13, 0.68], handF: [0.17, 0.86], elbowB: [0.1, 0.67], handB: [0.12, 0.84] };
      person(g, w / 2 - H * 0.2 + push, ground, H * 0.96, 1, mix(guard, hitF, ease(sw)), dark(HOME));
      person(g, w / 2 + H * 0.24 + push, ground, H * 0.98, -1, mix(guard, hitF, ease(-sw)), { ...dark(HOOD), rim: b });
      shards(g, s.seed, 54, w / 2 + H * 0.1, wy + wh * 0.5, q - 0.95, H * 0.9, ['#cfe0f5', '#8fb4d9', '#ffffff'], 1.2);
    } else if (then === 'empty') {
      // Nobody. A chair still turns and the lamp swings.
      const sw = Math.sin(t * 2.4) * 0.3 * Math.exp(-t * 0.35);
      g.save(); g.translate(w / 2 - H * 0.1, h * 0.5 - H * 0.75); g.rotate(sw); g.strokeStyle = '#05060a'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, H * 0.4); g.stroke(); beam(g, 0, H * 0.42, Math.PI / 2, 0.55, H, '#ffcf8e', 0.4); g.fillStyle = '#1c1512'; g.beginPath(); g.moveTo(-H * 0.03, H * 0.38); g.lineTo(H * 0.03, H * 0.38); g.lineTo(H * 0.08, H * 0.44); g.lineTo(-H * 0.08, H * 0.44); g.fill(); g.restore();
      const cw = Math.cos(t * 3.2 * Math.exp(-t * 0.5)) * H * 0.12;
      g.fillStyle = '#05060a'; g.fillRect(w / 2 - Math.abs(cw), ground - H * 0.52, Math.abs(cw) * 2 + 2, H * 0.3); g.fillRect(w / 2 - H * 0.13, ground - H * 0.24, H * 0.26, H * 0.035); g.fillRect(w / 2 - H * 0.012, ground - H * 0.22, H * 0.024, H * 0.2); g.fillRect(w / 2 - H * 0.1, ground - H * 0.03, H * 0.2, H * 0.02);
    } else {
      // Caught: hands go up into the beams.
      const up = ease(span(t, 0.15, 0.7));
      const kneel = then === 'hands' && police ? ease(span(t, 0.7, 1.3)) : 0;
      front(g, w / 2, ground + H * 0.02, H * 0.98, { kneel, rim: police ? '#9dc2ff' : a, rim2: '#ffffff', head: 'bare', arms: up > 0.5 ? 'up' : 'down', coat: '#2b2f37', skin: '#9a7359' });
      g.fillStyle = '#08080c'; g.fillRect(-w, ground + H * 0.03, w * 3, h);
    }
    if (then !== 'fight') for (const d of [-1, 1]) { const x = w / 2 + d * Math.min(w * 0.64, H * 0.95); const sweep = then === 'empty' ? Math.sin(t * 1.6 + d) * 0.4 : 0; beam(g, x, h * 0.5 + H * 0.5, -Math.PI / 2 - d * (0.95 + sweep), 0.17, H * 1.5, police ? '#dfe9ff' : '#ffe6c4', 0.5); front(g, x - d * H * 0.1, h * 0.5 + H * 0.98, H * 1.28, { rim: d > 0 ? '#9dc2ff' : '#1a1f2a', rim2: d > 0 ? '#1a1f2a' : '#9dc2ff', head: 'back', arms: 'gun', to: -d, coat: '#030407' }); }
    dust(g, s.seed + 1, 70, t, 0, h * 0.1, w, h * 0.8, '#e6eeff', 0.6);
    vignette(g, w, h, 0.72);
  };
  const takes: Take[] = [{ from: 0, to: B, draw: arrive }, { from: B, to: C, draw: lock }, ...(holds ? [] : [{ from: C, to: D, draw: burst }]), { from: D, to: end, draw: last }];
  return {
    end, poster: holds ? B + 1.2 : C + 1.15, cues: order(cues),
    still: (g) => {
      city = buffer(g, w, h, (q) => {
        vertical(q, 0, 0, w, ground, [[0, '#04060b'], [0.6, police ? '#0e1830' : '#1a1028'], [1, police ? '#1b2b55' : '#3a1a3c']]);
        skyline(q, seeded(s.seed), w, ground - H * 0.08, { min: H * 0.3, max: H * 1.05, unit: H * 0.18, color: '#070a11', lit: 0.18, windows: [b, '#f2b66d', a], roofs: true });
        for (const [x, c] of [[0.12, a], [0.86, b]] as const) { q.fillStyle = rgba(c, 0.9); q.fillRect(w * x, ground - H * 0.72, H * 0.018, H * 0.3); glow(q, w * x, ground - H * 0.57, H * 0.5, c, 0.5); }
        wet(q, w, h, ground - H * 0.08, 0.75, '#05070b');
      });
      roofs = buffer(g, w, h, (q) => {
        vertical(q, 0, 0, w, h, [[0, '#050812'], [0.7, '#16203c'], [1, '#2b2a55']]);
        stars(q, seeded(s.seed), w, h * 0.5, 90);
        moon(q, w / 2 + H * 0.04, h * 0.5 - H * 0.18, H * 0.23);
        skyline(q, seeded(s.seed + 2), w, h * 0.5 + H * 0.5, { min: H * 0.12, max: H * 0.42, unit: H * 0.14, color: '#080c17', lit: 0.25, windows: ['#f2b66d', '#8fb4d9'], roofs: true });
      });
    },
    live: (g, t) => cutTo(g, w, h, takes, t),
  };
}

/* ------------------------------------------------------------------- the body camera */

/** One long take through the eyes of whoever goes in first. */
export function bodycam(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const H = Math.min(h * 0.9, w * 1.1);
  const hit = [1.1, 1.75];
  const open = 1.8;
  const room = 2.6;
  const end = 6.4;
  let noise: HTMLCanvasElement;
  const cues: Cue[] = [cue(0.05, 'static'), cue(0.15, 'sirenFar'), ...hit.map((x) => cue(x, 'kick')), cue(open, 'crash'), ...(then === 'away' ? [cue(3.5, 'glass')] : [])];
  return {
    end, poster: 4.3, cues: order(cues),
    still: (g) => { noise = buffer(g, 160, 90, (q) => { const r = seeded(s.seed); for (let y = 0; y < 90; y++) for (let x = 0; x < 160; x++) { const v = Math.floor(r() * 255); q.fillStyle = `rgba(${v},${v},${v},1)`; q.fillRect(x, y, 1, 1); } }); },
    live: (g, t) => {
      const cx = w / 2; const cy = h / 2;
      const walk = span(t, 0, 0.9) * 0.6 + ease(span(t, open + 0.1, room + 0.7)) * 1.4;
      const steps = (t < 0.9 || (t > open && t < 3.6)) ? 1 : 0.25;
      const bobX = Math.sin(t * 7.5) * H * 0.012 * steps; const bobY = Math.abs(Math.cos(t * 7.5)) * H * 0.016 * steps;
      // The head turns to where it happens.
      const look = then === 'away' ? ease(span(t, 2.8, 3.4)) * 1.15 : then === 'empty' ? Math.sin(Math.max(0, t - 2.9) * 1.5) * 0.7 : then === 'caught' ? ease(span(t, 2.5, 3.1)) * 0.82 : 0;
      // A narrow screen has to turn further to keep them in view.
      const turn = H * 0.64 * Math.min(1, Math.max(0.35, 1.25 - (w / h) * 0.45));
      g.save();
      camera(g, w, h, 1.12, cx, cy, Math.sin(t * 3.7) * 0.012 * steps);
      g.translate(bobX - look * turn, bobY);
      g.fillStyle = '#05070a'; g.fillRect(-w, -h, w * 3, h * 3);
      const inside = ease(span(t, open + 0.1, room + 0.2));
      // A box in perspective: the corridor first, and the room behind it growing until we are in it.
      const box = (z: number, bw: number, bh: number) => { const k = 1 / z; return { x: cx - (bw * H * k) / 2, y: cy - bh * H * k * 0.52, w: bw * H * k, h: bh * H * k }; };
      const doorZ = Math.max(0.42, 2.2 - walk * 1.05);
      const d = box(doorZ, 0.62, 1.15);
      const floor = d.y + d.h;
      const wall = (x0: number, y0: number, x1: number, y1: number, c: string) => { g.fillStyle = c; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x1, h - y1 + (floor - (h - d.y))); g.lineTo(x0, h * 2); g.fill(); };
      const edgeL = d.x - d.w * 0.5; const edgeR = d.x + d.w * 1.5; const ty = d.y - d.h * 0.12;
      wall(-w * 0.9, -h, edgeL, ty, '#10161d'); wall(w * 1.9, -h, edgeR, ty, '#0d1218');
      g.fillStyle = '#151c24'; g.fillRect(edgeL, ty, edgeR - edgeL, floor - ty);
      g.fillStyle = '#0a0d11'; g.beginPath(); g.moveTo(edgeL, floor); g.lineTo(edgeR, floor); g.lineTo(w * 1.9, h * 2); g.lineTo(-w * 0.9, h * 2); g.fill();
      g.strokeStyle = 'rgba(160,190,220,.07)'; g.lineWidth = 1; for (let i = 1; i < 7; i++) { const k = i / 6; g.beginPath(); g.moveTo(edgeL + (edgeR - edgeL) * k, floor); g.lineTo(-w * 0.9 + w * 2.8 * k, h * 2); g.stroke(); }

      // Beyond the doorway
      const swing = ease(span(t, open, open + 0.22));
      if (swing > 0) {
        g.save();
        const k = inside;
        const rx = d.x - (d.x + w * 0.9) * k; const ry = d.y - (d.y + h * 0.4) * k; const rw = d.w + (w * 2.8 - d.w) * k; const rh = d.h + (h * 1.9 - d.h) * k;
        g.beginPath(); g.rect(rx, ry, rw, rh); g.clip();
        const S = H * (0.34 + 0.3 * k); // how large things in the room are
        const gy = cy + S * 0.62;
        vertical(g, -w, -h, w * 3, h * 3, [[0, '#141a22'], [0.5, '#35414f'], [0.52, '#1a2028'], [1, '#0c0f14']]);
        g.fillStyle = '#1b222b'; g.fillRect(-w, gy, w * 3, h * 2);
        // Window on the right, shelves on the left, a table in the middle.
        const wx = cx + S * 0.95;
        g.fillStyle = '#1f3c78'; g.fillRect(wx, gy - S * 0.98, S * 0.52, S * 0.6); glow(g, wx + S * 0.26, gy - S * 0.7, S * 1.1, '#3b6bff', 0.3 + 0.3 * pulse(t)); g.strokeStyle = '#05070a'; g.lineWidth = S * 0.03; g.strokeRect(wx, gy - S * 0.98, S * 0.52, S * 0.6);
        g.fillStyle = '#10151b'; for (const q of [0.5, 0.8]) g.fillRect(cx - S * 1.5, gy - S * q, S * 0.7, S * 0.025); const r = seeded(s.seed + 3); for (const q of [0.5, 0.8]) for (let i = 0; i < 5; i++) { const b = S * (0.08 + r() * 0.1); g.fillStyle = '#5a6674'; g.fillRect(cx - S * (1.47 - i * 0.135), gy - S * q - b, S * 0.1, b); }
        // The person in the light
        const x0 = cx + S * 0.12;
        if (then === 'away') {
          const go = ease(span(t, 2.5, 3.5)); const out = span(t, 3.5, 3.85); const x = x0 + (wx + S * 0.2 - x0) * go;
          if (out < 1) { g.globalAlpha = 1 - out; person(g, x, gy - S * 0.42 * out, S * (0.95 - out * 0.1), 1, go > 0.02 ? running(x / (S * 0.28)) : STAND, { ...HOME, rim: '#dfe9ff' }); g.globalAlpha = 1; }
          shards(g, s.seed, 46, wx + S * 0.26, gy - S * 0.68, t - 3.5, S, ['#dfeaff', '#8fb4d9'], 1.1);
        } else if (then !== 'empty') {
          const go = then === 'caught' ? ease(span(t, 2.45, 3.1)) : 0; const x = x0 + S * 0.7 * go;
          const up = ease(span(t, then === 'caught' ? 3.2 : 2.7, then === 'caught' ? 3.6 : 3.2)); const down = then === 'hands' ? ease(span(t, 3.5, 4.1)) : 0;
          if (go > 0 && go < 1) person(g, x, gy, S * 0.96, 1, running(x / (S * 0.28)), { ...HOME, rim: '#dfe9ff' });
          else front(g, x, gy, S * 0.96, { kneel: down, rim: '#dfe9ff', rim2: '#7fa6ff', head: 'bare', arms: up > 0.5 ? 'up' : 'down', coat: '#434a55', skin: '#b08a70' });
        }
        g.fillStyle = '#4a3a2e'; g.fillRect(cx - S * 0.75, gy - S * 0.14, S * 0.95, S * 0.05); g.fillRect(cx - S * 0.7, gy - S * 0.1, S * 0.04, S * 0.5); g.fillRect(cx + S * 0.1, gy - S * 0.1, S * 0.04, S * 0.5);
        for (let i = 0; i < 4; i++) { g.fillStyle = '#8fb082'; g.fillRect(cx - S * (0.55 - i * 0.12), gy - S * (0.16 + (i % 2) * 0.03), S * 0.09, S * (0.03 + (i % 2) * 0.03)); }
        // Another officer moves in from the left.
        const mate = span(t, 2.7, 3.7);
        if (mate > 0) person(g, cx - S * 1.9 + mate * S * 1.05, gy + S * 0.24, S * 1.16, 1, mate < 1 ? aim(running(mate * 4, 1), 0.9) : aim(STAND, 1), { ...OFFICER, coat: '#2a3850', legs: '#1b2636' }, 'plain');
        g.restore();
      }
      // Door leaf: it takes the ram, then swings away.
      if (swing < 1 || inside < 0.9) {
        const jolt = hit.reduce((a, x) => a + (t >= x ? Math.exp(-(t - x) * 18) : 0), 0);
        g.save(); g.translate(d.x + jolt * d.w * 0.03, d.y); g.transform(1 - swing * 0.86, -swing * 0.22, 0, 1, 0, 0);
        vertical(g, 0, 0, d.w, d.h, [[0, '#4a3628'], [1, '#2a1d15']]); g.fillStyle = 'rgba(0,0,0,.25)'; for (const y of [0.06, 0.54]) g.fillRect(d.w * 0.14, d.h * y, d.w * 0.72, d.h * 0.4); g.fillStyle = '#9aa3b0'; g.beginPath(); g.arc(d.w * 0.9, d.h * 0.52, d.w * 0.035, 0, 7); g.fill();
        g.restore();
      }
      g.strokeStyle = '#080a0d'; g.lineWidth = d.w * 0.07; g.globalAlpha = 1 - inside; g.strokeRect(d.x, d.y, d.w, d.h); g.globalAlpha = 1;
      shards(g, s.seed + 1, 40, d.x + d.w * 0.7, d.y + d.h * 0.5, slowed(t - open, 0.1, 0.6, 0.5), H * 0.7, ['#a8795a', '#5a3f2d', '#d9b896'], 1);
      // The ram, held in both hands.
      for (const x of hit) { const q = t - x; if (q < -0.35 || q > 0.4) continue; const near = q < 0 ? ease(1 + q / 0.35) : 1 - ease(q / 0.4); const r = H * (0.2 - near * 0.09); const y = h * 1.05 - near * (h * 1.05 - d.y - d.h * 0.55); const gr = g.createLinearGradient(cx - r, 0, cx + r, 0); gr.addColorStop(0, '#0b0e13'); gr.addColorStop(0.4, '#4a5564'); gr.addColorStop(1, '#0b0e13'); g.fillStyle = gr; g.beginPath(); g.moveTo(cx - r * 0.7, y); g.lineTo(cx + r * 0.7, y); g.lineTo(cx + H * 0.2, h * 1.3); g.lineTo(cx - H * 0.2, h * 1.3); g.fill(); g.fillStyle = '#1a2029'; g.beginPath(); g.ellipse(cx, y, r * 0.78, r * 0.42, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(200,220,255,.5)'; g.lineWidth = 2; g.stroke(); }
      g.restore();

      // The torch decides what you see.
      const lx = cx + Math.sin(t * 2.1) * w * 0.04 + (then === 'empty' ? Math.sin(t * 1.7) * w * 0.14 : 0); const ly = cy + Math.cos(t * 1.7) * h * 0.03;
      const reach = Math.max(w, h) * 0.52;
      const gr = g.createRadialGradient(lx, ly, reach * 0.3, lx, ly, reach * 1.15); gr.addColorStop(0, 'rgba(2,4,8,0)'); gr.addColorStop(0.5, 'rgba(2,4,8,.28)'); gr.addColorStop(1, 'rgba(2,4,8,.9)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      glow(g, lx, ly, reach * 1.1, '#cfe0ff', 0.34); glow(g, 0, cy, H * 0.9, '#3b6bff', 0.22 * pulse(t));
      dust(g, s.seed, 60, t, lx - reach * 0.5, ly - reach * 0.5, reach, reach, '#eaf2ff', 0.55);
      // Lens, noise and a clock.
      g.save(); g.globalAlpha = 0.05; g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = false; const nx = Math.floor((t * 24) % 7) * 23; g.drawImage(noise, -nx, -nx * 0.5, w + 170, h + 100); g.restore();
      g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
      hud(g, w, h, t, s.seed, true);
      vignette(g, w, h, 0.7);
    },
  };
}

/** Corner marks, a clock that runs and a red dot. Numbers only, so it reads the same in every language. */
function hud(g: G, w: number, h: number, t: number, seed: number, rec: boolean) {
  const m = Math.max(18, w * 0.035); const top = h * 0.07 + m; const bottom = h * 0.93 - m; const L = Math.min(w, h) * 0.05;
  g.strokeStyle = 'rgba(225,235,250,.75)'; g.lineWidth = 2;
  for (const [x, y, dx, dy] of [[m, top, 1, 1], [w - m, top, -1, 1], [m, bottom, 1, -1], [w - m, bottom, -1, -1]] as const) { g.beginPath(); g.moveTo(x + dx * L, y); g.lineTo(x, y); g.lineTo(x, y + dy * L); g.stroke(); }
  const sec = Math.floor(t); const fr = Math.floor((t % 1) * 25); const two = (n: number) => String(n).padStart(2, '0');
  const size = Math.max(12, Math.min(18, w * 0.022));
  g.font = `600 ${size}px ui-monospace, Menlo, Consolas, monospace`; g.fillStyle = 'rgba(232,240,252,.9)'; g.textBaseline = 'top';
  g.textAlign = 'left'; g.fillText(`0${4 + (seed % 2)}:${two(seed % 60)}:${two(12 + sec)}:${two(fr)}`, m + L * 0.5, top + L * 0.45);
  g.textAlign = 'right'; g.fillText(`#${100 + (seed % 800)}`, w - m - L * 0.5, top + L * 0.45);
  if (rec) { g.fillStyle = `rgba(255,70,60,${0.45 + 0.55 * pulse(t * 0.8)})`; g.beginPath(); g.arc(m + L * 0.5 + size * 0.4, top + L * 0.45 + size * 1.9, size * 0.36, 0, 7); g.fill(); }
  g.textAlign = 'left';
}

/* ------------------------------------------------------------------ from the air */

/** A heat camera above the block: cold roofs, hot engines, and people as points of light. */
export function thermal(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const U = Math.min(h * 0.17, w * 0.2);
  const open = 2.1;
  const end = 6.8;
  let map: HTMLCanvasElement;
  const size = U * 15;
  type XY = [number, number];
  // The house sits in the middle; the street runs below it and gardens lie above.
  const way = (pts: XY[], k: number): XY => { const n = pts.length - 1; const f = clamp(k) * n; const i = Math.min(n - 1, Math.floor(f)); const a = pts[i]!; const b = pts[i + 1]!; return [a[0] + (b[0] - a[0]) * (f - i), a[1] + (b[1] - a[1]) * (f - i)]; };
  const teams: { path: XY[]; from: number; to: number }[] = [
    ...[0, 1, 2, 3].map((i) => ({ path: [[-2.6 - i * 0.24, 1.75], [-0.9 - i * 0.24, 1.5], [0 - i * 0.24, 1.12], ...(i < 3 ? [[0 - i * 0.05, 0.75], [[0.1, 0.1], [-0.5, 0.35], [0.45, -0.1]][i]!] : [])] as XY[], from: 0.1 + i * 0.05, to: i < 3 ? 3.4 + i * 0.3 : 2.1 })),
    ...[0, 1].map((i) => ({ path: [[2.9 + i * 0.25, 1.7], [1.5, 1.3], [1.5, -0.6], [0.9 + i * 0.3, -1.3]] as XY[], from: 0.5 + i * 0.2, to: then === 'away' ? 5.6 : 3 })),
  ];
  const me = (t: number): XY | null => {
    if (then === 'empty') return null;
    const run = (k: number, pts: XY[]) => way(pts, k);
    if (then === 'away') return run(span(t, open - 0.3, 5.6), [[0.3, -0.25], [-0.3, -0.75], [-0.55, -1.2], [-1.3, -1.9], [-2.3, -2], [-3.4, -2.9], [-4.6, -3.4]]);
    if (then === 'caught') return run(ease(span(t, open - 0.2, 3.5)), [[0.3, -0.25], [0.1, -0.75], [0.5, -1.15]]);
    return [0.3, -0.25];
  };
  const body = (g: G, [x, y]: XY, hot: string, r: number, ring: boolean, t: number) => {
    const px = x * U; const py = y * U;
    const gr = g.createRadialGradient(px, py, 0, px, py, r * 2.4); gr.addColorStop(0, 'rgba(255,255,250,1)'); gr.addColorStop(0.28, rgba(hot, 0.95)); gr.addColorStop(0.6, rgba('#c0392b', 0.35)); gr.addColorStop(1, 'rgba(90,20,60,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(px, py, r * 2.4, r * 2.1, t * 3, 0, 7); g.fill();
    if (ring) { g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.6; const q = r * (3 + 0.5 * pulse(t)); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(px, py, q, i * 1.57 + 0.3 + t, i * 1.57 + 1.25 + t); g.stroke(); } }
  };
  const cues: Cue[] = [cue(0.05, 'rotor'), cue(0.1, 'static'), cue(open - 0.55, 'kick'), cue(open, 'crash'), cue(3.6, 'rotor'), ...(then === 'caught' || then === 'hands' ? [cue(4.4, 'static')] : [])];
  return {
    end, poster: 3.6, cues: order(cues),
    still: (g) => {
      map = buffer(g, size, size, (q) => {
        q.translate(size / 2, size / 2);
        q.fillStyle = '#16142b'; q.fillRect(-size, -size, size * 2, size * 2);
        const r = seeded(s.seed);
        // Gardens, street, neighbours' roofs: everything cools at its own pace.
        for (let i = 0; i < 110; i++) { q.fillStyle = `rgba(${40 + r() * 40},${34 + r() * 30},${80 + r() * 50},.35)`; q.beginPath(); q.arc((r() - 0.5) * size, -U * (1 + r() * 3.4), U * (0.08 + r() * 0.3), 0, 7); q.fill(); }
        q.fillStyle = '#2a2547'; q.fillRect(-size, U * 1.15, size * 2, U * 1.3); q.fillStyle = '#332c56'; q.fillRect(-size, U * 0.95, size * 2, U * 0.2); q.fillRect(-size, U * 2.45, size * 2, U * 0.18);
        q.fillStyle = 'rgba(150,140,200,.35)'; for (let i = -14; i < 14; i++) q.fillRect(i * U * 0.55, U * 1.78, U * 0.28, U * 0.03);
        for (let i = -5; i <= 5; i++) { const x = i * U * 1.6; if (i !== 0) { q.fillStyle = ['#221d3e', '#272147', '#1e1a38'][(i + 9) % 3]!; q.fillRect(x - U * 0.78, -U * 0.95, U * 1.56, U * 1.85); q.fillStyle = 'rgba(120,110,170,.18)'; q.fillRect(x - U * 0.78, -U * 0.05, U * 1.56, U * 0.05); q.fillStyle = `rgba(255,150,90,${0.12 + r() * 0.25})`; q.fillRect(x - U * 0.1 + r() * U * 0.4, -U * 0.5, U * 0.14, U * 0.14); } q.strokeStyle = 'rgba(130,120,190,.4)'; q.lineWidth = 2; q.strokeRect(x - U * 0.78, -U * 3.1, U * 1.56, U * 2.15); }
        for (let i = -5; i < 6; i++) { q.fillStyle = i % 2 ? '#201b3a' : '#262046'; q.fillRect(i * U * 1.6 - U * 0.78, -U * 4.9, U * 1.56, U * 1.6); q.fillStyle = '#2a2547'; q.fillRect(i * U * 1.6 - U * 0.8, -U * 6.4, U * 1.6, U * 1.3); q.fillStyle = `rgba(255,150,90,${0.1 + r() * 0.3})`; q.fillRect(i * U * 1.6 - U * 0.3 + r() * U * 0.5, -U * 4.4, U * 0.13, U * 0.13); }
        // The house, opened up, with warm walls.
        q.fillStyle = '#3c2a55'; q.fillRect(-U * 0.78, -U * 0.95, U * 1.56, U * 1.85); glow(q, 0, -U * 0.1, U * 1.3, '#ff8a4a', 0.35);
        q.strokeStyle = '#8f7bd0'; q.lineWidth = U * 0.045; q.strokeRect(-U * 0.78, -U * 0.95, U * 1.56, U * 1.85); q.beginPath(); q.moveTo(-U * 0.78, U * 0.42); q.lineTo(-U * 0.2, U * 0.42); q.moveTo(U * 0.2, U * 0.42); q.lineTo(U * 0.78, U * 0.42); q.stroke();
        q.fillStyle = '#16142b'; q.fillRect(-U * 0.17, U * 0.85, U * 0.34, U * 0.1); q.fillRect(-U * 0.5, -U * 1, U * 0.3, U * 0.1);
        q.fillStyle = '#ffb36b'; q.fillRect(-U * 0.1, -U * 0.18, U * 0.3, U * 0.16); glow(q, U * 0.05, -U * 0.1, U * 0.5, '#ffd08a', 0.6);
      });
    },
    live: (g, t) => {
      const m = me(t);
      const follow = then === 'away' ? ease(span(t, 2.2, 3.2)) * (1 - ease(span(t, 5.2, 5.9)) * 0.25) : 0;
      const zoom = 0.86 + ease(span(t, 0, 2.2)) * 0.5 + (then !== 'away' ? ease(span(t, 2.4, 4.4)) * 0.45 : 0);
      g.fillStyle = '#0c0b18'; g.fillRect(0, 0, w, h);
      g.save();
      g.translate(w / 2 + Math.sin(t * 1.1) * U * 0.05, h / 2 + Math.cos(t * 0.9) * U * 0.05);
      g.rotate(-0.32 + t * 0.075); g.scale(zoom, zoom);
      g.translate(-(m ? m[0] : 0) * U * follow, -(m ? m[1] : -0.1) * U * (follow || 0.3));
      g.drawImage(map, -size / 2, -size / 2, size, size);
      for (const [x, y] of [[-2.9, 1.95], [3.1, 1.95], [-3.9, 1.45]] as const) { const k = ease(span(t, 0, 0.5)); const vx = (x * (1 + (1 - k) * 0.4)) * U; g.fillStyle = '#4b3a6b'; g.beginPath(); g.roundRect(vx - U * 0.42, y * U - U * 0.17, U * 0.84, U * 0.34, U * 0.06); g.fill(); glow(g, vx + (x < 0 ? 1 : -1) * U * 0.3, y * U, U * 0.5, '#ffb04a', 0.85); }
      const blow = t - open; if (blow > 0 && blow < 1) { g.strokeStyle = `rgba(255,220,160,${0.8 * (1 - blow)})`; g.lineWidth = U * 0.05 * (1 - blow); g.beginPath(); g.arc(0, U * 0.9, U * blow * 0.9, 0, 7); g.stroke(); glow(g, 0, U * 0.85, U * 0.9, '#ffc27a', 0.8 * (1 - blow)); }
      for (const q of teams) {
        const k = q.to > open && q.path.length > 3 && q.path[3]![1] > 0 ? (t < open ? Math.min(0.5, span(t, q.from, open - 0.5) * 0.5) : 0.5 + 0.5 * ease(span(t, open + 0.05, q.to))) : ease(span(t, q.from, q.to));
        const p = way(q.path, k); const gone: XY = then === 'away' && q.path[0]![0] > 0 && t > 3 ? way([[0.9, -1.3], [-0.6, -1.7], [-1.8, -2], [-2.6, -2.3]], span(t, 3, 5.8)) : p;
        const at = gone; const back = way(q.path, k - 0.03);
        if (k < 1 && at === p) { g.strokeStyle = 'rgba(120,190,255,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(back[0] * U, back[1] * U); g.lineTo(p[0] * U, p[1] * U); g.stroke(); }
        body(g, at, '#6ec3ff', U * 0.085, false, t);
      }
      if (m) { if (follow) { g.strokeStyle = 'rgba(255,170,90,.55)'; g.lineWidth = 2; g.setLineDash([5, 6]); g.beginPath(); for (let i = 0; i <= 14; i++) { const q = me(open - 0.3 + ((t - open + 0.3) * i) / 14)!; g.lineTo(q[0] * U, q[1] * U); } g.stroke(); g.setLineDash([]); } body(g, m, '#ffb02e', U * 0.1, t > 1, t); }
      g.restore();
      // Out of reach: the cross hair keeps searching.
      const lost = then === 'away' ? span(t, 5.3, 5.7) : then === 'empty' ? span(t, 3.2, 3.8) : 0;
      const sx = w / 2 + lost * Math.sin(t * 2.3) * w * 0.1; const sy = h / 2 + lost * Math.cos(t * 1.9) * h * 0.08; const q = Math.min(w, h) * 0.055;
      g.strokeStyle = 'rgba(235,240,255,.8)'; g.lineWidth = 1.6; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) { g.beginPath(); g.moveTo(sx + dx * q * 0.5, sy + dy * q * 0.5); g.lineTo(sx + dx * q * 1.6, sy + dy * q * 1.6); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.12)'; for (let y = Math.floor((t * 30) % 4); y < h; y += 4) g.fillRect(0, y, w, 1);
      const bar = (t * 0.35) % 1.2; g.fillStyle = 'rgba(200,210,255,.035)'; g.fillRect(0, bar * h - h * 0.1, w, h * 0.1);
      // The heat scale at the side
      const gh = h * 0.3; const gx = w - Math.max(18, w * 0.035) - 8; const gr = g.createLinearGradient(0, h / 2 - gh / 2, 0, h / 2 + gh / 2); gr.addColorStop(0, '#fffdf0'); gr.addColorStop(0.3, '#ffb02e'); gr.addColorStop(0.6, '#b0355f'); gr.addColorStop(1, '#1b1740'); g.fillStyle = gr; g.fillRect(gx, h / 2 - gh / 2, 7, gh);
      hud(g, w, h, t, s.seed, true);
      vignette(g, w, h, 0.7);
    },
  };
}

/* -------------------------------------------------------------- through the roof */

/** Dark room, moonlight, and then the skylight breaks: they come down on ropes. */
export function skylight(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const H = Math.min(h * 0.5, w * 0.5);
  const base = h * 0.5 + H * 0.78;
  const top = base - H * 1.62;
  const police = s.by === 'police';
  const [a, b] = tone(s);
  const hole = w / 2 - H * 0.22;
  const crack = 1;
  const land = 2.55;
  const light = then === 'ambush' ? 3.35 : 99;
  const end = then === 'loot' ? 6.6 : 6;
  const side = Math.min(w / 2, H * 1.55);
  const left = w / 2 - side; const right = w / 2 + side;
  let dark: HTMLCanvasElement; let lit: HTMLCanvasElement;
  const cues: Cue[] = [...(police ? [cue(0, 'rotor')] : [cue(0.3, 'whoosh')]), cue(crack, 'glass'), cue(crack + 0.15, 'whoosh'), cue(land, 'kick')];
  if (then === 'ambush') cues.push(cue(light, 'switch'), cue(light + 0.5, 'shot'), cue(light + 0.95, 'shot'));
  if (then === 'loot') cues.push(cue(4.1, 'bag'));
  if (then === 'away') cues.push(cue(3.05, 'crash'));
  if (then === 'fight') cues.push(cue(3.5, 'kick'), cue(4.1, 'kick'), cue(4.7, 'glass'));
  const moonlight = police ? '#dfe9ff' : '#9fc0ff';
  const paint = (on: boolean) => (q: G) => {
    vertical(q, 0, 0, w, h, [[0, '#04060c'], [1, '#0b1020']]);
    stars(q, seeded(s.seed), w, top, 50);
    if (!police) moon(q, hole - H * 0.34, Math.max(h * 0.12, top - H * 0.16), H * 0.07);
    vertical(q, left, top, right - left, base - top, on ? [[0, '#2a1c15'], [0.5, '#3c291d'], [1, '#20150f']] : [[0, '#0e131d'], [1, '#1d2535']]);
    // Brick, pipes, shelves, crates, a door on the right.
    q.fillStyle = on ? 'rgba(0,0,0,.14)' : 'rgba(150,175,225,.05)'; for (let y = top + H * 0.06, i = 0; y < base; y += H * 0.07, i++) for (let x = left + (i % 2) * H * 0.07; x < right; x += H * 0.14) q.fillRect(x, y, H * 0.13, H * 0.06);
    q.fillStyle = '#06080c'; q.fillRect(left, top + H * 0.22, right - left, H * 0.03);
    q.fillStyle = on ? '#150e0a' : '#07090e'; q.fillRect(right - H * 0.42, base - H * 0.98, H * 0.36, H * 0.98); q.strokeStyle = on ? '#7a5a40' : '#1c2433'; q.lineWidth = H * 0.02; q.strokeRect(right - H * 0.42, base - H * 0.98, H * 0.36, H * 0.98);
    const r = seeded(s.seed + 5);
    for (let i = 0; i < 5; i++) { const bw = H * (0.16 + r() * 0.12); const bh = H * (0.14 + r() * 0.16); q.fillStyle = on ? ['#5a4634', '#6b5540', '#46505a'][i % 3]! : '#0c1018'; q.fillRect(left + H * (0.04 + (i % 3) * 0.2), base - bh - (i > 2 ? H * 0.28 : 0), bw, bh); }
    if (on) glow(q, w / 2 + H * 0.25, top + H * 0.4, H * 1.3, '#ffc98a', 0.6);
    q.fillStyle = '#020306'; q.fillRect(0, base, w, h); q.fillRect(0, top, left, h); q.fillRect(right, top, w, h);
    q.fillStyle = '#05070c'; q.fillRect(left - H * 0.1, top - H * 0.05, hole - H * 0.24 - left + H * 0.1, H * 0.1); q.fillRect(hole + H * 0.24, top - H * 0.05, right - hole - H * 0.14, H * 0.1);
  };
  return {
    end, poster: then === 'ambush' ? light + 0.55 : 2.15, cues: order(cues),
    still: (g) => { dark = buffer(g, w, h, paint(false)); lit = buffer(g, w, h, paint(true)); },
    live: (g, t) => {
      const on = t >= light;
      const q = slowed(t, crack + 0.08, 1.1, 0.4);
      const broke = t >= crack;
      const focus = ease(span(t, 0.6, 1.4)) * (1 - ease(span(t, 2.2, 3.1)));
      g.save();
      camera(g, w, h, 1.02 + focus * 0.35 + ease(span(t, 3.2, end)) * 0.08, w / 2 - focus * H * 0.1, h / 2 - focus * H * 0.38, Math.sin(t) * 0.006);
      g.drawImage(on ? lit : dark, 0, 0, w, h);
      // Light falls in, with everything that floats in it.
      if (!on) {
        const far = Math.max(H * 0.75, top + H * 0.2);
        beam(g, hole - (police ? Math.sin(t * 0.9) * H * 0.3 : H * 0.15), top - far, Math.PI / 2 - (police ? -Math.sin(t * 0.9) * 0.2 : 0.1) * ((H * 2.35) / (far + H * 1.6)), Math.atan((H * 0.56) / (far + H * 1.6)), far + H * 1.95, moonlight, (broke ? 0.5 : 0.26) * (police ? 1.3 : 1) * (far > H * 0.8 ? 1.5 : 1));
        glow(g, hole + H * 0.1, base, H * 0.6, moonlight, 0.16);
        dust(g, s.seed, 80, t, hole - H * 0.4, top, H * 0.9, H * 1.6, moonlight, 0.85);
      }
      if (police) { glow(g, left, base - H * 0.4, H * 0.9, '#3b6bff', 0.18 + 0.25 * pulse(t)); glow(g, right, base - H * 0.4, H * 0.9, '#3b6bff', 0.18 + 0.25 * pulse(t, 3)); } else if (!on) { glow(g, right, top + H * 0.5, H * 0.9, a, 0.14); glow(g, left, base, H * 0.9, b, 0.12); }

      /* who was inside */
      const tx = w / 2 + H * 0.34;
      const shadowed = (o: Look): Look => (on ? o : { ...o, coat: '#2c3648', legs: '#171d29', skin: '#5b5560', rim: moonlight });
      if (s.by === 'crew') {
        [0.12, 0.42, 0.66].forEach((k, i) => {
          const x = Math.min(right - H * 0.5, tx + H * k);
          if (then === 'ambush') {
            if (!on || i === 0) return;
            const f = light + (i === 1 ? 0.5 : 0.95); const e = person(g, x, base, H * 0.92, -1, aim(STAND, 1, t >= f ? Math.exp(-(t - f) * 9) : 0), LOCALS[i]!, 'plain'); muzzle(g, e, -1, H, t - f, false); smoke(g, e, -1, H, t - f);
          } else if (i < 2) person(g, x, base, H * 0.92, -1, mix(STAND, i ? KNEEL : HANDS, ease(span(t, land - 0.1 + i * 0.15, land + 0.45 + i * 0.15))), shadowed(LOCALS[i]!));
        });
      } else if (then !== 'empty') {
        const door = right - H * 0.24;
        const x0 = tx + H * 0.25;
        if (then === 'away') { const k = span(t, 2.1, 3.15); const x = x0 + (door - x0) * ease(k); if (k < 1) person(g, x, base, H * 0.92, 1, k > 0 ? running(x / (H * 0.28)) : STAND, shadowed(HOME)); else { g.fillStyle = police ? '#8fb0ff' : '#ffd79a'; g.globalAlpha = 0.5; g.fillRect(right - H * 0.4, base - H * 0.96, H * 0.32, H * 0.96); g.globalAlpha = 1; glow(g, door, base - H * 0.5, H * 0.8, police ? '#8fb0ff' : '#ffd79a', 0.5); } } else if (then === 'caught') { const k = ease(span(t, 2.1, 2.7)); person(g, x0 + k * H * 0.2, base, H * 0.92, t > 2.75 ? -1 : 1, k < 1 ? (k > 0 ? running(k * 2) : STAND) : mix(STAND, HANDS, ease(span(t, 2.9, 3.4))), shadowed(HOME)); } else if (then === 'fight') { const z = Math.sin(Math.max(0, t - 3) * 6.2); const guard: Pose = { ...STAND, neck: [0.03, 0.8], head: [0.05, 0.895], footB: [-0.13, 0], elbowF: [0.13, 0.67], handF: [0.2, 0.82], elbowB: [0.08, 0.66], handB: [0.14, 0.77] }; person(g, x0 - H * 0.12 + Math.max(0, z) * H * 0.04, base, H * 0.92, -1, mix(guard, { ...guard, neck: [0.09, 0.79], head: [0.13, 0.88], elbowF: [0.24, 0.75], handF: [0.38, 0.8] }, ease(z)), { ...shadowed(HOME), rim: a }); } else person(g, x0, base, H * 0.92, -1, mix(STAND, police ? KNEEL : HANDS, ease(span(t, land, land + 0.6))), shadowed(HOME));
      }
      // The table, with what they came for.
      const taken = then === 'loot' && t > 4.1;
      const ty = base - H * 0.34;
      g.fillStyle = on ? '#17100c' : '#06080c'; g.fillRect(tx - H * 0.42, ty, H * 0.56, H * 0.03); for (const k of [-0.38, 0.08]) g.fillRect(tx + H * k, ty, H * 0.025, H * 0.34);
      if (!taken) for (let i = 0; i < 4; i++) { g.fillStyle = on ? '#8fb082' : '#38503f'; g.fillRect(tx - H * (0.36 - i * 0.11), ty - H * (0.03 + (i % 2) * 0.03), H * 0.085, H * (0.03 + (i % 2) * 0.03)); }

      /* glass, ropes and the people on them */
      if (!broke) { g.strokeStyle = rgba(moonlight, 0.7); g.lineWidth = 2; g.strokeRect(hole - H * 0.24, top - H * 0.03, H * 0.48, H * 0.05); const shade = ease(span(t, 0.35, 0.9)); g.fillStyle = `rgba(2,3,6,${0.85 * shade})`; g.beginPath(); g.ellipse(hole, top - H * 0.04, H * 0.13 * shade, H * 0.16 * shade, 0, Math.PI, 7); g.fill(); }
      shards(g, s.seed, 90, hole, top + H * 0.04, q - crack, H * 0.9, ['#eaf2ff', '#a9c4ff', '#6f8fd0', '#ffffff'], 1.35);
      for (let i = 2; i >= 0; i--) {
        const from = crack + 0.02 + i * 0.28;
        const x = hole + [0, -0.17, 0.17][i]! * H;
        const k = span(q, from, from + 0.8);
        if (k <= 0) continue;
        const y = top + (base - top) * k ** 1.4;
        const down = k >= 1;
        const since = q - from - 0.8;
        if (since < 1.4) { g.strokeStyle = rgba(moonlight, 0.55); g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, top - H * 0.6); g.lineTo(x + Math.sin(t * 3 + i) * H * 0.01, down ? base - H * 0.3 : y - H * 0.6); g.stroke(); }
        const hang: Pose = { ...STAND, kneeF: [0.13, 0.34], footF: [0.05, 0.14], kneeB: [0.02, 0.26], footB: [-0.07, 0.06], elbowF: [0.1, 0.86], handF: [0.06, 1.02], elbowB: [0.1, 0.62], handB: [0.05, 0.55] };
        const crouch: Pose = { ...STAND, head: [0.11, 0.66], neck: [0.06, 0.57], hip: [-0.06, 0.3], kneeF: [0.14, 0.27], kneeB: [-0.02, 0.1], footB: [-0.17, 0.02], elbowF: [0.15, 0.46], handF: [0.19, 0.36] };
        const armed = s.by !== 'rippers';
        let px = x; let dir = 1; let pose: Pose = down ? mix(crouch, armed ? aim(STAND, 1) : STAND, ease(span(since, 0.1, 0.45))) : hang;
        const goal = [tx - H * 0.55, left + H * 0.5, left + H * 0.92][i]!;
        if (down && since > 0.45) { const m = span(since, 0.45, 1.1); px = x + (goal - x) * ease(m); if (m < 1) pose = armed ? aim(running(px / (H * 0.28), 1), 0.9) : running(px / (H * 0.28)); dir = goal >= x || m >= 1 ? 1 : -1; }
        if (then === 'ambush' && t > light + 0.55) { const m = span(t, light + 0.55, light + 1.9); px = goal - m * m * H * 1.5; dir = -1; pose = running(px / (H * 0.28)); }
        let bag = false;
        if (then === 'loot' && i === 0 && t > 4.1) { const m = span(t, 4.5, 6.3); bag = true; px = goal + (right - H * 0.24 - goal) * ease(m); pose = m > 0 && m < 1 ? running(px / (H * 0.28), 1) : STAND; }
        if (then === 'fight' && i === 0 && since > 1.1) { const z = Math.sin(Math.max(0, t - 3) * 6.2); px = tx - H * 0.24 + Math.max(0, z) * H * 0.04; const guard: Pose = { ...STAND, footB: [-0.13, 0], elbowF: [0.13, 0.67], handF: [0.2, 0.82], elbowB: [0.08, 0.66], handB: [0.14, 0.77] }; pose = mix(guard, { ...guard, neck: [0.09, 0.79], head: [0.13, 0.88], elbowF: [0.24, 0.75], handF: [0.38, 0.8] }, ease(-z)); }
        const gun = armed && down && !bag && !(then === 'ambush' && dir < 0);
        const e = person(g, px, down ? base : y + H * 0.1, H * 0.92, dir, pose, { ...outsider(s), ...(on ? {} : { coat: '#1a2231', legs: '#10151f' }), rim: on ? '#ffc98a' : moonlight }, gun ? 'plain' : 'none');
        if (bag) { g.fillStyle = '#27303d'; sack(g, e[0], e[1] + H * 0.17, H); }
        if (gun && !on && since > 0.3) beam(g, e[0], e[1], dir > 0 ? Math.sin(t * 1.9 + i * 2) * 0.16 : Math.PI - Math.sin(t * 1.9 + i) * 0.16, 0.13, H * 1.5, police ? '#eaf1ff' : '#fff0d6', 0.5);
        if (down && since < 0.5) { const k2 = since / 0.5; g.fillStyle = rgba(moonlight, 0.16 * (1 - k2)); g.beginPath(); g.ellipse(x, base, H * (0.1 + 0.3 * k2), H * 0.035, 0, 0, 7); g.fill(); }
      }
      g.restore();
      vignette(g, w, h, 0.55);
    },
  };
}

/* ------------------------------------------------------------- security cameras */

/** Four screens, and the same few seconds on all of them. */
export function cctv(s: ShotScene, w: number, h: number): Film {
  const then = s.then!;
  const holds = then === 'holds';
  const crew = s.by === 'crew';
  const knocks = holds ? [1, 1.7, 2.4] : [1, 1.6];
  const open = holds ? 99 : 1.7;
  const room = open + 0.95;
  const light = then === 'ambush' ? room + 0.35 : -1;
  const end = then === 'loot' ? 6.8 : 6;
  const wide = w > h * 1.25;
  const pad = Math.max(4, Math.min(w, h) * 0.012);
  const barY = h * 0.075; const ah = h - barY * 2; const aw = wide ? Math.min(w * 0.96, ah * 1.9) : w * 0.97;
  const cw = (aw - pad) / 2; const ch = wide ? (ah - pad) / 2 : Math.min((ah - pad) / 2, cw * 1.35);
  const x0 = (w - aw) / 2; const y0 = (h - ch * 2 - pad) / 2;
  const tint = crew ? '#8dffb8' : '#a8d4ff';
  let plates: HTMLCanvasElement[] = []; let noise: HTMLCanvasElement;
  const cues: Cue[] = [cue(0.05, 'static'), ...knocks.map((k) => cue(k, 'kick'))];
  if (!holds) cues.push(cue(open, 'crash'));
  if (then === 'ambush') cues.push(cue(light, 'switch'), cue(light + 0.5, 'shot'), cue(light + 0.95, 'shot'));
  if (then === 'loot') cues.push(cue(room + 1.1, 'bag'), cue(5.6, 'static'));
  if (then === 'fight') cues.push(cue(room + 0.5, 'kick'), cue(room + 1.1, 'kick'), cue(room + 1.6, 'glass'));
  if (then === 'away') cues.push(cue(room + 0.1, 'glass'));
  const F = Math.min(ch * 0.62, cw * 0.72); // how tall a person is on a screen
  const gy = ch * 0.5 + F * 0.56;
  const gray = (o: Look, k = 1): Look => ({ ...o, coat: k > 0.9 ? '#6a767e' : '#2a3238', legs: k > 0.9 ? '#3d474e' : '#1d2429', skin: '#a9b4b4', hair: '#15191c', rim: tint });
  return {
    end, poster: holds ? 2.45 : then === 'ambush' ? light + 0.55 : room + 0.5, cues: order(cues),
    still: (g) => {
      noise = buffer(g, 120, 90, (q) => { const r = seeded(s.seed); for (let y = 0; y < 90; y++) for (let x = 0; x < 120; x++) { const v = Math.floor(r() * 255); q.fillStyle = `rgb(${v},${v},${v})`; q.fillRect(x, y, 1, 1); } });
      plates = [0, 1, 2, 3].map((i) => buffer(g, cw, ch, (q) => {
        vertical(q, 0, 0, cw, ch, [[0, '#0b1013'], [0.6, '#2b353b'], [0.62, '#171d21'], [1, '#0a0e10']]);
        q.fillStyle = '#12181c'; q.fillRect(0, gy - F * 0.03, cw, ch);
        q.strokeStyle = 'rgba(200,225,220,.06)'; for (let k = -6; k < 12; k++) { q.beginPath(); q.moveTo(cw * (k / 6), gy); q.lineTo(cw * (k / 6) * 1.7 - cw * 0.35, ch); q.stroke(); }
        if (i === 0) { q.fillStyle = '#1b2328'; q.fillRect(cw * 0.52, 0, cw * 0.48, gy); q.fillStyle = '#0d1215'; q.fillRect(cw * 0.66, gy - F * 1.06, F * 0.46, F * 1.06); q.fillStyle = '#3a464c'; q.fillRect(cw * 0.66 + F * 0.03, gy - F * 1.02, F * 0.4, F * 1.02); skyline(q, seeded(s.seed), cw * 0.52, gy, { min: F * 0.3, max: F * 0.9, unit: F * 0.24, color: '#10161a', lit: 0.2, windows: ['#a9bdb9'] }); glow(q, cw * 0.76, gy - F * 1.25, F * 0.9, '#dff5e8', 0.4); }
        if (i === 1) { q.fillStyle = '#1f282d'; q.beginPath(); q.moveTo(0, 0); q.lineTo(cw * 0.34, ch * 0.24); q.lineTo(cw * 0.34, gy * 0.92); q.lineTo(0, ch); q.moveTo(cw, 0); q.lineTo(cw * 0.66, ch * 0.24); q.lineTo(cw * 0.66, gy * 0.92); q.lineTo(cw, ch); q.fill(); q.fillStyle = '#323e44'; q.fillRect(cw * 0.34, ch * 0.24, cw * 0.32, gy * 0.92 - ch * 0.24); q.fillStyle = '#0c1114'; q.fillRect(cw * 0.42, ch * 0.36, cw * 0.16, gy * 0.92 - ch * 0.36); glow(q, cw / 2, ch * 0.12, F * 0.9, '#dff5e8', 0.35); }
        if (i === 2) { q.fillStyle = '#39454b'; q.fillRect(cw * 0.06, gy - F * 0.95, F * 0.5, F * 0.03); q.fillRect(cw * 0.06, gy - F * 0.66, F * 0.5, F * 0.03); const r = seeded(s.seed + 2); for (const y of [0.95, 0.66]) for (let k = 0; k < 4; k++) { const bh = F * (0.07 + r() * 0.1); q.fillStyle = '#5a6a6e'; q.fillRect(cw * 0.06 + F * (0.02 + k * 0.12), gy - F * y - bh, F * 0.09, bh); } glow(q, cw * 0.55, gy - F * 1.2, F * 1.2, '#dff5e8', 0.35); }
        if (i === 3) { q.fillStyle = '#1a2226'; q.fillRect(0, 0, cw * 0.3, gy); q.fillStyle = '#242e33'; q.fillRect(cw * 0.3, gy - F * 0.62, cw, F * 0.62); q.strokeStyle = 'rgba(0,0,0,.3)'; for (let k = 0; k < 14; k++) { q.beginPath(); q.moveTo(cw * (0.32 + k * 0.05), gy - F * 0.62); q.lineTo(cw * (0.32 + k * 0.05), gy); q.stroke(); } q.fillStyle = '#0c1114'; q.fillRect(cw * 0.08, gy - F, F * 0.36, F); glow(q, cw * 0.2, gy - F * 1.1, F * 0.8, '#dff5e8', 0.35); }
      }));
    },
    live: (g, t) => {
      g.fillStyle = '#020304'; g.fillRect(0, 0, w, h);
      const who = gray(outsider(s), 0.5); const me = gray(HOME); const pace = (x: number) => x / (F * 0.3);
      // Which screen matters right now.
      const active = t < open + 0.1 ? 0 : t < room - 0.05 ? 1 : (then === 'loot' && t > 4.6) || (then === 'away' && t > room + 0.2) ? 3 : then === 'ambush' && t > light + 1 ? 1 : 2;
      const dead = (i: number) => (then === 'loot' ? t > 5.6 + i * 0.12 : false);
      const draw: ((g: G) => void)[] = [
        (q) => { // front door
          const dx = cw * 0.66; const shut = knocks.reduce((a, k) => a + (t >= k ? Math.exp(-(t - k) * 15) : 0), 0);
          if (t > open) { q.fillStyle = '#05080a'; q.fillRect(dx + F * 0.03, gy - F * 1.02, F * 0.4, F * 1.02); } else if (shut > 0.02) { q.fillStyle = '#4a585f'; q.fillRect(dx + F * 0.03 + shut * F * 0.03, gy - F * 1.02, F * 0.4, F * 1.02); }
          for (let i = 2; i >= 0; i--) {
            const arrive = ease(span(t, 0.05 + i * 0.12, 0.85 + i * 0.12)); const stop = dx - F * (0.12 + i * 0.26); let x = -F * 0.4 + (stop + F * 0.4) * arrive; let dir = 1; let p: Pose = arrive < 1 ? running(pace(x)) : STAND;
            if (i === 0) for (const k of knocks) { const a = t - k; if (a > -0.3 && a < 0.3) p = mix(STAND, KICK, ease(a < 0 ? 1 + a / 0.3 : 1 - a / 0.3)); }
            const go = span(t, open + 0.1 + i * 0.16, open + 0.5 + i * 0.16); if (go >= 1 && !(then === 'ambush' && t > light + 1.3)) continue; if (go > 0 && go < 1) { x = stop + go * F * (0.4 + i * 0.26); p = running(pace(x)); }
            if (holds && t > 3.1) { const b = span(t, 3.1 + i * 0.14, 4.7); x = stop - b * cw; dir = -1; p = running(pace(x)); }
            if (then === 'ambush' && t > light + 1.3) { const b = span(t, light + 1.3 + (2 - i) * 0.14, light + 2.2); if (b <= 0) continue; x = dx - b * cw * 1.1; dir = -1; p = running(pace(x)); }
            person(q, x, gy, F, dir, p, who);
          }
        },
        (q) => { // the corridor, seen from the far end
          const back = then === 'ambush' && t > light + 0.9;
          for (let i = 2; i >= 0; i--) {
            const k = back ? 1 - span(t, light + 0.9 + i * 0.1, light + 1.6 + i * 0.1) : span(t, open + 0.12 + i * 0.2, room + i * 0.2);
            if (k <= 0 || (!back && k >= 1)) continue;
            const z = 0.34 + k * 0.95; front(q, cw / 2 + [0, -0.07, 0.07][i]! * cw * (1 + k), gy * 0.9 + k * (ch - gy * 0.9) * 0.9, F * z, { rim: tint, head: back ? 'back' : facing(s), arms: s.by === 'rippers' || back ? 'down' : 'gun', walk: t * 4 + i * 0.7, coat: '#171d21', skin: '#a9b4b4' });
          }
        },
        (q) => { // the room
          const table = cw * 0.58; const on = then !== 'ambush' || t > light;
          const spots = crew ? [table + F * 0.3, Math.min(cw - F * 0.15, table + F * 0.58)] : [table + F * 0.32];
          if (!on) { q.fillStyle = 'rgba(0,4,4,.82)'; q.fillRect(0, 0, cw, ch); }
          const react = room + 0.1;
          if (on) spots.forEach((x, i) => {
            let p: Pose = STAND; let px = x; let dir = -1; let gun: 'none' | 'plain' = 'none'; let y = gy;
            if (then === 'ambush') { const f = light + (i ? 0.95 : 0.5); gun = 'plain'; p = aim(STAND, 1, t >= f ? Math.exp(-(t - f) * 9) : 0); } else if (then === 'away') { const k = span(t, room - 0.75, room + 0.15); px = x + k * (cw - x + F * 0.3); dir = 1; p = k > 0 ? running(pace(px)) : STAND; if (k >= 1) return; } else if (then === 'fight') { const z = Math.sin(Math.max(0, t - react) * 6.2); p = { ...STAND, footB: [-0.13, 0], elbowF: [0.13 + Math.max(0, z) * 0.1, 0.69], handF: [0.2 + Math.max(0, z) * 0.17, 0.82], elbowB: [0.08, 0.66], handB: [0.14, 0.77] }; px -= F * 0.16; } else if (!holds) p = mix(STAND, i ? KNEEL : HANDS, ease(span(t, react + i * 0.12, react + 0.5 + i * 0.12)));
            const e = person(q, px, y, F * 0.96, dir, p, crew ? gray(LOCALS[i]!) : me, gun); if (gun === 'plain') { const f = light + (i ? 0.95 : 0.5); muzzle(q, e, -1, F, t - f, false); smoke(q, e, -1, F, t - f); }
          });
          for (let i = crew ? 2 : 1; i >= 0; i--) {
            const k = span(t, room + i * 0.22, room + 0.55 + i * 0.22); if (k <= 0) continue;
            const stop = then === 'fight' && i === 0 ? table + F * 0.0 : table - F * (0.3 + i * 0.3); let x = -F * 0.3 + (stop + F * 0.3) * k; let dir = 1; const armed = crew; let p: Pose = k < 1 ? running(pace(x), armed ? 1 : 0) : armed ? aim(STAND, 1) : STAND; if (armed && k < 1) p = aim(p, 0.85);
            if (then === 'fight' && i === 0 && k >= 1) { const z = Math.max(0, -Math.sin((t - react) * 6.2)); p = { ...STAND, footB: [-0.13, 0], elbowF: [0.13 + z * 0.1, 0.69], handF: [0.2 + z * 0.17, 0.82] }; }
            if (then === 'ambush' && t > light + 0.55) { const b = span(t, light + 0.55, light + 1.15); x = stop - b * (stop + F * 0.4); dir = -1; p = running(pace(x)); if (b >= 1) continue; }
            let bag = false; if (then === 'loot' && t > room + 1.1) { const b = span(t, room + 1.4 + i * 0.15, 4.7 + i * 0.1); bag = i === 0; if (b > 0) { x = stop + b * (cw - stop + F * 0.3); p = running(pace(x), bag ? 1 : 0); } if (b >= 1) continue; }
            const e = person(q, x, gy + F * 0.02, F, dir, p, who, armed && !bag && dir > 0 ? 'plain' : 'none'); if (bag) { q.fillStyle = '#55646b'; sack(q, e[0], e[1] + F * 0.17, F); }
          }
          q.fillStyle = '#0c1114'; q.fillRect(table - F * 0.2, gy - F * 0.36, F * 0.46, F * 0.03); for (const k of [-0.17, 0.2]) q.fillRect(table + F * k, gy - F * 0.36, F * 0.025, F * 0.36);
          if (!(then === 'loot' && t > room + 1.1)) for (let i = 0; i < 4; i++) { q.fillStyle = '#b9cbb9'; q.fillRect(table - F * (0.16 - i * 0.09), gy - F * (0.39 + (i % 2) * 0.03), F * 0.07, F * (0.03 + (i % 2) * 0.03)); }
        },
        (q) => { // the alley behind the house
          if (then === 'away') { const k = span(t, room + 0.25, room + 1.5); if (k > 0 && k < 1) { const x = cw * 0.18 + k * cw; const over = Math.sin(clamp((k - 0.35) * 2.4) * Math.PI) * F * 0.5; person(q, x, gy - over, F, 1, running(pace(x)), me); } }
          if (then === 'loot') for (let i = 2; i >= 0; i--) { const k = span(t, 4.65 + i * 0.16, 5.7 + i * 0.16); if (k <= 0 || k >= 1) continue; const x = cw * 0.16 + k * cw; const e = person(q, x, gy, F, 1, running(pace(x), i ? 0 : 1), who); if (!i) { q.fillStyle = '#55646b'; sack(q, e[0], e[1] + F * 0.17, F); } }
          if (t < 2.4) { const k = span(t, 0.4, 2.3); q.fillStyle = '#c9d8d2'; const x = cw * (0.95 - k * 0.5); q.beginPath(); q.ellipse(x, gy - F * 0.045, F * 0.07, F * 0.032, 0, 0, 7); q.arc(x - F * 0.075, gy - F * 0.075, F * 0.028, 0, 7); q.fill(); q.fillRect(x + F * 0.05, gy - F * 0.13, F * 0.012, F * 0.09); }
        },
      ];
      for (let i = 0; i < 4; i++) {
        const x = x0 + (i % 2) * (cw + pad); const y = y0 + Math.floor(i / 2) * (ch + pad);
        g.save(); g.beginPath(); g.rect(x, y, cw, ch); g.clip(); g.translate(x, y);
        const off = dead(i); const glitch = (t > 0.02 && t < 0.3 + i * 0.1) || off;
        if (!off) {
          g.save(); const z = i === active ? 1.1 : 1.04; g.translate(cw / 2, ch / 2); g.scale(z, z); g.rotate([-0.02, 0, 0.025, -0.015][i]!); g.translate(-cw / 2, -ch / 2);
          g.drawImage(plates[i]!, 0, 0, cw, ch); draw[i]!(g); g.restore();
          g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = tint; g.fillRect(0, 0, cw, ch); g.globalCompositeOperation = 'color-dodge'; g.fillStyle = i === active ? 'rgb(112,112,112)' : 'rgb(70,70,70)'; g.fillRect(0, 0, cw, ch); g.restore();
        }
        g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = glitch ? 0.3 : 0.055; g.imageSmoothingEnabled = false; const n = (Math.floor(t * 18) * 17 + i * 31) % 40; g.drawImage(noise, -n, -n * 0.7, cw + 50, ch + 40); g.restore();
        g.fillStyle = 'rgba(0,0,0,.16)'; for (let k = Math.floor((t * 20) % 3); k < ch; k += 3) g.fillRect(0, k, cw, 1);
        const gr = g.createRadialGradient(cw / 2, ch / 2, Math.min(cw, ch) * 0.3, cw / 2, ch / 2, Math.hypot(cw, ch) / 2); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = gr; g.fillRect(0, 0, cw, ch);
        const fs = Math.max(11, Math.min(15, cw * 0.035)); g.font = `600 ${fs}px ui-monospace, Menlo, Consolas, monospace`; g.textBaseline = 'top'; g.fillStyle = rgba(tint, 0.9); g.fillText(`CAM ${i + 1}`, fs * 0.8, fs * 0.8); const ss = String(Math.floor(t) + 12).padStart(2, '0'); g.textAlign = 'right'; g.fillText(`03:${String(s.seed % 60).padStart(2, '0')}:${ss}`, cw - fs * 0.8, fs * 0.8); g.textAlign = 'left';
        g.restore();
        if (i === active && !off) { g.strokeStyle = rgba(tint, 0.85); g.lineWidth = 2; g.strokeRect(x + 1, y + 1, cw - 2, ch - 2); }
      }
      vignette(g, w, h, 0.25);
    },
  };
}

/* ------------------------------------------------------------------- the front door */

/** Half past four: a scooter, a small thing on the step, and then the street is full of glass. */
export function blast(s: ShotScene, w: number, h: number): Film {
  const dud = s.then === 'dud';
  const H = Math.min(h * 0.44, w * 0.5);
  const ground = h * 0.5 + H * 0.72;
  const bang = 3;
  const end = dud ? 5.2 : 7;
  let street: HTMLCanvasElement;
  const hw = H * 1.05; const hx = w / 2;
  const door = hx - hw * 0.24;
  const cues: Cue[] = [cue(0.1, 'scooter'), cue(dud ? 2.1 : 2, 'scooter'), ...(dud ? [cue(1.7, 'door')] : [cue(bang - 0.35, 'whoosh'), cue(bang, 'boom'), cue(bang + 0.15, 'glass'), cue(bang + 1.5, 'alarm')])];
  const facade = (q: G, x: number, r: () => number, mine: boolean) => {
    const hh = H * (mine ? 1.5 : 1.38 + r() * 0.3);
    const brick = mine ? '#3a2521' : ['#2f2421', '#2a2528', '#33291f'][Math.floor(r() * 3)]!;
    const y = ground - hh;
    vertical(q, x - hw / 2, y, hw, hh, [[0, '#15121a'], [1, brick]]);
    // A Dutch gable: steps, a bell or a plain edge.
    q.fillStyle = '#15121a';
    const kind = Math.floor(r() * 3);
    if (kind === 0) for (let i = 0; i < 4; i++) q.fillRect(x - hw * (0.5 - i * 0.12), y - H * 0.09 * (i + 1), hw * (1 - i * 0.24), H * 0.1);
    else { q.beginPath(); q.moveTo(x - hw / 2, y + 1); if (kind === 1) { q.quadraticCurveTo(x - hw * 0.3, y - H * 0.05, x - hw * 0.2, y - H * 0.34); q.lineTo(x + hw * 0.2, y - H * 0.34); q.quadraticCurveTo(x + hw * 0.3, y - H * 0.05, x + hw / 2, y + 1); } else { q.lineTo(x, y - H * 0.42); q.lineTo(x + hw / 2, y + 1); } q.fill(); }
    q.fillStyle = 'rgba(0,0,0,.16)'; for (let k = y; k < ground; k += H * 0.035) q.fillRect(x - hw / 2, k, hw, 1);
    for (const wy of [0.95, 1.32]) for (const wx of [-0.24, 0.24]) { q.fillStyle = '#cfc6b4'; q.fillRect(x + hw * wx - H * 0.135, ground - H * wy - H * 0.015, H * 0.27, H * 0.29); q.fillStyle = !mine && r() < 0.16 ? '#e0a860' : '#0c111b'; q.fillRect(x + hw * wx - H * 0.115, ground - H * wy, H * 0.23, H * 0.26); q.fillStyle = '#cfc6b4'; q.fillRect(x + hw * wx - H * 0.006, ground - H * wy, H * 0.012, H * 0.26); }
    q.fillStyle = '#cfc6b4'; q.fillRect(x + hw * 0.24 - H * 0.2, ground - H * 0.62, H * 0.4, H * 0.4); q.fillStyle = '#0d121c'; q.fillRect(x + hw * 0.24 - H * 0.18, ground - H * 0.6, H * 0.36, H * 0.36);
    q.fillStyle = '#cfc6b4'; q.fillRect(x - hw * 0.24 - H * 0.15, ground - H * 0.7, H * 0.3, H * 0.7); q.fillStyle = mine ? '#22402f' : '#2a2f3e'; q.fillRect(x - hw * 0.24 - H * 0.125, ground - H * 0.66, H * 0.25, H * 0.66); q.fillStyle = '#b9a46a'; q.fillRect(x - hw * 0.24 - H * 0.05, ground - H * 0.36, H * 0.1, H * 0.018);
  };
  return {
    end, poster: dud ? 2.4 : bang + 0.75, cues: order(cues),
    still: (g) => { street = buffer(g, w, h, (q) => { vertical(q, 0, 0, w, ground, [[0, '#050712'], [1, '#1a2036']]); stars(q, seeded(s.seed), w, h * 0.4, 60); const r = seeded(s.seed + 1); for (let i = -4; i <= 4; i++) if (i) facade(q, hx + i * hw, r, false); facade(q, hx, r, true); glow(q, hx + hw * 0.98, ground - H * 0.9, H * 1.1, '#ffb765', 0.45); wet(q, w, h, ground, 0.55, '#07090e'); q.fillStyle = '#0a0c12'; q.fillRect(hx + hw * 0.98, ground - H * 0.92, H * 0.022, H * 0.96); q.fillRect(hx + hw * 0.98 - H * 0.05, ground - H * 0.95, H * 0.12, H * 0.05); }); },
    live: (g, t) => {
      const since = t - bang;
      const boom = !dud && since >= 0;
      const q = boom ? slowed(since, 0.12, 1.5, 0.3) : 0;
      const kick = boom ? Math.exp(-since * 3.2) : 0;
      const near = ease(span(t, 1.3, 2.9)) * (1 - ease(span(t, bang + 0.05, bang + 0.6)));
      g.save();
      camera(g, w, h, 1.03 + near * 0.5, w / 2 - near * hw * 0.2, h / 2 + near * H * 0.3, Math.sin(since * 30) * kick * 0.014);
      g.drawImage(street, 0, 0, w, h);
      const sx0 = door + H * 0.34;
      // A hole where the door was
      if (boom) {
        g.fillStyle = '#040303'; g.beginPath(); const r = seeded(s.seed + 8); for (let i = 0; i < 18; i++) { const a = (i / 18) * 6.283; g.lineTo(door + Math.cos(a) * H * (0.2 + r() * 0.09), ground - H * 0.34 + Math.sin(a) * H * (0.36 + r() * 0.1)); } g.fill();
        glow(g, door, ground - H * 0.3, H * 0.6, '#ff8a3d', 0.5 * (0.6 + 0.4 * Math.sin(t * 5)) * clamp(1.4 - since * 0.25));
        g.fillStyle = '#040507'; g.fillRect(hx + hw * 0.24 - H * 0.18, ground - H * 0.6, H * 0.36, H * 0.36);
      } else {
        const fuse = span(t, 1.7, bang);
        if (t > 1.7) { g.fillStyle = '#11141a'; g.fillRect(door - H * 0.03, ground - H * 0.055, H * 0.07, H * 0.055); glow(g, door + H * 0.02, ground - H * 0.07, H * (0.05 + 0.1 * fuse), dud ? '#8fb4d9' : '#ffb765', 0.5 + 0.4 * Math.sin(t * 6)); if (dud) smoke(g, [door, ground - H * 0.06], 1, H, (t - 1.9) * 0.7); }
      }
      // Rider and scooter: in, down, gone.
      const out = span(t, dud ? 2.15 : 2.05, dud ? 3.3 : 2.9);
      const rx = out > 0 ? sx0 + out ** 2 * (w * 0.5 + H * 1.5) : sx0 + (1 - ease(span(t, 0, 1))) * (w * 0.5 + H);
      const walking = t > 1.05 && t < 2.1;
      if (rx < w / 2 + w && !(boom && since > 0.3)) {
        const d = out > 0 ? 1 : -1;
        g.fillStyle = '#07090d'; for (const k of [-0.17, 0.17]) { g.beginPath(); g.arc(rx + k * H, ground + H * 0.03, H * 0.06, 0, 7); g.fill(); }
        g.beginPath(); g.moveTo(rx - d * H * 0.22, ground - H * 0.05); g.quadraticCurveTo(rx - d * H * 0.2, ground - H * 0.24, rx - d * H * 0.02, ground - H * 0.22); g.lineTo(rx + d * H * 0.05, ground - H * 0.05); g.lineTo(rx + d * H * 0.13, ground - H * 0.3); g.lineTo(rx + d * H * 0.18, ground - H * 0.3); g.lineTo(rx + d * H * 0.17, ground + H * 0.02); g.fill(); g.strokeStyle = 'rgba(255,190,120,.4)'; g.lineWidth = 1.3; g.stroke();
        beam(g, rx + d * H * 0.18, ground - H * 0.24, d > 0 ? 0.06 : Math.PI - 0.06, 0.16, H * 1.1, '#fff0d0', 0.5); glow(g, rx - d * H * 0.22, ground - H * 0.14, H * 0.14, '#ff3b30', 0.9);
        const sit: Pose = { ...STAND, head: [0.09, 0.9], neck: [0.05, 0.8], hip: [-0.04, 0.48], kneeF: [0.16, 0.46], footF: [0.13, 0.22], kneeB: [0.14, 0.45], footB: [0.1, 0.22], elbowF: [0.16, 0.66], handF: [0.25, 0.6], elbowB: [0.15, 0.65], handB: [0.24, 0.59] };
        const rider: Look = { ...HOOD, head: 'helmet', coat: '#12151c', badge: false, rim: '#ffb765' };
        if (!walking) person(g, rx - d * H * 0.05, ground + H * 0.1, H * 0.74, d, sit, rider);
        else { const k = span(t, 1.05, 1.5); const b = span(t, 1.8, 2.1); const px = sx0 - (k - b) * (sx0 - door - H * 0.12); const low = ease(span(t, 1.45, 1.62)) * (1 - ease(span(t, 1.7, 1.85))); const bow: Pose = { ...STAND, neck: [0.16, 0.66], head: [0.24, 0.72], hip: [-0.06, 0.46], elbowF: [0.2, 0.42], handF: [0.2, 0.2], elbowB: [0.18, 0.42], handB: [0.18, 0.2] }; person(g, px, ground + H * 0.01, H * 0.74, b > 0 ? 1 : -1, mix(k < 1 || b > 0 ? running(px / (H * 0.2)) : STAND, bow, low), rider); }
      }
      if (dud) { // you, in the doorway, in your socks
        const k = ease(span(t, 1.7, 2)); if (k > 0) { g.fillStyle = '#ffcf8e'; g.globalAlpha = k; g.fillRect(door - H * 0.125, ground - H * 0.66, H * 0.25, H * 0.66); g.globalAlpha = 1; glow(g, door, ground - H * 0.35, H * 0.8, '#ffcf8e', 0.5 * k); front(g, door, ground, H * 0.6, { rim: '#ffcf8e', head: 'bare', arms: 'down', coat: '#20242d' }); }
      }
      if (boom) {
        // One swell of light that takes its time: no flicker.
        const swell = ease(since * 9) * Math.exp(-since * 1.7);
        glow(g, door, ground - H * 0.32, H * (0.5 + q * 2.2), '#ffd79a', 0.95 * swell); glow(g, door, ground - H * 0.32, H * (0.3 + q * 1.2), '#ff7a2f', 0.9 * swell);
        g.strokeStyle = `rgba(255,232,200,${0.5 * Math.exp(-q * 3)})`; g.lineWidth = H * 0.03; g.beginPath(); g.ellipse(door, ground - H * 0.3, H * q * 2.4, H * q * 1.9, 0, 0, 7); g.stroke();
        // A ball of fire that unfolds and turns to smoke.
        const f0 = seeded(s.seed + 11);
        g.save(); g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 34; i++) { const a = f0() * 6.283; const k = clamp(q * (1.5 + f0())); const far = (0.1 + f0() * 0.75) * H * k ** 0.6; const px = door + Math.cos(a) * far; const py = ground - H * 0.34 + Math.sin(a) * far * 0.85 - k * H * 0.18; const sz = H * (0.1 + 0.3 * k * (0.4 + f0())); const life = Math.exp(-q * 2.1) * ease(since * 12); const gr = g.createRadialGradient(px, py, 0, px, py, sz); gr.addColorStop(0, `rgba(255,${190 - Math.round(k * 90)},${110 - Math.round(k * 80)},${0.5 * life})`); gr.addColorStop(0.5, `rgba(225,${95 - Math.round(k * 40)},30,${0.26 * life})`); gr.addColorStop(1, 'rgba(120,30,10,0)'); g.fillStyle = gr; g.fillRect(px - sz, py - sz, sz * 2, sz * 2); }
        g.restore();
        // The door comes towards us and lands across the street.
        const f = clamp(q / 0.95); const z = 1 + f * 1.9; g.save(); g.translate(door + f * H * 0.55, ground - H * 0.33 - Math.sin(f * Math.PI) * H * 0.55 + f * H * 0.5); g.rotate(f * 2.7); g.scale(z, z * (1 - f * 0.55)); g.fillStyle = '#22402f'; g.fillRect(-H * 0.125, -H * 0.33, H * 0.25, H * 0.66); g.strokeStyle = rgba('#ffd79a', 0.8 * (1 - f) + 0.15); g.lineWidth = 2 / z; g.strokeRect(-H * 0.125, -H * 0.33, H * 0.25, H * 0.66); g.restore();
        shards(g, s.seed, 110, door, ground - H * 0.34, q, H * 1.2, ['#ffd79a', '#7d5a40', '#cfe0f5', '#3d281b', '#ffffff'], 1.5);
        shards(g, s.seed + 3, 60, hx + hw * 0.24, ground - H * 0.42, q - 0.06, H, ['#cfe0f5', '#8fb4d9', '#ffffff'], 1.4);
        // Smoke rolls out and up.
        const r = seeded(s.seed + 4); for (let i = 0; i < 26; i++) { const k = clamp(since / 3.6 - r() * 0.2); const px = door + (r() - 0.35) * H * 1.5 * k + H * 0.15 * k; const py = ground - H * 0.3 - k * H * (0.3 + r() * 1.7); const sz = H * (0.12 + k * (0.3 + r() * 0.4)); const gr = g.createRadialGradient(px, py, 0, px, py, sz); const warm = 1 - clamp(since * 0.7); gr.addColorStop(0, `rgba(${70 + warm * 130},${66 + warm * 60},${70 + warm * 10},${0.6 * clamp(since * 2 - 0.2) * (1 - k * 0.45)})`); gr.addColorStop(1, 'rgba(40,40,48,0)'); g.fillStyle = gr; g.fillRect(px - sz, py - sz, sz * 2, sz * 2); }
        // Windows wake up one by one; a car blinks.
        for (let i = 0; i < 9; i++) { const at = 1.5 + i * 0.28; if (since < at) continue; const col = (i % 4) - 2 + (i % 4 >= 2 ? 1 : 0); const x = hx + col * hw + (i % 2 ? 0.24 : -0.24) * hw; const y = ground - H * (i % 3 ? 0.95 : 1.32); g.fillStyle = `rgba(255,205,135,${0.85 * ease((since - at) * 4)})`; g.fillRect(x - H * 0.115, y, H * 0.23, H * 0.26); glow(g, x, y + H * 0.13, H * 0.35, '#ffcf8e', 0.35 * ease((since - at) * 4)); }
        if (since > 1.3) { const k = pulse(since * 0.9); for (const d of [0.1, 0.85]) glow(g, hx - hw * (0.7 + d), ground - H * 0.02, H * 0.35, '#ff9a2e', 0.7 * k); }
      }
      g.restore();
      vignette(g, w, h, 0.6);
    },
  };
}
