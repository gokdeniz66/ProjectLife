import { bell, burst, clap, impulse, keys, pad, piano, snare, sub, thump, type Ctx } from './instruments';
import { BEATS, type Beat, type Layer } from './tracks';

/** How a beat is built up, in bars. It runs through this and starts over, so it never sits on one loop. */
const FORM: [bars: number, layers: string, tune: 0 | 1][] = [
  [2, 'mp', 0], [8, 'mpdhb', 0], [8, 'mpdhbr', 1], [4, 'pbh', 1], [8, 'mpdhbr', 0], [4, 'mp', 1], [8, 'mpdhbr', 1], [6, 'mdb', 0],
];
export const FORM_BARS = FORM.reduce((a, [n]) => a + n, 0);

/** What plays in a given bar. */
export function sectionAt(bar: number) {
  let at = bar % FORM_BARS;
  for (const [n, layers, tune] of FORM) {
    if (at < n) return { on: (l: Layer) => layers.includes(l), tune, last: at === n - 1 };
    at -= n;
  }
  throw new Error('unreachable');
}

/** Plays a programmed rap beat: drums, 808 and a tune, sixteen steps to the bar. */
export class BeatPlayer {
  private bar = 0;
  private next = 0;
  private timer: ReturnType<typeof setInterval> | null = null;
  /** Drums and bass stay dry; only the tune goes into the room. */
  private low: GainNode;
  private room: GainNode;
  private wet: GainNode;

  constructor(private ctx: Ctx, private beat: Beat, out: AudioNode, private rnd: () => number = Math.random) {
    this.low = ctx.createGain();
    this.room = ctx.createGain();
    this.wet = ctx.createGain();
    const conv = ctx.createConvolver();
    conv.buffer = impulse(ctx, 2.2, 3);
    this.wet.gain.value = beat.reverb;
    this.low.connect(out);
    this.room.connect(out);
    this.room.connect(this.wet);
    this.wet.connect(conv).connect(out);
  }

  get barLength() { return (60 / this.beat.bpm) * 4; }

  start() {
    this.next = this.ctx.currentTime + 0.1;
    this.pump();
    this.timer = setInterval(() => this.pump(), 400);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.low.disconnect();
    this.room.disconnect();
    this.wet.disconnect();
  }

  /** Writes a fixed stretch ahead of time; used for offline rendering. */
  schedule(seconds: number, fromBar = 0) {
    this.bar = fromBar;
    while (this.next < seconds) this.playBar();
  }

  private pump() {
    const now = this.ctx.currentTime;
    if (this.next < now) this.next = now + 0.05;
    while (this.next < now + 2.2) this.playBar();
  }

  private playBar() {
    const { ctx, beat: b, low, room, rnd } = this;
    const step = 15 / b.bpm;
    const t0 = this.next;
    const at = (i: number) => t0 + i * step + (i % 2 ? b.swing * step : 0);
    const { on, tune, last } = sectionAt(this.bar);
    const row = (p: string) => p.slice((this.bar * 16) % p.length, ((this.bar * 16) % p.length) + 16);

    if (on('p')) for (const n of b.chords[this.bar % b.chords.length]!) {
      if (b.keys) { keys(ctx, room, at(0), n, step * 9, b.pad); keys(ctx, room, at(10), n, step * 5, b.pad * 0.6); } else pad(ctx, room, t0, n, step * 15, b.pad, b.bright);
    }
    if (on('m')) {
      const line = b.tunes[tune];
      const from = (this.bar % 4) * 16;
      for (const [s, note, len] of line) if (s >= from && s < from + 16) {
        const when = at(s - from);
        const vel = b.vel * (0.85 + rnd() * 0.3);
        if (b.lead === 'bell') bell(ctx, room, when, note, vel, len * step);
        else piano(ctx, room, when, note, vel, Math.max(0.5, len * step));
      }
    }
    if (on('b')) {
      const from = (this.bar % 4) * 16;
      for (const [s, note, len, to] of b.bass) if (s >= from && s < from + 16) sub(ctx, low, at(s - from), note, len * step, b.sub, to);
    }
    if (on('d')) {
      [...row(b.kick)].forEach((c, i) => { if (c !== '.') thump(ctx, low, at(i), 150, 46, 0.2, c === 'x' ? b.punch : b.punch * 0.6); });
      [...row(b.snare)].forEach((c, i) => {
        if (c === 'x') { if (b.keys) snare(ctx, low, at(i), 0.3); else { clap(ctx, low, at(i), 0.38); snare(ctx, low, at(i), 0.2); } } else if (c === 'o') snare(ctx, low, at(i), 0.08);
      });
      // A little roll leads into the next part.
      if (last) for (let i = 0; i < 4; i++) snare(ctx, low, at(14) + i * step * 0.5, 0.06 + i * 0.035);
    }
    if (on('h')) [...row(b.hats)].forEach((c, i) => {
      if (c === '.') return;
      if (c === 'o') { burst(ctx, low, at(i), 'highpass', 6800, 6800, 0.28, b.hat * 0.8); return; }
      const roll = on('r') && !b.keys && rnd() < b.rolls ? (rnd() < 0.5 ? 3 : 4) : 1;
      for (let k = 0; k < roll; k++) burst(ctx, low, at(i) + (k * step * 2) / roll, 'highpass', 8500, 8500, 0.045, b.hat * (i % 4 === 0 ? 1 : 0.65) * (roll > 1 ? 0.55 + k * 0.12 : 1));
    });
    if (on('r') && b.rim) [...row(b.rim)].forEach((c, i) => { if (c === 'x') burst(ctx, low, at(i), 'bandpass', 1700, 1700, 0.05, 0.16, 0.001, 5); });
    this.bar++;
    this.next = t0 + step * 16;
  }
}

export const isBeat = (mood: string) => mood in BEATS;
