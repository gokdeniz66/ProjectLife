import { expect, it } from 'vitest';
import { LIFE } from '../src/content/assets';
import { act, actionBlock, canBorrow } from '../src/engine/actions';
import { arrest, convict, joinGang, queue } from '../src/engine/core';
import { choose, letPass, mustStop, pump, visibleChoices } from '../src/engine/director';
import { ageUp, createLife } from '../src/engine/life';
import { netWorth } from '../src/engine/money';
import { addChar } from '../src/engine/people';
import { inEbi, underworldYear } from '../src/engine/underworld';
import type { GameState, Mode } from '../src/engine/types';
import { live } from './helpers';

const make = (seed: number, age = 32, mode: Mode = 'full') => {
  const s = createLife('Sam de Vries', seed * 7717, 1_800_000_000_000, mode);
  s.age = age; s.current = null; s.scheduled = []; s.planned = 0; s.resolved = 0; s.energy = 5;
  return s;
};
const boss = (seed: number, age = 40) => { const s = make(seed, age); joinGang(s, true); s.crime.rep = 92; s.crime.gang!.territory = 70; s.crime.dirty = 400000; s.cash = 50000; return s; };
const next = (s: GameState) => { s.cines = []; pump(s); return s.current?.id ?? ''; };
const open = (s: GameState) => visibleChoices(s, s.current!).filter((c) => !c.locked).map((c) => c.choice.id);
const many = (n: number, f: (i: number) => void) => { for (let i = 1; i <= n; i++) f(i); };

it('lets the lawyer and the plea decide the sentence', () => {
  const run = (law: string, plea: string) => {
    let free = 0; let years = 0;
    many(300, (i) => {
      const s = make(i); s.cash = 900000;
      arrest(s, 'robbery', [6, 6], 50); next(s); choose(s, 'silent');
      expect(next(s)).toBe('sys_lawyer'); choose(s, law);
      expect(next(s)).toBe('sys_hearing'); choose(s, plea);
      if (s.prison) years += s.prison.sentence; else free++;
    });
    return { free, avg: years / 300 };
  };
  const duty = run('duty', 'silent'); const top = run('top', 'silent');
  expect(top.free).toBeGreaterThan(duty.free + 30);
  expect(run('duty', 'confess').free).toBe(0);
  expect(run('duty', 'confess').avg).toBeLessThan(6);
  expect(run('top', 'confess').avg).toBeLessThan(run('duty', 'confess').avg);
  // A poor man still gets a lawyer, and a life sentence stays one.
  const poor = make(1); poor.cash = 0; arrest(poor, 'murder', [LIFE, LIFE], 95); next(poor); choose(poor, 'silent'); next(poor);
  expect(open(poor)).toEqual(['duty']); choose(poor, 'duty'); next(poor);
  expect(poor.current!.vars.years).toBe(LIFE);
});

it('takes back what crime brought in, except what was hidden or washed well', () => {
  const s = boss(3); s.flags.stash = 70000; s.cash = 90000; s.flags.shaky = 60000;
  s.businesses = [];
  convict(s, 'organised', 6, 0);
  while (next(s) !== 'sys_seize') choose(s, open(s)[0]!);
  choose(s, 'hand');
  expect(s.crime.dirty).toBe(40000); expect(s.cash).toBe(30000); expect(s.flags.stash).toBe(70000);
  expect(s.milestones.at(-1)!.key).toBe('seized');
  // When the bank account is empty the houses go, and what is left over stays yours.
  const h = boss(4); h.crime.dirty = 0; h.cash = 0; h.flags.shaky = 150000;
  h.properties = [{ uid: 'h1', type: 'apartment', value: 200000, mortgage: 0, bought: 30, rented: false }];
  convict(h, 'fraud', 2, 0); while (next(h) !== 'sys_seize') choose(h, open(h)[0]!);
  choose(h, 'hand'); expect(h.properties).toEqual([]); expect(h.cash).toBe(50000);
  // Honest people who go to prison for something small lose nothing.
  const q = make(5); q.cash = 200000; convict(q, 'theft', 1, 0);
  expect(q.scheduled.some((e) => e.id === 'sys_seize')).toBe(false);
});

it('only leaves a paper trail when nothing real stands behind the money', () => {
  const s = boss(6); act(s, 'launder'); expect(s.flags.shaky).toBeGreaterThan(0);
  const b = boss(6); b.crime.rackets = ['nightclub']; act(b, 'launder'); expect(b.flags.shaky).toBeUndefined();
  const n = netWorth(s); s.current = null; s.energy = 5; act(s, 'stash'); expect(s.flags.stash).toBeGreaterThan(0);
  expect(netWorth(s)).toBeGreaterThan(n * 0.95);
  const held = s.flags.stash!; const d = s.crime.dirty; s.current = null; s.energy = 5; act(s, 'unstash'); expect(s.crime.dirty).toBe(d + held);
});

it('locks the biggest names away almost alone', () => {
  const s = boss(8); convict(s, 'organised', 12, 0);
  expect(inEbi(s)).toBe(true); expect(actionBlock(s, 'p_work')).toBe('ebi');
  const small = make(9); convict(small, 'theft', 5, 0); expect(inEbi(small)).toBe(false);
  let good = 0; let found = 0; let moved = 0;
  many(120, (i) => {
    const x = boss(i); convict(x, 'organised', 12, 0); x.scheduled = []; x.current = null; x.energy = 5;
    act(x, 'p_message'); if (x.prison!.yearsLeft > 12) found++; else good++;
    x.scheduled = []; x.current = null;
    while (x.alive && inEbi(x)) {
      while (next(x)) {
        expect(x.current!.id).not.toMatch(/pr_laundry|pr_dog|pr_offer|pr_escape|pr_chess|pr_fight/);
        if (x.current!.id === 'ebi_visit') choose(x, 'no'); else choose(x, open(x)[0]!);
      }
      if (!x.alive) break;
      ageUp(x);
    }
    if (x.prison && !x.flags.ebi) moved++;
  });
  expect(found).toBeGreaterThan(15); expect(good).toBeGreaterThan(50); expect(moved).toBeGreaterThan(40);
});

it('turns a crown witness into someone else', () => {
  const s = boss(11); arrest(s, 'organised', [10, 10], 80); next(s);
  expect(open(s)).toContain('crown'); expect(open(s)).not.toContain('snitch');
  choose(s, 'crown');
  expect(s.prison!.sentence).toBe(5); expect(s.crime.gang).toBeNull(); expect(inEbi(s)).toBe(false);
  s.scheduled = []; s.current = null; const old = s.surname; const home = s.hometown;
  s.prison!.yearsLeft = 0.5; ageUp(s);
  let guard = 0; while ((s.current as GameState['current'])?.id !== 'sys_newname' && guard++ < 9) { choose(s, open(s)[0]!); next(s); }
  choose(s, 'alone');
  expect(s.surname).not.toBe(old); expect(s.hometown).not.toBe(home);
  // Nobody is turned into one while time flies by.
  const q = boss(12); q.mode = 'short'; arrest(q, 'organised', [10, 10], 80); letPass(q); expect(mustStop(q)).toBe(true);
});

it('makes the years close in on a boss, and leaves everybody else alone', () => {
  const seen: Record<string, number> = {};
  many(200, (i) => {
    const s = boss(i); s.flags.phones = s.age; s.flags.c_cop = s.age; s.crime.gang!.tension = 60; s.crime.gang!.loyalty = 40;
    for (let y = 0; y < 12; y++) { s.age++; s.scheduled = []; underworldYear(s); for (const e of s.scheduled) { seen[e.id] = (seen[e.id] ?? 0) + 1; s.seen[e.id] = s.age; } }
    const calm = make(i); for (let y = 0; y < 12; y++) { calm.age++; underworldYear(calm); } expect(calm.scheduled).toEqual([]);
  });
  for (const id of ['uw_phones', 'uw_crown', 'uw_blast', 'uw_corrupt']) expect(seen[id] ?? 0, id).toBeGreaterThan(40);
});

it('sends the bill for a bank card, a fake deal and the wrong man', () => {
  const s = make(20, 19); act(s, 'mule'); expect(s.cash).toBeGreaterThanOrEqual(1200);
  s.scheduled = s.scheduled.filter((e) => e.id === 'uw_mule_bank'); s.age = 20; s.planned = 0; expect(next(s)).toBe('uw_mule_bank'); choose(s, 'honest');
  expect(canBorrow(s, 1000)).toBe(false); s.age = 30; s.lastYear.income = 30000; expect(canBorrow(s, 1000)).toBe(true);
  let fake = 0; let wrong = 0;
  many(300, (i) => {
    const d = boss(i); d.scheduled = []; act(d, 'deal'); expect(next(d) as string).toBe('uw_deal'); choose(d, 'trust');
    if (next(d) === 'uw_rip') { fake++; choose(d, 'refuse'); expect(d.flags.owe).toBeTruthy(); expect(actionBlock(d, 'deal')).not.toBeNull(); }
    const h = boss(i); queue(h, 'hit_go', 0, {}, { hid: 'debtor', target: '@targets.debtor', amt: 20000, prep: 0 }); next(h); choose(h, 'do');
    if (h.scheduled.some((e) => e.id === 'uw_wrong')) { wrong++; while (next(h) !== 'uw_wrong') choose(h, open(h)[0]!); choose(h, 'silent'); expect(h.flags.wrong_man).toBeTruthy(); expect(h.scheduled.some((e) => e.id === 'uw_wrong_back')).toBe(true); }
  });
  expect(fake).toBeGreaterThan(40); expect(wrong).toBeGreaterThan(10); expect(wrong).toBeLessThan(60);
});

it('never invents a partner or reaches into an honest life', () => {
  const s = boss(30); addChar(s, 'friend'); const n = Object.values(s.chars).filter((c) => c.kind === 'partner').length;
  queue(s, 'uw_blast', 0, {}, { rival: 'X' }); next(s); choose(s, 'wake');
  expect(Object.values(s.chars).filter((c) => c.kind === 'partner').length).toBe(n);
  expect(next(s)).toBe('uw_blast_after');
  many(10, (i) => { for (const h of live(i, 'career').history) expect(h.e).not.toMatch(/^uw_(blast|crown|phones|corrupt|deal|port)/); });
});

it('shows all of it in criminal lives of both modes', () => {
  for (const mode of ['full', 'short'] as const) {
    const seen: Record<string, number> = {}; const lives = mode === 'full' ? 60 : 160;
    many(lives, (i) => { for (const id of new Set(live(i, 'crime', undefined, undefined, mode).history.map((h) => h.e))) seen[id] = (seen[id] ?? 0) + 1; });
    if (process.env.STATS) console.log(mode, lives, Object.fromEntries(Object.entries(seen).filter(([k]) => /^(uw_|x_port|x_tools|x_deal|ebi_|sys_(seize|newname|lawyer|hearing|arrest))/.test(k)).sort()));
    for (const id of ['uw_port', 'uw_deal', 'uw_rip', 'uw_blast', 'uw_phones', 'uw_corrupt', 'sys_seize', 'sys_hearing']) expect(seen[id] ?? 0, `${mode} ${id}`).toBeGreaterThan(0);
  }
}, 60000);
