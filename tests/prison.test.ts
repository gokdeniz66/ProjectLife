import { expect, it } from 'vitest';
import { imprison } from '../src/engine/core';
import { ageUp, canServe, createLife, serveTime } from '../src/engine/life';
import { act } from '../src/engine/actions';
import { playYear, prng } from './helpers';
import type { Mode } from '../src/engine/types';

const inside = (seed: number, mode: Mode, age: number, years: number) => {
  const r = prng(seed);
  const s = createLife('Sam de Vries', seed * 1000003, 1_800_000_000_000, mode);
  while (s.alive && s.age < age) { playYear(s, r, 'passive'); if (s.alive) ageUp(s); }
  if (s.alive) { playYear(s, r, 'passive'); s.cines = []; if (s.alive && !s.prison) imprison(s, years); }
  return s;
};

it('fast-forwards to the prison gate in one go, in both modes', () => {
  const waiting: Record<string, number> = {};
  for (const mode of ['full', 'short'] as Mode[]) {
    let free = 0; let died = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const s = inside(seed, mode, 24 + (seed % 30), 2 + (seed % 12));
      if (!s.alive || !s.prison) continue;
      const from = s.age; const years = s.prison.yearsLeft;
      expect(canServe(s)).toBe(true);
      expect(serveTime(s)).toBe(true);
      expect(s.wealthLog.length).toBe(s.age + 1);
      expect(s.age - from).toBeLessThanOrEqual(Math.ceil(years));
      if (!s.alive || s.current?.id.startsWith('sys_last')) { died++; continue; }
      free++;
      expect(s.prison).toBeNull();
      expect(s.current?.id).toBe('sys_release');
      expect(s.cines.map((c) => c.type)).toEqual(['release']);
      expect(s.leapFrom).toBe(from);
      for (const e of s.scheduled.filter((x) => x.age <= s.age)) waiting[e.id] = (waiting[e.id] ?? 0) + 1;
      playYear(s, prng(seed), 'random');
      expect(s.current).toBeNull();
    }
    expect(free).toBeGreaterThan(40);
    expect(died).toBeLessThan(10);
  }
  if (process.env.SHOW) process.stderr.write(JSON.stringify(waiting));
}, 60000);

it('only offers it in prison, and never skips a serious moment that is already waiting', () => {
  const s = inside(3, 'full', 30, 5);
  expect(s.prison).not.toBeNull();
  s.scheduled.push({ id: 'sys_diagnosis', age: s.age, cast: {}, vars: {} });
  expect(serveTime(s)).toBe(false);
  s.scheduled = [];
  s.prison = null;
  expect(serveTime(s)).toBe(false);
});

it('still lets you sit out the sentence year by year', () => {
  const s = inside(5, 'full', 30, 4);
  s.resolved = s.planned;
  const age = s.age;
  act(s, 'p_work');
  expect(ageUp(s)).toBe(true);
  expect(s.age).toBe(age + 1);
  expect(s.prison).not.toBeNull();
});
