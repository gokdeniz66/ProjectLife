import { HITS, LIFE, hitById } from '../content/assets';
import { arrest, milestone, queue, streetSense } from './core';
import { query } from './people';
import { chance, clamp, int, nice } from './rng';
import type { Cast, GameState, Vars } from './types';

/** The contract killer's path. It stays a story about what it costs: who it is, what you choose, and what comes back. */

export const hitsOf = (s: GameState) => s.flags.hits ?? 0;
/** The name people whisper: it grows with the number of contracts carried out. 0 = nobody knows you yet. */
export const aliasOf = (s: GameState) => { const n = hitsOf(s); return n >= 8 ? 4 : n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0; };
/** Fame makes every next contract dearer. */
export const hitPay = (s: GameState, id: string) => nice(hitById(id).pay * (1 + Math.min(0.75, hitsOf(s) * 0.15)));

export function hitOdds(s: GameState, id: string, prep: number) {
  return clamp(hitById(id).base + (streetSense(s) - 50) / 160 + Math.min(0.12, hitsOf(s) * 0.03) + prep / 100 - s.crime.heat / 420, 0.06, 0.92);
}

export function hitBlock(s: GameState, id: string) {
  const h = HITS.find((x) => x.id === id);
  if (!h) return 'none' as const;
  if (s.prison) return 'prison' as const;
  if (s.age < 21) return 'age' as const;
  if (s.crime.left || s.crime.rep < h.rep || hitsOf(s) < (h.hits ?? 0)) return 'rank' as const;
  const last = s.seen[`hit_${id}`];
  if (s.flags.contract_at === s.age || (last !== undefined && (h.once || s.age - last < 4))) return 'done' as const;
  return null;
}

/** Someone slides a photograph across the table. Now and then it shows a face from your own past. */
export function startHit(s: GameState, id: string) {
  s.flags.contract_at = s.age;
  const vars: Vars = { hid: id, target: `@targets.${id}`, amt: hitPay(s, id), prep: 0 };
  const friend = hitsOf(s) >= 1 && s.seen.hit_known === undefined ? query(s, 'oldfriend')[0] ?? query(s, 'friend')[0] : undefined;
  if (friend && chance(s, 0.3)) queue(s, 'hit_known', 0, { t: friend.id }, vars);
  else queue(s, `hit_${id}`, 0, {}, vars);
}

/** A contract carried out: paid at once, and paid for much longer. */
export function killed(s: GameState, cast: Cast, vars: Vars) {
  const h = hitById(String(vars.hid));
  const was = aliasOf(s);
  s.flags.hits = hitsOf(s) + 1;
  s.flags.hit_at = s.age;
  s.crime.crimes += 1;
  s.crime.dirty += Number(vars.amt);
  s.crime.rep = clamp(s.crime.rep + h.crim);
  s.crime.heat = clamp(s.crime.heat + h.heat);
  const t = s.chars[cast.t ?? ''];
  if (t) { t.alive = false; t.diedAtAge = s.age; }
  if (aliasOf(s) > was) milestone(s, 'alias', undefined, { alias: `@alias.${aliasOf(s)}` });
  if (!s.scheduled.some((e) => e.id === 'hit_dream')) queue(s, 'hit_dream', int(s, 1, 2));
  if (s.seen.hit_child === undefined && !s.scheduled.some((e) => e.id === 'hit_child') && chance(s, 0.5)) queue(s, 'hit_child', int(s, 8, 15));
  if (h.id === 'rival' && chance(s, 0.6)) queue(s, 'snitch_revenge', int(s, 1, 3));
  if (h.id === 'cop') queue(s, 'hit_manhunt', 0);
  if (h.id === 'don') queue(s, 'hit_hunted', 1);
}

/** Fifteen years to life, and sooner life for the heavier targets or a second time. */
export function caughtKilling(s: GameState, id?: string) {
  const heavy = id ? hitById(id).heat >= 40 : hitsOf(s) >= 3;
  const again = s.crime.convictions.some((c) => c.charge === 'murder');
  arrest(s, 'murder', chance(s, (heavy ? 0.35 : 0.08) + (again ? 0.4 : 0)) ? [LIFE, LIFE] : [15, 25], int(s, 62, 88));
}
