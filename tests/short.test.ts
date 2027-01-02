import { expect, it } from 'vitest';
import { crossroads } from '../src/content/events/crossroads';
import { buildReport } from '../src/engine/report';
import { createLife } from '../src/engine/life';
import { migrate } from '../src/persistence/migrate';
import { live, type Style } from './helpers';

const STYLES: Style[] = ['random', 'career', 'crime', 'passive'];
const mid = (l: number[]) => [...l].sort((a, b) => a - b)[Math.floor(l.length / 2)]!;

it('keeps a short life short, and lets it end like any other', () => {
  for (const style of STYLES) {
    const choices: number[] = [];
    for (let seed = 1; seed <= 40; seed++) {
      let turns = 0;
      const s = live(seed, style, undefined, () => { turns++; }, 'short');
      expect(s.alive).toBe(false);
      expect(turns).toBeLessThan(30);
      // Skipped years still count: money and mood are tracked for every one of them.
      expect(s.wealthLog.length).toBe(s.age + 1);
      choices.push(buildReport(s, 1).decisions);
    }
    expect(mid(choices)).toBeGreaterThanOrEqual(15);
    expect(mid(choices)).toBeLessThanOrEqual(30);
  }
}, 60000);

it('keeps crossroads out of full lives', () => {
  const ids = new Set(crossroads.map((e) => e.id));
  for (let seed = 1; seed <= 8; seed++) expect(live(seed, 'random').history.filter((h) => ids.has(h.e))).toEqual([]);
}, 60000);

it('remembers the mode in a save and treats older saves as full lives', () => {
  expect(migrate(JSON.parse(JSON.stringify(createLife('Mila', 1, 1, 'short'))))?.mode).toBe('short');
  expect(buildReport(migrate(JSON.parse(JSON.stringify(createLife('Mila', 1, 1))))!, 1).mode).toBe('full');
});

it('gives a short life only women as partners', () => {
  for (const style of STYLES) for (let seed = 1; seed <= 25; seed++) {
    const s = live(seed, style, undefined, undefined, 'short');
    expect(Object.values(s.chars).filter((c) => ['partner', 'spouse', 'ex'].includes(c.kind) && c.gender !== 'f')).toEqual([]);
  }
}, 60000);
