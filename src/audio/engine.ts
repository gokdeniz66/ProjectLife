import { BeatPlayer, isBeat } from './beats';
import { ScorePlayer } from './player';
import { SFX, type Sfx } from './sfx';
import { TRACKS, type Mood } from './tracks';

interface Voice { mood: Mood; gain: GainNode; stop: () => void }

/** Central sound system: one music bus with crossfading moods, one effects bus. Silent until the player touches the page. */
class AudioEngine {
  private ctx: AudioContext | null = null;
  private musicBus!: GainNode;
  private sfxBus!: GainNode;
  private voice: Voice | null = null;
  private wanted: Mood | null = null;
  private music = 0.6;
  private sfx = 0.7;
  private duck = 1;
  private last = new Map<Sfx, number>();

  /** Must be called from a user gesture; browsers refuse sound before that. */
  unlock() {
    if (!this.ctx) {
      const AC = globalThis.AudioContext ?? (globalThis as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC({ latencyHint: 'playback' }); } catch { return; }
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 5;
      comp.connect(this.ctx.destination);
      this.musicBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.musicBus.gain.value = 0;
      this.sfxBus.gain.value = this.sfx;
      this.musicBus.connect(comp);
      this.sfxBus.connect(comp);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) void this.ctx?.suspend();
        else void this.ctx?.resume();
      });
    }
    if (this.ctx.state === 'suspended' && !document.hidden) void this.ctx.resume();
    this.applyVolumes(1.2);
    if (this.wanted && !this.voice && this.music > 0) this.begin(this.wanted, 3);
  }

  get running() { return this.ctx?.state === 'running'; }
  get mood() { return this.voice?.mood ?? this.wanted; }
  /** For tests and the settings screen: what is audible right now. */
  get levels() { return { music: this.ctx ? this.musicBus.gain.value : 0, sfx: this.ctx ? this.sfxBus.gain.value : 0, voice: this.voice?.gain.gain.value ?? 0 }; }

  setVolumes(music: number, sfx: number) {
    const was = this.music;
    this.music = music;
    this.sfx = sfx;
    this.applyVolumes(0.12);
    if (!this.ctx) return;
    // A muted score costs battery for nothing, so it really stops.
    if (music === 0 && this.voice) this.end(this.voice, 0.4);
    else if (music > 0 && was === 0 && this.wanted) this.begin(this.wanted, 1.2);
  }

  /** Lowers the music under an emotional moment (1 = normal). */
  setDuck(level: number, seconds = 1.2) {
    this.duck = level;
    this.applyVolumes(seconds / 3);
  }

  /** Two drum patterns on top of each other sound like a mistake, so beats change over quickly. */
  setMood(mood: Mood, fade = isBeat(mood) || (this.wanted && isBeat(this.wanted)) ? 1.1 : 3) {
    if (this.wanted === mood) return;
    this.wanted = mood;
    if (this.ctx && this.music > 0) this.begin(mood, fade);
  }

  play(name: Sfx) {
    if (!this.ctx || this.ctx.state !== 'running' || this.sfx === 0) return;
    const t = this.ctx.currentTime;
    if (t - (this.last.get(name) ?? -1) < 0.05) return;
    this.last.set(name, t);
    SFX[name](this.ctx, this.sfxBus, t + 0.005);
  }

  private applyVolumes(tc: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    // Squared, because loudness is not linear to the ear.
    this.musicBus.gain.setTargetAtTime(this.music ** 1.6 * this.duck, t, tc);
    this.sfxBus.gain.setTargetAtTime(this.sfx ** 1.6, t, 0.05);
  }

  private begin(mood: Mood, fade: number) {
    const ctx = this.ctx!;
    if (this.voice) this.end(this.voice, fade);
    const track = TRACKS[mood];
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(track.level, ctx.currentTime + fade);
    gain.connect(this.musicBus);
    let stop: () => void;
    if (track.kind !== 'file') {
      const p = track.kind === 'beat' ? new BeatPlayer(ctx, track, gain) : new ScorePlayer(ctx, track, gain);
      p.start();
      stop = () => p.stop();
    } else {
      const el = new Audio(track.url);
      el.loop = true;
      el.crossOrigin = 'anonymous';
      const src = ctx.createMediaElementSource(el);
      src.connect(gain);
      void el.play().catch(() => undefined);
      stop = () => { el.pause(); src.disconnect(); el.removeAttribute('src'); };
    }
    this.voice = { mood, gain, stop };
  }

  private end(v: Voice, fade: number) {
    const t = this.ctx!.currentTime;
    v.gain.gain.cancelScheduledValues(t);
    v.gain.gain.setValueAtTime(v.gain.gain.value, t);
    v.gain.gain.linearRampToValueAtTime(0, t + fade);
    setTimeout(() => { v.stop(); v.gain.disconnect(); }, fade * 1000 + 300);
    if (this.voice === v) this.voice = null;
  }
}

export const audio = new AudioEngine();
