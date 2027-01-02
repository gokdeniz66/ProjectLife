import { isLife } from '../content/assets';
import type { Archetype } from '../engine/report';
import type { Cast, Character, CharKind, CineType, GameState, HistoryEntry, Vars } from '../engine/types';
import type { ActionTexts, EventTexts } from './types';

export type Lang = 'nl' | 'en';
export interface Tree { [k: string]: string | string[] | Tree }

/** Everything a language has to provide for the story itself. */
export interface StoryPack {
  events: EventTexts;
  actions: ActionTexts;
  /** jobs, programs, charges, causes, … addressed as "@jobs.tech.2" */
  terms: Tree;
  kin: Record<CharKind, [male: string, female: string]>;
  pronouns: { m: Pronouns; f: Pronouns };
  /** [title, line] */
  cines: Record<CineType, [string, string]>;
  milestones: Record<string, string>;
  /** [name, epitaph] for the final report */
  archetypes: Record<Archetype, [string, string]>;
  years: [one: string, many: string];
  /** What a life sentence is called. */
  life: string;
}
export interface Pronouns { he: string; him: string; his: string; himself: string }

const packs = new Map<Lang, StoryPack>();
export const registerPack = (lang: Lang, pack: StoryPack) => void packs.set(lang, pack);
export const pack = (lang: Lang): StoryPack => packs.get(lang) ?? packs.values().next().value!;

const LOCALE: Record<Lang, string> = { nl: 'nl-NL', en: 'en-GB' };
const cap = (v: string) => v.charAt(0).toUpperCase() + v.slice(1);

const cache = new Map<string, Intl.NumberFormat>();
function nf(lang: Lang, kind: 'eur' | 'num' | 'compact') {
  const key = lang + kind;
  let f = cache.get(key);
  if (!f) {
    f = new Intl.NumberFormat(LOCALE[lang], kind === 'num'
      ? { maximumFractionDigits: 1 }
      : { style: 'currency', currency: 'EUR', maximumFractionDigits: kind === 'compact' ? 1 : 0, minimumFractionDigits: 0, ...(kind === 'compact' ? { notation: 'compact' as const } : {}) });
    cache.set(key, f);
  }
  return f;
}

export const money = (lang: Lang, n: number) => nf(lang, 'eur').format(Math.round(n) || 0);
/** €1.2M for tight spots; small amounts stay exact. */
export const moneyShort = (lang: Lang, n: number) => (Math.abs(n) < 100000 ? money(lang, n) : nf(lang, 'compact').format(n));
export const num = (lang: Lang, n: number) => nf(lang, 'num').format(n);
export const date = (lang: Lang, t: number) => new Intl.DateTimeFormat(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(t);
export const years = (lang: Lang, n: number) => {
  if (isLife(n)) return pack(lang).life;
  const v = Math.max(1, Math.round(n));
  return `${num(lang, v)} ${pack(lang).years[v === 1 ? 0 : 1]}`;
};

export function term(lang: Lang, key: string): string {
  let node: unknown = pack(lang).terms;
  for (const part of key.replace(/^@/, '').split('.')) node = node && typeof node === 'object' ? (node as Tree)[part] : undefined;
  return typeof node === 'string' ? node : key;
}

export const kin = (lang: Lang, c: Character) => pack(lang).kin[c.kind][c.gender === 'm' ? 0 : 1];
export const fullName = (c: Character) => `${c.first} ${c.last}`.trim();

const YEAR_VARS = new Set(['years', 'short', 'more']);
const TERMINAL = /^(\w+?)_(he|He|him|his|His|himself|rel|Rel|age)$/;

/** Fills a story template. Unknown placeholders stay visible on purpose: the tests look for them. */
export function fill(lang: Lang, template: string, s: GameState, cast: Cast = {}, vars: Vars = {}, atAge = s.age): string {
  const person = (role: string) => (cast[role] ? s.chars[cast[role]!] : undefined);
  const out = template.replace(/\{\{(\w+)\}\}/g, (whole, key: string) => {
    if (key in vars) {
      const v = vars[key]!;
      if (typeof v === 'string') return v.startsWith('@') ? term(lang, v) : v;
      if (key === 'amt' || key === 'top') return money(lang, v);
      return YEAR_VARS.has(key) ? years(lang, v) : num(lang, v);
    }
    if (key === 'hometown') return s.hometown;
    const direct = person(key);
    if (direct) return direct.first;
    const m = TERMINAL.exec(key);
    const c = m && person(m[1]!);
    if (!m || !c) return whole;
    const form = m[2]!;
    if (form === 'age') return String(Math.max(0, c.age - ((c.alive ? s.age : c.diedAtAge ?? s.age) - atAge)));
    if (form === 'rel') return kin(lang, c);
    if (form === 'Rel') return cap(kin(lang, c));
    const pr = pack(lang).pronouns[c.gender];
    const low = form.toLowerCase() as keyof Pronouns;
    return form === low ? pr[low] : cap(pr[low]);
  });
  return template.startsWith('{{') || template.startsWith('"{{') ? out.replace(/^("?)(\p{Ll})/u, (_, q: string, l: string) => q + l.toUpperCase()) : out;
}

export interface Told { title: string; choice: string; text: string }

/** Retells a stored moment in the given language. */
export function tell(lang: Lang, s: GameState, h: HistoryEntry): Told {
  const p = pack(lang);
  if (h.k === 'action') {
    const a = p.actions[h.e];
    if (!a) return { title: '', choice: '', text: '' };
    return { title: a[0], choice: '', text: fill(lang, (h.o === 1 ? a[2] : undefined) ?? a[1], s, h.cast, h.vars, h.a) };
  }
  const e = p.events[h.e];
  const c = e?.c[h.c ?? ''];
  if (!e || !c) return { title: '', choice: '', text: '' };
  return {
    title: fill(lang, e.t, s, h.cast, h.vars, h.a),
    choice: fill(lang, c[0], s, h.cast, h.vars, h.a),
    text: fill(lang, (h.o === 1 ? c[2] : undefined) ?? c[1], s, h.cast, h.vars, h.a),
  };
}
