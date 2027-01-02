import { breakUp, leaveCrime, queue } from '../../engine/core';
import { byKind, changeRel, partnerOf } from '../../engine/people';
import { chance, clamp, int, nice, range } from '../../engine/rng';
import { becomeWanted, caughtDealing, caughtWanted, clearWanted, loseTrap, openTrap, otherCity, ripLoot, ripOdds, rivalName, trapSize } from '../../engine/trap';
import { die } from '../../engine/core';
import type { Cast, EventDef, GameState, Vars } from '../../engine/types';
import { crimeRank } from '../../engine/core';

/** The trap house, the raid, the chase and the years on the run. Abstract on purpose: no substance has a name, no step is explained. */
const ev = (id: string, cat: EventDef['cat'], rest: Omit<EventDef, 'id' | 'cat' | 'age'>): EventDef => ({ id, cat, age: [14, 110], w: 0, cd: 0, ...rest });
const trap = (s: GameState) => s.crime.trap;
const has = (s: GameState, k: string) => !!trap(s)?.secure.includes(k);
const edge = (v: Vars) => Number(v.edge ?? 0);
const fatal = (s: GameState) => { if (s.stats.health < 8) die(s, 'violence'); };
const empty = (s: GameState) => { if (trap(s)) trap(s)!.stock = 0; };
const chase = (s: GameState, v: Vars, gain: number) => queue(s, 'chase_start', 0, {}, { ...v, edge: gain });
const onward = (gain: number) => (s: GameState, c: Cast, v: Vars) => queue(s, 'chase_end', 0, c, { ...v, edge: edge(v) + gain });
/** Whoever leads the chase, it ends the same two ways. */
const away = (s: GameState, _c: Cast, v: Vars) => becomeWanted(s, String(v.charge ?? 'trafficking'));
const caught = (s: GameState, _c: Cast, v: Vars) => { if (v.charge === 'robbery') { s.flags.wanted_robbery = 1; caughtWanted(s); } else caughtDealing(s, 82); };
/** Running costs years. Hiding long enough makes a name fade from the list. */
const hide = (years: number) => (s: GameState) => {
  s.flags.wanted_hid = (s.flags.wanted_hid ?? 0) + years;
  if (s.flags.wanted_hid >= 3) { clearWanted(s); queue(s, 'wanted_over', 0); } else queue(s, 'wanted_life', 1);
};
const dealing = (s: GameState) => !!trap(s) && !s.prison;
const stop = (s: GameState) => { loseTrap(s); if (!s.crime.gang) leaveCrime(s); };

export const trapEvents: EventDef[] = [
  /* ---- the raid */
  ev('trap_raid', 'police', { where: 'free', choices: [
    { id: 'flee', p: (s) => clamp(0.34 + (s.stats.health - 50) / 250 + (has(s, 'exit') ? 0.25 : 0) + (has(s, 'camera') ? 0.1 : 0), 0.1, 0.9), fx: { hp: -3, con: 3, major: true, do: (s, _c, v) => chase(s, v, has(s, 'exit') ? 15 : 5) },
      lose: { hp: -7, major: true, do: (s) => caughtDealing(s, 80) } },
    { id: 'flush', p: (s) => 0.32 + (has(s, 'door') ? 0.3 : 0) + (has(s, 'camera') ? 0.08 : 0), fx: { heat: -14, hap: -3, major: true, do: empty }, lose: { hap: -7, major: true, do: (s) => caughtDealing(s, 50, 1) } },
    { id: 'surrender', fx: { hap: -5, rep: 1, major: true, do: (s) => caughtDealing(s, 74, 1) } },
    { id: 'blame', if: (s) => byKind(s, 'contact').some((c) => !c.away), fx: { hap: -12, rep: -4, loyal: -22, heat: -10, major: true, do: (s) => {
      const c = byKind(s, 'contact').find((x) => !x.away);
      if (c) { c.away = 'prison'; changeRel(s, c.id, -75); }
      loseTrap(s);
      if (chance(s, 0.6)) queue(s, 'snitch_revenge', int(s, 2, 6)); } } } ] }),
  ev('trap_rip', 'crime', { where: 'free', choices: [
    { id: 'door', if: (s) => has(s, 'door'), p: 0.72, fx: { con: 3, crim: 3, tension: 8 }, lose: { hp: -12, hap: -6, do: empty } },
    { id: 'fight', p: (s) => clamp(0.3 + ((s.crime.rep + s.stats.health) / 2 - 40) / 130 + (has(s, 'camera') ? 0.1 : 0), 0.1, 0.85), fx: { crim: 9, con: 6, heat: 9, tension: 14, hp: -5, major: true },
      lose: { hp: -34, hap: -10, flag: 'scar', major: true, do: (s) => { empty(s); fatal(s); } } },
    { id: 'flee', fx: { crim: -3, hap: -4, do: empty } },
    { id: 'give', fx: { crim: -6, hap: -6, tension: -8, do: empty } } ] }),
  ev('trap_sting', 'police', { where: 'free', choices: [
    { id: 'run', p: ['hp', 0.48], fx: { con: 4, hp: -3, major: true, do: (s, _c, v) => chase(s, v, 0) }, lose: { hp: -6, major: true, do: (s) => caughtDealing(s, 88) } },
    { id: 'bluff', p: ['con', 0.34], fx: { con: 6, heat: 12, major: true }, lose: { hap: -8, major: true, do: (s) => caughtDealing(s, 84) } },
    { id: 'hands', fx: { hap: -4, major: true, do: (s) => caughtDealing(s, 80, 1) } } ] }),

  /* ---- the chase */
  ev('chase_start', 'police', { where: 'free', cast: { f: 'closest?' }, choices: [
    { id: 'roofs', p: ['hp', 0.6], fx: { con: 3, do: onward(22) }, lose: { hp: -16, do: onward(-4) } },
    { id: 'car', p: ['street', 0.58], fx: { con: 3, heat: 5, do: onward(18) }, lose: { hp: -10, heat: 8, do: onward(-6) } },
    { id: 'friend', if: (_s, c) => !!c.f, p: (s, c) => clamp(0.35 + (s.chars[c.f!]!.rel - 40) / 110, 0.2, 0.9), fx: { rel: { f: -6 }, do: onward(28) }, lose: { rel: { f: -24 }, hap: -7, do: onward(-10) } } ] }),
  ev('chase_end', 'police', { where: 'free', choices: [
    { id: 'wait', p: (_s, _c, v) => clamp(0.5 + edge(v) / 100, 0.15, 0.9), fx: { hap: 3, con: 5, major: true, cine: 'survival', flag: 'escaped', do: away }, lose: { hap: -9, major: true, do: caught } },
    { id: 'train', p: (s, _c, v) => clamp(0.38 + edge(v) / 100 + (s.stats.confidence - 50) / 180, 0.12, 0.9), fx: { con: 9, major: true, cine: 'survival', flag: 'escaped', do: away }, lose: { hap: -9, major: true, do: caught } },
    { id: 'stop', fx: { hap: 1, hp: 1, major: true, do: caught } } ] }),

  /* ---- wanted */
  ev('wanted_life', 'police', { where: 'free', if: (s) => !!s.flags.wanted, vars: (s) => ({ city: otherCity(s) }), choices: [
    { id: 'hide', p: 0.86, fx: { heat: -20, hap: -7, cash: -3000, do: (s) => { for (const c of Object.values(s.chars)) if (c.alive && c.rel >= 50) changeRel(s, c.id, -4); hide(s.mode === 'short' ? 3 : 1)(s); } }, lose: { hap: -8, major: true, do: (s) => caughtWanted(s) } },
    { id: 'abroad', p: 0.64, fx: { heat: -50, hap: -6, con: 6, cash: -12000, flag: 'new_name', major: true, do: (s) => {
      clearWanted(s); s.crime.gang = null; s.crime.rackets = [];
      const p = partnerOf(s);
      for (const c of Object.values(s.chars)) if (c.alive) c.rel = clamp(c.rel - 28);
      if (p && p.rel < 35) breakUp(s, p.id); } }, lose: { hap: -12, major: true, do: (s) => caughtWanted(s) } },
    { id: 'normal', p: 0.68, fx: { hap: 5, con: 4, do: hide(1) }, lose: { hap: -10, major: true, do: (s) => caughtWanted(s) } },
    { id: 'turn', fx: { hap: 7, rep: 4, major: true, do: (s) => caughtWanted(s, 2) } } ] }),
  ev('wanted_over', 'achievement', { where: 'free', choices: [
    { id: 'walk', fx: { hap: 14, con: 4, milestone: 'wantedOver', major: true } },
    { id: 'call', fx: { hap: 11, milestone: 'wantedOver', major: true, do: (s) => { for (const c of byKind(s, 'mother', 'father', 'sibling', 'partner', 'spouse', 'child')) changeRel(s, c.id, 12); } } } ] }),

  /* ---- what it costs */
  ev('trap_overdose', 'crime', { where: 'free', cast: { n: 'new:acquaintance:grown' }, choices: [
    { id: 'stop', fx: { hap: -5, rep: 3, major: true, do: (s, c) => { dead(s, c); stop(s); } } },
    { id: 'family', fx: { dirty: -12000, hap: -11, major: true, do: dead } },
    { id: 'silent', fx: { hap: -17, crim: 2, major: true, do: dead } } ] }),
  ev('trap_found', 'family', { w: 2.4, cd: 9, where: 'free', if: dealing, cast: { p: 'closest' }, choices: [
    { id: 'truth', p: (s, c) => clamp(0.3 + (s.chars[c.p!]!.rel - 50) / 90, 0.1, 0.8), fx: { rel: { p: 6 }, hap: 4, con: 2 }, lose: { rel: { p: -32 }, hap: -9, major: true } },
    { id: 'lie', fx: { rel: { p: -14 }, hap: -4 } },
    { id: 'stop', fx: { rel: { p: 24 }, hap: 8, rep: 3, major: true, do: stop } } ] }),
  ev('trap_taste', 'health', { w: 2, cd: 8, where: 'free', if: dealing, choices: [
    { id: 'no', fx: { con: 3, hp: 1 } },
    { id: 'once', p: 0.45, fx: { hap: 7, addict: 8 }, lose: { hap: 5, addict: 30, hp: -7, major: true } },
    { id: 'rule', fx: { loyal: 4, con: 2, heat: -2 } } ] }),
  ev('trap_cook', 'crime', { w: (s) => 1 + (trap(s)?.talk ?? 0), cd: 4, where: 'free', if: (s) => dealing(s) && trap(s)!.talk > 0, choices: [
    { id: 'pay', fx: { dirty: -9000, hap: -1, do: (s) => { if (trap(s)) trap(s)!.talk = 0; } } },
    { id: 'scare', p: ['street', 0.52], fx: { crim: 4, hap: -4, do: (s) => { if (trap(s)) trap(s)!.talk = 0; } }, lose: { heat: 16, hap: -4, do: (s) => { if (trap(s)) trap(s)!.talk += 2; } } },
    { id: 'send', fx: { hap: 3, rep: 1, dirty: -4000, do: (s) => { if (trap(s)) trap(s)!.talk = Math.max(0, trap(s)!.talk - 1); } } } ] }),
  ev('trap_neighbour', 'crime', { w: 1.8, cd: 7, where: 'free', if: dealing, choices: [
    { id: 'soup', p: ['con', 0.55], fx: { heat: -8, hap: 3 }, lose: { heat: 8 } },
    { id: 'pay', fx: { dirty: -3000, heat: -6, hap: -1 } },
    { id: 'move', fx: { dirty: -6000, heat: -14, do: (s) => { if (trap(s)) trap(s)!.city = otherCity(s); } } } ] }),

  /* ---- a rival's house */
  ev('rip_plan', 'crime', { where: 'free', choices: [
    { id: 'watch', fx: { hp: -1, do: (s, _c, v) => queue(s, 'rip_go', 0, {}, { ...v, prep: 12 }) } },
    { id: 'crew', if: (s) => !!s.crime.gang, fx: { loyal: 5, do: (s, _c, v) => queue(s, 'rip_go', 0, {}, { ...v, prep: 10, share: 1 }) } },
    { id: 'now', fx: { con: 3, do: (s, _c, v) => queue(s, 'rip_go', 0, {}, { ...v, prep: -4 }) } },
    { id: 'off', fx: { hap: 2, crim: -1 } } ] }),
  ev('rip_go', 'crime', { where: 'free', choices: [
    { id: 'in', p: (s, _c, v) => ripOdds(s, Number(v.prep ?? 0)), fx: { crim: 8, con: 5, tension: 22, heat: 7, hap: 3, major: true, do: (s, _c, v) => {
      const [lo, hi] = ripLoot(s);
      const amt = nice(range(s, lo, hi) * (v.share ? 0.8 : 1));
      queue(s, 'rip_loot', 0, {}, { ...v, amt });
      if (chance(s, 0.55)) { if (trap(s)) queue(s, 'trap_rip', 1, {}, { city: trap(s)!.city, rival: String(v.rival) }); else queue(s, 'snitch_revenge', int(s, 1, 3)); } } },
      lose: { tension: 14, hap: -4, major: true, do: (s, _c, v) => queue(s, 'rip_trouble', 0, {}, { ...v }) } },
    { id: 'off', fx: { hap: 1, con: -2, loyal: -4 } } ] }),
  ev('rip_loot', 'crime', { where: 'free', choices: [
    { id: 'money', fx: { amtDirty: 1 } },
    { id: 'stock', if: (s) => !!trap(s) && trap(s)!.stock < trapSize(trap(s)!).room, fx: { amtDirty: 0.5, do: (s, _c, v) => { const t = trap(s); if (t) t.stock = Math.min(trapSize(t).room, t.stock + Number(v.amt) * 0.9); } } },
    { id: 'burn', fx: { amtDirty: 0.5, hap: 7, rep: 4, crim: 3, tension: 8, major: true } } ] }),
  ev('rip_trouble', 'crime', { where: 'free', choices: [
    { id: 'run', p: ['hp', 0.58], fx: { hp: -4, con: 2 }, lose: { hp: -26, hap: -6, flag: 'scar', major: true, do: fatal } },
    { id: 'fight', p: ['street', 0.46], fx: { crim: 10, heat: 12, hp: -6, con: 6, major: true }, lose: { hp: -38, hap: -8, flag: 'scar', major: true, do: fatal } },
    { id: 'sirens', p: 0.5, fx: { heat: 10, hap: -2 }, lose: { heat: 12, major: true, do: (s, _c, v) => queue(s, 'chase_start', 0, {}, { ...v, edge: 0, charge: 'robbery' }) } } ] }),

  /* ---- a short life gets it as one turn in the road */
  { id: 'x_trap', cat: 'crime', age: [18, 58], w: 0, cd: 13, if: (s) => !trap(s) && !s.prison && !s.flags.wanted && !s.crime.left && crimeRank(s) >= 2, vars: (s) => ({ rival: rivalName(s), town: s.hometown }), choices: [
    { id: 'self', p: (s) => clamp(0.72 + (s.stats.intelligence - 50) / 250, 0.55, 0.9), fx: { dirty: 14000, crim: 8, heat: 8, con: 4, major: true, do: (s) => { openTrap(s); s.crime.trap!.size = s.crime.rep >= 40 ? 1 : 0; } }, lose: { hp: -16, hap: -6, heat: 10, major: true } },
    { id: 'cook', fx: { dirty: 5000, crim: 6, heat: 6, major: true, do: (s) => { openTrap(s); s.crime.trap!.size = s.crime.rep >= 40 ? 1 : 0; s.crime.trap!.talk = 1; s.crime.trap!.secure = ['lookout']; } } },
    { id: 'rip', fx: { do: (s) => queue(s, 'rip_go', 0, {}, { city: s.hometown, rival: rivalName(s), prep: 4 }) } },
    { id: 'no', fx: { hap: 3, rep: 1 } } ] },
];

function dead(s: GameState, c: Cast) {
  const n = s.chars[c.n ?? ''];
  if (n) { n.alive = false; n.diedAtAge = s.age; }
}
