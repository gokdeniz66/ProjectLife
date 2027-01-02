import { expect, it } from 'vitest';
import { createLife } from '../src/engine/life';
import { buildReport } from '../src/engine/report';
import { looksValid, migrate } from '../src/persistence/migrate';
import { makeBackup, planImport, type ImportPlan } from '../src/persistence/transfer';
import { live, playYear, prng } from './helpers';

const fresh = (n: number) => createLife(`Life ${n}`, n, 1000 + n);
const row = (slot: number, n: number) => ({ slot, state: fresh(n) });
const json = (x: unknown) => JSON.stringify(x);

it('survives a round trip through JSON and continues identically', () => {
  const a = fresh(5);
  const b = migrate(JSON.parse(json(a)))!;
  playYear(a, prng(1), 'passive');
  playYear(b, prng(1), 'passive');
  expect(json(a)).toBe(json(b));
});

it('migrates the old format and refuses newer or broken saves', () => {
  const old = { ...fresh(1), v: 0 } as Record<string, unknown>;
  delete old.fame; delete old.wealthLog; delete old.happyLog;
  expect(migrate(old)?.fame).toBe(0);
  expect(migrate({ ...fresh(1), v: 99 })).toBeNull();
  expect(migrate({ ...fresh(1), stats: { health: 'x' } })).toBeNull();
  for (const x of [null, 4, 'a', [], {}]) expect(migrate(x)).toBeNull();
  expect(looksValid(fresh(2))).toBe(true);
});

it('imports into free slots, skips damage, never overwrites another life', () => {
  const done = live(3, 'passive');
  const backup = makeBackup([row(0, 1), row(1, 2)], [{ id: done.id, finishedAt: 5, state: done }]);
  const first = planImport(json(backup), [row(0, 9)], [], 6) as ImportPlan;
  expect(first.saves.map((r) => r.slot).sort()).toEqual([1, 2]);
  expect(first.completed).toHaveLength(1);
  const again = planImport(json(backup), backup.saves, backup.completed, 6) as ImportPlan;
  expect([again.saves.length, again.completed.length]).toEqual([0, 0]);
  const full = Array.from({ length: 6 }, (_, i) => row(i, 20 + i));
  expect((planImport(json(backup), full, [], 6) as ImportPlan).noRoom).toBe(2);
  const broken = { ...backup, saves: [{ slot: 0, state: { nope: 1 } }], completed: [] };
  expect((planImport(json(broken), [], [], 6) as ImportPlan).skipped).toBe(1);
  expect(planImport('{', [], [], 6)).toBe('json');
  expect(planImport('{"app":"other"}', [], [], 6)).toBe('foreign');
  expect(planImport(json(makeBackup([], [])), [], [], 6)).toBe('empty');
});

it('replaces a life only with a newer copy of itself', () => {
  const now = row(2, 7);
  const newer = { slot: 0, state: { ...now.state, updatedAt: now.state.updatedAt + 1, age: 3 } };
  const plan = planImport(json(makeBackup([newer], [])), [now], [], 6) as ImportPlan;
  expect(plan.saves[0]).toMatchObject({ slot: 2, state: { age: 3 } });
});

it('builds a report from real data for every kind of life', () => {
  for (const style of ['career', 'crime', 'random', 'passive'] as const) for (let i = 1; i < 12; i++) {
    const s = live(i, style);
    const r = buildReport(s, 1);
    expect(r.age).toBe(s.age);
    expect(r.score).toBeGreaterThanOrEqual(0);
    expect(r.score).toBeLessThanOrEqual(100);
    expect(r.wealthLog.length).toBeGreaterThanOrEqual(s.age);
    expect(Number.isFinite(r.netWorth)).toBe(true);
  }
}, 60000);

it('keeps a life from version 1 playable and its first crush readable', () => {
  const v1 = { ...fresh(4), v: 1, hometown: 'Kromhaven', orientation: 'm', history: [{ a: 12, k: 'event', e: 'first_crush', c: 'boy', o: 0, i: 5 }] };
  const s = migrate(JSON.parse(json(v1)))!;
  expect(s.v).toBe(3);
  expect(s.hometown).toBe('Vlissingen');
  expect(s.crime.trap).toBeNull();
  expect('orientation' in s).toBe(false);
  expect(s.history[0]!.c).toBe('write');
});
