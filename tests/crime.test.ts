import { expect, it } from 'vitest';
import { HITS, isLife, LIFE, MISSIONS, PETTY, RACKETS } from '../src/content/assets';
import { act, actionBlock } from '../src/engine/actions';
import { convict } from '../src/engine/core';
import { choose, pump } from '../src/engine/director';
import { hitPay } from '../src/engine/hitman';
import { addChar } from '../src/engine/people';
import { createLife, serveTime } from '../src/engine/life';
import { buildReport } from '../src/engine/report';
import type { GameState } from '../src/engine/types';
import { live } from './helpers';

/** A grown man with nothing planned, high up in the underworld. */
const boss = (seed = 1): GameState => {
  const s = createLife('Sam de Vries', seed * 7717, 1_800_000_000_000);
  Object.assign(s, { age: 35, current: null, cines: [], scheduled: [], planned: 0, resolved: 0, energy: 5, cash: 2_000_000 });
  s.stats = { ...s.stats, health: 90, happiness: 70, intelligence: 80, confidence: 80 };
  s.crime.rep = 90;
  s.crime.gang = { name: 'A', leader: true, members: 20, loyalty: 90, territory: 70, rival: 'B', tension: 10, joined: 20 };
  return s;
};

it('pays what it promises and never more', () => {
  for (const p of PETTY) for (let seed = 1; seed <= 15; seed++) {
    const s = boss(seed); const name = s.stats.reputation;
    expect(actionBlock(s, `petty_${p.id}`)).toBeNull();
    act(s, `petty_${p.id}`);
    expect(s.crime.dirty).toBeLessThanOrEqual(p.max);
    if (p.id === 'debts' && s.crime.dirty) expect(s.stats.reputation).toBeLessThan(name);
  }
});

it('opens every big job, and the race has a story of its own', () => {
  for (const m of MISSIONS) {
    const s = boss();
    act(s, 'mission', m.id); pump(s);
    expect(s.current?.id).toBe(m.id === 'race' ? 'mission_race' : 'mission_plan');
  }
  let won = 0; let caught = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const s = boss(seed);
    act(s, 'mission', 'race'); pump(s);
    choose(s, 'car'); pump(s); choose(s, 'go'); pump(s);
    if (s.current?.id === 'mission_race_stop') { choose(s, 'park'); pump(s); expect(s.current?.vars.chargeId).toBe('racing'); caught++; } else { expect(s.crime.dirty).toBeLessThanOrEqual(60000); expect(s.crime.dirty).toBeGreaterThan(0); won++; }
  }
  expect(won).toBeGreaterThan(0); expect(caught).toBeGreaterThan(0);
});

it('launders more through a nightclub', () => {
  const clean = (rackets: string[]) => { const s = boss(); s.crime.dirty = 400000; s.crime.rackets = rackets; const c = s.cash; act(s, 'launder'); return s.cash - c; };
  expect(RACKETS.find((r) => r.id === 'nightclub')?.front).toBe(true);
  expect(clean(['nightclub'])).toBeGreaterThan(clean(['cars']) * 1.3);
});

it('keeps contracts for adults with a name, one a year', () => {
  const s = boss();
  s.age = 20; expect(actionBlock(s, 'contract', 'snitch')).toBe('age');
  s.age = 35; s.crime.rep = 20; expect(actionBlock(s, 'contract', 'snitch')).toBe('rank');
  s.crime.rep = 90; expect(actionBlock(s, 'contract', 'don')).toBe('rank');
  act(s, 'contract', 'snitch'); pump(s);
  expect(s.current?.id).toBe('hit_snitch');
  s.current = null;
  expect(actionBlock(s, 'contract', 'debtor')).toBe('done');
});

it('makes a contract cost something, and every other way out possible', () => {
  let done = 0; let caught = 0; let life = 0; let known = 0;
  for (const h of HITS) for (let seed = 1; seed <= 40; seed++) {
    const s = boss(seed * 31); s.flags.hits = 3;
    const pay = hitPay(s, h.id);
    act(s, 'contract', h.id); pump(s);
    if (s.current?.id === 'hit_known') known++;
    const target = s.current!.cast.t;
    const happy = s.stats.happiness;
    choose(s, 'do'); pump(s);
    if (s.current?.id === 'hit_prep') { choose(s, 'wait'); pump(s); }
    expect(s.current?.id).toBe('hit_go');
    choose(s, 'do'); pump(s);
    if (s.flags.hits === 4) {
      done++;
      expect(s.crime.dirty).toBe(pay);
      expect(s.stats.happiness).toBeLessThan(happy - 8);
      expect(s.scheduled.some((e) => e.id === 'hit_dream')).toBe(true);
      if (target) expect(s.chars[target]!.alive).toBe(false);
    } else {
      expect(s.current?.id).toBe('hit_escape');
      choose(s, 'wait'); pump(s);
      expect(s.current?.id).toBe('sys_arrest');
      expect(s.current?.vars.chargeId).toBe('murder');
      expect(Number(s.current?.vars.years)).toBeGreaterThanOrEqual(15);
      caught++; if (isLife(Number(s.current?.vars.years))) life++;
    }
    for (const way of ['refuse', 'warn', 'fake']) {
      const o = boss(seed * 31); o.flags.hits = 3; act(o, 'contract', h.id); pump(o);
      expect(choose(o, way)).not.toBeNull();
      expect(o.flags.hits).toBe(3);
    }
  }
  expect(done).toBeGreaterThan(30); expect(caught).toBeGreaterThan(30); expect(life).toBeGreaterThan(0);
  process.env.SHOW && process.stderr.write(JSON.stringify({ done, caught, life, known }));
});

it('sometimes puts a friend in the photograph, and mourns or saves them', () => {
  let seen = 0;
  for (let seed = 1; seed <= 60; seed++) for (const way of ['do', 'warn']) {
    const s = boss(seed * 53); s.flags.hits = 1;
    const f = addChar(s, 'friend', { age: 36, rel: 60 });
    act(s, 'contract', 'rival'); pump(s);
    if (s.current?.id !== 'hit_known') continue;
    seen++;
    expect(s.current.cast.t).toBe(f.id);
    choose(s, way); pump(s);
    if (way === 'warn') { expect(s.chars[f.id]!.alive).toBe(true); expect(s.chars[f.id]!.rel).toBeGreaterThanOrEqual(60); continue; }
    choose(s, 'wait'); pump(s); choose(s, 'do');
    expect(s.chars[f.id]!.alive).toBe(s.flags.hits === 1);
  }
  expect(seen).toBeGreaterThan(10);
});

it('makes life mean life, with one late chance', () => {
  let out = 0; let end = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const s = boss(seed); convict(s, 'murder', LIFE, 0);
    expect(actionBlock(s, 'p_appeal')).toBe('none');
    const from = s.age;
    expect(serveTime(s)).toBe(true);
    if (s.alive && !s.prison) { out++; expect(s.age - from).toBeGreaterThanOrEqual(25); } else end++;
  }
  expect(out).toBeGreaterThan(0); expect(end).toBeGreaterThan(0);
  process.env.SHOW && process.stderr.write(JSON.stringify({ out, end }));
});

it('brings contracts up in real criminal lives', () => {
  let hits = 0; const n: Record<string, number> = {};
  for (let seed = 1; seed <= 60; seed++) for (const mode of ['full', 'short'] as const) {
    const s = live(seed, 'crime', undefined, undefined, mode);
    hits += buildReport(s, 1).hits;
    for (const h of s.history) if (h.e.startsWith('hit_')) n[h.e] = (n[h.e] ?? 0) + 1;
  }
  expect(hits).toBeGreaterThan(0);
  process.env.SHOW && process.stderr.write(JSON.stringify({ hits, n }));
}, 90000);
