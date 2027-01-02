import type { Target } from '../game/shots';
import { glow, rgba, type G } from './kit';

/** People from the side, built from joints, and what comes out of a barrel. No blood, no wounds. */

export type P = [number, number];
export interface Pose { head: P; neck: P; hip: P; kneeF: P; footF: P; kneeB: P; footB: P; elbowF: P; handF: P; elbowB: P; handB: P }
export const STAND: Pose = { head: [0.018, 0.918], neck: [0, 0.82], hip: [0, 0.5], kneeF: [0.035, 0.26], footF: [0.03, 0], kneeB: [-0.025, 0.26], footB: [-0.06, 0], elbowF: [0.012, 0.64], handF: [0.06, 0.49], elbowB: [-0.03, 0.64], handB: [0, 0.48] };
export const JOLT: Pose = { ...STAND, head: [-0.05, 0.9], neck: [-0.055, 0.8], hip: [0.01, 0.485], elbowF: [0.05, 0.69], handF: [0.16, 0.68], elbowB: [0.02, 0.66], handB: [0.12, 0.6] };
export const BUCKLE: Pose = { head: [-0.2, 0.69], neck: [-0.18, 0.59], hip: [-0.11, 0.3], kneeF: [0.08, 0.25], footF: [0.03, 0], kneeB: [0.05, 0.16], footB: [-0.09, 0.01], elbowF: [-0.07, 0.49], handF: [0.03, 0.42], elbowB: [-0.25, 0.44], handB: [-0.28, 0.3] };
export const LIE: Pose = { head: [-0.72, 0.065], neck: [-0.62, 0.07], hip: [-0.3, 0.06], kneeF: [-0.1, 0.13], footF: [0.06, 0.02], kneeB: [-0.08, 0.05], footB: [0.12, 0.02], elbowF: [-0.52, 0.05], handF: [-0.38, 0.025], elbowB: [-0.66, 0.03], handB: [-0.56, 0.02] };
export const CROUCH: Pose = { head: [0.11, 0.6], neck: [0.05, 0.52], hip: [-0.07, 0.25], kneeF: [0.13, 0.25], footF: [0.1, 0], kneeB: [-0.01, 0.06], footB: [-0.19, 0.03], elbowF: [0.14, 0.42], handF: [0.16, 0.52], elbowB: [0.06, 0.36], handB: [0.12, 0.3] };
export const DUCK: Pose = { head: [0.2, 0.3], neck: [0.12, 0.27], hip: [-0.1, 0.2], kneeF: [0.1, 0.12], footF: [0.02, 0], kneeB: [-0.01, 0.05], footB: [-0.2, 0.02], elbowF: [0.25, 0.2], handF: [0.22, 0.36], elbowB: [0.16, 0.14], handB: [0.14, 0.34] };

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number) => { const x = clamp(v); return x * x * (3 - 2 * x); };
/** How far `t` is between two moments. */
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export function mix(a: Pose, b: Pose, k: number): Pose {
  const out = {} as Pose;
  for (const j of Object.keys(a) as (keyof Pose)[]) out[j] = [a[j][0] + (b[j][0] - a[j][0]) * k, a[j][1] + (b[j][1] - a[j][1]) * k];
  return out;
}
/** Straightens the front arm towards `up` (0 hangs, 1 points ahead). */
export function aim(p: Pose, up: number, kick = 0): Pose {
  const a = -1.35 + up * 1.35 + kick * 0.3;
  const sx = p.neck[0];
  const sy = p.neck[1] - 0.045;
  const l = 0.36 - kick * 0.03;
  const el: P = [sx + Math.cos(a - 0.12 * (1 - kick)) * 0.18, sy + Math.sin(a - 0.12) * 0.18];
  const hand: P = [sx + Math.cos(a) * l, sy + Math.sin(a) * l];
  // The other hand comes up to steady it.
  const k = ease(up * 1.6 - 0.6);
  return { ...p, elbowF: el, handF: hand, elbowB: [p.elbowB[0] + (sx + 0.13 - p.elbowB[0]) * k, p.elbowB[1] + (sy - 0.13 - p.elbowB[1]) * k], handB: [p.handB[0] + (hand[0] - 0.02 - p.handB[0]) * k, p.handB[1] + (hand[1] - 0.02 - p.handB[1]) * k] };
}

export interface Look { coat: string; legs: string; skin: string; head: 'bare' | 'cap' | 'shades' | 'mask' | 'hood' | 'police' | 'helmet' | 'hat' | 'long'; hair: string; stout?: number; long?: boolean; glasses?: boolean; badge?: boolean; rim: string }
export const YOU: Look = { coat: '#15181f', legs: '#0c0e13', skin: '#7d5d49', head: 'shades', hair: '#14100e', rim: '#d86252', long: true };
export const TARGETS: Record<Target, Look> = {
  snitch: { coat: '#39424c', legs: '#20262f', skin: '#a98067', head: 'hood', hair: '#2b211b', rim: '#ffd79a' },
  debtor: { coat: '#54483d', legs: '#2b2a2c', skin: '#b08a70', head: 'bare', hair: '#3a2b20', rim: '#ffd79a' },
  rival: { coat: '#2a1f22', legs: '#17171b', skin: '#8d684f', head: 'bare', hair: '#120e0c', stout: 1.18, rim: '#ffd79a' },
  cop: { coat: '#1c2c48', legs: '#141d30', skin: '#b08a70', head: 'police', hair: '#4a3a2c', badge: true, rim: '#ffd79a' },
  witness: { coat: '#6a6456', legs: '#33302d', skin: '#b08a70', head: 'bare', hair: '#77706a', glasses: true, rim: '#ffd79a' },
  don: { coat: '#2c2a2e', legs: '#1c1b1f', skin: '#a98067', head: 'hat', hair: '#8c8781', stout: 1.35, long: true, rim: '#ffd79a' },
  known: { coat: '#4c5a50', legs: '#262b2b', skin: '#a98067', head: 'bare', hair: '#33261d', rim: '#ffd79a' },
};

/** One person from the side. `dir` 1 looks right, -1 looks left. Returns where the gun ends. */
export function person(g: G, x: number, base: number, H: number, dir: number, pose: Pose, o: Look, gun: 'none' | 'plain' | 'quiet' = 'none'): P {
  const p: Pose = { ...pose, head: [pose.neck[0] + (pose.head[0] - pose.neck[0]) * 0.84, pose.neck[1] + (pose.head[1] - pose.neck[1]) * 0.84] };
  const at = ([a, b]: P): P => [x + a * H * dir, base - b * H];
  const wide = o.stout ?? 1;
  const limb = (pts: P[], w0: number, w1: number, c: string) => {
    g.strokeStyle = c;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let i = 1; i < pts.length; i++) {
      g.lineWidth = H * (i === 1 ? w0 : w1);
      g.beginPath();
      g.moveTo(...at(pts[i - 1]!));
      g.lineTo(...at(pts[i]!));
      g.stroke();
    }
  };
  const shoe = (f: P, c: string) => { const [fx, fy] = at(f); g.fillStyle = c; g.beginPath(); g.ellipse(fx + dir * H * 0.022, fy - H * 0.012, H * 0.05, H * 0.018, 0, 0, 7); g.fill(); };
  limb([p.neck, p.elbowB, p.handB].map(([a, b], i): P => [a, i ? b : b - 0.045]), 0.052, 0.042, shade(o.coat, 0.7));
  limb([p.hip, p.kneeB, [p.footB[0], p.footB[1] + 0.028]], 0.078 * wide ** 0.5, 0.055, shade(o.legs, 0.75));
  shoe(p.footB, '#08090b');
  limb([p.hip, p.kneeF, [p.footF[0], p.footF[1] + 0.028]], 0.08 * wide ** 0.5, 0.056, o.legs);
  shoe(p.footF, '#0a0b0e');

  // Torso: a tapered shape along the spine.
  const [nx, ny] = at(p.neck);
  const [hx, hy] = at(p.hip);
  const ang = Math.atan2(hy - ny, hx - nx);
  const L = Math.hypot(hx - nx, hy - ny);
  g.save();
  g.translate(nx, ny);
  g.rotate(ang - Math.PI / 2);
  const t = H * 0.072;
  const belly = H * 0.07 * wide;
  const down = L + H * (o.long ? 0.13 : 0.035);
  const body = new Path2D();
  body.moveTo(-H * 0.03, -H * 0.012);
  body.quadraticCurveTo(-dir * t * 1.15, H * 0.012, -dir * t, H * 0.1);
  body.lineTo(-dir * H * 0.068, down);
  body.lineTo(dir * H * (o.long ? 0.085 : 0.066) * wide ** 0.4, down);
  body.quadraticCurveTo(dir * belly * 1.12, L * 0.62, dir * t * 1.02, H * 0.1);
  body.quadraticCurveTo(dir * t * 0.9, H * 0.01, H * 0.03, -H * 0.012);
  body.closePath();
  g.save();
  g.translate(dir * H * 0.006, -H * 0.003);
  g.fillStyle = rgba(o.rim, 0.7);
  g.fill(body);
  g.restore();
  g.fillStyle = o.coat;
  g.fill(body);
  g.fillStyle = 'rgba(0,0,0,.22)';
  g.save();
  g.clip(body);
  g.fillRect(dir > 0 ? -H * 0.2 : 0, -H * 0.1, H * 0.2, L * 2);
  if (o.badge) { g.fillStyle = '#d9c27a'; g.fillRect(dir * H * 0.03 - H * 0.008, H * 0.085, H * 0.018, H * 0.02); g.fillStyle = 'rgba(214,224,236,.8)'; g.fillRect(-H * 0.2, H * 0.17, H * 0.4, H * 0.012); }
  g.restore();
  g.restore();

  // Head, turned with the neck.
  const [cx, cy] = at(p.head);
  const r = H * 0.063;
  const tilt = Math.atan2(p.head[0] - p.neck[0], p.head[1] - p.neck[1]) * dir - 0.18 * dir;
  limb([[p.neck[0], p.neck[1] - 0.01], [p.head[0] * 0.8 + p.neck[0] * 0.2, p.head[1] * 0.8 + p.neck[1] * 0.2]], 0.05, 0.05, o.head === 'mask' || o.head === 'hood' ? o.coat : o.skin);
  g.save();
  g.translate(cx, cy);
  g.rotate(tilt);
  g.scale(dir, 1);
  const face = new Path2D();
  face.moveTo(r * 0.5, -r * 0.95);
  face.quadraticCurveTo(r * 0.92, -r * 0.7, r * 0.86, -r * 0.2);
  face.lineTo(r * 1.1, r * 0.17);
  face.lineTo(r * 0.87, r * 0.27);
  face.lineTo(r * 0.9, r * 0.52);
  face.quadraticCurveTo(r * 0.86, r * 1.02, r * 0.42, r * 1.02);
  face.quadraticCurveTo(-r * 0.15, r * 0.95, -r * 0.35, r * 0.55);
  face.quadraticCurveTo(-r * 1.05, r * 0.3, -r * 0.95, -r * 0.3);
  face.quadraticCurveTo(-r * 0.85, -r * 1.1, r * 0.05, -r * 1.1);
  face.quadraticCurveTo(r * 0.35, -r * 1.1, r * 0.5, -r * 0.95);
  g.save();
  g.translate(r * 0.09, -r * 0.04);
  g.fillStyle = rgba(o.rim, 0.75);
  g.fill(face);
  g.restore();
  g.fillStyle = o.head === 'mask' ? '#1b1f26' : o.skin;
  g.fill(face);
  const cover = (c: string, d: () => void) => { g.fillStyle = c; g.beginPath(); d(); g.fill(); };
  if (o.head === 'mask') cover(o.skin, () => g.roundRect(r * 0.2, -r * 0.3, r * 0.68, r * 0.34, r * 0.14));
  else if (o.head === 'hood') {
    cover(shade(o.coat, 0.85), () => { g.moveTo(r * 0.62, -r * 1.05); g.quadraticCurveTo(r * 0.2, -r * 0.2, r * 0.3, r * 1.1); g.lineTo(-r * 0.7, r * 1.35); g.quadraticCurveTo(-r * 1.5, r * 0.2, -r * 1.12, -r * 0.6); g.quadraticCurveTo(-r * 0.6, -r * 1.5, r * 0.62, -r * 1.05); });
  } else {
    // Hair, with an ear under it.
    cover(o.hair, () => { g.moveTo(r * 0.72, -r * 0.74); g.quadraticCurveTo(r * 0.2, -r * 0.62, r * 0.12, -r * 0.2); g.lineTo(-r * 0.12, -r * 0.1); g.lineTo(-r * 0.3, r * 0.45); g.quadraticCurveTo(-r * 1.12, r * 0.35, -r * 1.02, -r * 0.35); g.quadraticCurveTo(-r * 0.9, -r * 1.24, r * 0.1, -r * 1.2); g.quadraticCurveTo(r * 0.55, -r * 1.16, r * 0.72, -r * 0.74); });
    if (o.head === 'long') cover(o.hair, () => { g.moveTo(-r * 0.1, -r * 0.3); g.quadraticCurveTo(-r * 0.1, r * 1.2, -r * 0.4, r * 2.1); g.quadraticCurveTo(-r * 1.3, r * 2, -r * 1.05, -r * 0.3); });
    cover(shade(o.skin, 0.85), () => g.ellipse(-r * 0.12, r * 0.05, r * 0.13, r * 0.22, 0, 0, 7));
  }
  if (o.head === 'shades' || o.head === 'cap') {
    cover('#1b1f27', () => { g.moveTo(-r * 1.02, -r * 0.35); g.quadraticCurveTo(-r * 0.98, -r * 1.36, r * 0.1, -r * 1.34); g.quadraticCurveTo(r * 0.82, -r * 1.28, r * 0.86, -r * 0.5); });
    cover('#0b0d11', () => { g.moveTo(r * 0.5, -r * 0.62); g.quadraticCurveTo(r * 1.2, -r * 0.66, r * 1.62, -r * 0.36); g.quadraticCurveTo(r * 1.2, -r * 0.46, r * 0.6, -r * 0.42); });
  }
  if (o.head === 'shades') {
    g.fillStyle = '#050608';
    g.fillRect(-r * 0.12, -r * 0.27, r * 0.8, r * 0.09);
    cover('#07080b', () => g.roundRect(r * 0.48, -r * 0.33, r * 0.46, r * 0.42, r * 0.12));
    cover(rgba(o.rim, 0.55), () => g.rect(r * 0.76, -r * 0.26, r * 0.07, r * 0.2));
  } else if (o.head === 'police') {
    cover('#131d31', () => { g.moveTo(-r * 1.1, -r * 0.55); g.lineTo(-r * 1.2, -r * 1.25); g.quadraticCurveTo(r * 0.1, -r * 1.75, r * 1.12, -r * 1.1); g.lineTo(r * 0.9, -r * 0.55); });
    cover('#06080d', () => { g.moveTo(r * 0.5, -r * 0.62); g.lineTo(r * 1.35, -r * 0.34); g.lineTo(r * 0.7, -r * 0.44); });
    cover('#d9c27a', () => g.arc(r * 0.72, -r * 0.92, r * 0.13, 0, 7));
  } else if (o.head === 'helmet') {
    cover('#0c1018', () => { g.moveTo(-r * 1.15, r * 0.3); g.quadraticCurveTo(-r * 1.35, -r * 1.5, r * 0.1, -r * 1.48); g.quadraticCurveTo(r * 1.1, -r * 1.4, r * 1.08, -r * 0.4); g.lineTo(r * 0.5, -r * 0.42); g.lineTo(r * 0.1, r * 0.35); });
    cover('rgba(150,180,215,.35)', () => g.roundRect(r * 0.35, -r * 0.45, r * 0.85, r * 0.75, r * 0.2));
  } else if (o.head === 'hat') {
    cover('#1a191d', () => { g.moveTo(-r * 0.95, -r * 0.55); g.quadraticCurveTo(-r * 1, -r * 1.55, -r * 0.1, -r * 1.5); g.quadraticCurveTo(r * 0.75, -r * 1.6, r * 0.85, -r * 0.55); });
    cover('#1a191d', () => g.ellipse(0, -r * 0.55, r * 1.55, r * 0.15, 0.05, 0, 7));
    cover('#5a2a2a', () => g.rect(-r * 0.95, -r * 0.82, r * 1.8, r * 0.18));
  }
  if (o.head !== 'shades') {
    cover('#17100c', () => g.ellipse(r * 0.62, -r * 0.12, r * 0.07, r * 0.09, 0, 0, 7));
    if (o.glasses) { g.strokeStyle = '#15120f'; g.lineWidth = r * 0.07; g.beginPath(); g.ellipse(r * 0.66, -r * 0.1, r * 0.22, r * 0.2, 0, 0, 7); g.moveTo(r * 0.44, -r * 0.14); g.lineTo(-r * 0.1, -r * 0.12); g.stroke(); }
  }
  g.restore();

  limb([p.neck, p.elbowF, p.handF].map(([a, b], i): P => [a, i ? b : b - 0.05]), 0.056, 0.044, shade(o.coat, 1.25));
  const [gx, gy] = at(p.handF);
  g.fillStyle = gun === 'none' ? o.skin : '#0e1014';
  g.beginPath();
  g.arc(gx, gy, H * 0.022, 0, 7);
  g.fill();
  if (gun === 'none') return [gx, gy];
  const a = Math.atan2(p.handF[1] - p.neck[1] + 0.05, p.handF[0] - p.neck[0]);
  g.save();
  g.translate(gx, gy);
  g.scale(dir, 1);
  g.rotate(-a);
  const u = H * 0.01;
  for (const [dx, dy, c] of [[u * 0.35, -u * 0.35, rgba(o.rim, 0.8)], [0, 0, '#090a0d']] as const) {
    g.fillStyle = c;
    g.beginPath();
    g.roundRect(-u * 1.6 + dx, -u * 3.6 + dy, u * 10, u * 2.5, u * 0.5);
    if (gun === 'quiet') g.roundRect(u * 8.4 + dx, -u * 3.4 + dy, u * 7.5, u * 2.1, u * 0.8);
    g.moveTo(-u * 1.2 + dx, -u * 1.5 + dy);
    g.lineTo(u * 1.7 + dx, -u * 1.5 + dy);
    g.lineTo(u * 0.9 + dx, u * 3 + dy);
    g.lineTo(-u * 2 + dx, u * 3 + dy);
    g.fill();
  }
  g.restore();
  const reach = u * (gun === 'quiet' ? 16 : 8.6);
  return [gx + dir * (Math.cos(a) * reach + Math.sin(a) * u * 2.4), gy - Math.sin(a) * reach - Math.cos(a) * u * 2.4];
}

export function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, '0');
  return `#${c(n >> 16)}${c((n >> 8) & 255)}${c(n & 255)}`;
}

/** Fire from a barrel. It lights a small area, never the whole screen at once. */
export function muzzle(g: G, [x, y]: P, dir: number, H: number, age: number, quiet: boolean) {
  if (age < 0 || age > 0.13) return;
  const k = 1 - age / 0.13;
  const s = H * (quiet ? 0.07 : 0.17) * (0.6 + 0.4 * k);
  glow(g, x, y, H * (quiet ? 0.28 : 0.75), '#ffb765', (quiet ? 0.4 : 0.75) * k);
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.translate(x, y);
  g.scale(dir, 1);
  g.fillStyle = `rgba(255,214,140,${0.9 * k})`;
  g.beginPath();
  g.moveTo(0, -s * 0.13);
  g.lineTo(s * 0.45, -s * 0.34); g.lineTo(s * 0.5, -s * 0.12); g.lineTo(s * 1.15, 0); g.lineTo(s * 0.5, s * 0.12); g.lineTo(s * 0.45, s * 0.32);
  g.lineTo(0, s * 0.13);
  g.fill();
  g.fillStyle = `rgba(255,250,235,${k})`;
  g.beginPath();
  g.ellipse(s * 0.25, 0, s * 0.3, s * 0.1, 0, 0, 7);
  g.fill();
  g.restore();
}
export function smoke(g: G, [x, y]: P, dir: number, H: number, age: number) {
  if (age < 0.03 || age > 2.2) return;
  for (let i = 0; i < 6; i++) {
    const k = age / 2.2;
    const px = x + dir * H * (0.02 + i * 0.022 + k * (0.05 + i * 0.016)) + Math.sin(age * 2 + i) * H * 0.008;
    const py = y - H * (k * (0.09 + i * 0.02));
    const r = H * (0.018 + k * 0.06 + i * 0.003);
    const gr = g.createRadialGradient(px, py, 0, px, py, r);
    gr.addColorStop(0, `rgba(205,205,210,${0.2 * (1 - k)})`);
    gr.addColorStop(1, 'rgba(205,205,210,0)');
    g.fillStyle = gr;
    g.fillRect(px - r, py - r, r * 2, r * 2);
  }
}
export function tracer(g: G, a: P, b: P, age: number) {
  if (age < 0 || age > 0.09) return;
  const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]);
  gr.addColorStop(0, 'rgba(255,225,170,0)');
  gr.addColorStop(1, `rgba(255,235,200,${0.75 * (1 - age / 0.09)})`);
  g.strokeStyle = gr;
  g.lineWidth = 1.6;
  g.beginPath();
  g.moveTo(...a);
  g.lineTo(...b);
  g.stroke();
}

export const HANDS: Pose = { ...STAND, elbowF: [0.11, 0.83], handF: [0.1, 1.0], elbowB: [0.05, 0.82], handB: [0.03, 1.0] };
export const KNEEL: Pose = { head: [0.02, 0.66], neck: [0, 0.57], hip: [-0.02, 0.27], kneeF: [0.05, 0.03], footF: [-0.18, 0.02], kneeB: [0, 0.03], footB: [-0.22, 0.02], elbowF: [0.1, 0.66], handF: [-0.02, 0.68], elbowB: [0.05, 0.64], handB: [-0.05, 0.67] };
export const KICK: Pose = { ...STAND, neck: [-0.1, 0.8], head: [-0.09, 0.9], hip: [-0.03, 0.5], kneeF: [0.15, 0.53], footF: [0.34, 0.42], elbowF: [-0.02, 0.63], handF: [0.1, 0.6], elbowB: [-0.18, 0.63], handB: [-0.14, 0.5] };

/** One stride after another. `k` counts steps. */
export function running(k: number, hold = 0): Pose {
  const leg = (q: number): [P, P] => { const a = Math.sin(q); const up = Math.max(0, Math.cos(q)); return [[a * 0.16 + 0.03, 0.27 + up * 0.05], [a * 0.24 - 0.05 - up * 0.07, Math.max(0, up * 0.15)]]; };
  const q = k * Math.PI;
  const [kneeF, footF] = leg(q);
  const [kneeB, footB] = leg(q + Math.PI);
  const sw = Math.sin(q) * (1 - hold);
  return { head: [0.13, 0.875], neck: [0.085, 0.785], hip: [0, 0.48], kneeF, footF, kneeB, footB, elbowF: [0.06 - sw * 0.12, 0.61], handF: [0.16 - sw * 0.16, 0.56], elbowB: [0.06 + sw * 0.12, 0.61], handB: [0.16 + sw * 0.16, 0.56] };
}

/** A sports bag standing on (x, y). */
export function sack(g: G, x: number, y: number, H: number) {
  g.beginPath();
  g.roundRect(x - H * 0.13, y - H * 0.125, H * 0.26, H * 0.125, H * 0.04);
  g.fill();
  g.strokeStyle = '#8b97a8';
  g.lineWidth = Math.max(1, H * 0.009);
  g.beginPath();
  g.moveTo(x - H * 0.07, y - H * 0.11);
  g.quadraticCurveTo(x, y - H * 0.22, x + H * 0.07, y - H * 0.11);
  g.moveTo(x - H * 0.11, y - H * 0.09);
  g.lineTo(x + H * 0.11, y - H * 0.09);
  g.stroke();
}
