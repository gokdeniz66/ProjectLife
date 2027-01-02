import { expect, it } from 'vitest';
import { FORM_BARS, sectionAt } from '../src/audio/beats';
import { BEATS, TRACKS } from '../src/audio/tracks';
import { EVENTS } from '../src/content/events';
import { MISSIONS, PETTY } from '../src/content/assets';
import { leaveCrime } from '../src/engine/core';
import { createLife } from '../src/engine/life';
import type { HistoryEntry } from '../src/engine/types';
import { gearFor, musicFor, onShadowPath, sceneFor } from '../src/game/look';

const adult = () => {
  const s = createLife('Noor', 5, 0, 'full');
  Object.assign(s, { age: 24, current: null, prison: null });
  s.stats.happiness = 60; s.stats.health = 80;
  return s;
};
const isBeat = (m: string) => m in BEATS;
const now = (s: ReturnType<typeof adult>, id: string) => { s.current = { uid: 1, id, cast: {}, vars: {} } as unknown as typeof s.current; };

it('plays rap only while you are on the shadow path', () => {
  const s = adult();
  expect(onShadowPath(s)).toBe(false);
  expect(isBeat(musicFor(s))).toBe(false);
  s.crime.rep = 12;
  expect(musicFor(s)).toBe('street');
  s.crime.heat = 80;
  expect(musicFor(s)).toBe('drill');
  s.crime.heat = 0;
  s.prison = { yearsLeft: 2 } as typeof s.prison;
  expect(isBeat(musicFor(s))).toBe(false);
  s.prison = null;
  leaveCrime(s);
  s.current = null;
  expect(isBeat(musicFor(s))).toBe(false);
});

it('turns to drill when they come for you, and stays quiet when someone dies', () => {
  const s = adult();
  s.crime.rep = 30;
  now(s, 'trap_raid');
  expect(musicFor(s)).toBe('drill');
  now(s, 'trap_overdose');
  expect(musicFor(s)).toBe('collapse');
});

it('keeps every beat on the grid', () => {
  for (const [id, b] of Object.entries(BEATS)) {
    expect(TRACKS[id as keyof typeof BEATS]).toBe(b);
    for (const row of [b.kick, b.snare, b.hats, b.rim ?? '']) expect(row.length % 16, `${id} ${row}`).toBe(0);
    expect(b.chords).toHaveLength(4);
    for (const line of [...b.tunes, b.bass]) for (const [step, note, len] of line) {
      expect(step + len, `${id} ${step}`).toBeLessThanOrEqual(64);
      expect(note).toBeGreaterThan(20);
      expect(note).toBeLessThan(100);
    }
  }
  for (let i = 0; i < FORM_BARS * 2; i++) expect(sectionAt(i).tune).toBeLessThan(2);
});

it('dresses you for the job, and only for the job', () => {
  const s = adult();
  expect(sceneFor(s).gear).toBeUndefined();
  now(s, 'hit_go');
  expect(sceneFor(s)).toMatchObject({ id: 'underworld', gear: 'shades', ages: [24] });
  now(s, 'mission_go');
  expect(sceneFor(s)).toMatchObject({ gear: 'mask' });
  expect(sceneFor(s).ages).toHaveLength(3);
  s.current = null;
  expect(sceneFor(s, { e: 'petty_burglary' } as HistoryEntry)).toMatchObject({ gear: 'mask', ages: [24] });
  expect(gearFor('petty_fraud')).toBeUndefined();
  // Every name in the lists must exist, or a job quietly loses its disguise.
  const ids = new Set([...EVENTS.map((e) => e.id), ...PETTY.map((p) => `petty_${p.id}`)]);
  for (const id of ['petty_burglary', 'petty_cars', 'mission_guard', 'mission_nerves', 'mission_change', 'mission_witness', 'mission_go', 'mission_escape', 'rip_go', 'rip_loot', 'rip_trouble', 'hit_known', 'hit_prep', 'hit_go', 'hit_escape', 'hit_manhunt', 'hit_snitch', 'hit_don']) {
    expect(ids.has(id), id).toBe(true);
    expect(gearFor(id), id).toBeTruthy();
  }
  expect(MISSIONS.length).toBeGreaterThan(0);
});
