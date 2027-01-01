import { burst, pad, piano, pluck, thump, type Ctx } from './instruments';

export type Sfx = 'tap' | 'open' | 'close' | 'choice' | 'good' | 'bad' | 'money' | 'year' | 'achievement' | 'siren' | 'door' | 'bell' | 'heart' | 'glass' | 'flash' | 'baby' | 'applause' | 'error';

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
};
