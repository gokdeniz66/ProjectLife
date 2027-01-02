import { die, leaveCrime, queue } from '../../engine/core';
import { caughtKilling, hitOdds, killed } from '../../engine/hitman';
import { wrongMan } from '../../engine/underworld';
import { changeRel } from '../../engine/people';
import { chance, clamp, int } from '../../engine/rng';
import type { Cast, ChoiceDef, EventDef, GameState, Vars } from '../../engine/types';
import { HITS } from '../assets';

/** Contracts. Nothing here describes a method: only who it is, what you decide and what it does to you. */
const hit = (id: string, rest: Omit<EventDef, 'id' | 'cat' | 'age' | 'w'>, cat: EventDef['cat'] = 'crime'): EventDef => ({ id, cat, age: [18, 110], w: 0, cd: 0, ...rest });
const prep = (v: Vars) => Number(v.prep ?? 0);
const on = (s: GameState, c: Cast, v: Vars, next: string, extra = 0) => queue(s, next, 0, c, { ...v, prep: prep(v) + extra });
const angry = (s: GameState, odds: number) => { if (chance(s, odds)) queue(s, 'snitch_revenge', int(s, 1, 3)); };
const gone = (s: GameState, c: Cast) => { const t = s.chars[c.t ?? '']; if (t) t.away = 'abroad'; };
const thanks = (s: GameState) => queue(s, 'hit_thanks', int(s, 3, 9));
const fatal = (s: GameState) => { if (s.stats.health < 10) die(s, 'violence'); };

/** The same four ways out of every contract. With a friend as the target everything weighs more. */
const offer = (known: boolean): ChoiceDef[] => [
  { id: 'do', fx: { hap: known ? -8 : -3, do: (s, c, v) => (v.hid === 'witness' ? on(s, c, v, 'hit_go', -4) : on(s, c, v, 'hit_prep')) } },
  { id: 'refuse', fx: { crim: -3, hap: known ? -6 : 3, do: (s, c) => { const t = s.chars[c.t ?? '']; if (t && chance(s, 0.5)) { t.alive = false; t.diedAtAge = s.age; } } } },
  { id: 'warn', p: known ? 0.72 : 0.55, fx: { hap: known ? 12 : 7, rep: 4, crim: -5, ...(known ? { rel: { t: 40 } } : {}), major: true, do: (s, c) => { gone(s, c); thanks(s); } },
    lose: { hap: known ? 4 : 2, crim: -10, major: true, do: (s, c) => { gone(s, c); queue(s, 'snitch_revenge', int(s, 1, 2)); } } },
  { id: 'fake', p: ['int', known ? 0.48 : 0.4], fx: { amtDirty: 1, hap: 6, con: 5, crim: 5, heat: 6, ...(known ? { rel: { t: 30 } } : {}), major: true, do: (s, c) => { gone(s, c); thanks(s); } },
    lose: { crim: -14, hap: -6, major: true, do: (s, c) => { gone(s, c); queue(s, 'snitch_revenge', 1); } } },
];

export const hitman: EventDef[] = [
  ...HITS.map((h) => hit(`hit_${h.id}`, { choices: offer(false) })),
  hit('hit_known', { cast: { t: 'friend' }, choices: offer(true) }),
  hit('hit_prep', { choices: [
    { id: 'wait', fx: { hap: -4, do: (s, c, v) => on(s, c, v, 'hit_go', 12) } },
    { id: 'tonight', fx: { con: 2, do: (s, c, v) => on(s, c, v, 'hit_go') } },
    { id: 'off', fx: { hap: 5, crim: -5, do: (s) => angry(s, 0.25) } } ] }),
  hit('hit_go', { choices: [
    { id: 'do', p: (s, _c, v) => hitOdds(s, String(v.hid), prep(v)), fx: { hap: -13, major: true, do: (s, c, v) => { killed(s, c, v); if (!c.t && wrongMan(s, prep(v))) queue(s, 'uw_wrong', 0, {}, { amt: Number(v.amt) }); } },
      lose: { hap: -10, major: true, do: (s, c, v) => { s.crime.heat = clamp(s.crime.heat + 20); on(s, c, v, 'hit_escape'); } } },
    { id: 'cannot', fx: { hap: 6, con: -3, crim: -8, major: true, do: (s) => angry(s, 0.4) } } ] }),
  hit('hit_escape', { choices: [
    { id: 'run', p: ['hp', 0.42], fx: { hp: -8, hap: -4, cine: 'survival', flag: 'survived', major: true }, lose: { hp: -12, major: true, do: (s, _c, v) => caughtKilling(s, String(v.hid)) } },
    { id: 'client', p: ['street', 0.42], fx: { dirty: -20000, crim: -4, major: true }, lose: { hap: -6, major: true, do: (s, _c, v) => caughtKilling(s, String(v.hid)) } },
    { id: 'wait', fx: { hap: -2, major: true, do: (s, _c, v) => caughtKilling(s, String(v.hid)) } } ] }, 'police'),

  /* what stays behind */
  hit('hit_dream', { choices: [
    { id: 'lie', fx: { hap: -7, hp: -3 } },
    { id: 'help', fx: { cash: -800, hap: 3, con: -1 } },
    { id: 'drink', fx: { hap: -1, addict: 16, hp: -3 } },
    { id: 'stop', if: (s) => !s.crime.left, fx: { hap: 8, rep: 3, major: true, do: leaveCrime } } ] }, 'health'),
  hit('hit_child', { cast: { k: 'new:acquaintance:grown' }, choices: [
    { id: 'truth', p: 0.5, fx: { hap: -8, con: 3, rep: 3, major: true }, lose: { hap: -12, major: true, do: (s) => caughtKilling(s) } },
    { id: 'deny', fx: { hap: -12, con: -4, major: true } },
    { id: 'money', if: (s) => s.cash >= 25000, fx: { cash: -25000, hap: -5, rel: { k: -20 }, major: true } },
    { id: 'police', fx: { hap: 6, rep: 8, major: true, do: (s) => caughtKilling(s) } } ] }, 'crime'),
  hit('hit_manhunt', { choices: [
    { id: 'hide', fx: { heat: -22, hap: -8, cash: -6000, do: (s) => { for (const c of Object.values(s.chars)) if (c.alive && c.rel >= 50) changeRel(s, c.id, -6); } } },
    { id: 'alibi', p: ['int', 0.5], fx: { heat: -32, con: 4, major: true }, lose: { hap: -8, major: true, do: (s) => caughtKilling(s, 'cop') } },
    { id: 'buy', if: (s) => s.crime.dirty >= 80000, fx: { dirty: -80000, heat: -28 } } ] }, 'police'),
  hit('hit_hunted', { choices: [
    { id: 'vanish', fx: { hap: -12, cash: -20000, heat: -20, flag: 'new_name', major: true, do: (s) => { for (const c of Object.values(s.chars)) if (c.alive) c.rel = clamp(c.rel - 25); } } },
    { id: 'stand', p: ['street', 0.42], fx: { crim: 12, con: 8, hp: -6, major: true, cine: 'survival', flag: 'survived' }, lose: { hp: -46, hap: -10, flag: 'scar', major: true, do: fatal } },
    { id: 'deal', p: ['con', 0.4], fx: { con: 5, major: true, do: (s) => { s.crime.dirty = Math.round(s.crime.dirty * 0.5); } }, lose: { hp: -30, major: true, do: (s) => { s.crime.dirty = Math.round(s.crime.dirty * 0.5); fatal(s); } } } ] }),
  hit('hit_thanks', { choices: [
    { id: 'read', fx: { hap: 11, major: true } },
    { id: 'burn', fx: { hap: 5, heat: -4 } } ] }, 'fortune'),
];
