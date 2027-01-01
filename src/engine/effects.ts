import { addCash, netWorth } from './money';
import { changeRel } from './people';
import { cine, die, milestone, queue, streetSense } from './core';
import { clamp, int, rand } from './rng';
import type { Cast, CheckStat, ChoiceDef, Deltas, Fx, GameState, HistoryEntry, StatKey, Vars } from './types';

const STAT: [keyof Fx, StatKey][] = [
  ['hp', 'health'], ['hap', 'happiness'], ['int', 'intelligence'], ['con', 'confidence'], ['app', 'appearance'], ['rep', 'reputation'],
];

const list = <T,>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** Gains shrink near the top, so nobody floats at 100 forever. */
export function bump(s: GameState, k: StatKey, d: number): number {
  const cur = s.stats[k];
  const eff = d > 0 && cur > 65 ? d * (1 - (cur - 65) / 40) : d;
  const next = clamp(cur + eff);
  s.stats[k] = next;
  return Math.round(next) - Math.round(cur);
}

export function snapshot(s: GameState) {
  return { net: netWorth(s), stats: { ...s.stats }, cash: s.cash, debt: s.debt, dirty: s.crime.dirty, heat: s.crime.heat, crim: s.crime.rep, rel: Object.fromEntries(Object.values(s.chars).map((c) => [c.id, c.rel])) };
}

export function diff(s: GameState, b: ReturnType<typeof snapshot>): Deltas {
  const d: Deltas = {};
  for (const k of Object.keys(s.stats) as StatKey[]) {
    const v = Math.round(s.stats[k]) - Math.round(b.stats[k]);
    if (v) d[k] = v;
  }
  if (s.cash !== b.cash) d.cash = Math.round(s.cash - b.cash);
  if (s.debt !== b.debt) d.debt = Math.round(s.debt - b.debt);
  if (s.crime.dirty !== b.dirty) d.dirty = Math.round(s.crime.dirty - b.dirty);
  const heat = Math.round(s.crime.heat - b.heat);
  if (heat) d.heat = heat;
  const crim = Math.round(s.crime.rep - b.crim);
  if (crim) d.crim = crim;
  const rel: Record<string, number> = {};
  for (const [id, r] of Object.entries(b.rel)) {
    const now = s.chars[id]?.rel;
    if (now !== undefined && now !== r) rel[id] = now - r;
  }
  if (Object.keys(rel).length) d.rel = rel;
  return d;
}

export function applyFx(s: GameState, fx: Fx | undefined, cast: Cast, vars: Vars, source?: { e: string; c?: string }) {
  if (!fx) return;
  for (const [short, key] of STAT) {
    const v = fx[short] as number | undefined;
    if (v) bump(s, key, v);
  }
  const amt = typeof vars.amt === 'number' ? vars.amt : 0;
  const cash = (fx.cash ?? 0) + (fx.amt ?? 0) * amt;
  if (cash) addCash(s, cash);
  const debt = (fx.debt ?? 0) + (fx.amtDebt ?? 0) * amt;
  if (debt) s.debt = Math.max(0, Math.round(s.debt + debt));
  const dirty = (fx.dirty ?? 0) + (fx.amtDirty ?? 0) * amt;
  if (dirty) s.crime.dirty = Math.max(0, Math.round(s.crime.dirty + dirty));
  if (fx.heat) s.crime.heat = clamp(s.crime.heat + fx.heat);
  if (fx.crim) s.crime.rep = clamp(s.crime.rep + fx.crim);
  if (fx.grades) s.education.grades = clamp(s.education.grades + fx.grades);
  if (fx.attend) s.education.attendance = clamp(s.education.attendance + fx.attend);
  if (fx.perf && s.job) s.job.performance = clamp(s.job.performance + fx.perf);
  if (fx.fame) s.fame = clamp(s.fame + fx.fame);
  if (fx.addict) s.addiction = clamp(s.addiction + fx.addict);
  const g = s.crime.gang;
  if (g) {
    if (fx.loyal) g.loyalty = clamp(g.loyalty + fx.loyal);
    if (fx.terr) g.territory = clamp(g.territory + fx.terr);
    if (fx.tension) g.tension = clamp(g.tension + fx.tension);
  }
  if (s.prison) {
    if (fx.respect) s.prison.respect = clamp(s.prison.respect + fx.respect);
    if (fx.behave) s.prison.behaviour = clamp(s.prison.behaviour + fx.behave);
  }
  for (const [role, d] of Object.entries(fx.rel ?? {})) {
    const id = cast[role];
    if (!id) continue;
    changeRel(s, id, d);
    if (source && Math.abs(d) >= 8) {
      const c = s.chars[id]!;
      c.memories.push({ age: s.age, e: source.e, ...(source.c ? { c: source.c } : {}), tone: d > 0 ? 1 : -1 });
      if (c.memories.length > 14) c.memories.splice(1, 1);
    }
  }
  for (const [role, kind] of Object.entries(fx.kind ?? {})) {
    const c = s.chars[cast[role] ?? ''];
    if (c) {
      c.kind = kind;
      if (c.metAge === s.age) c.origin = kind;
    }
  }
  for (const f of list(fx.flag)) s.flags[f] = s.age || 0.5;
  for (const f of list(fx.unflag)) delete s.flags[f];
  if (fx.next) {
    const nexts = (Array.isArray(fx.next[0]) ? fx.next : [fx.next]) as [string, number, number][];
    for (const [id, lo, hi] of nexts) queue(s, id, int(s, lo, hi), cast, vars);
  }
  if (fx.milestone) milestone(s, fx.milestone, cast, vars);
  fx.do?.(s, cast, vars);
  if (fx.cine) cine(s, fx.cine, cast, vars);
  if (fx.die) die(s, fx.die);
}

export function statFor(s: GameState, k: CheckStat): number {
  switch (k) {
    case 'int': return s.stats.intelligence;
    case 'con': return s.stats.confidence;
    case 'app': return s.stats.appearance;
    case 'rep': return s.stats.reputation;
    case 'hp': return s.stats.health;
    case 'hap': return s.stats.happiness;
    case 'street': return streetSense(s);
    case 'luck': return 50;
  }
}

export function odds(s: GameState, c: ChoiceDef, cast: Cast, vars: Vars): number | null {
  if (c.p === undefined) return null;
  const raw = typeof c.p === 'function' ? c.p(s, cast, vars) : typeof c.p === 'number' ? c.p : c.p[1] + (statFor(s, c.p[0]) - 50) / 130;
  return clamp(raw, 0.04, 0.96);
}

export const roll = (s: GameState, p: number | null): 0 | 1 => (p === null ? 0 : rand(s) < p ? 0 : 1);

/** How strongly a moment marked this life; drives the report's highs and regrets. */
export function impactOf(s: GameState, before: { net: number }, d: Deltas, fx?: Fx): number {
  const rel = Object.values(d.rel ?? {}).reduce((a, b) => a + b, 0);
  // Net worth, so that saving, investing or buying a home doesn't count as losing money.
  const money = netWorth(s) - before.net;
  const scale = Math.max(3000, Math.abs(netWorth(s)) * 0.12);
  const m = Math.sign(money) * Math.min(14, (Math.abs(money) / scale) * 7);
  const base = (d.happiness ?? 0) + (d.health ?? 0) * 0.7 + (d.reputation ?? 0) * 0.6 + (d.confidence ?? 0) * 0.5 + (d.intelligence ?? 0) * 0.6 + rel * 0.5 + m;
  return Math.round(base * (fx?.major ? 1.8 : 1) * 10) / 10;
}

export function record(s: GameState, h: HistoryEntry) {
  s.history.push(h);
}
