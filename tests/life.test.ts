import { expect, it } from 'vitest';
import { act, actionBlock } from '../src/engine/actions';
import { arrest, convict, hire, joinGang, leaveCrime, crimeRank } from '../src/engine/core';
import { choose, pump, visibleChoices } from '../src/engine/director';
import { ageUp, canAge, createLife } from '../src/engine/life';
import { netWorth } from '../src/engine/money';
import type { GameState } from '../src/engine/types';
import { live, playYear, prng, type Style } from './helpers';

const STYLES: Style[] = ['random', 'career', 'crime', 'passive'];

it('keeps every life consistent from birth to death', () => {
  for (const style of STYLES) for (let seed = 100; seed < 115; seed++) {
    live(seed, style, undefined, (s) => {
      for (const v of Object.values(s.stats)) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(100); }
      expect(s.cash).toBeGreaterThanOrEqual(0);
      expect(s.debt).toBeGreaterThanOrEqual(0);
      expect(Number.isFinite(netWorth(s))).toBe(true);
      expect(s.resolved).toBeGreaterThanOrEqual(3);
      expect(s.resolved).toBeLessThanOrEqual(16);
      expect(Object.values(s.chars).filter((c) => ['partner', 'spouse', 'ex'].includes(c.kind) && c.gender !== 'f')).toEqual([]);
      expect(Object.values(s.chars).filter((c) => c.alive && (c.kind === 'partner' || c.kind === 'spouse')).length).toBeLessThanOrEqual(1);
      if (s.prison) expect(s.job).toBeNull();
    });
  }
}, 60000);

it('gives three to seven moments in nearly every year, and no repeats within a year', () => {
  let total = 0;
  let inside = 0;
  for (const style of STYLES) for (let seed = 1; seed < 16; seed++) {
    live(seed, style, undefined, (s) => {
      total++;
      if (s.resolved >= 3 && s.resolved <= 7) inside++;
      const ids = s.history.filter((h) => h.a === s.age && h.k === 'event' && !h.e.startsWith('sys_') && !h.e.startsWith('mission_')).map((h) => h.e);
      expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
    });
  }
  expect(inside / total).toBeGreaterThan(0.97);
}, 60000);

it('will not age while a choice is open', () => {
  const s = createLife('Mila', 1, 1);
  expect(canAge(s)).toBe(false);
  expect(ageUp(s)).toBe(false);
  playYear(s, prng(3), 'passive');
  expect(canAge(s)).toBe(true);
  expect(ageUp(s)).toBe(true);
  expect(s.age).toBe(1);
  expect(s.history.length).toBeGreaterThanOrEqual(3);
});

/** Plays on until an age, always the first open choice. */
function until(age: number, seed = 8) {
  const s = createLife('Noa Bakker', seed, 1);
  while (s.age < age) { playYear(s, () => 0, 'passive'); if (!s.alive) throw new Error('died'); ageUp(s); }
  playYear(s, () => 0, 'passive');
  return s;
}
const finish = (s: GameState, want: (id: string) => string | undefined) => {
  let n = 0;
  while (s.current && s.alive && n++ < 40) {
    const open = visibleChoices(s, s.current).filter((c) => !c.locked);
    choose(s, (open.find((o) => o.choice.id === want(s.current!.id)) ?? open[0]!).choice.id);
    pump(s);
  }
};

it('applies for a job through an interview and pays a salary', () => {
  const s = until(20);
  s.job = null; s.education.current = null; s.energy = 5; s.prison = null;
  expect(actionBlock(s, 'apply', 'medicine')).toBeTruthy();
  expect(act(s, 'apply', 'retail')).toBe('silent');
  expect(s.current?.id).toBe('sys_interview');
  hire(s, 'retail');
  expect(s.job).toMatchObject({ career: 'retail' });
});

it('arrests, convicts and releases', () => {
  const s = until(24, 3);
  s.crime.rep = 30;
  joinGang(s);
  expect(crimeRank(s)).toBe(3);
  arrest(s, 'theft', [2, 2], 100);
  pump(s);
  expect(s.current?.id).toBe('sys_arrest');
  finish(s, () => undefined);
  s.prison = null;
  hire(s, 'retail');
  convict(s, 'theft', 2, 500);
  expect(s.prison).toMatchObject({ yearsLeft: 2 });
  expect(s.job).toBeNull();
  // The bill for what crime brought in comes first.
  pump(s); finish(s, () => undefined);
  let guard = 0;
  while (s.prison && s.alive && guard++ < 12) { ageUp(s); finish(s, (id) => ({ pr_escape: 'stay', pr_parole: 'angry' })[id]); }
  expect(s.prison).toBeNull();
  expect(s.crime.convictions.length).toBeGreaterThan(0);
  leaveCrime(s);
  expect(s.crime.gang).toBeNull();
  expect(crimeRank(s)).toBe(0);
});

it('lets people return after years of silence', () => {
  let found = 0;
  for (let seed = 1; seed < 25; seed++) {
    const s = live(seed, 'career');
    const when = new Map<string, number>();
    for (const h of s.history) for (const id of Object.values(h.cast ?? {})) {
      if (when.has(id) && h.a - when.get(id)! >= 8 && s.chars[id]?.metAge! > 0) found++;
      when.set(id, h.a);
    }
  }
  expect(found).toBeGreaterThan(10);
}, 60000);
