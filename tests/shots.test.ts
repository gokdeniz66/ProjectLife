import { expect, it } from 'vitest';
import { eventById } from '../src/content/events';
import { createLife } from '../src/engine/life';
import type { HistoryEntry } from '../src/engine/types';
import { SHOT_MOMENTS, shotFor, TAKES } from '../src/game/shots';

const s = createLife('Sam', 3, 0, 'full');
const h = (e: string, c: string, o: 0 | 1, vars = {}) => ({ a: 30, k: 'event', e, c, o, i: 0, vars }) as HistoryEntry;

it('points every film at a choice that exists', () => {
  for (const m of SHOT_MOMENTS) {
    const [e, c] = m.split('.') as [string, string];
    const def = eventById(e);
    expect(def, m).toBeTruthy();
    expect(def!.choices.some((x) => x.id === c), m).toBe(true);
    expect(shotFor(s, h(e, c, 0)) ?? shotFor(s, h(e, c, 1)), m).toBeTruthy();
  }
});

it('shows the contract only when it is really carried out', () => {
  expect(shotFor(s, h('hit_go', 'do', 0, { hid: 'don', prep: 12 }))).toMatchObject({ kind: 'hit', target: 'don', quiet: true });
  expect(shotFor(s, h('hit_go', 'do', 0, { hid: 'cop', prep: 0 }))).toMatchObject({ target: 'cop', quiet: false });
  for (const [e, c] of [['hit_go', 'cannot'], ['hit_snitch', 'refuse'], ['hit_snitch', 'warn'], ['hit_snitch', 'fake'], ['hit_snitch', 'do']] as const) for (const o of [0, 1] as const) expect(shotFor(s, h(e, c, o))).toBeNull();
  expect(shotFor(s, h('hit_go', 'do', 1, { hid: 'don' }))).toMatchObject({ kind: 'hit', trap: true });
});

it('tells how a trap house is entered', () => {
  expect(shotFor(s, h('rip_go', 'in', 0))).toMatchObject({ by: 'crew', then: 'loot' });
  expect(shotFor(s, h('rip_go', 'in', 1))).toMatchObject({ by: 'crew', then: 'ambush' });
  expect(shotFor(s, h('rip_go', 'off', 0))).toBeNull();
  expect(shotFor(s, h('trap_raid', 'flee', 1))).toMatchObject({ by: 'police', then: 'caught' });
  expect(shotFor(s, h('trap_rip', 'door', 0))).toMatchObject({ by: 'rippers', then: 'holds' });
});

it('films raids in turn, each time in another way, and never through the roof when the door holds', () => {
  const life = createLife('Sam', 9, 0, 'full');
  for (const [e, c, by] of [['trap_raid', 'flee', 'police'], ['rip_go', 'in', 'crew'], ['trap_rip', 'give', 'rippers']] as const) {
    life.history = [];
    const seen = TAKES[by].map(() => { const x = h(e, c, 0); const shot = shotFor(life, x)!; life.history.push(x); return shot.take; });
    expect(new Set(seen)).toEqual(new Set(TAKES[by]));
  }
  life.history = [];
  for (let i = 0; i < 6; i++) { const x = h('trap_rip', 'door', 0); expect(shotFor(life, x)).toMatchObject({ then: 'holds' }); expect(shotFor(life, x)!.take).not.toBe('roof'); life.history.push(x); }
  expect(shotFor(life, h('uw_blast', 'shout', 0))).toMatchObject({ kind: 'blast', then: 'dud' });
  expect(shotFor(life, h('uw_blast', 'shout', 1))!.then).toBeUndefined();
});
