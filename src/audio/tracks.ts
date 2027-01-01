export type Mood = 'home' | 'normal' | 'romance' | 'crime' | 'luxury' | 'collapse' | 'death' | 'survival';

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
export type Track = Score | FileTrack;

const MINOR = [0, 2, 3, 5, 7, 8, 10];
const MAJOR = [0, 2, 4, 7, 9];
const base = { kind: 'score' as const, hats: 0, kick: 0, pluck: 0, rain: 0, reverb: 0.5, level: 1 };

/** To swap in recorded music, replace an entry by { kind: 'file', url: './audio/x.mp3', level: 1, credit: '…' }. */
export const TRACKS: Record<Mood, Track> = {
  home: { ...base, bpm: 58, chords: [[45, 57, 60, 64, 71], [41, 57, 60, 65, 72], [48, 55, 60, 64, 67], [43, 55, 59, 62, 69]], piano: 0.2, pianoVel: 0.42, scale: MINOR, pad: 0.8, bright: 700, bass: 'long', rain: 0.05, reverb: 0.7 },
  normal: { ...base, bpm: 74, chords: [[48, 55, 60, 64, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 55, 59, 62, 67]], piano: 0.34, pianoVel: 0.36, scale: MAJOR, pad: 0.5, bright: 850, bass: 'long', pluck: 0.05 },
  romance: { ...base, bpm: 66, chords: [[50, 57, 61, 66, 69], [47, 57, 62, 66, 69], [43, 59, 62, 66, 69], [45, 57, 61, 64, 67]], piano: 0.42, pianoVel: 0.42, scale: MAJOR, pad: 0.8, bright: 1100, bass: 'long', reverb: 0.65 },
  crime: { ...base, bpm: 86, chords: [[40, 52, 55, 59, 62], [40, 52, 55, 59, 64], [36, 52, 55, 60, 64], [38, 50, 54, 57, 60]], piano: 0.08, pianoVel: 0.34, scale: MINOR, pad: 0.75, bright: 480, bass: 'pulse', hats: 0.045, kick: 0.34, reverb: 0.45, level: 0.9 },
  luxury: { ...base, bpm: 98, chords: [[46, 57, 60, 62, 65], [43, 58, 62, 65, 69], [48, 58, 63, 67, 70], [41, 57, 60, 63, 67]], piano: 0.28, pianoVel: 0.34, scale: [0, 2, 3, 5, 7, 9, 10], pad: 0.35, bright: 1300, bass: 'walk', hats: 0.05, kick: 0.2, pluck: 0.12, reverb: 0.35 },
  collapse: { ...base, bpm: 52, chords: [[36, 48, 51, 55, 62], [36, 48, 51, 56, 60], [34, 46, 53, 58, 61], [31, 47, 50, 55, 59]], piano: 0.13, pianoVel: 0.4, scale: MINOR, pad: 1, bright: 420, bass: 'long', rain: 0.025, reverb: 0.75 },
  death: { ...base, bpm: 50, chords: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [48, 55, 60, 64, 67], [40, 56, 59, 64, 68]], piano: 0.3, pianoVel: 0.46, scale: MINOR, pad: 0.18, bright: 600, bass: 'none', rain: 0.02, reverb: 0.8 },
  survival: { ...base, bpm: 78, chords: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 72], [48, 60, 64, 67, 72], [43, 59, 62, 67, 74]], piano: 0.26, pianoVel: 0.4, scale: MINOR, pad: 1, bright: 1200, bass: 'pulse', kick: 0.22, reverb: 0.6, level: 0.9 },
};
