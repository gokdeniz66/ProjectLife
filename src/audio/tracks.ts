/** The feel of a life; also picks the accent colour. */
export type Feel = 'home' | 'normal' | 'romance' | 'crime' | 'luxury' | 'collapse' | 'death' | 'survival';
/** The rap beats of the shadow path. */
export type BeatId = 'street' | 'trap' | 'drill' | 'boss';
export type Mood = Feel | BeatId;

/** A piece of generative music: a chord loop and how the instruments treat it. */
export interface Score {
  kind: 'score';
  bpm: number;
  /** One chord (midi notes, root first) per bar of four beats. */
  chords: number[][];
  /** Chance per eighth note that the piano plays. */
  piano: number;
  pianoVel: number;
  /** Semitone steps above the root the melody may use. */
  scale: number[];
  pad: number;
  bright: number;
  padType?: OscillatorType;
  bass: 'none' | 'long' | 'pulse' | 'walk';
  hats: number;
  kick: number;
  pluck: number;
  rain: number;
  reverb: number;
  level: number;
}
/** A recorded track. Put the file in public/audio and point the mood at it. */
export interface FileTrack { kind: 'file'; url: string; level: number; credit: string }

/** m tune, p chords, d kick and snare, h hats, b 808, r rolls and rim. */
export type Layer = 'm' | 'p' | 'd' | 'h' | 'b' | 'r';
type Note = [step: number, midi: number, steps: number];
/** A programmed rap beat. Drum rows are strings of sixteenths (x hit, o soft or open, . rest), one or two bars long. */
export interface Beat {
  kind: 'beat';
  bpm: number;
  swing: number;
  /** One chord per bar, four bars. */
  chords: number[][];
  /** Chords on a dusty electric piano instead of strings. */
  keys: boolean;
  pad: number;
  bright: number;
  lead: 'bell' | 'piano';
  vel: number;
  /** Two tunes of four bars (64 steps) that take turns. */
  tunes: [Note[], Note[]];
  /** The 808 over four bars; a fourth number slides to that note. */
  bass: [step: number, midi: number, steps: number, slideTo?: number][];
  sub: number;
  kick: string;
  punch: number;
  snare: string;
  hats: string;
  hat: number;
  rolls: number;
  rim?: string;
  reverb: number;
  level: number;
}
export type Track = Score | FileTrack | Beat;

const MINOR = [0, 2, 3, 5, 7, 8, 10];
const MAJOR = [0, 2, 4, 7, 9];
const base = { kind: 'score' as const, hats: 0, kick: 0, pluck: 0, rain: 0, reverb: 0.5, level: 1 };

/** Instrumental, and written for this game: no samples, no existing songs. */
export const BEATS: Record<BeatId, Beat> = {
  // Starting out: slow, dusty, a little sad.
  street: {
    kind: 'beat', bpm: 86, swing: 0.28, keys: true, pad: 0.62, bright: 0, lead: 'piano', vel: 0.34, reverb: 0.22, level: 1,
    chords: [[57, 60, 64, 65], [55, 58, 62, 65], [53, 57, 58, 62], [55, 57, 61, 64]],
    tunes: [
      [[2, 69, 3], [5, 72, 3], [8, 74, 6], [18, 74, 2], [20, 72, 2], [22, 70, 6], [34, 69, 3], [37, 65, 3], [40, 67, 6], [50, 69, 2], [52, 67, 2], [54, 64, 8]],
      [[0, 77, 3], [6, 76, 2], [8, 74, 6], [16, 74, 3], [22, 72, 2], [24, 70, 6], [32, 70, 3], [38, 69, 2], [40, 65, 6], [48, 64, 4], [52, 67, 4], [56, 69, 8]],
    ],
    bass: [[0, 38, 5], [7, 38, 2], [10, 45, 5], [16, 43, 5], [23, 43, 2], [26, 41, 5], [32, 34, 5], [39, 34, 2], [42, 41, 5], [48, 33, 5], [55, 33, 2], [58, 37, 5]],
    sub: 0.34, kick: 'x......x..x.....x.....o...xx....', punch: 0.5, snare: '....x.......x......ox.......x..o', hats: 'x.x.x.x.x.x.x.x.x.x.x.x.x.xox.o.', hat: 0.075, rolls: 0,
  },
  // In the business: cold bells over a heavy 808.
  trap: {
    kind: 'beat', bpm: 140, swing: 0, keys: false, pad: 0.55, bright: 620, lead: 'bell', vel: 0.56, reverb: 0.34, level: 0.84,
    chords: [[53, 56, 60], [53, 56, 60], [49, 53, 56], [51, 55, 58]],
    tunes: [
      [[0, 77, 4], [4, 80, 4], [8, 84, 6], [14, 82, 2], [16, 80, 4], [22, 79, 2], [24, 77, 8], [32, 77, 4], [36, 80, 4], [40, 85, 6], [46, 84, 2], [48, 82, 4], [54, 80, 2], [56, 79, 8]],
      [[0, 84, 3], [3, 84, 3], [6, 82, 2], [8, 80, 8], [16, 84, 3], [19, 84, 3], [22, 85, 2], [24, 84, 8], [32, 80, 3], [35, 80, 3], [38, 77, 2], [40, 80, 8], [48, 79, 6], [54, 75, 2], [56, 79, 8]],
    ],
    bass: [[0, 29, 6], [6, 29, 3], [11, 29, 5], [16, 29, 6], [26, 29, 6, 41], [32, 37, 6], [38, 37, 3], [43, 37, 5], [48, 39, 6], [54, 39, 3], [58, 39, 6, 34]],
    sub: 0.5, kick: 'x.....x....x....x.........x.....', punch: 0.5, snare: '........x...............x.......', hats: 'x.x.x.x.x.x.x.x.x.x.x.x.x.x.x.o.', hat: 0.14, rolls: 0.14,
  },
  // Someone is after you: restless drums and sliding bass.
  drill: {
    kind: 'beat', bpm: 143, swing: 0, keys: false, pad: 0.7, bright: 520, lead: 'piano', vel: 0.5, reverb: 0.3, level: 0.68,
    chords: [[49, 52, 56], [49, 52, 56], [45, 49, 52], [44, 48, 51]],
    tunes: [
      [[0, 73, 3], [3, 76, 3], [6, 75, 4], [12, 73, 3], [16, 68, 3], [19, 73, 3], [22, 72, 6], [32, 73, 3], [35, 76, 3], [38, 80, 4], [44, 78, 3], [48, 76, 3], [51, 75, 3], [54, 72, 8]],
      [[0, 61, 2], [3, 61, 2], [6, 64, 2], [8, 63, 4], [14, 61, 2], [16, 61, 2], [19, 61, 2], [22, 68, 2], [24, 66, 6], [32, 64, 2], [35, 64, 2], [38, 69, 2], [40, 68, 4], [48, 68, 3], [51, 66, 3], [54, 63, 2], [56, 60, 8]],
    ],
    bass: [[0, 37, 6], [6, 37, 4, 44], [11, 25, 5], [16, 37, 4], [22, 37, 6, 49], [28, 32, 4], [32, 33, 6], [38, 33, 4, 40], [43, 33, 5], [48, 32, 6], [54, 32, 6, 44], [60, 32, 4, 25]],
    sub: 0.56, kick: 'x.....x....x....x.....x.....x...', punch: 0.5, snare: '......o.x.............o.....x...', hats: 'x..x..x.x..x..x.x..x..x.x..x.x.x', hat: 0.14, rolls: 0.16, rim: '...x......x..x.....x......x.....',
  },
  // On top: slower, wider, heavier.
  boss: {
    kind: 'beat', bpm: 124, swing: 0, keys: false, pad: 1.1, bright: 1050, lead: 'bell', vel: 0.42, reverb: 0.45, level: 0.7,
    chords: [[55, 58, 62, 67], [51, 55, 58, 63], [48, 55, 60, 63], [50, 54, 57, 62]],
    tunes: [
      [[0, 74, 8], [8, 79, 8], [16, 75, 8], [24, 79, 8], [32, 75, 6], [38, 74, 2], [40, 72, 8], [48, 74, 6], [54, 72, 2], [56, 69, 8]],
      [[0, 67, 3], [3, 70, 3], [6, 74, 8], [16, 67, 3], [19, 70, 3], [22, 75, 8], [32, 67, 3], [35, 72, 3], [38, 75, 8], [48, 66, 3], [51, 69, 3], [54, 74, 8]],
    ],
    bass: [[0, 31, 10], [10, 31, 5], [16, 39, 10], [26, 39, 5, 34], [32, 36, 10], [42, 36, 5], [48, 38, 10], [58, 38, 6, 26]],
    sub: 0.5, kick: 'x.........x.....x......x..x.....', punch: 0.55, snare: '........x...............x.....o.', hats: 'x...x...x...x.x.x...x...x.x.x.o.', hat: 0.13, rolls: 0.12,
  },
};

/** To swap in recorded music, replace an entry by { kind: 'file', url: './audio/x.mp3', level: 1, credit: '…' }. */
export const TRACKS: Record<Mood, Track> = {
  ...BEATS,
  home: { ...base, bpm: 58, chords: [[45, 57, 60, 64, 71], [41, 57, 60, 65, 72], [48, 55, 60, 64, 67], [43, 55, 59, 62, 69]], piano: 0.2, pianoVel: 0.42, scale: MINOR, pad: 0.8, bright: 700, bass: 'long', rain: 0.05, reverb: 0.7 },
  normal: { ...base, bpm: 74, chords: [[48, 55, 60, 64, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 55, 59, 62, 67]], piano: 0.34, pianoVel: 0.36, scale: MAJOR, pad: 0.5, bright: 850, bass: 'long', pluck: 0.05 },
  romance: { ...base, bpm: 66, chords: [[50, 57, 61, 66, 69], [47, 57, 62, 66, 69], [43, 59, 62, 66, 69], [45, 57, 61, 64, 67]], piano: 0.42, pianoVel: 0.42, scale: MAJOR, pad: 0.8, bright: 1100, bass: 'long', reverb: 0.65 },
  crime: { ...base, bpm: 86, chords: [[40, 52, 55, 59, 62], [40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [38, 50, 54, 57, 60]], piano: 0.08, pianoVel: 0.34, scale: MINOR, pad: 0.75, bright: 480, bass: 'pulse', hats: 0.045, kick: 0.34, reverb: 0.45, level: 0.9 },
  luxury: { ...base, bpm: 98, chords: [[46, 57, 60, 62, 65], [43, 58, 62, 65, 69], [48, 58, 63, 67, 70], [41, 57, 60, 63, 67]], piano: 0.28, pianoVel: 0.34, scale: [0, 2, 3, 5, 7, 9, 10], pad: 0.35, bright: 1300, bass: 'walk', hats: 0.05, kick: 0.2, pluck: 0.12, reverb: 0.35 },
  collapse: { ...base, bpm: 52, chords: [[36, 48, 51, 55, 62], [36, 48, 51, 56, 60], [34, 46, 53, 58, 61], [31, 47, 50, 55, 59]], piano: 0.13, pianoVel: 0.4, scale: MINOR, pad: 1, bright: 420, bass: 'long', rain: 0.025, reverb: 0.75 },
  death: { ...base, bpm: 50, chords: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [40, 56, 59, 64, 68]], piano: 0.3, pianoVel: 0.46, scale: MINOR, pad: 0.18, bright: 600, bass: 'none', rain: 0.02, reverb: 0.8 },
  survival: { ...base, bpm: 78, chords: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 72], [48, 60, 64, 67, 72], [43, 59, 62, 67, 74]], piano: 0.26, pianoVel: 0.4, scale: MINOR, pad: 1, bright: 1200, bass: 'pulse', kick: 0.22, reverb: 0.6, level: 0.9 },
};
