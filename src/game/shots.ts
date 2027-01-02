import type { Character, GameState, HistoryEntry } from '../engine/types';

/** Who stands on the other side. */
export type Target = 'snitch' | 'debtor' | 'rival' | 'cop' | 'witness' | 'don' | 'known';
export interface ShotScene {
  /** hit: you and the target. street: two sides shooting. drive: shots from a passing car. */
  kind: 'hit' | 'street' | 'drive' | 'entry';
  /** entry only: who comes through the door of a trap house, and what happens inside. */
  by?: 'crew' | 'police' | 'rippers';
  then?: 'loot' | 'ambush' | 'away' | 'caught' | 'hands' | 'empty' | 'fight' | 'holds';
  target?: Target;
  woman?: boolean;
  /** Whoever took the time to prepare does it quietly. */
  quiet?: boolean;
  /** It goes wrong: someone else is waiting, the alarm goes and nobody fires. */
  trap?: boolean;
  /** You wear a balaclava here. */
  mask?: boolean;
  seed: number;
}

/** Outcomes in which shots really are fired: event.choice, and whether it went right (0) or wrong (1). */
const FIRED: Record<string, { kind: 'street' | 'drive'; mask?: boolean; only?: 0 | 1 }> = {
  'hit_attempt.duck': { kind: 'drive' },
  'hit_attempt.shield': { kind: 'drive' },
  'hit_hunted.stand': { kind: 'street' },
  'sys_gang_war.strike': { kind: 'street' },
  'sys_gang_war.talks': { kind: 'street', only: 1 },
  'mission_go.go': { kind: 'street', mask: true, only: 1 },
};
/** What you see when a trap house is entered: yours, or that of a rival. One entry per outcome: went right, went wrong. */
const DOOR: Record<string, { by: ShotScene['by']; then: [ShotScene['then'], ShotScene['then']?] }> = {
  'rip_go.in': { by: 'crew', then: ['loot', 'ambush'] },
  'trap_raid.flee': { by: 'police', then: ['away', 'caught'] },
  'trap_raid.flush': { by: 'police', then: ['hands', 'hands'] },
  'trap_raid.surrender': { by: 'police', then: ['hands'] },
  'trap_raid.blame': { by: 'police', then: ['empty'] },
  'trap_rip.door': { by: 'rippers', then: ['holds', 'hands'] },
  'trap_rip.fight': { by: 'rippers', then: ['fight', 'fight'] },
  'trap_rip.flee': { by: 'rippers', then: ['away'] },
  'trap_rip.give': { by: 'rippers', then: ['hands'] },
};
export const SHOT_MOMENTS = [...Object.keys(FIRED), ...Object.keys(DOOR), 'hit_go.do'];

/** The scene that belongs to an outcome, or null when there is nothing to show. Refusing, warning or faking never shows one. */
export function shotFor(s: GameState, h: HistoryEntry): ShotScene | null {
  if (h.k !== 'event') return null;
  const id = `${h.e}.${h.c}`;
  const seed = h.a * 31 + s.birthYear;
  if (id === 'hit_go.do') {
    if (h.o === 1) return { kind: 'hit', trap: true, seed };
    const friend: Character | undefined = s.chars[h.cast?.t ?? ''];
    return { kind: 'hit', target: friend ? 'known' : (String(h.vars?.hid ?? 'debtor') as Target), woman: friend?.gender === 'f', quiet: Number(h.vars?.prep ?? 0) > 0, seed };
  }
  const d = DOOR[id];
  if (d) return { kind: 'entry', by: d.by, then: d.then[h.o] ?? d.then[0], seed };
  const f = FIRED[id];
  return f && (f.only === undefined || f.only === h.o) ? { kind: f.kind, mask: f.mask, seed } : null;
}
