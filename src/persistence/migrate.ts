import { SAVE_VERSION } from '../engine/life';
import type { GameState } from '../engine/types';

type Raw = Record<string, unknown>;
/** The invented towns of earlier versions, and where they are now. */
const MOVED: Record<string, string> = { Havenrade: 'Rotterdam', Oosterveld: 'Enschede', Lindenholt: 'Nijmegen', Merwestad: 'Dordrecht', Duinoord: 'Den Haag', Kromhaven: 'Vlissingen', 'Veldhoven-Zuid': 'Eindhoven', 'Sint Aleida': 'Den Bosch' };
/** Step n lifts a save from version n to n+1. Never edit a step that has shipped; add a new one. */
const STEPS: Record<number, (raw: Raw) => Raw> = {
  // Version 0 was the prototype format, before fame and the wealth log existed.
  0: (raw) => ({ fame: 0, wealthLog: [], happyLog: [], lowWealth: 0, prisonYears: 0, ...raw, v: 1 }),
  // Version 2: the player is always a man who falls for women. People already in a life stay who they are.
  1: ({ orientation: _, ...raw }) => ({
    ...raw, v: 2,
    history: Array.isArray(raw.history) ? raw.history.map((h: Raw) => (h?.e === 'first_crush' ? { ...h, c: h.c === 'both' ? 'keep' : 'write' } : h)) : raw.history,
  }),
  // Version 3: the game moved to real Dutch cities, and the underworld got trap houses.
  2: (raw) => {
    const moved = JSON.parse(JSON.stringify(raw).replace(/"(town|hometown)":"([^"]+)"/g, (all, k: string, town: string) => (MOVED[town] ? `"${k}":"${MOVED[town]}"` : all))) as Raw;
    return { ...moved, v: 3, crime: { ...(moved.crime as Raw), trap: null } };
  },
};

const isObj = (v: unknown): v is Raw => !!v && typeof v === 'object' && !Array.isArray(v);
const nums = (o: unknown, keys: string[]) => isObj(o) && keys.every((k) => typeof o[k] === 'number' && Number.isFinite(o[k]));

/** Shape check for data that may come from a file somebody edited. */
export function looksValid(s: unknown): s is GameState {
  if (!isObj(s)) return false;
  return typeof s.id === 'string' && typeof s.name === 'string' && typeof s.surname === 'string' && typeof s.alive === 'boolean'
    && nums(s, ['v', 'rng', 'nextUid', 'age', 'cash', 'debt', 'invested', 'planned', 'resolved', 'energy', 'birthYear', 'fame'])
    && nums(s.stats, ['health', 'happiness', 'intelligence', 'confidence', 'appearance', 'reputation'])
    && isObj(s.chars) && Object.values(s.chars).every((c) => nums(c, ['age', 'rel', 'metAge']) && typeof (c as Raw).first === 'string' && Array.isArray((c as Raw).traits) && Array.isArray((c as Raw).memories))
    && isObj(s.crime) && nums(s.crime, ['rep', 'heat', 'dirty']) && isObj(s.education) && isObj(s.flags) && isObj(s.seen)
    && ['history', 'scheduled', 'milestones', 'achievements', 'properties', 'businesses', 'cines', 'wealthLog', 'happyLog', 'jobHistory', 'yearCats'].every((k) => Array.isArray(s[k]));
}

/** Returns an up-to-date save, or null when it is unreadable or from a newer version of the game. */
export function migrate(input: unknown): GameState | null {
  if (!isObj(input)) return null;
  let raw: Raw = input;
  let v = typeof raw.v === 'number' ? raw.v : 0;
  while (v < SAVE_VERSION) {
    const step = STEPS[v];
    if (!step) return null;
    raw = step(raw);
    v = raw.v as number;
  }
  return v === SAVE_VERSION && looksValid(raw) ? raw : null;
}
