// Draws the app icons. Run with: node scripts/icons.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const art = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0e15"/><stop offset=".62" stop-color="#4a3a42"/><stop offset=".76" stop-color="#e0a062"/></linearGradient>
<radialGradient id="g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe3bd" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc98a" stop-opacity=".35"/><stop offset="1" stop-color="#ffc98a" stop-opacity="0"/></radialGradient></defs>
<rect width="512" height="512" fill="url(#s)"/>
<g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)">
<circle cx="256" cy="372" r="220" fill="url(#g)"/><path d="M196 384a60 60 0 0 1 120 0z" fill="#fff0d6"/></g>
<rect y="${256 + (384 - 256) * (1 - pad)}" width="512" height="300" fill="#0a0b0e"/>
<g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)">
<path fill="#050608" d="M256 128c17 0 29 14 29 32s-12 33-29 33-29-15-29-33 12-32 29-32zM240 190h32l3 10c24 4 38 16 41 40l4 62c-6 22-4 40 0 62h-22l3 78h-36l-9-74-9 74h-36l3-78h-22c4-22 6-40 0-62l4-62c3-24 17-36 41-40z"/></g></svg>`;

writeFileSync('public/icon.svg', art(0));
const png = (svg, size, file) => sharp(Buffer.from(svg), { density: 200 }).resize(size, size).png({ compressionLevel: 9 }).toFile(`public/${file}`);
await Promise.all([png(art(0), 192, 'icon-192.png'), png(art(0), 512, 'icon-512.png'), png(art(0.2), 512, 'icon-maskable-512.png'), png(art(0.06), 180, 'apple-touch-icon.png')]);
