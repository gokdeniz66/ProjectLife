import { burst, pad, piano, pluck, thump, type Ctx } from './instruments';

export type Sfx = 'tap' | 'open' | 'close' | 'choice' | 'good' | 'bad' | 'money' | 'year' | 'achievement' | 'siren' | 'door' | 'bell' | 'heart' | 'glass' | 'flash' | 'baby' | 'applause' | 'error' | 'shot' | 'shotQuiet' | 'sirenFar' | 'kick' | 'crash' | 'switch' | 'bag' | 'alarm' | 'whoosh' | 'boom' | 'rotor' | 'static' | 'scooter';

/** Every effect is a few lines of synthesis. Add one here and call audio.play('name'). */
export const SFX: Record<Sfx, (c: Ctx, o: AudioNode, t: number) => void> = {
  tap: (c, o, t) => burst(c, o, t, 'bandpass', 2400, 1400, 0.035, 0.16),
  open: (c, o, t) => burst(c, o, t, 'bandpass', 400, 1500, 0.2, 0.12, 0.08),
  close: (c, o, t) => burst(c, o, t, 'bandpass', 1400, 350, 0.16, 0.1, 0.03),
  choice: (c, o, t) => { thump(c, o, t, 190, 90, 0.16, 0.24); burst(c, o, t, 'bandpass', 1800, 900, 0.06, 0.1); },
  good: (c, o, t) => [72, 76, 79].forEach((n, i) => pluck(c, o, t + i * 0.07, n, 0.28)),
  bad: (c, o, t) => [57, 53].forEach((n, i) => piano(c, o, t + i * 0.14, n, 0.5, 1.4)),
  money: (c, o, t) => [88, 93, 100].forEach((n, i) => pluck(c, o, t + i * 0.045, n, 0.2)),
  year: (c, o, t) => { burst(c, o, t, 'bandpass', 220, 2600, 0.9, 0.13, 0.5); piano(c, o, t + 0.55, 45, 0.55, 3); piano(c, o, t + 0.57, 64, 0.35, 3); },
  achievement: (c, o, t) => [67, 71, 74, 79, 83].forEach((n, i) => pluck(c, o, t + i * 0.09, n, 0.3)),
  siren: (c, o, t) => {
    const s = c.createOscillator();
    const g = c.createGain();
    const f = c.createBiquadFilter();
    s.type = 'triangle';
    f.type = 'lowpass';
    f.frequency.value = 1300;
    for (let i = 0; i < 6; i++) s.frequency.setValueAtTime(i % 2 ? 466 : 622, t + i * 0.55);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.1, t + 1.2);
    g.gain.linearRampToValueAtTime(0, t + 3.3);
    s.connect(f).connect(g).connect(o);
    s.start(t);
    s.stop(t + 3.4);
  },
  door: (c, o, t) => { thump(c, o, t, 90, 36, 0.5, 0.6); burst(c, o, t, 'bandpass', 900, 260, 0.4, 0.3); burst(c, o, t + 0.34, 'highpass', 3600, 2600, 0.12, 0.14); },
  bell: (c, o, t) => [0, 0.9, 1.8].forEach((d) => [60, 67, 76].forEach((n, i) => pluck(c, o, t + d, n + 12, 0.34 - i * 0.08))),
  heart: (c, o, t) => [0, 0.9, 1.8, 2.8].forEach((d, i) => { thump(c, o, t + d, 72, 38, 0.2, 0.55 - i * 0.08); thump(c, o, t + d + 0.24, 62, 36, 0.2, 0.4 - i * 0.07); }),
  glass: (c, o, t) => { burst(c, o, t, 'highpass', 5200, 2400, 0.55, 0.26); [96, 101, 92, 104].forEach((n, i) => pluck(c, o, t + i * 0.05, n, 0.14)); },
  flash: (c, o, t) => [0, 0.16, 0.5, 0.62].forEach((d) => burst(c, o, t + d, 'highpass', 6000, 3000, 0.09, 0.18)),
  baby: (c, o, t) => { [79, 83, 86, 91].forEach((n, i) => pluck(c, o, t + i * 0.28, n, 0.22)); pad(c, o, t, 67, 2.4, 0.5, 1400, 'triangle'); },
  applause: (c, o, t) => { for (let i = 0; i < 70; i++) burst(c, o, t + Math.random() * 2.6, 'bandpass', 900 + Math.random() * 1400, 800, 0.045, 0.05 + Math.random() * 0.07); },
  error: (c, o, t) => { thump(c, o, t, 150, 110, 0.12, 0.3); thump(c, o, t + 0.13, 120, 90, 0.14, 0.3); },
  // A hard crack, the low push behind it, and the street throwing it back.
  shot: (c, o, t) => {
    burst(c, o, t, 'highpass', 900, 300, 0.09, 1.1, 0.0008, 0.5);
    burst(c, o, t, 'lowpass', 2600, 160, 0.38, 1.3, 0.001, 0.6);
    thump(c, o, t, 190, 38, 0.3, 0.9);
    [[0.13, 0.26], [0.27, 0.15], [0.46, 0.08], [0.72, 0.04]].forEach(([d, v]) => burst(c, o, t + d!, 'bandpass', 900, 260, 0.5, v!, 0.02, 0.5));
    [91, 96].forEach((n, i) => pluck(c, o, t + 0.5 + i * 0.09, n, 0.05));
  },
  shotQuiet: (c, o, t) => {
    burst(c, o, t, 'bandpass', 1300, 420, 0.12, 1.5, 0.001, 0.7);
    thump(c, o, t, 130, 55, 0.12, 0.7);
    burst(c, o, t + 0.055, 'highpass', 4200, 4200, 0.03, 0.16);
    pluck(c, o, t + 0.45, 96, 0.05);
  },
  sirenFar: (c, o, t) => {
    const s = c.createOscillator();
    const g = c.createGain();
    const f = c.createBiquadFilter();
    s.type = 'triangle';
    f.type = 'lowpass';
    f.frequency.value = 620;
    for (let i = 0; i < 10; i++) s.frequency.setValueAtTime(i % 2 ? 440 : 587, t + i * 0.6);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.055, t + 2.2);
    g.gain.linearRampToValueAtTime(0, t + 5.8);
    s.connect(f).connect(g).connect(o);
    s.start(t);
    s.stop(t + 5.9);
  },
  kick: (c, o, t) => { thump(c, o, t, 120, 40, 0.3, 0.9); burst(c, o, t, 'bandpass', 420, 180, 0.16, 0.7); burst(c, o, t + 0.05, 'bandpass', 1900, 900, 0.1, 0.14); },
  crash: (c, o, t) => { thump(c, o, t, 100, 34, 0.45, 0.9); burst(c, o, t, 'bandpass', 1500, 300, 0.4, 0.7); [0.06, 0.13, 0.19, 0.3].forEach((d) => burst(c, o, t + d, 'bandpass', 2600 - d * 3000, 900, 0.07, 0.3)); },
  switch: (c, o, t) => { burst(c, o, t, 'bandpass', 2600, 2600, 0.03, 1.2); burst(c, o, t + 0.03, 'bandpass', 1500, 1500, 0.03, 0.3); },
  bag: (c, o, t) => { burst(c, o, t, 'highpass', 2200, 5200, 0.32, 0.16, 0.05); thump(c, o, t + 0.1, 90, 50, 0.16, 0.3); },
  whoosh: (c, o, t) => { burst(c, o, t, 'bandpass', 180, 1500, 0.5, 0.16, 0.3); thump(c, o, t + 0.3, 70, 34, 0.5, 0.3); },
  boom: (c, o, t) => { thump(c, o, t, 110, 26, 1.1, 0.85); burst(c, o, t, 'lowpass', 2600, 90, 1.3, 0.6, 0.005); burst(c, o, t + 0.18, 'highpass', 3000, 5200, 0.9, 0.07, 0.05); },
  rotor: (c, o, t) => { for (let i = 0; i < 34; i++) burst(c, o, t + i * 0.105, 'lowpass', 320, 110, 0.08, 0.16 * Math.min(1, i / 8, (34 - i) / 10), 0.02); },
  static: (c, o, t) => burst(c, o, t, 'highpass', 1800, 2600, 0.16, 0.05, 0.01),
  scooter: (c, o, t) => { const s = c.createOscillator(); const f = c.createBiquadFilter(); const g = c.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(62, t); s.frequency.linearRampToValueAtTime(74, t + 0.5); s.frequency.exponentialRampToValueAtTime(190, t + 1.5); f.type = 'lowpass'; f.frequency.value = 520; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.1); g.gain.linearRampToValueAtTime(0, t + 1.7); s.connect(f).connect(g).connect(o); s.start(t); s.stop(t + 1.75); },
  alarm: (c, o, t) => { for (let i = 0; i < 7; i++) { const s = c.createOscillator(); const g = c.createGain(); const u = t + i * 0.32; s.type = 'triangle'; s.frequency.value = i % 2 ? 880 : 1175; g.gain.setValueAtTime(0, u); g.gain.linearRampToValueAtTime(0.12 * (1 - i * 0.1), u + 0.02); g.gain.setValueAtTime(0.12 * (1 - i * 0.1), u + 0.2); g.gain.linearRampToValueAtTime(0, u + 0.28); s.connect(g).connect(o); s.start(u); s.stop(u + 0.3); } },
};
