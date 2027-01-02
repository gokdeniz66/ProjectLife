import { bench, disguised, glow, group, lamp, moon, rgba, seeded, skyline, stars, tree, vertical, wet, type G, type Gear, type Lit, type Rnd } from './kit';

export type SceneId = 'nursery' | 'suburb' | 'school' | 'campus' | 'city' | 'office' | 'home' | 'luxury' | 'underworld' | 'prison' | 'hospital' | 'park' | 'horizon' | 'altar' | 'stage';

export interface SceneInput {
  id: SceneId;
  /** Player first, then whoever shares the moment. */
  ages: number[];
  /** Dressed for a job: seen from the front, close by. */
  gear?: Gear;
  accent: string;
  seed: number;
  w: number;
  h: number;
}
type Live = (g: G, t: number) => void;
type Painter = (g: G, i: SceneInput, r: Rnd) => Live;

const WARM = ['#f2b66d', '#ffd79a', '#e9a15b', '#f7e3bd'];
const COOL = ['#8fb4d9', '#c9dcf0', '#f2c98a'];

/* ------------------------------------------------------------- weather */

function rainFall(r: Rnd, w: number, h: number, n: number, alpha = 0.22): Live {
  const d = Array.from({ length: n }, () => ({ x: r() * w * 1.2, y: r() * h, v: 0.7 + r() * 0.6, l: 9 + r() * 14 }));
  return (g, t) => {
    g.strokeStyle = `rgba(190,208,230,${alpha})`;
    g.lineWidth = 0.8;
    g.beginPath();
    for (const p of d) {
      const y = (p.y + t * p.v * h * 1.3) % (h + 30) - 15;
      const x = (p.x - t * p.v * 50) % (w * 1.2);
      const xx = x < 0 ? x + w * 1.2 : x;
      g.moveTo(xx, y);
      g.lineTo(xx - p.l * 0.13, y + p.l);
    }
    g.stroke();
  };
}

function drift(r: Rnd, w: number, h: number, n: number, color: string, size: number, fall: number): Live {
  const d = Array.from({ length: n }, () => ({ x: r() * w, y: r() * h, p: r() * 7, s: 0.5 + r() }));
  return (g, t) => {
    for (const p of d) {
      const y = (((p.y + t * fall * p.s) % h) + h) % h;
      const x = p.x + Math.sin(t * 0.4 * p.s + p.p) * 16;
      g.fillStyle = rgba(color, (0.22 + 0.2 * Math.sin(t * p.s + p.p)) * Math.min(1, (h - y) / (h * 0.3)));
      g.beginPath();
      g.ellipse(x, y, size * p.s, size * p.s * 0.62, p.p + t * 0.5, 0, 7);
      g.fill();
    }
  };
}

function flicker(list: Lit[]): Live {
  return (g, t) => list.forEach((l, i) => {
    if (Math.sin(t * 0.21 + i * 2.7) > 0.45) { g.fillStyle = l.c; g.fillRect(l.x - 0.5, l.y - 0.5, l.w + 1, l.h + 1); }
  });
}
const all = (...l: Live[]): Live => (g, t) => l.forEach((f) => f(g, t));
const unitOf = (w: number, h: number) => Math.min(h * 0.44, w * 0.5);

/* -------------------------------------------------------------- scenes */

const nursery: Painter = (g, { w, h, accent, ages }, r) => {
  vertical(g, 0, 0, w, h, [[0, '#12131a'], [1, '#0c0c11']]);
  const ww = Math.min(w * 0.34, h * 0.62);
  const wx = w * 0.56;
  const wy = h * 0.12;
  const wh = ww * 1.05;
  // Night outside the window
  g.save();
  g.beginPath();
  g.rect(wx, wy, ww, wh);
  g.clip();
  vertical(g, wx, wy, ww, wh, [[0, '#101a30'], [1, '#2c3a58']]);
  g.translate(wx, wy);
  stars(g, r, ww, wh, 40);
  moon(g, ww * 0.7, wh * 0.28, ww * 0.085);
  skyline(g, r, ww, wh, { min: wh * 0.08, max: wh * 0.3, unit: ww * 0.16, color: '#0b101c', lit: 0.2, windows: WARM });
  g.restore();
  g.strokeStyle = '#1c1d25';
  g.lineWidth = Math.max(4, ww * 0.03);
  g.strokeRect(wx, wy, ww, wh);
  g.beginPath();
  g.moveTo(wx + ww / 2, wy);
  g.lineTo(wx + ww / 2, wy + wh);
  g.moveTo(wx, wy + wh / 2);
  g.lineTo(wx + ww, wy + wh / 2);
  g.stroke();
  // Moonlight on the floor
  const fl = h * 0.84;
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = 'rgba(96,122,172,.1)';
  g.beginPath();
  g.moveTo(wx, fl);
  g.lineTo(wx + ww, fl);
  g.lineTo(wx + ww * 0.62, h);
  g.lineTo(wx - ww * 0.6, h);
  g.fill();
  g.restore();
  // Night light
  glow(g, w * 0.17, h * 0.66, h * 0.55, accent, 0.5);
  g.fillStyle = '#090a0e';
  g.fillRect(w * 0.13, h * 0.7, w * 0.08, fl - h * 0.7);
  g.fillStyle = '#ffe3b6';
  g.beginPath();
  g.arc(w * 0.17, h * 0.665, h * 0.022, 0, 7);
  g.fill();
  // Crib
  const cw = Math.min(w * 0.34, h * 0.75);
  const cx = w * 0.3;
  const top = h * 0.55;
  g.fillStyle = '#06070a';
  g.fillRect(cx, top, cw, h * 0.018);
  g.fillRect(cx, fl - h * 0.1, cw, h * 0.03);
  const n = 13;
  for (let i = 0; i < n; i++) g.fillRect(cx + (cw * i) / (n - 1) - 1.5, top, 3, fl - top - h * 0.08);
  for (const k of [0, 1]) g.fillRect(cx + cw * k - 4, top - h * 0.03, 8, fl - top + h * 0.03);
  if ((ages[0] ?? 0) < 1) {
    g.fillStyle = '#0a0b10';
    g.beginPath();
    g.ellipse(cx + cw * 0.5, fl - h * 0.12, cw * 0.27, h * 0.05, 0, 0, 7);
    g.fill();
  } else group(g, cx + cw + w * 0.06, fl + h * 0.02, unitOf(w, h) * 1.25, [ages[0] ?? 1], accent);
  // Mobile, drawn live so it can turn
  const mx = cx + cw * 0.5;
  return all((gg, t) => {
    gg.strokeStyle = 'rgba(200,196,184,.35)';
    gg.lineWidth = 1;
    gg.beginPath();
    gg.moveTo(mx, 0);
    gg.lineTo(mx, h * 0.2);
    gg.stroke();
    for (let i = 0; i < 4; i++) {
      const a = t * 0.4 + (i * Math.PI) / 2;
      const x = mx + Math.cos(a) * cw * 0.26;
      const y = h * 0.2 + Math.sin(a) * h * 0.02;
      gg.beginPath();
      gg.moveTo(mx, h * 0.2);
      gg.lineTo(x, y);
      gg.lineTo(x, y + h * 0.1);
      gg.stroke();
      gg.fillStyle = rgba(i % 2 ? accent : '#c9d3e6', 0.55 + 0.3 * Math.sin(a));
      gg.beginPath();
      if (i % 2) gg.arc(x, y + h * 0.115, h * 0.018, 0, 7);
      else for (let k = 0; k < 10; k++) { const q = (k * Math.PI) / 5 - Math.PI / 2; const rr = h * (k % 2 ? 0.01 : 0.024); gg.lineTo(x + Math.cos(q) * rr, y + h * 0.115 + Math.sin(q) * rr); }
      gg.fill();
    }
  }, drift(r, w, h, 14, '#f0d9b0', 1.1, -4));
};

function house(g: G, r: Rnd, x: number, base: number, w: number, h: number, warm: string) {
  g.fillStyle = '#0a0c11';
  g.fillRect(x, base - h, w, h);
  g.beginPath();
  g.moveTo(x - w * 0.07, base - h);
  g.lineTo(x + w / 2, base - h * 1.5);
  g.lineTo(x + w * 1.07, base - h);
  g.fill();
  g.fillRect(x + w * 0.72, base - h * 1.5, w * 0.09, h * 0.4);
  const win = (wx: number, wy: number) => {
    if (r() < 0.25) return;
    g.fillStyle = rgba(warm, 0.85);
    g.fillRect(x + w * wx, base - h * wy, w * 0.2, h * 0.24);
    g.fillStyle = '#0a0c11';
    g.fillRect(x + w * (wx + 0.094), base - h * wy, w * 0.013, h * 0.24);
    glow(g, x + w * (wx + 0.1), base - h * (wy - 0.12), w * 0.36, warm, 0.24);
  };
  win(0.14, 0.86);
  win(0.62, 0.86);
  win(0.14, 0.44);
  g.fillStyle = '#12151c';
  g.fillRect(x + w * 0.6, base - h * 0.46, w * 0.2, h * 0.46);
}

const suburb: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.84;
  vertical(g, 0, 0, w, base, [[0, '#131a2c'], [0.55, '#3a3350'], [0.85, '#a0604e'], [1, '#d98e57']]);
  stars(g, r, w, h * 0.35, 30);
  glow(g, w * 0.7, base, h * 0.8, accent, 0.4);
  const u = Math.max(h * 0.34, 90);
  for (let x = -u * 0.3; x < w; x += u * 1.45) house(g, r, x, base, u, u * 0.62, '#ffd08a');
  tree(g, r, w * 0.12, base, h * 0.62, '#07080c', 0.9);
  tree(g, r, w * 0.9, base, h * 0.5, '#07080c', 0.9);
  g.fillStyle = '#07080b';
  g.fillRect(0, base, w, h - base);
  g.fillStyle = '#0a0b0f';
  for (let x = 0; x < w; x += 9) g.fillRect(x, base - h * 0.055, 4, h * 0.06);
  lamp(g, w * 0.66, base + h * 0.03, h * 0.5, '#ffc47a', true);
  const ux = w * 0.47;
  const uu = unitOf(w, h);
  group(g, ux, base + h * 0.07, uu, ages, accent);
  return (gg, t) => {
    // A kite that never lands
    const kx = w * 0.3 + Math.sin(t * 0.5) * w * 0.035;
    const ky = h * 0.2 + Math.cos(t * 0.7) * h * 0.035;
    gg.strokeStyle = 'rgba(240,222,196,.3)';
    gg.lineWidth = 0.8;
    gg.beginPath();
    gg.moveTo(ux - uu * 0.07, base - uu * 0.25);
    gg.quadraticCurveTo(w * 0.4, h * 0.5, kx, ky);
    gg.stroke();
    gg.save();
    gg.translate(kx, ky);
    gg.rotate(-0.5 + Math.sin(t) * 0.12);
    const k = h * 0.045;
    gg.fillStyle = '#c8553d';
    gg.beginPath();
    gg.moveTo(0, -k);
    gg.lineTo(k * 0.7, 0);
    gg.lineTo(0, k * 1.3);
    gg.lineTo(-k * 0.7, 0);
    gg.fill();
    gg.restore();
  };
};

const school: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.82;
  vertical(g, 0, 0, w, base, [[0, '#0e1522'], [0.6, '#28384f'], [1, '#7c7f86']]);
  glow(g, w * 0.25, base * 0.9, h * 0.9, '#9fb4cf', 0.2);
  const bw = Math.min(w * 0.84, h * 1.9);
  const bx = (w - bw) * 0.5;
  const top = h * 0.25;
  g.fillStyle = '#0c0f15';
  g.fillRect(bx, top, bw, base - top);
  g.fillRect(bx + bw * 0.4, top - h * 0.09, bw * 0.2, h * 0.1);
  g.beginPath();
  g.moveTo(bx + bw * 0.38, top - h * 0.09);
  g.lineTo(bx + bw * 0.5, top - h * 0.19);
  g.lineTo(bx + bw * 0.62, top - h * 0.09);
  g.fill();
  glow(g, bx + bw * 0.5, top - h * 0.055, h * 0.12, '#f7e3bd', 0.5);
  g.fillStyle = '#f3e6c8';
  g.beginPath();
  g.arc(bx + bw * 0.5, top - h * 0.055, h * 0.028, 0, 7);
  g.fill();
  g.strokeStyle = '#1a1a1a';
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(bx + bw * 0.5, top - h * 0.077);
  g.lineTo(bx + bw * 0.5, top - h * 0.055);
  g.lineTo(bx + bw * 0.5 + h * 0.014, top - h * 0.048);
  g.stroke();
  const cols = Math.round(bw / (h * 0.11));
  for (let c = 0; c < cols; c++) for (let row = 0; row < 3; row++) {
    const x = bx + bw * 0.025 + (c * bw * 0.95) / cols;
    const y = top + h * 0.05 + row * h * 0.165;
    const lit = r() < 0.5;
    g.fillStyle = lit ? rgba('#f4d79c', 0.35 + r() * 0.5) : '#151b26';
    g.fillRect(x, y, (bw / cols) * 0.62, h * 0.1);
    g.fillStyle = '#0c0f15';
    g.fillRect(x + (bw / cols) * 0.3, y, 1.5, h * 0.1);
  }
  g.fillStyle = '#1c1714';
  g.fillRect(bx + bw * 0.465, base - h * 0.16, bw * 0.07, h * 0.16);
  tree(g, r, w * 0.05, base, h * 0.66, '#080a0e', 0);
  tree(g, r, w * 0.96, base, h * 0.58, '#080a0e', 0);
  group(g, w * 0.5, base + h * 0.07, unitOf(w, h) * 1.05, ages, accent);
  wet(g, w, h, base + h * 0.07, 0.3, '#0c0f14');
  return drift(r, w, h, 26, '#c98a4b', 2.6, 16);
};

const campus: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.82;
  vertical(g, 0, 0, w, base, [[0, '#0f1626'], [0.6, '#2d3a4e'], [1, '#8a6e5c']]);
  const bw = Math.min(w * 0.72, h * 1.5);
  const bx = (w - bw) / 2;
  const top = h * 0.34;
  g.fillStyle = '#0b0e14';
  g.beginPath();
  g.moveTo(bx - bw * 0.03, top);
  g.lineTo(w / 2, top - h * 0.19);
  g.lineTo(bx + bw * 1.03, top);
  g.fill();
  g.fillRect(bx, top, bw, h * 0.05);
  glow(g, w / 2, base - h * 0.12, h * 0.55, '#ffd9a0', 0.5);
  g.fillStyle = '#241b14';
  g.fillRect(bx + bw * 0.03, top + h * 0.05, bw * 0.94, base - top);
  g.fillStyle = rgba('#ffd9a0', 0.4);
  for (let i = 0; i < 7; i++) g.fillRect(bx + bw * (0.1 + i * 0.12), top + h * 0.1, bw * 0.05, h * 0.3);
  g.fillStyle = '#0d1118';
  for (let i = 0; i < 8; i++) g.fillRect(bx + bw * (0.03 + i * 0.129), top + h * 0.05, bw * 0.036, base - top);
  for (let i = 0; i < 4; i++) { g.fillStyle = ['#0c0f15', '#0e1219', '#10151d', '#121822'][i]!; g.fillRect(bx - bw * 0.02 * i, base - h * 0.06 + i * h * 0.016, bw * (1 + 0.04 * i), h * 0.02); }
  tree(g, r, w * 0.08, base, h * 0.7, '#080a0e', 0.75);
  tree(g, r, w * 0.93, base, h * 0.64, '#080a0e', 0.75);
  lamp(g, w * 0.24, base + h * 0.03, h * 0.42, '#ffcf8e');
  lamp(g, w * 0.77, base + h * 0.03, h * 0.42, '#ffcf8e', true);
  group(g, w * 0.5, base + h * 0.06, unitOf(w, h), ages, accent);
  wet(g, w, h, base + h * 0.06, 0.28, '#0b0d12');
  return drift(r, w, h, 22, '#d39a55', 2.6, 14);
};

const city: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.8;
  vertical(g, 0, 0, w, base, [[0, '#080b13'], [0.55, '#151c2c'], [1, '#3a2f35']]);
  stars(g, r, w, h * 0.3, 24);
  glow(g, w * 0.5, base, h * 1.05, accent, 0.28);
  const a = skyline(g, r, w, base, { min: h * 0.22, max: h * 0.62, unit: h * 0.13, color: '#121826', lit: 0.26, windows: COOL, roofs: true });
  vertical(g, 0, base - h * 0.4, w, h * 0.4, [[0, 'rgba(40,40,58,0)'], [1, 'rgba(70,58,66,.42)']]);
  const b = skyline(g, r, w, base, { min: h * 0.12, max: h * 0.4, unit: h * 0.19, color: '#090c13', lit: 0.3, windows: WARM, roofs: true });
  lamp(g, w * 0.5 - h * 0.34, base + h * 0.05, h * 0.56, accent);
  lamp(g, w * 0.5 + h * 0.62, base + h * 0.05, h * 0.56, accent, true);
  group(g, w * 0.5 - h * 0.1, base + h * 0.06, unitOf(w, h), ages, accent);
  wet(g, w, h, base + h * 0.06, 0.5, '#0a0c12');
  return all(flicker([...a, ...b]), rainFall(r, w, h, Math.min(150, w / 6)));
};

const office: Painter = (g, { w, h, accent, ages }, r) => {
  const floor = h * 0.86;
  vertical(g, 0, 0, w, floor, [[0, '#0a0e18'], [0.7, '#1b2536'], [1, '#4a3d3c']]);
  glow(g, w * 0.6, floor * 0.9, h, accent, 0.22);
  const a = skyline(g, r, w, floor, { min: h * 0.12, max: h * 0.5, unit: h * 0.11, color: '#101624', lit: 0.34, windows: [...COOL, ...WARM], roofs: true });
  g.fillStyle = '#07090d';
  const n = Math.max(3, Math.round(w / (h * 0.5)));
  for (let i = 0; i <= n; i++) g.fillRect((w * i) / n - 3, 0, 6, floor);
  g.fillRect(0, h * 0.08, w, 4);
  g.fillRect(0, 0, w, h * 0.03);
  vertical(g, 0, floor, w, h - floor, [[0, '#12151b'], [1, '#07080b']]);
  g.fillStyle = '#060709';
  const dx = w * 0.5 + h * 0.16;
  const dw = Math.min(h * 0.72, w * 0.42);
  g.fillRect(dx, floor - h * 0.17, dw, h * 0.022);
  g.fillRect(dx + dw * 0.05, floor - h * 0.17, h * 0.014, h * 0.2);
  g.fillRect(dx + dw * 0.93, floor - h * 0.17, h * 0.014, h * 0.2);
  g.fillRect(dx + dw * 0.34, floor - h * 0.35, dw * 0.34, h * 0.15);
  glow(g, dx + dw * 0.5, floor - h * 0.27, h * 0.26, '#9fc0e2', 0.3);
  group(g, w * 0.5 - h * 0.12, floor + h * 0.05, unitOf(w, h) * 1.08, ages.slice(0, 1), accent);
  return flicker(a);
};

const home: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.84;
  vertical(g, 0, 0, w, base, [[0, '#0b101c'], [0.6, '#232a3f'], [1, '#5b4450']]);
  stars(g, r, w, h * 0.45, 46);
  moon(g, w * 0.82, h * 0.18, h * 0.035);
  skyline(g, r, w, base, { min: h * 0.05, max: h * 0.18, unit: h * 0.15, color: '#121725', lit: 0.16, windows: WARM });
  const hw = Math.min(w * 0.5, h * 1.05);
  const hx = w * 0.5 - hw * 0.5;
  const hh = h * 0.42;
  glow(g, w / 2, base - hh * 0.3, h * 0.85, '#ffbe73', 0.42);
  g.fillStyle = '#0b0d12';
  g.fillRect(hx, base - hh, hw, hh);
  g.beginPath();
  g.moveTo(hx - hw * 0.05, base - hh);
  g.lineTo(hx + hw * 0.5, base - hh * 1.5);
  g.lineTo(hx + hw * 1.05, base - hh);
  g.fill();
  const win = (x: number, y: number, ww: number, wh: number) => {
    vertical(g, x, y, ww, wh, [[0, '#ffdf9f'], [1, '#e89a4e']]);
    g.fillStyle = '#0b0d12';
    g.fillRect(x + ww / 2 - 1.2, y, 2.4, wh);
    g.fillRect(x, y + wh * 0.4, ww, 2);
  };
  win(hx + hw * 0.1, base - hh * 0.86, hw * 0.16, hh * 0.26);
  win(hx + hw * 0.42, base - hh * 0.86, hw * 0.16, hh * 0.26);
  win(hx + hw * 0.74, base - hh * 0.86, hw * 0.16, hh * 0.26);
  win(hx + hw * 0.1, base - hh * 0.46, hw * 0.3, hh * 0.3);
  win(hx + hw * 0.64, base - hh * 0.46, hw * 0.26, hh * 0.3);
  g.fillStyle = '#3c2217';
  g.fillRect(hx + hw * 0.46, base - hh * 0.46, hw * 0.13, hh * 0.46);
  tree(g, r, hx - hw * 0.2, base, h * 0.58, '#07090d', 0.85);
  g.fillStyle = '#08090d';
  g.fillRect(0, base, w, h - base);
  g.fillStyle = rgba('#ffbe73', 0.07);
  g.beginPath();
  g.moveTo(hx + hw * 0.46, base);
  g.lineTo(hx + hw * 0.59, base);
  g.lineTo(hx + hw * 0.8, h);
  g.lineTo(hx + hw * 0.2, h);
  g.fill();
  group(g, w * 0.5, base + h * 0.08, unitOf(w, h) * 0.98, ages, accent);
  return drift(r, w, h, 12, '#ffd79a', 1.3, -5);
};

const luxury: Painter = (g, { w, h, accent, ages }, r) => {
  const fl = h * 0.86;
  vertical(g, 0, 0, w, fl, [[0, '#07080f'], [0.55, '#191a2c'], [1, '#55394a']]);
  stars(g, r, w, h * 0.5, 70);
  moon(g, w * 0.76, h * 0.2, h * 0.05);
  const a = skyline(g, r, w, fl, { min: h * 0.05, max: h * 0.3, unit: h * 0.085, color: '#10131f', lit: 0.5, windows: [...WARM, '#e6c36a'], roofs: true });
  const b = skyline(g, r, w, fl, { min: h * 0.03, max: h * 0.16, unit: h * 0.13, color: '#090b12', lit: 0.5, windows: WARM });
  glow(g, w * 0.5, fl, h * 0.9, '#e6b45c', 0.25);
  vertical(g, 0, fl, w, h - fl, [[0, '#15131a'], [1, '#08080b']]);
  g.strokeStyle = 'rgba(220,214,200,.35)';
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(0, fl - h * 0.17);
  g.lineTo(w, fl - h * 0.17);
  for (let x = 0; x < w; x += h * 0.32) { g.moveTo(x, fl - h * 0.17); g.lineTo(x, fl); }
  g.stroke();
  // Infinity pool catching the skyline
  vertical(g, w * 0.5 + h * 0.3, fl + h * 0.01, w * 0.5, h * 0.05, [[0, '#2a5a66'], [1, '#10262d']]);
  glow(g, w * 0.5 + h * 0.75, fl + h * 0.03, h * 0.5, '#5fb0bd', 0.28);
  group(g, w * 0.5 - h * 0.12, fl + h * 0.07, unitOf(w, h) * 1.02, ages, '#f0cf8a');
  void accent;
  return all(flicker([...a, ...b]), drift(r, w, h, 14, '#f0cf8a', 1.1, -3));
};

const underworld: Painter = (g, { w, h, accent, ages, gear }, r) => {
  const base = h * 0.8;
  vertical(g, 0, 0, w, base, [[0, '#07090d'], [0.7, '#10161c'], [1, '#281a1e']]);
  skyline(g, r, w, base, { min: h * 0.3, max: h * 0.55, unit: h * 0.14, color: '#0c1117', lit: 0.1, windows: COOL });
  glow(g, w * 0.5, base - h * 0.1, h * 0.75, '#7c93a8', 0.16);
  const wall = (x0: number, x1: number, flip: boolean) => {
    g.fillStyle = '#07080b';
    g.beginPath();
    g.moveTo(x0, 0);
    g.lineTo(x1, h * 0.12);
    g.lineTo(x1, base);
    g.lineTo(x0, h);
    g.fill();
    for (let i = 0; i < 9; i++) {
      const k = 0.1 + (i % 3) * 0.3;
      const x = x0 + (x1 - x0) * k;
      const y = h * (0.16 + Math.floor(i / 3) * 0.2);
      g.fillStyle = r() < 0.22 ? rgba('#d99a52', 0.55) : '#0c0e13';
      g.fillRect(flip ? x - w * 0.03 : x, y, w * 0.035, h * 0.1);
    }
  };
  wall(0, w * 0.5 - h * 0.46, false);
  wall(w, w * 0.5 + h * 0.46, true);
  const nx = w * 0.5 + h * 0.47;
  const neon = (gg: G, on: number) => {
    gg.save();
    gg.strokeStyle = rgba('#ff5a4a', 0.35 + 0.6 * on);
    gg.lineWidth = 3;
    gg.strokeRect(nx + h * 0.05, h * 0.24, h * 0.1, h * 0.3);
    gg.beginPath();
    gg.moveTo(nx + h * 0.075, h * 0.29);
    gg.lineTo(nx + h * 0.125, h * 0.29);
    gg.lineTo(nx + h * 0.1, h * 0.37);
    gg.closePath();
    gg.moveTo(nx + h * 0.1, h * 0.37);
    gg.lineTo(nx + h * 0.1, h * 0.46);
    gg.moveTo(nx + h * 0.08, h * 0.48);
    gg.lineTo(nx + h * 0.12, h * 0.48);
    gg.stroke();
    gg.restore();
  };
  neon(g, 1);
  glow(g, nx + h * 0.1, h * 0.4, h * 0.6, '#ff4a3c', 0.34);
  // A waiting car
  g.fillStyle = '#040506';
  const cx = w * 0.5 - h * 0.38;
  const cw = h * 0.42;
  g.beginPath();
  g.roundRect(cx, base - h * 0.1, cw, h * 0.11, h * 0.02);
  g.fill();
  g.beginPath();
  g.roundRect(cx + cw * 0.15, base - h * 0.17, cw * 0.7, h * 0.1, h * 0.035);
  g.fill();
  for (const k of [0.06, 0.94]) { glow(g, cx + cw * k, base - h * 0.05, h * 0.3, '#ffe2b0', 0.55); g.fillStyle = '#fff2d6'; g.fillRect(cx + cw * k - 4, base - h * 0.065, 8, 5); }
  if (!gear) group(g, w * 0.5 + h * 0.16, base + h * 0.07, unitOf(w, h), ages.slice(0, 1), accent);
  wet(g, w, h, base + h * 0.07, 0.6, '#08090d');
  const faces: Live[] = [];
  if (gear) {
    const s = Math.min(h, w * 0.95);
    // The crew stands a step behind.
    ages.slice(1, 3).forEach((a, i) => faces.push(disguised(g, w * 0.5 + (i ? 1 : -1) * s * 0.4, h * 0.25, s * 0.098, h + 4, gear, a, accent, 0.34)));
    faces.push(disguised(g, w * 0.5, h * 0.15, s * 0.145, h + 4, gear, ages[0] ?? 30, accent));
  }
  return all(...faces, (gg, t) => { const f = Math.sin(t * 13) * Math.sin(t * 2.1); neon(gg, f > -0.82 ? 1 : 0.1); }, rainFall(r, w, h, Math.min(190, w / 4.5), 0.26));
};

const prison: Painter = (g, { w, h, ages }, r) => {
  const fl = h * 0.84;
  vertical(g, 0, 0, w, h, [[0, '#14171b'], [1, '#090b0d']]);
  g.strokeStyle = 'rgba(255,255,255,.03)';
  g.lineWidth = 1;
  const bh = h * 0.075;
  for (let y = 0, k = 0; y < fl; y += bh, k++) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    for (let x = (k % 2) * bh; x < w; x += bh * 2) { g.moveTo(x, y); g.lineTo(x, y + bh); }
    g.stroke();
  }
  const ww = h * 0.24;
  const wx = w * 0.5 + h * 0.16;
  const wy = h * 0.13;
  // The beam from the only window
  g.save();
  g.globalCompositeOperation = 'lighter';
  const bg = g.createLinearGradient(wx, wy, wx - h * 0.75, fl);
  bg.addColorStop(0, 'rgba(178,198,214,.34)');
  bg.addColorStop(1, 'rgba(178,198,214,.03)');
  g.fillStyle = bg;
  g.beginPath();
  g.moveTo(wx, wy);
  g.lineTo(wx + ww, wy + ww * 0.72);
  g.lineTo(wx - h * 0.12, h);
  g.lineTo(wx - h * 0.95, h);
  g.fill();
  g.restore();
  g.fillStyle = '#b6c8d6';
  g.fillRect(wx, wy, ww, ww * 0.72);
  g.fillStyle = '#0c0e11';
  for (let i = 1; i < 5; i++) g.fillRect(wx + (ww * i) / 5 - 2, wy, 4, ww * 0.72);
  g.strokeStyle = '#1d2126';
  g.lineWidth = 6;
  g.strokeRect(wx, wy, ww, ww * 0.72);
  // Days scratched in the wall
  g.strokeStyle = 'rgba(210,214,216,.2)';
  g.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) {
    const x = w * 0.5 + h * 0.52 + (i % 13) * 6 + Math.floor((i % 13) / 5) * 6;
    const y = h * 0.4 + Math.floor(i / 13) * h * 0.1;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + r() * 2 - 1, y + h * 0.06);
    g.stroke();
  }
  g.fillStyle = '#07080a';
  g.fillRect(0, fl, w, h - fl);
  const bx = w * 0.5 - h * 0.85;
  g.fillRect(bx, fl - h * 0.15, h * 0.6, h * 0.05);
  g.fillRect(bx, fl - h * 0.24, h * 0.03, h * 0.28);
  g.fillRect(bx + h * 0.57, fl - h * 0.15, h * 0.03, h * 0.19);
  group(g, w * 0.5 - h * 0.1, fl + h * 0.06, unitOf(w, h) * 1.05, ages.slice(0, 1), '#b6c8d6');
  const dust = drift(r, w, h, 26, '#c9d6e0', 1, 3);
  return (gg, t) => {
    dust(gg, t);
    gg.fillStyle = '#020303';
    const gap = Math.max(h * 0.19, 46);
    const off = (w / 2) % gap;
    for (let x = off - gap; x < w + gap; x += gap) { gg.fillRect(x - 5, 0, 10, h); gg.fillStyle = 'rgba(160,180,196,.16)'; gg.fillRect(x + 4, 0, 1, h); gg.fillStyle = '#020303'; }
  };
};

const hospital: Painter = (g, { w, h, ages }, r) => {
  vertical(g, 0, 0, w, h, [[0, '#0d1315'], [1, '#090c0d']]);
  const vx = w * 0.5;
  const vy = h * 0.46;
  const end = h * 0.13;
  g.fillStyle = '#121a1c';
  g.beginPath();
  g.moveTo(vx - h * 1.1, h);
  g.lineTo(vx - end, vy + end);
  g.lineTo(vx + end, vy + end);
  g.lineTo(vx + h * 1.1, h);
  g.fill();
  for (let i = 0; i < 6; i++) {
    const k = (i + 0.5) / 6;
    const z = end + (h * 0.62 - end) * k ** 2;
    g.fillStyle = rgba('#dff3ee', 0.95 - k * 0.2);
    g.fillRect(vx - z * 0.24, vy - z, z * 0.48, 2 + 7 * k);
    glow(g, vx, vy - z, z * 1.5, '#a7d4cc', 0.14);
    g.fillStyle = '#0a0f10';
    for (const s of [-1, 1]) g.fillRect(vx + s * z * 1.35 - z * 0.11, vy - z * 0.42, z * 0.22, z * 1.35);
  }
  g.fillStyle = '#d9efe9';
  g.fillRect(vx - end, vy - end, end * 2, end * 2);
  g.fillStyle = '#7fa39b';
  g.fillRect(vx - 1, vy - end, 2, end * 2);
  glow(g, vx, vy, h * 0.7, '#a7d4cc', 0.3);
  group(g, vx, h * 0.93, unitOf(w, h) * 1.1, ages.slice(0, 2), '#bfe6dd');
  return all((gg, t) => { if (Math.sin(t * 9) * Math.sin(t * 1.3) > 0.9) { gg.fillStyle = 'rgba(0,0,0,.14)'; gg.fillRect(0, 0, w, h); } }, drift(r, w, h, 8, '#d9efe9', 0.9, 2));
};

const park: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.83;
  vertical(g, 0, 0, w, base, [[0, '#1a1a26'], [0.5, '#5a3d3e'], [0.85, '#c77b47'], [1, '#f0b46c']]);
  glow(g, w * 0.64, base - h * 0.12, h * 0.95, '#ffc27a', 0.6);
  g.fillStyle = '#ffe1a8';
  g.beginPath();
  g.arc(w * 0.64, base - h * 0.14, h * 0.055, 0, 7);
  g.fill();
  g.fillStyle = '#3a2a2c';
  g.beginPath();
  g.moveTo(0, base);
  for (let x = 0; x <= w; x += 12) g.lineTo(x, base - h * 0.05 - Math.abs(Math.sin(x * 0.021) + Math.sin(x * 0.047)) * h * 0.035);
  g.lineTo(w, base);
  g.fill();
  tree(g, r, w * 0.5 - h * 0.62, base + h * 0.02, h * 0.85, '#0d0a0b', 0.65);
  tree(g, r, w * 0.5 + h * 0.95, base + h * 0.02, h * 0.66, '#120d0d', 0.65);
  g.fillStyle = '#0b0a0c';
  g.fillRect(0, base, w, h - base);
  bench(g, w * 0.5 + h * 0.08, base + h * 0.06, h * 0.42);
  group(g, w * 0.5 - h * 0.08, base + h * 0.07, unitOf(w, h), ages, accent);
  return drift(r, w, h, 34, '#e39a4c', 3, 17);
};

const horizon: Painter = (g, { w, h, ages }, r) => {
  const sea = h * 0.66;
  vertical(g, 0, 0, w, sea, [[0, '#0c0e15'], [0.55, '#2b2c3a'], [0.9, '#8b7468'], [1, '#d8b18a']]);
  stars(g, r, w, h * 0.32, 60);
  glow(g, w * 0.5, sea, h * 0.9, '#ffe3bd', 0.5);
  g.fillStyle = '#fff0d6';
  g.beginPath();
  g.arc(w * 0.5, sea, h * 0.06, Math.PI, 0);
  g.fill();
  vertical(g, 0, sea, w, h - sea, [[0, '#4a4246'], [0.4, '#1a1b22'], [1, '#08090c']]);
  g.fillStyle = '#07080a';
  g.beginPath();
  g.moveTo(0, h);
  g.lineTo(0, h * 0.92);
  g.quadraticCurveTo(w * 0.5, h * 0.82, w, h * 0.93);
  g.lineTo(w, h);
  g.fill();
  if (ages.length) group(g, w * 0.5 - h * 0.42, h * 0.885, unitOf(w, h) * 0.8, ages, '#ffe3bd');
  return (gg, t) => {
    for (let i = 0; i < 26; i++) {
      const k = i / 26;
      const y = sea + 3 + k ** 1.7 * h * 0.2;
      const sw = h * (0.05 + k * 0.3) * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 1.9));
      gg.fillStyle = `rgba(255,226,186,${0.34 * (1 - k) + 0.05})`;
      gg.fillRect(w * 0.5 - sw + Math.sin(t * 0.5 + i) * 7, y, sw * 2, 1 + k * 1.2);
    }
  };
};

const altar: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.84;
  vertical(g, 0, 0, w, base, [[0, '#10131f'], [0.6, '#3d3148'], [1, '#b47b62']]);
  glow(g, w * 0.5, base - h * 0.2, h * 1.1, '#ffd2a0', 0.5);
  tree(g, r, w * 0.5 - h * 0.85, base, h * 0.8, '#0c0a10', 0.9);
  tree(g, r, w * 0.5 + h * 0.85, base, h * 0.8, '#0c0a10', 0.9);
  g.fillStyle = '#0a090d';
  g.fillRect(0, base, w, h - base);
  group(g, w * 0.5 - h * 0.08, base + h * 0.06, unitOf(w, h) * 1.1, ages, accent);
  const bulbs = Array.from({ length: 34 }, (_, i) => ({ k: i / 33, p: r() * 7 }));
  return all((gg, t) => {
    for (const row of [0, 1]) for (const b of bulbs) {
      const x = w * b.k;
      const y = h * (0.1 + row * 0.1) + Math.sin(b.k * Math.PI * (2 + row)) ** 2 * h * 0.12;
      const a = 0.55 + 0.35 * Math.sin(t * 1.4 + b.p);
      gg.fillStyle = rgba('#ffdca6', a * 0.22);
      gg.beginPath();
      gg.arc(x, y, h * 0.022, 0, 7);
      gg.fill();
      gg.fillStyle = rgba('#fff0cf', a);
      gg.beginPath();
      gg.arc(x, y, h * 0.006, 0, 7);
      gg.fill();
    }
  }, drift(r, w, h, 40, '#f6d9dc', 2.6, 20));
};

const stage: Painter = (g, { w, h, accent, ages }, r) => {
  const base = h * 0.8;
  vertical(g, 0, 0, w, h, [[0, '#07080c'], [1, '#0d0c11']]);
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (const [o, c] of [[-0.6, accent], [-0.2, '#fff0d2'], [0.2, '#fff0d2'], [0.6, accent]] as const) {
    const gr = g.createLinearGradient(0, 0, 0, base);
    gr.addColorStop(0, rgba(c, 0.26));
    gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(w * 0.5 + o * h, 0);
    g.lineTo(w * 0.5 + o * h * 0.2 + h * 0.22, base);
    g.lineTo(w * 0.5 + o * h * 0.2 - h * 0.22, base);
    g.fill();
  }
  g.restore();
  glow(g, w * 0.5, base, h * 0.6, '#ffe9c6', 0.34);
  group(g, w * 0.5, base + h * 0.02, unitOf(w, h) * 1.05, ages.slice(0, 1), '#fff0d2');
  // The crowd, seen from behind
  for (let row = 0; row < 3; row++) {
    g.fillStyle = ['#0c0c11', '#08090d', '#040507'][row]!;
    for (let x = -10; x < w + 20; x += h * (0.065 + row * 0.018)) {
      const y = h * (0.88 + row * 0.055) + r() * h * 0.022;
      const s = h * (0.026 + row * 0.008);
      g.beginPath();
      g.arc(x + r() * 8, y, s, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(x, y + s * 2.4, s * 2, s * 1.8, 0, 0, 7);
      g.fill();
    }
  }
  return (gg, t) => {
    for (let i = 0; i < 4; i++) {
      const s = Math.sin(t * 7.3 + i * 31.7) * Math.sin(t * 1.7 + i * 5.1);
      if (s > 0.9) glow(gg, w * ((Math.floor(t * 2 + i * 3) * 0.37) % 1), h * 0.9, h * 0.24, '#ffffff', 0.5);
    }
  };
};

export const SCENES: Record<SceneId, Painter> = { nursery, suburb, school, campus, city, office, home, luxury, underworld, prison, hospital, park, horizon, altar, stage };

export function compose(g: G, input: SceneInput): Live {
  return SCENES[input.id](g, input, seeded(input.seed));
}
