import { bass, burst, impulse, pad, piano, pluck, rain, thump, type Ctx } from './instruments';
import type { Score } from './tracks';

/** Plays a generative score into `out`, one bar at a time. */
export class ScorePlayer {
  private bar = 0;
  private next = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  private stopRain: (() => void) | null = null;
  private dry: GainNode;
  private wet: GainNode;
  private melody = 2;

  constructor(private ctx: Ctx, private score: Score, out: AudioNode, private rnd: () => number = Math.random) {
    this.dry = ctx.createGain();
    this.wet = ctx.createGain();
    const conv = ctx.createConvolver();
    conv.buffer = impulse(ctx);
    this.wet.gain.value = score.reverb;
    this.dry.connect(out);
    this.dry.connect(this.wet);
    this.wet.connect(conv).connect(out);
  }

  get barLength() { return (60 / this.score.bpm) * 4; }

  start() {
    this.next = this.ctx.currentTime + 0.1;
    if (this.score.rain) this.stopRain = rain(this.ctx, this.dry, this.score.rain);
    this.pump();
    this.timer = setInterval(() => this.pump(), 400);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.stopRain?.();
    this.stopRain = null;
    this.dry.disconnect();
    this.wet.disconnect();
  }

  /** Writes a fixed stretch ahead of time; used for offline rendering in the tests. */
  schedule(seconds: number) {
    if (this.score.rain) this.stopRain = rain(this.ctx, this.dry, this.score.rain);
    while (this.next < seconds) this.playBar();
  }

  private pump() {
    const now = this.ctx.currentTime;
    // After a hidden tab or a sleeping laptop, skip ahead instead of catching up all at once.
    if (this.next < now) this.next = now + 0.05;
    while (this.next < now + 2.2) this.playBar();
  }

  private playBar() {
    const { ctx, score: s, dry: o, rnd } = this;
    const t = this.next;
    const beat = 60 / s.bpm;
    const chord = s.chords[this.bar % s.chords.length]!;
    const root = chord[0]!;
    const len = beat * 4;
    const phrase = this.bar % 16;
    // Let the music breathe: some phrases leave instruments out.
    const sparse = phrase >= 12;

    if (s.pad) for (const n of chord.slice(1)) pad(ctx, o, t, n, len, s.pad, s.bright, s.padType);
    if (s.bass === 'long') bass(ctx, o, t, root, len * 0.95, 0.5);
    if (s.bass === 'pulse') for (let i = 0; i < 8; i++) bass(ctx, o, t + (i * beat) / 2, root, beat * 0.45, i % 4 === 0 ? 0.5 : 0.28);
    if (s.bass === 'walk') [0, chord[2]! - 12 - root, 7, 10].forEach((d, i) => bass(ctx, o, t + i * beat + rnd() * 0.01, root + (((d % 12) + 12) % 12), beat * 0.85, 0.45));

    if (s.piano) {
      if (!sparse) piano(ctx, o, t + rnd() * 0.02, chord[1]!, s.pianoVel * 0.7, len);
      for (let i = 0; i < 8; i++) {
        const strong = i === 0 || i === 4;
        if (rnd() > s.piano * (strong ? 1.7 : 1) * (sparse ? 0.5 : 1)) continue;
        // The melody walks by small steps and lands on chord tones on strong beats.
        this.melody = Math.max(0, Math.min(s.scale.length * 2 - 1, this.melody + Math.round((rnd() - 0.5) * 3.4)));
        const step = s.scale[this.melody % s.scale.length]! + 12 * Math.floor(this.melody / s.scale.length);
        const key = s.chords[0]![0]! % 12;
        const note = strong ? chord[2 + Math.floor(rnd() * 3)]! + 12 : 60 + key + step;
        piano(ctx, o, t + (i * beat) / 2 + rnd() * 0.025, note > 86 ? note - 12 : note, s.pianoVel * (0.65 + rnd() * 0.45), beat * 4.5);
      }
    }
    if (s.pluck) for (let i = 0; i < 16; i++) if (rnd() < s.pluck) pluck(ctx, o, t + (i * beat) / 4, chord[1 + Math.floor(rnd() * 4)]! + 12, 0.16);
    if (s.kick && !sparse) { thump(ctx, o, t, 100, 40, 0.34, s.kick); thump(ctx, o, t + beat * 2.5, 90, 40, 0.28, s.kick * 0.6); }
    if (s.hats) for (let i = 0; i < 8; i++) burst(ctx, o, t + (i * beat) / 2 + (i % 2 ? beat * 0.06 : 0), 'highpass', 8000, 7000, i % 2 ? 0.05 : 0.09, s.hats * (i % 2 ? 0.6 : 1));
    this.bar++;
    this.next = t + len;
  }
}
