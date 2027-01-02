import { expect, it } from 'vitest';
import { EVENTS } from '../src/content/events';
import { TRAPS } from '../src/content/assets';
import { act, actionBlock } from '../src/engine/actions';
import { choose, pump } from '../src/engine/director';
import { ageUp, createLife } from '../src/engine/life';
import { CITIES } from '../src/engine/names';
import { addChar } from '../src/engine/people';
import { becomeWanted, raidChance } from '../src/engine/trap';
import type { GameState } from '../src/engine/types';
import { live } from './helpers';

const dealer = (seed = 1, mode: 'full' | 'short' = 'full'): GameState => {
  const s = createLife('Sam de Vries', seed * 6007, 1_800_000_000_000, mode);
  Object.assign(s, { age: 28, current: null, cines: [], scheduled: [], planned: 0, resolved: 0, energy: 5, cash: 500_000 });
  s.stats = { ...s.stats, health: 85, happiness: 70, intelligence: 65, confidence: 65 };
  s.crime.rep = 50;
  s.crime.gang = { name: 'A', leader: true, members: 12, loyalty: 70, territory: 30, rival: 'Kobalt', tension: 10, joined: 20 };
  addChar(s, 'contact', { age: 30, rel: 60 });
  addChar(s, 'friend', { age: 30, rel: 70 });
  return s;
};
const at = (s: GameState) => s.current?.id ?? '';
const show = (x: unknown) => { if (process.env.SHOW) process.stderr.write(`${JSON.stringify(x)}\n`); };

it('builds up from a squat to a warehouse, and earns by cooking and selling', () => {
  const s = dealer();
  expect(actionBlock(s, 'cook_self')).toBe('none');
  for (let i = 0; i < 3; i++) { s.energy = 5; s.scheduled = []; expect(act(s, 'trap')).not.toBeNull(); }
  expect(s.crime.trap?.size).toBe(2);
  expect(actionBlock(s, 'trap')).toBe('done');
  expect(actionBlock(s, 'sell_bulk')).toBe('stock');
  s.crime.trap!.stock = 100_000;
  s.crime.dirty = 0;
  act(s, 'sell_regulars');
  expect(s.crime.dirty).toBeGreaterThan(40_000);
  expect(s.crime.trap!.stock).toBe(40_000);
});

it('cooks with a real risk, and never stores more than fits', () => {
  let fires = 0;
  for (let seed = 1; seed <= 80; seed++) {
    const s = dealer(seed); act(s, 'trap'); s.scheduled = [];
    s.crime.trap!.stock = 15_000; const hp = s.stats.health;
    act(s, 'cook_self');
    expect(s.crime.trap!.stock).toBeLessThanOrEqual(TRAPS[0]!.room);
    if (s.crime.trap!.stock === 0) { fires++; expect(s.stats.health).toBeLessThan(hp - 8); }
  }
  expect(fires).toBeGreaterThan(5); expect(fires).toBeLessThan(40);
});

it('makes a raid likelier with attention, and less likely with a lookout', () => {
  const s = dealer(); act(s, 'trap'); s.crime.heat = 10;
  const calm = raidChance(s); s.crime.heat = 80;
  expect(raidChance(s)).toBeGreaterThan(calm * 2);
  const loud = raidChance(s); s.crime.trap!.secure.push('lookout');
  expect(raidChance(s)).toBeLessThan(loud);
});

it('leads from a raid to a chase, and from a chase to being wanted or caught', () => {
  const end: Record<string, number> = {};
  for (let seed = 1; seed <= 120; seed++) {
    const s = dealer(seed); act(s, 'trap'); s.crime.trap!.stock = 20_000;
    s.scheduled = [{ id: 'trap_raid', age: s.age, cast: {}, vars: { city: 'Breda' } }]; pump(s);
    expect(s.current?.id).toBe('trap_raid');
    choose(s, 'flee'); pump(s);
    if (s.current?.id === 'chase_start') { choose(s, ['roofs', 'car', 'friend'][seed % 3]!); pump(s); expect(s.current?.id).toBe('chase_end'); choose(s, seed % 2 ? 'wait' : 'train'); pump(s); }
    expect(s.crime.trap).toBeNull();
    const k = s.flags.wanted ? 'wanted' : String(s.current?.id);
    end[k] = (end[k] ?? 0) + 1;
    if (k !== 'wanted') expect(s.current?.vars.chargeId).toBe('trafficking');
  }
  show(end);
  expect(end.wanted).toBeGreaterThan(20); expect(end.sys_arrest).toBeGreaterThan(20);
});

it('lets a wanted man hide, flee, risk it or turn himself in, in both modes', () => {
  for (const mode of ['full', 'short'] as const) for (const way of ['hide', 'abroad', 'normal', 'turn']) {
    const end: Record<string, number> = {};
    for (let seed = 1; seed <= 40; seed++) {
      const s: GameState = dealer(seed, mode); becomeWanted(s); s.cines = [];
      expect(actionBlock(s, 'apply', 'retail')).toBe('wanted');
      for (let y = 0; y < 8 && s.flags.wanted && s.alive; y++) {
        s.planned = s.resolved = 0; s.current = null; s.scheduled = s.scheduled.filter((e) => e.id === 'wanted_life');
        ageUp(s);
        while (at(s) && at(s) !== 'wanted_life') { s.current = null; s.resolved = s.planned = 0; if (s.scheduled.some((e) => e.age <= s.age)) pump(s); }
        if (s.current) { choose(s, way); pump(s); }
      }
      const k = !s.alive ? 'dead' : s.flags.wanted ? 'still' : at(s).startsWith('sys_arrest') ? 'caught' : 'free';
      end[k] = (end[k] ?? 0) + 1;
    }
    show({ mode, way, end });
    expect(end.still ?? 0).toBe(0);
    if (way === 'turn') expect(end.free ?? 0).toBe(0); else expect(end.free).toBeGreaterThan(5);
  }
}, 60000);

it('robs a rival for money or stock, with trouble when it fails', () => {
  let loot = 0; let bad = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const s = dealer(seed); act(s, 'trap'); s.scheduled = []; s.crime.dirty = 0;
    act(s, 'rip'); pump(s);
    expect(CITIES as readonly string[]).toContain(s.current!.vars.city);
    choose(s, 'watch'); pump(s); choose(s, 'in'); pump(s);
    if (s.current?.id === 'rip_loot') { choose(s, 'stock'); expect(s.crime.dirty).toBeGreaterThan(0); expect(s.crime.trap!.stock).toBeGreaterThan(0); loot++; } else { expect(s.current?.id).toBe('rip_trouble'); bad++; }
    expect(actionBlock(s, 'rip')).not.toBeNull();
  }
  expect(loot).toBeGreaterThan(15); expect(bad).toBeGreaterThan(5);
});

it('lives in real Dutch cities and shows the trap house in criminal lives of both modes', () => {
  const ids = new Set(EVENTS.filter((e) => /^(trap_|chase_|wanted_|rip_|x_trap)/.test(e.id)).map((e) => e.id));
  const n: Record<string, number> = {};
  for (const mode of ['full', 'short'] as const) for (let seed = 1; seed <= (mode === 'short' ? 220 : 130); seed++) {
    const s = live(seed, 'crime', undefined, undefined, mode);
    expect(CITIES as readonly string[]).toContain(s.hometown);
    for (const h of s.history) if (ids.has(h.e)) n[h.e] = (n[h.e] ?? 0) + 1;
  }
  show(n);
  for (const id of ids) expect(n[id] ?? 0, id).toBeGreaterThan(0);
}, 90000);
