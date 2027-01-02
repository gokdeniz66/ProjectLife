/** Brushes shared by the painted scenes. Everything is drawn in code; there are no image files. */
export type G = CanvasRenderingContext2D;
export type Rnd = () => number;

export function seeded(seed: number): Rnd {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

export function vertical(g: G, x: number, y: number, w: number, h: number, stops: [number, string][]) {
  const gr = g.createLinearGradient(0, y, 0, y + h);
  for (const [p, c] of stops) gr.addColorStop(p, c);
  g.fillStyle = gr;
  g.fillRect(x, y, w, h);
}

export function glow(g: G, x: number, y: number, r: number, color: string, a = 0.5) {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, rgba(color, a));
  gr.addColorStop(0.35, rgba(color, a * 0.32));
  gr.addColorStop(1, rgba(color, 0));
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
  g.restore();
}

export function stars(g: G, rnd: Rnd, w: number, h: number, n: number) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(220,226,240,${0.1 + rnd() * 0.45})`;
    const s = rnd() < 0.08 ? 1.6 : 0.9;
    g.fillRect(rnd() * w, rnd() ** 1.4 * h, s, s);
  }
}

export function moon(g: G, x: number, y: number, r: number, color = '#e9e3d2') {
  glow(g, x, y, r * 7, color, 0.22);
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, 7);
  g.fill();
  g.fillStyle = 'rgba(120,118,110,.16)';
  for (const [dx, dy, s] of [[-0.3, -0.2, 0.24], [0.28, 0.16, 0.3], [-0.1, 0.42, 0.18]] as const) {
    g.beginPath();
    g.arc(x + dx * r, y + dy * r, s * r, 0, 7);
    g.fill();
  }
}

export interface Lit { x: number; y: number; w: number; h: number; c: string }
/** A row of buildings. Returns a few windows that may flicker. */
export function skyline(g: G, rnd: Rnd, w: number, base: number, o: { min: number; max: number; unit: number; color: string; lit: number; windows: string[]; roofs?: boolean }): Lit[] {
  const out: Lit[] = [];
  let x = -o.unit * rnd();
  while (x < w) {
    const bw = o.unit * (0.7 + rnd() * 1.1);
    const bh = o.min + (o.max - o.min) * rnd() ** 1.5;
    const top = base - bh;
    g.fillStyle = o.color;
    g.fillRect(x, top, bw + 1, bh + 2);
    if (o.roofs && rnd() < 0.4) {
      g.fillRect(x + bw * 0.3, top - bh * 0.1, bw * 0.3, bh * 0.1);
      if (rnd() < 0.5) g.fillRect(x + bw * 0.44, top - bh * 0.28, 1.2, bh * 0.28);
    }
    const sx = Math.max(4, o.unit / 9);
    const sy = sx * 1.45;
    for (let wy = top + sy; wy < base - sy * 0.6; wy += sy) {
      // Whole floors tend to be dark or busy together, which reads as real.
      const busy = rnd() < 0.3 ? 0.15 : 1;
      for (let wx = x + sx * 0.7; wx < x + bw - sx * 0.8; wx += sx) {
        if (rnd() > o.lit * busy) continue;
        const c = o.windows[Math.floor(rnd() * o.windows.length)]!;
        g.fillStyle = rgba(c, 0.35 + rnd() * 0.6);
        g.fillRect(wx, wy, sx * 0.46, sy * 0.5);
        if (rnd() < 0.06) out.push({ x: wx, y: wy, w: sx * 0.46, h: sy * 0.5, c: o.color });
      }
    }
    x += bw + (rnd() < 0.2 ? o.unit * 0.3 : 0);
  }
  return out;
}

export function lamp(g: G, x: number, base: number, h: number, color: string, flip = false) {
  const arm = h * 0.16 * (flip ? -1 : 1);
  g.strokeStyle = '#07080a';
  g.lineWidth = Math.max(1.5, h * 0.016);
  g.beginPath();
  g.moveTo(x, base);
  g.lineTo(x, base - h * 0.93);
  g.quadraticCurveTo(x, base - h, x + arm, base - h);
  g.stroke();
  const lx = x + arm;
  const ly = base - h * 0.985;
  const cone = g.createLinearGradient(0, ly, 0, base);
  cone.addColorStop(0, rgba(color, 0.3));
  cone.addColorStop(1, rgba(color, 0.02));
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = cone;
  g.beginPath();
  g.moveTo(lx - h * 0.02, ly);
  g.lineTo(lx + h * 0.02, ly);
  g.lineTo(lx + h * 0.36, base);
  g.lineTo(lx - h * 0.36, base);
  g.fill();
  g.restore();
  glow(g, lx, ly, h * 0.42, color, 0.6);
  g.fillStyle = '#fff3dc';
  g.fillRect(lx - h * 0.02, ly - 1, h * 0.04, Math.max(2, h * 0.012));
}

export function tree(g: G, rnd: Rnd, x: number, base: number, h: number, color: string, leafy: number) {
  g.strokeStyle = color;
  g.lineCap = 'round';
  const branch = (bx: number, by: number, len: number, ang: number, wd: number, depth: number) => {
    const ex = bx + Math.cos(ang) * len;
    const ey = by + Math.sin(ang) * len;
    g.lineWidth = wd;
    g.beginPath();
    g.moveTo(bx, by);
    g.quadraticCurveTo((bx + ex) / 2 + (rnd() - 0.5) * len * 0.2, (by + ey) / 2, ex, ey);
    g.stroke();
    if (depth === 0) {
      if (leafy) {
        g.fillStyle = color;
        g.globalAlpha = leafy;
        g.beginPath();
        g.ellipse(ex, ey, h * (0.05 + rnd() * 0.05), h * (0.04 + rnd() * 0.04), rnd() * 3, 0, 7);
        g.fill();
        g.globalAlpha = 1;
      }
      return;
    }
    const n = depth > 3 ? 2 : 3;
    for (let i = 0; i < n; i++) branch(ex, ey, len * (0.64 + rnd() * 0.16), ang + (i - (n - 1) / 2) * 0.55 + (rnd() - 0.5) * 0.3, wd * 0.62, depth - 1);
  };
  branch(x, base, h * 0.3, -Math.PI / 2 + (rnd() - 0.5) * 0.12, h * 0.035, 4);
}

/** Scenes get their people as plain ages. Ages are whole numbers, so a half marks a woman. */
export const her = (age: number) => Math.floor(age) + 0.5;

/** Someone seen from behind, looking at what lies ahead. Shape and posture follow age. */
export function figure(g: G, x: number, base: number, unit: number, age: number, rim: string, side = 1) {
  const woman = age % 1 !== 0;
  const stature = (woman && age >= 14 ? 0.94 : 1) * (age < 2 ? 0.34 : age < 18 ? 0.42 + (Math.min(age, 17) - 2) * 0.037 : age < 65 ? 1 : Math.max(0.86, 1 - (age - 65) * 0.005));
  const H = unit * stature;
  const r = age < 4 ? H * 0.125 : age < 13 ? H * 0.098 : age < 18 ? H * 0.076 : H * 0.066;
  const stoop = age > 68 ? Math.min(0.12, (age - 68) * 0.006) * H * side : 0;
  const shoulder = H * (age < 13 ? 0.125 : age < 18 ? 0.112 : 0.114) * (woman && age >= 13 ? 0.86 : 1);
  const neck = base - H + r * 2.05;
  const hem = base - H * (age < 13 ? 0.34 : age < 18 ? 0.45 : woman ? 0.3 : 0.37);
  const hip = shoulder * (woman && age >= 5 ? 1.3 : age < 18 ? 0.86 : 0.98);
  // A coat falls straight; a dress narrows at the waist and flares below it.
  const waist = woman && age >= 5 ? 0.56 : 0.84;
  const body = new Path2D();
  body.ellipse(x + stoop * 1.25, base - H + r, r * 0.9, r * 1.06, 0, 0, 7);
  body.moveTo(x + stoop - r * 0.4, neck - r * 0.3);
  body.lineTo(x + stoop + r * 0.4, neck - r * 0.3);
  body.lineTo(x + stoop + r * 0.5, neck + r * 0.15);
  body.quadraticCurveTo(x + stoop + shoulder, neck + r * 0.25, x + stoop * 0.8 + shoulder * 1.05, neck + r * 1.3);
  body.bezierCurveTo(x + shoulder * 1.2, neck + (hem - neck) * 0.4, x + hip * waist, neck + (hem - neck) * 0.55, x + hip * 1.05, hem);
  body.lineTo(x - hip * 1.05, hem);
  body.bezierCurveTo(x - hip * waist, neck + (hem - neck) * 0.55, x - shoulder * 1.2, neck + (hem - neck) * 0.4, x + stoop * 0.8 - shoulder * 1.05, neck + r * 1.3);
  body.quadraticCurveTo(x + stoop - shoulder, neck + r * 0.25, x + stoop - r * 0.5, neck + r * 0.15);
  const hair = new Path2D();
  if (woman && age >= 3) {
    // Long hair, or a bun once it has gone grey.
    const top = base - H + r;
    const hx = x + stoop * 1.25;
    if (age >= 62) hair.ellipse(hx - side * r * 0.15, top - r * 0.95, r * 0.46, r * 0.42, 0, 0, 7);
    else {
      hair.moveTo(hx - r * 0.98, top - r * 0.1);
      hair.bezierCurveTo(hx - r * 1.25, top + r * 1.2, hx - r * 1.2, top + r * 2.1, hx - r * 0.85, top + r * 2.75);
      hair.quadraticCurveTo(hx, top + r * 3.1, hx + r * 0.85, top + r * 2.75);
      hair.bezierCurveTo(hx + r * 1.2, top + r * 2.1, hx + r * 1.25, top + r * 1.2, hx + r * 0.98, top - r * 0.1);
      hair.closePath();
    }
  }
  const lw = H * (woman ? 0.038 : 0.05);
  for (const s of [-1, 1]) {
    const lx = x + s * (woman ? shoulder * 0.42 : hip * 0.5);
    body.moveTo(lx - lw, hem - 2);
    body.lineTo(lx + lw, hem - 2);
    body.lineTo(lx + lw * 0.72, base - H * 0.02);
    body.lineTo(lx + lw * (s > 0 ? 1.5 : 0.8), base);
    body.lineTo(lx - lw * (s < 0 ? 1.5 : 0.8), base);
    body.lineTo(lx - lw * 0.72, base - H * 0.02);
    body.closePath();
  }
  // Rim light first, nudged to one side, then the dark body on top of it.
  g.save();
  g.translate(side * Math.max(1, H * 0.008), -Math.max(0.6, H * 0.004));
  g.fillStyle = rgba(rim, 0.75);
  g.fill(body);
  g.fill(hair);
  g.restore();
  g.fillStyle = '#050608';
  g.fill(body);
  g.fill(hair);
  if (age >= 6 && age < 18) {
    g.fillStyle = '#0c0e13';
    g.beginPath();
    g.roundRect(x - shoulder * 0.68, neck + r * 0.7, shoulder * 1.36, H * 0.24, H * 0.03);
    g.fill();
    g.strokeStyle = rgba(rim, 0.18);
    g.lineWidth = 1;
    g.stroke();
  }
  if (age >= 74) {
    g.strokeStyle = '#050608';
    g.lineWidth = Math.max(1.4, H * 0.014);
    g.beginPath();
    g.moveTo(x + side * shoulder * 1.35, hem - H * 0.16);
    g.lineTo(x + side * shoulder * 1.6, base);
    g.stroke();
  }
}

export function group(g: G, x: number, base: number, unit: number, ages: number[], rim: string) {
  const [self = 30, ...others] = ages;
  const gap = unit * 0.29;
  others.slice(0, 4).forEach((a, i) => {
    const s = i % 2 === 0 ? 1 : -1;
    figure(g, x + s * gap * (1 + Math.floor(i / 2) * 0.9), base + unit * 0.012 * (i + 1), unit * 0.97, a, rim, -s);
  });
  figure(g, x, base, unit, self, rim, 1);
}

/** Mirrors everything above `base` onto a wet surface below it. */
export function wet(g: G, w: number, h: number, base: number, strength: number, tint: string) {
  const c = g.canvas;
  const scale = c.width / w;
  const depth = h - base;
  vertical(g, 0, base, w, depth, [[0, tint], [1, '#050609']]);
  g.save();
  g.globalAlpha = strength;
  g.translate(0, base);
  g.scale(1, -1);
  // Stretch the reflection: wet asphalt smears lights downwards.
  const take = Math.min(base, depth * 1.5);
  g.drawImage(c, 0, (base - take) * scale, c.width, take * scale, 0, -depth, w, depth);
  g.restore();
  g.fillStyle = 'rgba(5,6,9,.2)';
  for (let y = base + 2; y < h; y += 3 + (y - base) * 0.05) g.fillRect(0, y, w, 1);
}

export function bench(g: G, x: number, base: number, w: number) {
  g.fillStyle = '#060709';
  g.fillRect(x, base - w * 0.2, w, w * 0.035);
  g.fillRect(x, base - w * 0.38, w, w * 0.035);
  g.fillRect(x, base - w * 0.3, w, w * 0.03);
  for (const k of [0.08, 0.89]) g.fillRect(x + w * k, base - w * 0.39, w * 0.03, w * 0.39);
}

/** What the player wears on a job: a balaclava, or a cap with sunglasses. */
export type Gear = 'mask' | 'shades';

/** Someone in disguise, close by and facing you. Returns the part that moves: blinking eyes, or light sliding over the glasses. */
export function disguised(g: G, x: number, top: number, r: number, bottom: number, gear: Gear, age: number, rim: string, dim = 0): (g: G, t: number) => void {
  const y = top + r * 1.25;
  const skin = '#7d5d49';
  const head = new Path2D();
  head.moveTo(x - r * 0.84, y - r * 0.2);
  head.bezierCurveTo(x - r * 0.9, y - r * 1.5, x + r * 0.9, y - r * 1.5, x + r * 0.84, y - r * 0.2);
  head.bezierCurveTo(x + r * 0.84, y + r * 0.55, x + r * 0.55, y + r * 1.02, x + r * 0.24, y + r * 1.16);
  head.quadraticCurveTo(x, y + r * 1.24, x - r * 0.24, y + r * 1.16);
  head.bezierCurveTo(x - r * 0.55, y + r * 1.02, x - r * 0.84, y + r * 0.55, x - r * 0.84, y - r * 0.2);
  const coat = new Path2D();
  const sh = y + r * 1.95;
  coat.moveTo(x - r * 0.42, y + r * 1.2);
  coat.quadraticCurveTo(x - r * 0.75, sh - r * 0.35, x - r * 1.5, sh - r * 0.1);
  coat.bezierCurveTo(x - r * 2.25, sh + r * 0.1, x - r * 2.5, sh + r * 0.8, x - r * 2.62, bottom);
  coat.lineTo(x + r * 2.62, bottom);
  coat.bezierCurveTo(x + r * 2.5, sh + r * 0.8, x + r * 2.25, sh + r * 0.1, x + r * 1.5, sh - r * 0.1);
  coat.quadraticCurveTo(x + r * 0.75, sh - r * 0.35, x + r * 0.42, y + r * 1.2);
  coat.closePath();

  const across = (left: string, mid: string, right: string) => {
    const gr = g.createLinearGradient(x - r, 0, x + r, 0);
    gr.addColorStop(0, left); gr.addColorStop(0.3, mid); gr.addColorStop(0.72, mid); gr.addColorStop(1, right);
    return gr;
  };
  // Light from behind first, then the body over it.
  g.save();
  g.translate(r * 0.045, -r * 0.03);
  g.fillStyle = rgba(rim, 0.8);
  g.fill(coat);
  g.fill(head);
  g.restore();
  const cloth = g.createLinearGradient(0, sh - r, 0, bottom);
  cloth.addColorStop(0, '#14171d');
  cloth.addColorStop(1, '#07080b');
  g.fillStyle = cloth;
  g.fill(coat);

  if (gear === 'mask') {
    g.fillStyle = across('#0d0f13', '#1d2128', '#2a2628');
    g.fill(head);
    g.save();
    g.clip(head);
    // Knitted rows follow the round of the head.
    g.strokeStyle = 'rgba(200,210,225,.055)';
    g.lineWidth = Math.max(0.7, r * 0.022);
    for (let k = -1.2; k < 1.3; k += 0.085) {
      g.beginPath();
      g.moveTo(x - r, y + k * r);
      g.quadraticCurveTo(x, y + (k + 0.13) * r, x + r, y + k * r);
      g.stroke();
    }
    g.restore();
    const slit = new Path2D();
    slit.roundRect(x - r * 0.6, y - r * 0.36, r * 1.2, r * 0.4, r * 0.19);
    g.fillStyle = skin;
    g.fill(slit);
    g.save();
    g.clip(slit);
    vertical(g, x - r, y - r * 0.4, r * 2, r * 0.3, [[0, 'rgba(0,0,0,.7)'], [1, 'rgba(0,0,0,0)']]);
    g.strokeStyle = age > 58 ? '#6f6a66' : '#17110e';
    g.lineWidth = r * 0.085;
    for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * r * 0.14, y - r * 0.235); g.lineTo(x + s * r * 0.5, y - r * 0.29); g.stroke(); }
    g.restore();
    g.strokeStyle = '#0a0b0e';
    g.lineWidth = r * 0.06;
    g.stroke(slit);
    g.fillStyle = '#4d352c';
    g.beginPath();
    g.ellipse(x, y + r * 0.66, r * 0.23, r * 0.085, 0, 0, 7);
    g.fill();
    g.stroke();
    g.strokeStyle = '#21130f';
    g.lineWidth = Math.max(1, r * 0.025);
    g.beginPath();
    g.moveTo(x - r * 0.17, y + r * 0.66);
    g.lineTo(x + r * 0.17, y + r * 0.66);
    g.stroke();
  } else {
    g.fillStyle = across('#3a2c25', skin, '#8d6a50');
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * r * 0.86, y + r * 0.02, r * 0.12, r * 0.24, 0, 0, 7); g.fill(); }
    g.fill(head);
    g.save();
    g.clip(head);
    g.fillStyle = age > 58 ? '#55514e' : '#14100e';
    for (const s of [-1, 1]) g.fillRect(x + s * r * 0.79 - r * 0.1, y - r * 0.6, r * 0.2, r * 0.58);
    vertical(g, x - r, y + r * 0.45, r * 2, r * 0.8, [[0, 'rgba(12,9,8,0)'], [0.45, 'rgba(12,9,8,.42)'], [1, 'rgba(12,9,8,.75)']]);
    vertical(g, x - r, y - r * 0.5, r * 2, r * 0.42, [[0, 'rgba(0,0,0,.75)'], [1, 'rgba(0,0,0,0)']]);
    g.restore();
    g.strokeStyle = 'rgba(30,19,14,.8)';
    g.lineWidth = Math.max(1, r * 0.035);
    g.beginPath();
    g.moveTo(x - r * 0.09, y + r * 0.33);
    g.quadraticCurveTo(x, y + r * 0.38, x + r * 0.09, y + r * 0.33);
    g.moveTo(x - r * 0.23, y + r * 0.68);
    g.quadraticCurveTo(x, y + r * 0.655, x + r * 0.23, y + r * 0.69);
    g.stroke();
    // Cap: a round crown and a brim that hangs over the eyes.
    const crown = new Path2D();
    crown.moveTo(x - r * 0.93, y - r * 0.44);
    crown.bezierCurveTo(x - r * 0.98, y - r * 1.68, x + r * 0.98, y - r * 1.68, x + r * 0.93, y - r * 0.44);
    crown.quadraticCurveTo(x, y - r * 0.72, x - r * 0.93, y - r * 0.44);
    g.save();
    g.translate(r * 0.045, -r * 0.03);
    g.fillStyle = rgba(rim, 0.8);
    g.fill(crown);
    g.restore();
    g.fillStyle = across('#0c0e12', '#1b1f27', '#2b2729');
    g.fill(crown);
    g.strokeStyle = 'rgba(200,210,225,.1)';
    g.lineWidth = Math.max(0.8, r * 0.02);
    g.beginPath();
    g.moveTo(x, y - r * 1.36);
    g.lineTo(x, y - r * 0.6);
    for (const s of [-1, 1]) { g.moveTo(x, y - r * 1.36); g.quadraticCurveTo(x + s * r * 0.55, y - r * 1.15, x + s * r * 0.6, y - r * 0.55); }
    g.stroke();
    g.fillStyle = '#1b1f27';
    g.beginPath();
    g.ellipse(x, y - r * 1.36, r * 0.07, r * 0.035, 0, 0, 7);
    g.fill();
    g.fillStyle = '#0b0d11';
    g.beginPath();
    g.moveTo(x - r * 0.95, y - r * 0.42);
    g.quadraticCurveTo(x, y - r * 0.92, x + r * 0.95, y - r * 0.42);
    g.quadraticCurveTo(x + r * 0.72, y - r * 0.2, x + r * 0.5, y - r * 0.27);
    g.quadraticCurveTo(x, y - r * 0.4, x - r * 0.5, y - r * 0.27);
    g.quadraticCurveTo(x - r * 0.72, y - r * 0.2, x - r * 0.95, y - r * 0.42);
    g.fill();
    g.strokeStyle = rgba(rim, 0.3);
    g.stroke();
  }
  // Collar and zip.
  g.fillStyle = '#0d0f14';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.moveTo(x + s * r * 0.72, y + r * 1.02);
    g.lineTo(x + s * r * 1.02, sh - r * 0.2);
    g.lineTo(x + s * r * 0.05, sh + r * 0.62);
    g.lineTo(x, sh + r * 0.1);
    g.closePath();
    g.fill();
    g.strokeStyle = rgba(rim, 0.16);
    g.lineWidth = 1;
    g.stroke();
  }
  g.strokeStyle = 'rgba(200,210,225,.14)';
  g.lineWidth = Math.max(1, r * 0.03);
  g.beginPath();
  g.moveTo(x, sh + r * 0.55);
  g.lineTo(x, bottom);
  g.stroke();
  if (dim) { g.fillStyle = `rgba(6,8,12,${dim})`; g.fill(coat); g.fill(head); }

  const lens = (s: number) => {
    const p = new Path2D();
    p.moveTo(x + s * r * 0.09, y - r * 0.2);
    p.lineTo(x + s * r * 0.72, y - r * 0.23);
    p.quadraticCurveTo(x + s * r * 0.74, y + r * 0.16, x + s * r * 0.42, y + r * 0.17);
    p.quadraticCurveTo(x + s * r * 0.12, y + r * 0.16, x + s * r * 0.09, y - r * 0.2);
    return p;
  };
  const glasses = [lens(-1), lens(1)];
  return (gg, t) => {
    if (gear === 'mask') {
      const beat = (t + x * 0.37) % 4.3;
      const open = beat < 0.16 ? Math.abs(beat - 0.08) / 0.08 : 1;
      const look = Math.sin(t * 0.55 + x) > 0.55 ? r * 0.05 : Math.sin(t * 0.55 + x) < -0.7 ? -r * 0.05 : 0;
      for (const s of [-1, 1]) {
        const ex = x + s * r * 0.3;
        const ey = y - r * 0.1;
        gg.fillStyle = `rgba(214,210,200,${0.9 - dim})`;
        gg.beginPath();
        gg.ellipse(ex, ey, r * 0.15, r * 0.072 * open, 0, 0, 7);
        gg.fill();
        if (open < 0.4) continue;
        gg.fillStyle = '#1a120e';
        gg.beginPath();
        gg.arc(ex + look, ey - r * 0.012, r * 0.076 * open, 0, 7);
        gg.fill();
        // A heavy upper lid keeps the look calm instead of startled.
        gg.fillStyle = '#4a342a';
        gg.fillRect(ex - r * 0.18, ey - r * 0.1, r * 0.36, r * 0.062);
        gg.fillStyle = rgba(rim, 0.9 - dim);
        gg.fillRect(ex + look + r * 0.015, ey - r * 0.025, Math.max(1, r * 0.028), Math.max(1, r * 0.028));
      }
      return;
    }
    gg.strokeStyle = '#050607';
    gg.lineWidth = r * 0.07;
    gg.beginPath();
    gg.moveTo(x - r * 0.84, y - r * 0.18);
    gg.lineTo(x + r * 0.84, y - r * 0.18);
    gg.stroke();
    glasses.forEach((p, i) => {
      gg.fillStyle = '#07080b';
      gg.fill(p);
      gg.save();
      gg.clip(p);
      const gx = x + (i ? r * 0.42 : -r * 0.42);
      const low = gg.createLinearGradient(0, y - r * 0.2, 0, y + r * 0.18);
      low.addColorStop(0, rgba(rim, 0));
      low.addColorStop(1, rgba(rim, 0.38));
      gg.fillStyle = low;
      gg.fillRect(gx - r * 0.4, y - r * 0.3, r * 0.8, r * 0.5);
      // Now and then a streak of light crosses both lenses.
      const run = ((t * 0.28) % 1) * 4 - 1.2;
      gg.fillStyle = 'rgba(225,233,245,.5)';
      const sx = x + run * r;
      gg.beginPath();
      gg.moveTo(sx, y - r * 0.3);
      gg.lineTo(sx + r * 0.13, y - r * 0.3);
      gg.lineTo(sx - r * 0.1, y + r * 0.25);
      gg.lineTo(sx - r * 0.23, y + r * 0.25);
      gg.fill();
      gg.restore();
    });
  };
}
