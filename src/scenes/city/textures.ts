import * as THREE from 'three';
import { figure, seeded } from '../kit';

/** One facade tile of 8 x 16 windows; buildings repeat it in world units so windows keep their size. */
export function facade(seed: number, warm: number, density: number): THREE.CanvasTexture {
  const r = seeded(seed);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000';
  g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 16; y++) {
    const busy = r() < 0.25 ? 0.12 : 1;
    for (let x = 0; x < 8; x++) {
      const wx = x * 32 + 7;
      const wy = y * 32 + 8;
      if (r() > density * busy) { g.fillStyle = '#05070b'; g.fillRect(wx, wy, 18, 17); continue; }
      const k = 0.35 + r() * 0.65;
      const col = r() < warm ? [255, 190 + r() * 30, 118 + r() * 40] : [170 + r() * 30, 205, 240];
      const gr = g.createLinearGradient(0, wy, 0, wy + 17);
      gr.addColorStop(0, `rgb(${col.map((v) => Math.round(v * k)).join()})`);
      gr.addColorStop(1, `rgb(${col.map((v) => Math.round(v * k * 0.55)).join()})`);
      g.fillStyle = gr;
      g.fillRect(wx, wy, 18, 17);
      if (r() < 0.35) { g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(wx + r() * 9, wy, 4 + r() * 6, 17); }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function softDot(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.18, 'rgba(255,255,255,.45)');
  gr.addColorStop(0.5, 'rgba(255,255,255,.09)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** The lone walker: a person in a coat beneath an umbrella. */
export function walker(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const g = c.getContext('2d')!;
  figure(g, 128, 380, 290, 34, '#f0b06a', 1);
  g.fillStyle = '#050608';
  g.fillRect(150, 70, 3, 150);
  g.beginPath();
  g.moveTo(32, 104);
  g.bezierCurveTo(50, 8, 250, 8, 254, 104);
  g.quadraticCurveTo(236, 88, 212, 102);
  g.quadraticCurveTo(178, 86, 143, 102);
  g.quadraticCurveTo(108, 86, 76, 102);
  g.quadraticCurveTo(52, 88, 32, 104);
  g.fill();
  g.strokeStyle = 'rgba(240,176,106,.75)';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(40, 92);
  g.bezierCurveTo(60, 10, 246, 12, 253, 100);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A shop window with shelves, a door and light falling off towards the back. */
export function shopfront(): THREE.CanvasTexture {
  const r = seeded(31);
  const c = document.createElement('canvas');
  c.width = 384;
  c.height = 160;
  const g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 160);
  gr.addColorStop(0, '#fff');
  gr.addColorStop(0.45, '#b9b9b9');
  gr.addColorStop(1, '#3c3c3c');
  g.fillStyle = gr;
  g.fillRect(0, 0, 384, 160);
  for (const y of [66, 104]) {
    g.fillStyle = 'rgba(0,0,0,.5)';
    g.fillRect(8, y, 250, 4);
    for (let x = 14; x < 250; x += 9 + r() * 12) { const h = 9 + r() * 20; g.fillStyle = `rgba(0,0,0,${0.25 + r() * 0.45})`; g.fillRect(x, y - h, 5 + r() * 7, h); }
  }
  g.fillStyle = '#060606';
  for (const x of [0, 88, 176, 264, 274, 372]) g.fillRect(x, 0, x === 264 ? 12 : 6, 160);
  g.fillRect(0, 0, 384, 10);
  g.fillRect(0, 140, 268, 20);
  g.fillRect(276, 34, 100, 4);
  g.fillRect(360, 84, 4, 22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
