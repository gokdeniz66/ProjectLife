import { TRAPS } from '../content/assets';
import { arrest, endJob, milestone, queue, streetSense } from './core';
import { CITIES, GANGS } from './names';
import { chance, clamp, nice, pick, range } from './rng';
import type { GameState, Trap, Vars } from './types';

/** The trap house: something you build up, and can lose in one night. It stays numbers and choices; nothing explains how. */

export const trapSize = (t: Trap) => TRAPS[t.size]!;
export const otherCity = (s: GameState) => pick(s, CITIES.filter((c) => c !== s.hometown));

/** Chance that the police come through the door this year. */
export function raidChance(s: GameState) {
  const t = s.crime.trap;
  if (!t) return 0;
  return clamp((0.03 + s.crime.heat / 230 + t.size * 0.03 + t.talk * 0.05) * (t.secure.includes('lookout') ? 0.65 : 1) * (s.flags.c_cop ? 0.6 : 1), 0.02, 0.7);
}

export function openTrap(s: GameState) {
  s.crime.trap = { city: s.hometown, size: 0, secure: [], stock: 0, talk: 0, since: s.age };
  s.crime.left = false;
  s.crime.crimes += 1;
  s.flags.traps = (s.flags.traps ?? 0) + 1;
  milestone(s, 'trapOpened', undefined, { city: s.hometown });
}

export function loseTrap(s: GameState) {
  if (!s.crime.trap) return;
  s.crime.trap = null;
  milestone(s, 'trapLost');
}

/** One round in the kitchen. What you make yourself is worth more, and goes wrong more often. */
export function cookTrap(s: GameState, self: boolean): { ok: boolean; amt: number } {
  const t = s.crime.trap!;
  const d = trapSize(t);
  const ok = chance(s, self ? clamp(0.72 + (s.stats.intelligence - 50) / 250, 0.55, 0.9) : 0.88);
  s.crime.crimes += 1;
  if (!self) t.talk += 1;
  if (!ok) { const lost = self ? t.stock : 0; t.stock = 0 + (self ? 0 : t.stock); return { ok, amt: nice(lost) }; }
  const amt = nice(Math.min(d.room - t.stock, d.yield * range(s, 0.8, 1.2) * (self ? 1.45 : 1)));
  t.stock += amt;
  return { ok, amt };
}

export const SALES = {
  street: { part: 0.6, price: 1, heat: 9 },
  regulars: { part: 0.6, price: 0.85, heat: 4 },
  bulk: { part: 1, price: 0.7, heat: 3 },
} as const;
export type Sale = keyof typeof SALES;

export function sellTrap(s: GameState, how: Sale): number {
  const t = s.crime.trap!;
  const from = t.stock * SALES[how].part;
  t.stock = Math.round(t.stock - from);
  return nice(from * SALES[how].price);
}

/** Every visit, every sale and every year may be the night someone comes. */
export function trouble(s: GameState, police: number, rival: number) {
  const t = s.crime.trap;
  if (!t || s.prison || s.scheduled.some((e) => e.id === 'trap_raid' || e.id === 'trap_rip')) return;
  if (chance(s, police)) queue(s, 'trap_raid', 0, {}, { city: t.city });
  else if (chance(s, rival)) queue(s, 'trap_rip', 0, {}, { city: t.city, rival: rivalName(s) });
}

export const rivalName = (s: GameState) => s.crime.gang?.rival ?? pick(s, GANGS);

export function trapYear(s: GameState) {
  const t = s.crime.trap;
  if (!t || s.prison) return;
  s.crime.heat = clamp(s.crime.heat + trapSize(t).heat);
  // In a short life the house runs by itself between two moments.
  if (s.mode === 'short') {
    s.crime.dirty += nice(trapSize(t).yield * range(s, 0.5, 0.8));
    s.crime.rep = clamp(s.crime.rep + 1);
  }
  trouble(s, raidChance(s), 0.07 + t.size * 0.02 + (s.crime.gang?.tension ?? 20) / 500);
}

export const caughtDealing = (s: GameState, evidence: number, cut = 0) => {
  const [lo, hi] = TRAPS[s.crime.trap?.size ?? 0]!.years;
  loseTrap(s);
  arrest(s, 'trafficking', [Math.max(1, lo - cut), Math.max(1, hi - cut)], evidence);
};

/** You got away, and now your name is on a list. */
export function becomeWanted(s: GameState, charge = 'trafficking') {
  loseTrap(s);
  s.flags.wanted = s.age;
  s.flags.wanted_hid = 0;
  s.flags.wanted_robbery = charge === 'robbery' ? 1 : 0;
  if (s.job) endJob(s);
  s.education.current = null;
  s.crime.heat = clamp(s.crime.heat + 15);
  milestone(s, 'wanted');
  s.scheduled = s.scheduled.filter((e) => e.id !== 'wanted_life');
  queue(s, 'wanted_life', 1);
}

export function clearWanted(s: GameState) {
  for (const k of ['wanted', 'wanted_hid', 'wanted_robbery']) delete s.flags[k];
  s.scheduled = s.scheduled.filter((e) => e.id !== 'wanted_life');
}

export function caughtWanted(s: GameState, cut = 0) {
  const charge = s.flags.wanted_robbery ? 'robbery' : 'trafficking';
  clearWanted(s);
  arrest(s, charge, [Math.max(1, 3 - cut), Math.max(1, 6 - cut)], 85);
}

/* ------------------------------------------------ somebody else's house */

export const ripLevel = (s: GameState) => (s.crime.rep >= 60 ? 2 : s.crime.rep >= 30 ? 1 : 0);
export const ripLoot = (s: GameState) => TRAPS[ripLevel(s)]!.loot;
export const ripOdds = (s: GameState, prep: number) =>
  clamp(0.5 - ripLevel(s) * 0.05 + (streetSense(s) - 50) / 160 + (s.crime.gang ? (s.crime.gang.loyalty - 50) / 320 : -0.05) + prep / 100, 0.08, 0.9);

export function startRip(s: GameState) {
  s.flags.rip_at = s.age;
  s.crime.crimes += 1;
  const vars: Vars = { city: chance(s, 0.4) ? s.hometown : otherCity(s), rival: rivalName(s), prep: 0 };
  queue(s, 'rip_plan', 0, {}, vars);
}
