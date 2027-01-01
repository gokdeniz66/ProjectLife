import { beforeAll, describe, expect, it } from 'vitest';
import { EVENTS } from '../src/content/events';
import { ACTIONS } from '../src/engine/actions';
import { visibleChoices } from '../src/engine/director';
import { fill, registerPack, tell, term, type Lang } from '../src/i18n/render';
import { story as nl } from '../src/i18n/locales/nl/story';
import { story as en } from '../src/i18n/locales/en/story';
import { live, type Style } from './helpers';

const packs = { nl, en };
const LANGS: Lang[] = ['nl', 'en'];
beforeAll(() => LANGS.forEach((l) => registerPack(l, packs[l])));

const keys = (o: unknown, p = ''): string[] => (o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p]);

describe.each(LANGS)('story texts in %s', (lang) => {
  const p = packs[lang];
  it('covers every event, choice and failure', () => {
    const missing: string[] = [];
    for (const e of EVENTS) {
      const t = p.events[e.id];
      if (!t?.t || !t.d) { missing.push(e.id); continue; }
      for (const c of e.choices) {
        const x = t.c[c.id];
        if (!x?.[0] || !x[1]) missing.push(`${e.id}.${c.id}`);
        else if (c.p !== undefined && !x[2]) missing.push(`${e.id}.${c.id} (failure)`);
      }
      for (const k of Object.keys(t.c)) if (!e.choices.some((c) => c.id === k)) missing.push(`unused ${e.id}.${k}`);
    }
    for (const a of ACTIONS) if (!p.actions[a.id]) missing.push(`action ${a.id}`);
    expect(missing).toEqual([]);
  });
});

it('has the same shape in both languages', () => {
  expect(keys({ ...nl, events: 0, actions: 0 })).toEqual(keys({ ...en, events: 0, actions: 0 }));
});

it('has unique event ids', () => {
  expect(new Set(EVENTS.map((e) => e.id)).size).toBe(EVENTS.length);
});

it('leaves no placeholder or key unresolved in real lives', () => {
  const bad = new Set<string>();
  const check = (v: string, where: string) => { if (!v || /\{\{|\}\}|@\w+\.|undefined|NaN/.test(v)) bad.add(`${where}: ${v}`); };
  for (const mode of ['full', 'short'] as const) for (const style of ['random', 'crime', 'career', 'passive'] as Style[]) {
    for (let seed = 1; seed <= 12; seed++) {
      const s = live(seed, style, (g) => {
        const e = g.current!;
        for (const l of LANGS) {
          const t = packs[l].events[e.id]!;
          check(fill(l, t.t, g, e.cast, e.vars), `${l} ${e.id}.t`);
          check(fill(l, t.d, g, e.cast, e.vars), `${l} ${e.id}.d`);
          for (const c of visibleChoices(g, e)) check(fill(l, t.c[c.choice.id]![0], g, e.cast, e.vars), `${l} ${e.id}.${c.choice.id}`);
        }
      }, undefined, mode);
      for (const l of LANGS) {
        for (const h of s.history) { const r = tell(l, s, h); check(r.title, `${l} ${h.e}`); check(r.text, `${l} ${h.e}.${h.c ?? ''}`); }
        for (const m of s.milestones) check(fill(l, packs[l].milestones[m.key] ?? '', s, m.cast, m.vars), `${l} milestone ${m.key}`);
        check(term(l, `causes.${s.death!.cause}`), `${l} cause ${s.death!.cause}`);
      }
    }
  }
  expect([...bad]).toEqual([]);
}, 60000);
