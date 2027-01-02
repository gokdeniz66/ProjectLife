import { clamp, ease, type P } from './figures';
import { glow, rgba, seeded, type G } from './kit';

/** What makes a few drawings feel filmed: a camera that moves, cuts, slow motion, light in the air, and people who face you. */

/** One take in a film: when it starts, when it is cut, and what it shows. `u` runs from 0 to 1, `t` in seconds since the cut. */
export interface Take { from: number; to: number; draw: (g: G, u: number, t: number) => void }

/** Plays the take that belongs to this moment. A cut dips to black for a few frames, never to white. */
export function cutTo(g: G, w: number, h: number, takes: Take[], t: number) {
  const k = takes.find((x) => t < x.to) ?? takes.at(-1)!;
  g.save();
  k.draw(g, clamp((t - k.from) / (k.to - k.from)), t - k.from);
  g.restore();
  const near = Math.min(t - k.from, k === takes.at(-1) ? 9 : k.to - t);
  if (near < 0.07 && t > 0.1) { g.fillStyle = `rgba(0,0,0,${1 - near / 0.07})`; g.fillRect(0, 0, w, h); }
}

/** Moves the camera around a point of interest. */
export function camera(g: G, w: number, h: number, zoom: number, x = w / 2, y = h / 2, roll = 0) {
  g.translate(w / 2, h / 2);
  g.rotate(roll);
  g.scale(zoom, zoom);
  g.translate(-x, -y);
}

/** Time that runs normally, slows right down around one moment, and picks up again. */
export function slowed(t: number, at: number, length: number, rate = 0.18) {
  if (t < at) return t;
  if (t < at + length) return at + (t - at) * rate;
  return at + length * rate + (t - at - length);
}

export function vignette(g: G, w: number, h: number, a = 0.6, color = '#000000') {
  const r = Math.hypot(w, h) / 2;
  const gr = g.createRadialGradient(w / 2, h / 2, r * 0.35, w / 2, h / 2, r);
  gr.addColorStop(0, rgba(color, 0));
  gr.addColorStop(1, rgba(color, a));
  g.fillStyle = gr;
  g.fillRect(0, 0, w, h);
}

/** A cone of light hanging in the air. */
export function beam(g: G, x: number, y: number, ang: number, spread: number, len: number, color: string, a: number) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.translate(x, y);
  g.rotate(ang);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, len);
  gr.addColorStop(0, rgba(color, a));
  gr.addColorStop(0.5, rgba(color, a * 0.35));
  gr.addColorStop(1, rgba(color, 0));
  g.fillStyle = gr;
  for (const k of [1, 0.55]) {
    g.beginPath();
    g.moveTo(0, 0);
    g.arc(0, 0, len, -spread * k, spread * k);
    g.fill();
  }
  g.restore();
}

/** Specks that only show where there is light. */
export function dust(g: G, seed: number, n: number, t: number, x: number, y: number, w: number, h: number, color: string, a: number) {
  const r = seeded(seed);
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const px = x + ((r() + t * (0.01 + r() * 0.03)) % 1) * w;
    const py = y + ((r() - t * (0.006 + r() * 0.02) + 9) % 1) * h;
    const s = 0.5 + r() * 1.6;
    g.fillStyle = rgba(color, a * (0.3 + 0.7 * r()) * (0.6 + 0.4 * Math.sin(t * 2 + i)));
    g.fillRect(px, py, s, s);
  }
  g.restore();
}

/** Soft banks of mist. */
export function mist(g: G, seed: number, t: number, w: number, y: number, size: number, color: string, a: number) {
  const r = seeded(seed);
  for (let i = 0; i < 7; i++) {
    const x = ((r() + t * 0.02 * (i % 2 ? 1 : -1) + 2) % 1.2 - 0.1) * w;
    const s = size * (0.7 + r() * 0.7);
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, rgba(color, a));
    gr.addColorStop(1, rgba(color, 0));
    g.fillStyle = gr;
    g.save();
    g.translate(0, y * 0.62);
    g.scale(1, 0.38);
    g.fillRect(x - s, y - s, s * 2, s * 2);
    g.restore();
  }
}

/** Splinters or glass flying from one point, towards and past the camera. */
export function shards(g: G, seed: number, n: number, x: number, y: number, age: number, size: number, colors: string[], life = 1.2) {
  if (age < 0 || age > life) return;
  const r = seeded(seed);
  for (let i = 0; i < n; i++) {
    const a = r() * 6.3;
    const v = (0.25 + r() ** 2 * 1.9) * size;
    const near = 0.5 + r() * 1.6;
    const px = x + Math.cos(a) * v * age * near;
    const py = y + Math.sin(a) * v * age * near * 0.8 + size * 0.5 * age * age;
    const s = size * (0.008 + r() * 0.03) * (1 + age * near);
    g.save();
    g.translate(px, py);
    g.rotate(a + age * (r() - 0.5) * 14);
    g.globalAlpha = clamp((life - age) * 2.5);
    g.fillStyle = colors[i % colors.length]!;
    g.beginPath();
    g.moveTo(-s, -s * 0.2); g.lineTo(s * 0.7, -s * 0.35); g.lineTo(s, s * 0.2); g.lineTo(-s * 0.6, s * 0.3);
    g.fill();
    g.restore();
  }
}

export interface Front { coat?: string; skin?: string; rim: string; rim2?: string; head: 'mask' | 'helmet' | 'hood' | 'bare' | 'back'; arms: 'down' | 'gun' | 'up' | 'ram' | 'bag'; /** 0 upright, 1 down on the knees. */ kneel?: number; /** With their back to us: where they point, -1 left, 1 right. */ to?: number; /** Steps taken; leave out to stand still. */ walk?: number; wide?: number }
/** Somebody facing the camera, or standing with their back to it. Mostly silhouette, edged by the light behind. */
export function front(g: G, x: number, base: number, H: number, o: Front) {
  const coat = o.coat ?? '#0b0d12';
  const q = (o.walk ?? 0) * Math.PI;
  const moving = o.walk !== undefined;
  const sway = moving ? Math.sin(q) * H * 0.012 : 0;
  const lift = moving ? Math.abs(Math.cos(q)) * H * 0.012 : 0;
  const k = o.wide ?? 1;
  const low = (o.kneel ?? 0) * 0.235;
  const at = (a: number, b: number): P => [x + sway + a * H * k, base - lift - (b - low) * H];
  const edge = (path: Path2D) => {
    g.save();
    g.translate(-H * 0.007, -H * 0.003); g.fillStyle = rgba(o.rim, 0.85); g.fill(path);
    g.translate(H * 0.014, 0); g.fillStyle = rgba(o.rim2 ?? o.rim, 0.85); g.fill(path);
    g.restore();
    g.fillStyle = coat;
    g.fill(path);
  };
  const limb = (a: P, b: P, c: P, w0: number, w1: number) => {
    for (const [dx, col] of [[-H * 0.006, rgba(o.rim, 0.8)], [H * 0.006, rgba(o.rim2 ?? o.rim, 0.8)], [0, coat]] as const) {
      g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
      g.lineWidth = H * w0; g.beginPath(); g.moveTo(a[0] + dx, a[1]); g.lineTo(b[0] + dx, b[1]); g.stroke();
      g.lineWidth = H * w1; g.beginPath(); g.moveTo(b[0] + dx, b[1]); g.lineTo(c[0] + dx, c[1]); g.stroke();
    }
  };
  // The leg that comes forward is lower on the screen and a little longer.
  if (low > 0.1) for (const d of [-1, 1]) { limb(at(d * 0.055, 0.5), [x + d * H * 0.085 * k, base - H * 0.05], [x + d * H * 0.088 * k, base - H * 0.045], 0.1, 0.09); }
  else for (const d of [-1, 1]) {
    const f = moving ? Math.sin(q + (d > 0 ? 0 : Math.PI)) : 0;
    const foot: P = [x + sway * 0.4 + d * H * 0.062 * k, base + f * H * 0.03 - Math.max(0, moving ? Math.cos(q + (d > 0 ? 0 : Math.PI)) : 0) * H * 0.03];
    limb(at(d * 0.055, 0.5), [x + sway + d * H * 0.066 * k, base - H * (0.265 - f * 0.012)], foot, 0.092, 0.07);
    g.fillStyle = '#050608'; g.beginPath(); g.ellipse(foot[0], foot[1] + H * 0.006, H * 0.04, H * 0.022, 0, 0, 7); g.fill();
  }
  const sh = 0.79;
  const swing = moving ? Math.sin(q) * 0.03 : 0;
  if (o.arms === 'down' || o.arms === 'bag') for (const d of [-1, 1]) limb(at(d * 0.125, sh - 0.02), at(d * 0.165, 0.62), at(d * 0.158, 0.47 + d * swing), 0.066, 0.055);
  if (o.arms === 'up') for (const d of [-1, 1]) limb(at(d * 0.125, sh - 0.01), at(d * 0.2, 0.9), at(d * 0.15, 1.06), 0.062, 0.05);
  const torso = new Path2D();
  const p = (a: number, b: number) => at(a, b);
  torso.moveTo(...p(-0.045, 0.845));
  torso.quadraticCurveTo(...p(-0.14, 0.835), ...p(-0.152, 0.76));
  torso.lineTo(...p(-0.112, 0.58));
  torso.lineTo(...p(-0.118, 0.455));
  torso.lineTo(...p(0.118, 0.455));
  torso.lineTo(...p(0.112, 0.58));
  torso.lineTo(...p(0.152, 0.76));
  torso.quadraticCurveTo(...p(0.14, 0.835), ...p(0.045, 0.845));
  edge(torso);
  if (o.head === 'helmet') { g.fillStyle = 'rgba(190,205,225,.5)'; g.fillRect(x + sway - H * 0.06 * k, base - lift - H * (0.735 - low), H * 0.12 * k, H * 0.018); g.fillStyle = '#05070b'; for (const d of [-1, 0, 1]) g.fillRect(x + sway + d * H * 0.055 - H * 0.02, base - lift - H * (0.62 - low), H * 0.04, H * 0.07); }

  const r = H * 0.064;
  const [hx, hy] = at(0, 0.918);
  const head = new Path2D();
  const big = o.head === 'helmet' ? 1.22 : o.head === 'hood' ? 1.24 : 1;
  head.ellipse(hx, hy - (big - 1) * r * 0.4, r * 0.86 * big, r * 1.12 * big, 0, 0, 7);
  head.rect(hx - r * 0.45, hy + r * 0.7, r * 0.9, r * 0.7);
  edge(head);
  if (o.head === 'mask') { g.fillStyle = o.skin ?? '#8a6650'; g.beginPath(); g.roundRect(hx - r * 0.58, hy - r * 0.3, r * 1.16, r * 0.34, r * 0.16); g.fill(); }
  if (o.head === 'bare') { g.fillStyle = o.skin ?? '#7d5d49'; g.beginPath(); g.ellipse(hx, hy + r * 0.12, r * 0.72, r * 0.94, 0, 0, 7); g.fill(); g.fillStyle = '#14100e'; g.beginPath(); g.ellipse(hx, hy - r * 0.62, r * 0.84, r * 0.52, 0, 0, 7); g.fill(); }
  if (o.head === 'hood') { g.fillStyle = '#020305'; g.beginPath(); g.ellipse(hx, hy + r * 0.05, r * 0.72, r * 0.95, 0, 0, 7); g.fill(); }
  if (o.head === 'mask' || o.head === 'bare') { g.fillStyle = '#0a0705'; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(hx + d * r * 0.3, hy - r * 0.12, r * 0.11, r * 0.08, 0, 0, 7); g.fill(); } }
  if (o.head === 'helmet') { const gr = g.createLinearGradient(hx - r, 0, hx + r, 0); gr.addColorStop(0, 'rgba(120,150,190,.5)'); gr.addColorStop(0.45, 'rgba(20,28,40,.9)'); gr.addColorStop(1, 'rgba(120,150,190,.35)'); g.fillStyle = gr; g.beginPath(); g.roundRect(hx - r * 0.82, hy - r * 0.55, r * 1.64, r * 0.82, r * 0.3); g.fill(); }

  if (o.arms === 'gun' && o.head === 'back') {
    // Seen from behind: one arm reaches out past the shoulder towards the light.
    const d = o.to ?? 1;
    limb(at(d * 0.12, sh - 0.02), at(d * 0.25, 0.75), at(d * 0.37, 0.765), 0.066, 0.05);
    const [gx, gy] = at(d * 0.39, 0.785);
    g.save(); g.translate(gx, gy); g.scale(d, 1); g.fillStyle = '#05060a'; g.beginPath(); g.roundRect(-H * 0.02, -H * 0.014, H * 0.1, H * 0.026, H * 0.004); g.roundRect(-H * 0.015, 0, H * 0.026, H * 0.045, H * 0.004); g.fill(); g.fillStyle = rgba(o.rim2 ?? o.rim, 0.9); g.fillRect(-H * 0.02, -H * 0.016, H * 0.1, H * 0.005); g.restore();
  } else if (o.arms === 'gun') {
    // Both arms stretched towards us, so mostly hands and a barrel.
    for (const d of [-1, 1]) limb(at(d * 0.13, sh - 0.015), at(d * 0.115, 0.735), at(d * 0.022, 0.775), 0.07, 0.066);
    const [gx, gy] = at(0, 0.79);
    g.fillStyle = o.skin && o.head !== 'helmet' ? shadeSkin(o.skin) : '#0c0f15'; g.beginPath(); g.ellipse(gx, gy + H * 0.02, H * 0.042, H * 0.036, 0, 0, 7); g.fill();
    g.fillStyle = '#14171d'; g.beginPath(); g.roundRect(gx - H * 0.021, gy - H * 0.042, H * 0.042, H * 0.062, H * 0.006); g.fill();
    g.strokeStyle = 'rgba(205,215,230,.75)'; g.lineWidth = Math.max(1, H * 0.004); g.stroke();
    g.fillStyle = '#000'; g.beginPath(); g.arc(gx, gy - H * 0.022, H * 0.0105, 0, 7); g.fill();
  }
  if (o.arms === 'ram') {
    for (const d of [-1, 1]) limb(at(d * 0.125, sh - 0.03), at(d * 0.15, 0.62), at(d * 0.05, 0.56), 0.062, 0.05);
    const [gx, gy] = at(0, 0.56); g.fillStyle = '#14171d'; g.beginPath(); g.arc(gx, gy, H * 0.055, 0, 7); g.fill(); g.strokeStyle = rgba(o.rim, 0.7); g.lineWidth = H * 0.007; g.stroke();
  }
  if (o.arms === 'bag') { const [gx, gy] = at(0.165, 0.42); g.fillStyle = '#1d2530'; g.beginPath(); g.roundRect(gx - H * 0.09, gy - H * 0.01, H * 0.2, H * 0.12, H * 0.03); g.fill(); g.strokeStyle = rgba(o.rim2 ?? o.rim, 0.6); g.lineWidth = H * 0.006; g.stroke(); }
}

const shadeSkin = (c: string) => rgba(c, 0.55);

/** A van seen from the front with its lights on. `blue` makes it a police van. */
export function van(g: G, x: number, base: number, H: number, on: number, blue: number) {
  g.fillStyle = blue >= 0 ? '#111a29' : '#0b0d11';
  g.beginPath(); g.roundRect(x - H * 0.46, base - H * 0.98, H * 0.92, H * 0.9, H * 0.08); g.fill();
  g.strokeStyle = 'rgba(140,165,200,.25)'; g.lineWidth = 1.4; g.stroke();
  g.fillStyle = '#1d2735'; g.beginPath(); g.roundRect(x - H * 0.38, base - H * 0.88, H * 0.76, H * 0.34, H * 0.05); g.fill();
  g.fillStyle = '#030406'; for (const d of [-1, 1]) g.fillRect(x + d * H * 0.34 - H * 0.08, base - H * 0.12, H * 0.16, H * 0.13);
  if (blue >= 0) {
    // Dutch police stripes, kept abstract.
    g.save(); g.beginPath(); g.rect(x - H * 0.44, base - H * 0.5, H * 0.88, H * 0.09); g.clip();
    for (let i = -6; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(217,96,70,.55)' : 'rgba(80,120,200,.6)'; g.beginPath(); g.moveTo(x + i * H * 0.1, base - H * 0.41); g.lineTo(x + (i + 1) * H * 0.1, base - H * 0.41); g.lineTo(x + (i + 1.6) * H * 0.1, base - H * 0.5); g.lineTo(x + (i + 0.6) * H * 0.1, base - H * 0.5); g.fill(); }
    g.restore();
    g.fillStyle = '#16213a'; g.fillRect(x - H * 0.34, base - H * 1.04, H * 0.68, H * 0.06);
    for (const d of [-1, 1]) glow(g, x + d * H * 0.24, base - H * 1.01, H * 0.9, '#3b6bff', 0.25 + 0.5 * (d > 0 ? blue : 1 - blue));
  }
  if (on > 0) for (const d of [-1, 1]) { const hx = x + d * H * 0.32; glow(g, hx, base - H * 0.3, H * 0.95, '#ffe9c4', 0.75 * on); g.fillStyle = `rgba(255,250,235,${on})`; g.beginPath(); g.ellipse(hx, base - H * 0.3, H * 0.06, H * 0.045, 0, 0, 7); g.fill(); }
}

/** Blue light that swells and fades about once a second; never a strobe. */
export const pulse = (t: number, shift = 0) => ease(0.5 + 0.5 * Math.sin(t * 5.2 + shift));
