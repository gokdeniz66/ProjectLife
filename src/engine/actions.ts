import { BUSINESSES, MISSIONS, PETTY, PROPERTIES, RACKETS, businessById, isLife, SECURITY, TRAPS, CONTACTS, missionById, pettyById, PHONES, propertyById, racketById } from '../content/assets';
import { CAREERS, PROGRAMS, careerById, programById } from '../content/careers';
import { BIZ_NAMES } from './names';
import { cookTrap, openTrap, raidChance, sellTrap, startRip, trapSize, trouble, type Sale } from './trap';
import { hitBlock, startHit } from './hitman';
import { dealSize, hasContact, inEbi, payFrom } from './underworld';
import { addChar, byKind, childrenOf, has, LOVE, parentsOf, partnerOf } from './people';
import { addRacket, arrest, breakUp, crimeRank, endJob, enrol, joinGang, leaveCrime, milestone, queue, raise, retire, startMission, streetSense } from './core';
import { addCash, bankrupt, netWorth, ownHome } from './money';
import { applyFx, diff, impactOf, record, snapshot } from './effects';
import { pump } from './director';
import { trackWealth } from './life';
import { checkAchievements } from './achievements';
import { chance, clamp, int, nice, pick, rand, range } from './rng';
import type { Cast, Fx, GameState, HistoryEntry, Vars } from './types';

/** Why an action is unavailable; translated under ui:block. */
export type Block = 'energy' | 'age' | 'cash' | 'edu' | 'field' | 'grades' | 'int' | 'con' | 'app' | 'health' | 'rep' | 'record' | 'busy' | 'prison' | 'rank' | 'rel' | 'done' | 'dirty' | 'none' | 'bank' | 'event' | 'job' | 'gang' | 'stock' | 'full' | 'wanted' | 'ebi';

export interface ActionResult { o: 0 | 1; cast?: Cast; vars?: Vars; fx?: Fx; major?: boolean; silent?: boolean; /** Recorded under another name when the outcome is a different story. */ as?: string }

export interface ActionDef {
  id: string;
  energy: number;
  /** null when allowed. `arg` is a character id, career id, amount, … */
  block: (s: GameState, arg?: string) => Block | null;
  run: (s: GameState, arg?: string) => ActionResult;
}

const win = (cast?: Cast, vars?: Vars, fx?: Fx, major = false): ActionResult => ({ o: 0, ...(cast ? { cast } : {}), ...(vars ? { vars } : {}), ...(fx ? { fx } : {}), major });
const lose = (cast?: Cast, vars?: Vars, fx?: Fx, major = false): ActionResult => ({ ...win(cast, vars, fx, major), o: 1 });
const free = (s: GameState): Block | null => (s.prison ? 'prison' : null);
const adult = (s: GameState): Block | null => (s.age < 18 ? 'age' : free(s));
const who = (s: GameState, id?: string) => (id ? s.chars[id] : undefined);

/* ----------------------------------------------------------- requirements */

export function jobBlock(s: GameState, id: string): Block | null {
  const c = careerById(id);
  if (s.prison) return 'prison';
  if (s.age < 16 || (s.age < 18 && c.edu > 0)) return 'age';
  if (s.job?.career === id) return 'done';
  if (c.maxStartAge && s.age > c.maxStartAge) return 'age';
  if (s.education.level < c.edu) return 'edu';
  if (c.field && !s.education.fields.includes(c.field)) return 'field';
  if (c.cleanRecord && s.crime.convictions.length) return 'record';
  if (c.minInt && s.stats.intelligence < c.minInt) return 'int';
  if (c.minCon && s.stats.confidence < c.minCon) return 'con';
  if (c.minApp && s.stats.appearance < c.minApp) return 'app';
  if (c.minHealth && s.stats.health < c.minHealth) return 'health';
  if (c.minRep && s.stats.reputation < c.minRep) return 'rep';
  return null;
}

export function studyBlock(s: GameState, id: string): Block | null {
  const p = programById(id);
  const e = s.education;
  if (s.prison) return 'prison';
  if (s.age < 18) return 'age';
  if (e.current) return 'busy';
  if (e.done.some((d) => d.program === id) || (id === 'evening' && e.level >= 2)) return 'done';
  if (e.level < p.requires) return 'edu';
  if (e.grades < p.grades) return 'grades';
  return null;
}

const familyTie = (k: string) => ['mother', 'father', 'sibling', 'grandparent', 'child', 'grandchild'].includes(k);

/* ---------------------------------------------------------------- catalog */

const DEFS: ActionDef[] = [
  /* people */
  {
    id: 'time', energy: 1, block: (s, a) => (who(s, a)?.alive ? null : 'none'),
    run: (s, a) => {
      const c = who(s, a)!;
      const bad = c.rel < 25 && chance(s, 0.45);
      return bad ? lose({ x: a! }, undefined, { rel: { x: -3 }, hap: -2 }) : win({ x: a! }, undefined, { rel: { x: int(s, 6, 11) }, hap: 3 });
    },
  },
  {
    id: 'deeptalk', energy: 1, block: (s, a) => (s.age < 10 ? 'age' : who(s, a)?.alive ? null : 'none'),
    run: (s, a) => {
      const c = who(s, a)!;
      const p = 0.55 + (c.rel - 50) / 130 + (has(c, 'gentle') ? 0.12 : 0) - (has(c, 'secretive') ? 0.15 : 0);
      return rand(s) < p ? win({ x: a! }, undefined, { rel: { x: 13 }, hap: 4, con: 1 }) : lose({ x: a! }, undefined, { rel: { x: -5 }, hap: -2 });
    },
  },
  {
    id: 'gift', energy: 1, block: (s) => (s.age < 8 ? 'age' : s.prison ? 'prison' : s.cash < giftCost(s) ? 'cash' : null),
    run: (s, a) => win({ x: a! }, { amt: giftCost(s) }, { amt: -1, rel: { x: int(s, 7, 12) }, hap: 2 }),
  },
  {
    id: 'apologise', energy: 1, block: (s, a) => (s.age < 8 ? 'age' : (who(s, a)?.rel ?? 100) >= 50 ? 'rel' : null),
    run: (s, a) => {
      const c = who(s, a)!;
      const p = 0.5 + (has(c, 'gentle') || has(c, 'generous') ? 0.2 : 0) - (has(c, 'proud') || has(c, 'stubborn') ? 0.18 : 0) + (s.stats.confidence - 50) / 200;
      if (rand(s) >= p) return lose({ x: a! }, undefined, { hap: -3, rel: { x: 2 } });
      c.estranged = false;
      if (c.rel < 25) s.flags.reconciled = s.age;
      return win({ x: a! }, undefined, { rel: { x: 24 }, hap: 6, con: 2 }, c.rel < 25);
    },
  },
  {
    id: 'argue', energy: 1, block: (s, a) => (s.age < 6 ? 'age' : who(s, a)?.alive ? null : 'none'),
    run: (_s, a) => win({ x: a! }, undefined, { rel: { x: -16 }, hap: -3, con: 2 }),
  },
  {
    id: 'askmoney', energy: 1,
    block: (s, a) => (s.age < 12 ? 'age' : !familyTie(who(s, a)?.kind ?? '') || (who(s, a)?.age ?? 0) < 21 ? 'none' : null),
    run: (s, a) => {
      const c = who(s, a)!;
      const amt = nice([250, 1400, 9000][s.familyWealth]! * (s.age < 18 ? 0.12 : 1) * range(s, 0.6, 1.5));
      return rand(s) < 0.25 + (c.rel - 40) / 110 + (has(c, 'generous') ? 0.2 : 0)
        ? win({ x: a! }, { amt }, { amt: 1, rel: { x: -7 } }) : lose({ x: a! }, undefined, { rel: { x: -6 }, hap: -2 });
    },
  },
  {
    id: 'propose', energy: 1,
    block: (s, a) => (s.age < 18 ? 'age' : who(s, a)?.kind !== 'partner' ? 'none' : s.flags.engaged ? 'done' : free(s)),
    run: (s, a) => {
      const c = who(s, a)!;
      const years = s.age - (s.flags.partner_since ?? s.age);
      const p = (c.rel - 42) / 50 + Math.min(0.2, years * 0.06) - (years < 1 ? 0.25 : 0);
      if (rand(s) < p) {
        s.flags.engaged = s.age;
        milestone(s, 'engaged', { p: a! });
        queue(s, 'sys_wedding', 1, { p: a! });
        return win({ x: a! }, undefined, { rel: { x: 12 }, hap: 14, con: 4 }, true);
      }
      return lose({ x: a! }, undefined, { rel: { x: -8 }, hap: -12, con: -5 }, true);
    },
  },
  {
    id: 'movein', energy: 1,
    block: (s, a) => (s.age < 18 ? 'age' : who(s, a)?.kind !== 'partner' ? 'none' : s.flags.cohabit ? 'done' : (who(s, a)?.rel ?? 0) < 55 ? 'rel' : free(s)),
    run: (s, a) => {
      s.flags.cohabit = s.age;
      s.flags.left_home = s.flags.left_home ?? s.age;
      return win({ x: a! }, undefined, { rel: { x: 7 }, hap: 7 }, true);
    },
  },
  {
    id: 'trychild', energy: 1,
    block: (s, a) => (s.age < 18 ? 'age' : s.age > 52 ? 'age' : !['partner', 'spouse'].includes(who(s, a)?.kind ?? '') ? 'none' : s.flags.expecting ? 'done' : (who(s, a)?.rel ?? 0) < 45 ? 'rel' : free(s)),
    run: (s, a) => {
      const older = Math.max(s.age, who(s, a)!.age);
      if (rand(s) < (older < 35 ? 0.72 : older < 41 ? 0.48 : older < 47 ? 0.18 : 0.04)) {
        s.flags.expecting = s.age;
        return win({ x: a! }, undefined, { hap: 9, rel: { x: 6 } }, true);
      }
      return lose({ x: a! }, undefined, { hap: -3 });
    },
  },
  {
    id: 'breakup', energy: 1,
    block: (s, a) => (['partner', 'spouse'].includes(who(s, a)?.kind ?? '') ? null : (void s, 'none')),
    run: (s, a) => {
      const married = who(s, a)!.kind === 'spouse';
      breakUp(s, a!);
      for (const k of childrenOf(s)) if (k.age < 18) k.rel = clamp(k.rel - 8);
      return married ? lose({ x: a! }, undefined, { hap: -12, con: -3 }, true) : win({ x: a! }, undefined, { hap: -7 }, true);
    },
  },

  /* self */
  {
    id: 'date', energy: 1, block: (s) => (s.age < 16 ? 'age' : s.prison ? 'prison' : partnerOf(s) ? 'busy' : null),
    run: (s) => {
      const p = 0.32 + (s.stats.appearance - 50) / 180 + (s.stats.confidence - 50) / 180 + s.fame / 260;
      if (rand(s) >= p) return lose(undefined, undefined, { hap: -3, con: -1 });
      const c = addChar(s, 'acquaintance', { gender: LOVE, age: Math.max(s.age < 18 ? s.age : 18, s.age + int(s, -5, 5)), rel: int(s, 48, 66) });
      queue(s, 'sys_new_love', 0, { n: c.id });
      return win({ x: c.id }, undefined, { hap: 4 });
    },
  },
  {
    id: 'meet', energy: 1, block: (s) => (s.age < 6 ? 'age' : free(s)),
    run: (s) => {
      if (rand(s) < 0.5 + (s.stats.confidence - 50) / 130) {
        const c = addChar(s, 'friend', { rel: int(s, 48, 62) });
        return win({ x: c.id }, undefined, { hap: 5, con: 1 });
      }
      return lose(undefined, undefined, { hap: -2 });
    },
  },
  { id: 'gym', energy: 1, block: (s) => (s.age < 10 ? 'age' : null), run: (s) => win(undefined, undefined, { hp: s.age > 60 ? 4 : 3, app: 2, con: 1, hap: 1 }) },
  { id: 'read', energy: 1, block: () => null, run: () => win(undefined, undefined, { int: 3, grades: 3, hap: 1 }) },
  { id: 'rest', energy: 1, block: () => null, run: () => win(undefined, undefined, { hap: 5, hp: 1 }) },
  {
    id: 'doctor', energy: 1, block: (s) => (s.age < 16 ? 'age' : free(s)),
    run: (s) => {
      if (s.illness && s.illness !== 'depression') {
        const p = { cancer: 0.34, heart: 0.36, diabetes: 0.3, back: 0.6, burnout: 0.66 }[s.illness] ?? 0.4;
        const ill = `@illness.${s.illness}`;
        if (rand(s) < p) {
          const was = s.illness;
          s.illness = null;
          if (was === 'cancer' || was === 'heart') { s.flags.survived = s.age; queue(s, 'sys_all_clear', 0, {}, { illness: ill }); }
          return win(undefined, { illness: ill }, { hp: 12, hap: 10 }, true);
        }
        return lose(undefined, { illness: ill }, { hp: 4, hap: -2 });
      }
      return { ...win(undefined, undefined, { hp: 4 }), as: 'checkup' };
    },
  },
  {
    id: 'therapy', energy: 1, block: (s) => (s.age < 14 ? 'age' : s.cash < 300 && s.age >= 18 ? 'cash' : null),
    run: (s) => {
      const fx: Fx = { hap: 8, con: 3, addict: -12, cash: s.age >= 18 ? -300 : 0 };
      if (s.illness === 'depression' && chance(s, 0.6)) { s.illness = null; s.flags.survived_dark = s.age; return win(undefined, undefined, { ...fx, hap: 16 }, true); }
      if (s.addiction > 20 && s.addiction <= 34) s.flags.sober = s.age;
      return win(undefined, undefined, fx);
    },
  },
  {
    id: 'travel', energy: 2, block: (s) => (s.age < 18 ? 'age' : s.prison ? 'prison' : s.cash < tripCost(s) ? 'cash' : null),
    run: (s) => {
      const p = partnerOf(s);
      s.flags.trips = (s.flags.trips ?? 0) + 1;
      return win(p ? { p: p.id } : undefined, { amt: tripCost(s), place: `@places.${int(s, 0, 11)}` }, { amt: -1, hap: 11, int: 1, con: 2, ...(p ? { rel: { p: 6 } } : {}) });
    },
  },
  { id: 'volunteer', energy: 1, block: (s) => (s.age < 12 ? 'age' : null), run: () => win(undefined, undefined, { rep: 4, hap: 3, behave: 6 }) },
  {
    id: 'style', energy: 1, block: (s) => (s.age < 14 ? 'age' : s.prison ? 'prison' : s.cash < styleCost(s) ? 'cash' : null),
    run: (s) => win(undefined, { amt: styleCost(s) }, { amt: -1, app: 5, con: 3 }),
  },
  {
    id: 'gamble', energy: 1, block: (s) => (s.age < 18 ? 'age' : s.prison ? 'prison' : s.cash < 200 ? 'cash' : null),
    run: (s) => {
      const amt = nice(Math.max(200, Math.min(250000, s.cash * 0.12)));
      return rand(s) < 0.42 ? win(undefined, { amt }, { amt: 1, hap: 6, addict: 5 }) : lose(undefined, { amt }, { amt: -1, hap: -5, addict: 4 });
    },
  },

  /* study and work */
  { id: 'study', energy: 1, block: (s) => (s.education.current || (s.age >= 6 && s.age < 18 && !s.education.droppedOut) ? null : 'none'), run: () => win(undefined, undefined, { grades: 8, int: 2, hap: -2 }) },
  {
    id: 'enrol', energy: 1, block: (s, a) => studyBlock(s, a!),
    run: (s, a) => { enrol(s, a!); return win(undefined, { program: `@programs.${a}` }, { hap: 3, con: 2 }, true); },
  },
  { id: 'dropout', energy: 0, block: (s) => (s.education.current ? null : 'none'), run: (s) => { const v = { program: `@programs.${s.education.current!.program}` }; s.education.current = null; s.education.droppedOut = true; return win(undefined, v, { hap: 2, con: -4 }, true); } },
  {
    id: 'apply', energy: 1, block: (s, a) => (s.flags.wanted ? 'wanted' : jobBlock(s, a!)),
    run: (s, a) => {
      queue(s, 'sys_interview', 0, {}, { job: `@jobs.${a}.0`, career: a!, amt: careerById(a!).pay[0]! });
      return { o: 0, vars: { job: `@jobs.${a}.0` }, silent: true };
    },
  },
  { id: 'workhard', energy: 1, block: (s) => (s.job ? null : 'job'), run: () => win(undefined, undefined, { perf: 11, hp: -1, hap: -2 }) },
  {
    id: 'raise', energy: 1, block: (s) => (!s.job ? 'job' : s.flags.raise_asked === s.age ? 'done' : null),
    run: (s) => {
      s.flags.raise_asked = s.age;
      const p = 0.2 + (s.job!.performance - 50) / 70 + (s.stats.confidence - 50) / 160;
      if (rand(s) < p) { const pct = int(s, 4, 11); raise(s, pct / 100); return win(undefined, { pct }, { hap: 5, con: 3 }); }
      return lose(undefined, undefined, { hap: -3, perf: -3 });
    },
  },
  { id: 'resign', energy: 0, block: (s) => (s.job ? null : 'job'), run: (s) => { const v = { job: `@jobs.${s.job!.career}.${s.job!.level}` }; endJob(s); return win(undefined, v, { hap: 4 }, true); } },
  { id: 'retire', energy: 0, block: (s) => (s.age < 60 ? 'age' : s.retired ? 'done' : free(s)), run: (s) => { retire(s); return win(undefined, { amt: s.pension }, { hap: 6 }, true); } },
  {
    id: 'startbiz', energy: 2, block: (s, a) => (adult(s) ?? (s.businesses.length >= 5 ? 'busy' : s.cash < businessById(a!).cost ? 'cash' : null)),
    run: (s, a) => {
      const d = businessById(a!);
      const name = pick(s, BIZ_NAMES.filter((n) => !s.businesses.some((b) => b.name === n)));
      s.businesses.push({ uid: `b${s.nextUid++}`, type: a!, name, value: d.cost, quality: clamp(40 + (s.stats[d.key] - 50) / 2.5 + range(s, -5, 9)), age: 0, lastProfit: 0 });
      milestone(s, 'bizStarted', undefined, { biz: name, type: `@biz.${a}` });
      return win(undefined, { amt: d.cost, biz: name, type: `@biz.${a}` }, { amt: -1, con: 5, hap: 6 }, true);
    },
  },
  {
    id: 'growbiz', energy: 1, block: (s, a) => { const b = s.businesses.find((x) => x.uid === a); return !b ? 'none' : s.prison ? 'prison' : s.cash < nice(b.value * 0.25) ? 'cash' : null; },
    run: (s, a) => {
      const b = s.businesses.find((x) => x.uid === a)!;
      const amt = nice(b.value * 0.25);
      const p = 0.5 + (b.quality - 50) / 120 + (s.stats.intelligence - 50) / 170;
      if (rand(s) < p) { b.value = nice(b.value * 1.42); b.quality = clamp(b.quality + 6); return win(undefined, { amt, biz: b.name }, { amt: -1, hap: 4, con: 2 }); }
      b.value = nice(b.value * 1.06); b.quality = clamp(b.quality - 5);
      return lose(undefined, { amt, biz: b.name }, { amt: -1, hap: -4 });
    },
  },
  { id: 'runbiz', energy: 1, block: (s, a) => (s.prison ? 'prison' : s.businesses.some((b) => b.uid === a) ? null : 'none'), run: (s, a) => { const b = s.businesses.find((x) => x.uid === a)!; b.quality = clamp(b.quality + 10); return win(undefined, { biz: b.name }, { hp: -1 }); } },
  { id: 'managebiz', energy: 1, block: (s, a) => { const b = s.businesses.find((x) => x.uid === a); return !b ? 'none' : b.manager ? 'done' : null; }, run: (s, a) => { const b = s.businesses.find((x) => x.uid === a)!; b.manager = true; return win(undefined, { biz: b.name }, { hap: 3 }); } },
  {
    id: 'sellbiz', energy: 1, block: (s, a) => (s.businesses.some((b) => b.uid === a) ? null : 'none'),
    run: (s, a) => {
      const b = s.businesses.find((x) => x.uid === a)!;
      const amt = nice(b.value * (b.partner ? 0.5 : 1) * range(s, 0.9, 1.15));
      s.businesses = s.businesses.filter((x) => x.uid !== a);
      milestone(s, 'bizSold', undefined, { biz: b.name, amt });
      return win(undefined, { amt, biz: b.name }, { amt: 1, hap: 3 }, true);
    },
  },

  /* money */
  {
    id: 'buy', energy: 1,
    block: (s, a) => { const p = propertyById(a!); return adult(s) ?? (s.cash < p.price * 0.15 ? 'cash' : s.cash < p.price && !canBorrow(s, p.price - s.cash) ? 'bank' : null); },
    run: (s, a) => {
      const p = propertyById(a!);
      const down = s.cash >= p.price * 1.1 ? p.price : Math.round(Math.max(p.price * 0.15, Math.min(s.cash * 0.8, p.price * 0.5)));
      addCash(s, -down);
      const second = !!ownHome(s);
      s.properties.push({ uid: `h${s.nextUid++}`, type: a!, value: p.price, mortgage: p.price - down, bought: s.age, rented: second });
      s.flags.left_home = s.flags.left_home ?? s.age;
      milestone(s, 'homeBought', undefined, { home: `@homes.${a}` });
      return win(undefined, { home: `@homes.${a}`, amt: p.price }, { hap: p.joy + 3, con: 2 }, true);
    },
  },
  {
    id: 'sell', energy: 1, block: (s, a) => (s.properties.some((p) => p.uid === a) ? null : 'none'),
    run: (s, a) => {
      const p = s.properties.find((x) => x.uid === a)!;
      const amt = Math.round(p.value * 0.98 - p.mortgage);
      s.properties = s.properties.filter((x) => x.uid !== a);
      s.flags.left_home = s.flags.left_home ?? s.age;
      return win(undefined, { home: `@homes.${p.type}`, amt }, { amt: 1, hap: -1 });
    },
  },
  { id: 'rentout', energy: 0, block: (s, a) => (s.properties.some((p) => p.uid === a) ? null : 'none'), run: (s, a) => { const p = s.properties.find((x) => x.uid === a)!; p.rented = !p.rented; if (!p.rented) for (const q of s.properties) if (q !== p && !q.rented) q.rented = true; return p.rented ? win(undefined, { home: `@homes.${p.type}` }) : lose(undefined, { home: `@homes.${p.type}` }); } },
  { id: 'invest', energy: 0, block: (s) => (s.age < 18 ? 'age' : s.cash < 500 ? 'cash' : null), run: (s, a) => { const amt = Math.round(s.cash * Number(a ?? 0.5)); s.cash -= amt; s.invested += amt; return win(undefined, { amt }); } },
  { id: 'withdraw', energy: 0, block: (s) => (s.invested > 0 ? null : 'none'), run: (s, a) => { const amt = Math.round(s.invested * Number(a ?? 1)); s.invested -= amt; s.cash += amt; return win(undefined, { amt }); } },
  { id: 'repay', energy: 0, block: (s) => (s.debt <= 0 ? 'none' : s.cash <= 0 ? 'cash' : null), run: (s) => { const amt = Math.min(s.debt, s.cash); s.debt -= amt; s.cash -= amt; return win(undefined, { amt }, { hap: s.debt === 0 ? 7 : 1 }); } },
  { id: 'loan', energy: 1, block: (s) => adult(s) ?? (canBorrow(s, loanSize(s)) ? null : 'bank'), run: (s) => { const amt = loanSize(s); s.debt += amt; s.cash += amt; return win(undefined, { amt }); } },
  {
    id: 'bankruptcy', energy: 1, block: (s) => adult(s) ?? (s.debt > 30000 && netWorth(s) < 0 ? null : 'none'),
    run: (s) => { bankrupt(s); milestone(s, 'bankrupt'); s.cines.push({ type: 'ruin' }); return win(undefined, undefined, { rep: -14, hap: -10, con: -8 }, true); },
  },

  /* crime */
  ...PETTY.map((d): ActionDef => ({
    id: `petty_${d.id}`, energy: 1,
    block: (s) => (s.prison ? 'prison' : s.age < d.minAge ? 'age' : crimeRank(s) < d.rank ? 'rank' : null),
    run: (s) => {
      const def = pettyById(d.id);
      const p = clamp(def.base + (streetSense(s) - 40) / 160 - s.crime.heat / 260, 0.08, 0.93);
      s.crime.crimes += 1;
      s.crime.left = false;
      delete s.flags.redeemed;
      if (!byKind(s, 'contact').length && s.crime.crimes >= 2) addChar(s, 'contact', { age: Math.max(16, s.age + int(s, 0, 6)), rel: 50 });
      if (rand(s) < p) {
        const amt = nice(Math.min(def.max, range(s, def.min, def.max) * (1 + s.crime.rep / 90)));
        return win(undefined, { amt }, { amtDirty: 1, crim: def.rep, heat: def.heat, con: 2, ...(def.good ? { rep: -def.good } : {}) });
      }
      if (chance(s, 0.62)) arrest(s, def.charge, def.years, int(s, 40, 80));
      return lose(undefined, undefined, { heat: def.heat * 2, hap: -5, crim: 1 });
    },
  })),
  {
    id: 'joingang', energy: 1, block: (s) => (s.prison ? 'prison' : s.crime.gang ? 'done' : s.age < 15 ? 'age' : s.crime.rep < 8 ? 'rank' : null),
    run: (s) => {
      if (rand(s) < 0.4 + streetSense(s) / 170) { s.crime.crimes += 1; joinGang(s); return win(undefined, { gang: s.crime.gang!.name }, { crim: 6, heat: 5, con: 4 }, true); }
      return lose(undefined, undefined, { hap: -3, con: -3 });
    },
  },
  {
    id: 'foundgang', energy: 2, block: (s) => (s.prison ? 'prison' : s.crime.gang ? 'done' : s.age < 18 ? 'age' : s.crime.rep < 30 ? 'rank' : s.crime.dirty + s.cash < 20000 ? 'cash' : null),
    run: (s) => {
      const fromDirty = Math.min(20000, s.crime.dirty);
      s.crime.dirty -= fromDirty; addCash(s, -(20000 - fromDirty));
      joinGang(s, true);
      return win(undefined, { gang: s.crime.gang!.name }, { crim: 12, heat: 9, con: 6 }, true);
    },
  },
  {
    id: 'recruit', energy: 1, block: (s) => gangBlock(s, true),
    run: (s) => {
      const g = s.crime.gang!;
      if (rand(s) < 0.55 + (streetSense(s) - 50) / 120) { const n = int(s, 1, 4); g.members += n; return win(undefined, { n }, { crim: 1, terr: 3, heat: 2 }); }
      return lose(undefined, undefined, { loyal: -7, heat: 6 });
    },
  },
  { id: 'treatcrew', energy: 1, block: (s) => gangBlock(s, false) ?? (s.crime.dirty + s.cash < 2000 ? 'cash' : null), run: (s) => { const d = Math.min(2000, s.crime.dirty); s.crime.dirty -= d; addCash(s, -(2000 - d)); return win(undefined, undefined, { loyal: 15, hap: 1 }); } },
  {
    id: 'expand', energy: 1, block: (s) => gangBlock(s, true),
    run: (s) => {
      const g = s.crime.gang!;
      const p = 0.4 + (g.members - 8) / 60 + (g.loyalty - 50) / 150 + (streetSense(s) - 50) / 200;
      if (rand(s) < p) return win(undefined, { rival: g.rival }, { terr: int(s, 6, 12), crim: 5, tension: 18, heat: 6 });
      g.members = Math.max(2, g.members - int(s, 1, 3));
      return lose(undefined, { rival: g.rival }, { terr: -4, tension: 22, loyal: -8, hp: -6, heat: 8 });
    },
  },
  { id: 'truce', energy: 1, block: (s) => gangBlock(s, true), run: (s) => { const g = s.crime.gang!; return rand(s) < 0.45 + (s.stats.confidence - 50) / 130 ? win(undefined, { rival: g.rival }, { tension: -35, crim: 1 }) : lose(undefined, { rival: g.rival }, { tension: 8, loyal: -4 }); } },
  {
    id: 'racket', energy: 1,
    block: (s, a) => { const r = racketById(a!); return s.prison ? 'prison' : s.crime.rackets.includes(a!) ? 'done' : crimeRank(s) < r.rank ? 'rank' : s.crime.dirty + s.cash < r.cost ? 'cash' : null; },
    run: (s, a) => { const r = racketById(a!); const d = Math.min(r.cost, s.crime.dirty); s.crime.dirty -= d; addCash(s, -(r.cost - d)); s.crime.crimes += 1; addRacket(s, a!); return win(undefined, { racket: `@rackets.${a}` }, { crim: 6 }, true); },
  },
  { id: 'closeracket', energy: 0, block: (s, a) => (s.crime.rackets.includes(a!) ? null : 'none'), run: (s, a) => { s.crime.rackets = s.crime.rackets.filter((r) => r !== a); return win(undefined, { racket: `@rackets.${a}` }, { heat: -5 }); } },
  {
    id: 'launder', energy: 1, block: (s) => (s.prison ? 'prison' : s.crime.dirty < 500 ? 'dirty' : null),
    run: (s) => {
      // Purely a conversion rate: legitimate businesses make it better, and so does a front.
      const front = s.crime.rackets.some((r) => racketById(r).front);
      const rate = Math.min(0.88, 0.52 + s.businesses.length * 0.14 + (front ? 0.16 : 0));
      const from = Math.min(s.crime.dirty, Math.max(front ? 60000 : 25000, s.crime.dirty * (front ? 0.25 : 0.12), bizTurnover(s) * 1.5));
      const amt = nice(from * rate);
      s.crime.dirty -= from;
      s.cash += amt;
      // Without a real business behind it, the story on paper falls apart once a prosecutor looks.
      if (!front && !s.businesses.length) s.flags.shaky = (s.flags.shaky ?? 0) + amt;
      return win(undefined, { amt }, { heat: from > 60000 ? 7 : 3 });
    },
  },
  { id: 'laylow', energy: 1, block: (s) => (s.crime.heat < 3 ? 'none' : free(s)), run: () => win(undefined, undefined, { heat: -16, hap: -1 }) },
  {
    id: 'mission', energy: 2,
    block: (s, a) => { const m = missionById(a!); return s.prison ? 'prison' : s.age < 18 ? 'age' : crimeRank(s) < m.rank ? 'rank' : s.crime.dirty + s.cash < m.stake ? 'cash' : null; },
    run: (s, a) => {
      const m = missionById(a!);
      const d = Math.min(m.stake, s.crime.dirty);
      s.crime.dirty -= d; addCash(s, -(m.stake - d));
      startMission(s, a!);
      return { o: 0, vars: { mission: `@missions.${a}` }, silent: true };
    },
  },
  /* the trap house */
  {
    id: 'trap', energy: 1,
    block: (s) => { const t = s.crime.trap; const next = TRAPS[t ? t.size + 1 : 0]; return adult(s) ?? (s.flags.wanted ? 'wanted' : !next ? 'done' : crimeRank(s) < next.rank ? 'rank' : s.crime.dirty + s.cash < next.cost ? 'cash' : null); },
    run: (s) => {
      const t = s.crime.trap;
      const next = TRAPS[t ? t.size + 1 : 0]!;
      const d = Math.min(next.cost, s.crime.dirty);
      s.crime.dirty -= d; addCash(s, -(next.cost - d));
      if (t) t.size += 1; else openTrap(s);
      return { ...win(undefined, { city: s.crime.trap!.city, trap: `@traps.${next.id}` }, { crim: 4, heat: next.heat }, true), ...(t ? { as: 'trap_bigger' } : {}) };
    },
  },
  { id: 'trap_secure', energy: 1, block: (s, a) => { const d = SECURITY.find((x) => x.id === a); return trapBlock(s) ?? (!d ? 'none' : s.crime.trap!.secure.includes(d.id) ? 'done' : s.crime.dirty + s.cash < d.cost ? 'cash' : null); },
    run: (s, a) => { const cost = SECURITY.find((x) => x.id === a)!.cost; const d = Math.min(cost, s.crime.dirty); s.crime.dirty -= d; addCash(s, -(cost - d)); s.crime.trap!.secure.push(a!); return win(undefined, { secure: `@secure.${a}` }, { con: 1 }); } },
  ...(['self', 'hired'] as const).map((by): ActionDef => ({
    id: `cook_${by}`, energy: 1,
    block: (s) => trapBlock(s) ?? (s.crime.trap!.stock >= trapSize(s.crime.trap!).room * 0.9 ? 'full' : by === 'hired' && s.crime.dirty + s.cash < cookFee(s) ? 'cash' : null),
    run: (s) => {
      if (by === 'hired') { const fee = cookFee(s); const d = Math.min(fee, s.crime.dirty); s.crime.dirty -= d; addCash(s, -(fee - d)); }
      const { ok, amt } = cookTrap(s, by === 'self');
      trouble(s, raidChance(s) * 0.12, 0.02);
      if (!ok) return lose(undefined, undefined, by === 'self' ? { hp: -14, heat: 12, hap: -5 } : { heat: 4, hap: -3 }, by === 'self');
      return win(undefined, { amt }, { crim: 2, heat: by === 'self' ? 3 : 2, ...(by === 'self' ? { hp: -2 } : {}) });
    },
  })),
  ...(['street', 'regulars', 'bulk'] as const).map((how: Sale): ActionDef => ({
    id: `sell_${how}`, energy: 1,
    block: (s) => trapBlock(s) ?? (s.crime.trap!.stock < 1000 ? 'stock' : null),
    run: (s) => {
      if (how === 'bulk' && chance(s, 0.13)) { queue(s, 'trap_sting', 0, {}, { city: s.crime.trap!.city }); return { o: 0, silent: true }; }
      const amt = sellTrap(s, how);
      if (how !== 'bulk' && chance(s, 0.06)) queue(s, 'trap_overdose', 0);
      trouble(s, raidChance(s) * (how === 'street' ? 0.3 : 0.12), how === 'bulk' ? 0.05 : 0.03);
      return win(undefined, { amt }, { amtDirty: 1, crim: how === 'bulk' ? 3 : 2, heat: how === 'street' ? 9 : how === 'bulk' ? 3 : 4 });
    },
  })),
  { id: 'trap_close', energy: 0, block: (s) => (s.crime.trap ? free(s) : 'none'), run: (s) => { const t = s.crime.trap!; const amt = nice(t.stock * 0.4); s.crime.trap = null; return win(undefined, { amt }, { amtDirty: 1, heat: -12, hap: 2 }, true); } },
  { id: 'rip', energy: 2, block: (s) => adult(s) ?? (crimeRank(s) < 2 ? 'rank' : s.flags.rip_at === s.age ? 'done' : null), run: (s) => { startRip(s); return { o: 0, silent: true }; } },
  { id: 'contract', energy: 2, block: (s, a) => hitBlock(s, a!), run: (s, a) => { startHit(s, a!); return { o: 0, silent: true }; } },
  /* people, phones and big money */
  { id: 'port', energy: 1, block: (s) => (s.prison ? 'prison' : s.age < 14 || s.age > 28 ? 'age' : s.flags.wanted ? 'wanted' : s.flags.port_at === s.age ? 'done' : s.crime.rep < 2 ? 'rank' : null), run: (s) => { s.flags.port_at = s.age; s.crime.left = false; queue(s, 'uw_port', 0); return { o: 0, silent: true }; } },
  { id: 'mule', energy: 1, block: (s) => (s.prison ? 'prison' : s.age < 16 || s.age > 30 ? 'age' : s.flags.mule ? 'done' : null), run: (s) => { s.flags.mule = s.age; s.crime.crimes += 1; queue(s, 'uw_mule_bank', 1); return win(undefined, undefined, { cash: 1200, crim: 2, hap: 2 }); } },
  {
    id: 'bribe', energy: 1,
    block: (s, a) => { const d = CONTACTS.find((x) => x.id === a); return adult(s) ?? (!d ? 'none' : hasContact(s, d.id) ? 'done' : crimeRank(s) < d.rank ? 'rank' : s.crime.dirty + s.cash < d.cost ? 'cash' : null); },
    run: (s, a) => {
      const d = CONTACTS.find((x) => x.id === a)!;
      const vars = { who: `@corrupt.${d.id}` };
      if (rand(s) < clamp(d.base + (streetSense(s) - 50) / 200, 0.3, 0.92)) { payFrom(s, d.cost); s.flags[`c_${d.id}`] = s.age; return win(undefined, vars, { crim: 3, con: 2 }, true); }
      if (chance(s, 0.4)) arrest(s, 'bribery', [0, 3], int(s, 45, 75));
      return lose(undefined, vars, { heat: 12, hap: -3 }, true);
    },
  },
  { id: 'phones', energy: 1, block: (s) => gangBlock(s, false) ?? (s.flags.phones ? 'done' : s.crime.dirty + s.cash < PHONES ? 'cash' : null), run: (s) => { payFrom(s, PHONES); s.flags.phones = s.age; return win(undefined, undefined, { loyal: 6, crim: 2, heat: -6 }, true); } },
  { id: 'deal', energy: 2, block: (s) => adult(s) ?? (crimeRank(s) < 3 ? 'rank' : s.flags.wanted ? 'wanted' : s.flags.deal_at === s.age || s.flags.owe ? 'done' : null), run: (s) => { s.flags.deal_at = s.age; queue(s, 'uw_deal', 0, {}, { amt: dealSize(s) }); return { o: 0, silent: true }; } },
  { id: 'stash', energy: 1, block: (s) => (s.prison ? 'prison' : s.crime.dirty < 5000 ? 'dirty' : null), run: (s) => { const amt = nice(s.crime.dirty * 0.5); const from = Math.min(amt, s.crime.dirty); s.crime.dirty -= from; s.flags.stash = (s.flags.stash ?? 0) + Math.round(from * 0.95); return win(undefined, { amt: from }); } },
  { id: 'unstash', energy: 1, block: (s) => (s.prison ? 'prison' : s.flags.stash ? null : 'none'), run: (s) => { const amt = Math.round(s.flags.stash!); delete s.flags.stash; s.crime.dirty += amt; return win(undefined, { amt }); } },
  { id: 'quitcrime', energy: 1, block: (s) => (s.crime.left || s.crime.rep < 1 ? 'none' : null), run: (s) => { if (s.crime.gang) { queue(s, 'sys_leave_gang', 0, {}, { gang: s.crime.gang.name }); return { o: 0, silent: true }; } leaveCrime(s); return win(undefined, undefined, { hap: 8, con: 3, rep: 4 }, true); } },

  /* prison */
  { id: 'p_study', energy: 1, block: (s) => (s.prison ? null : 'none'), run: (s) => { s.flags.p_study = (s.flags.p_study ?? 0) + 1; if (s.flags.p_study >= 3 && s.education.level < 2) { s.education.level = 2; milestone(s, 'secondaryDone'); return lose(undefined, undefined, { int: 5, con: 6, hap: 8, behave: 8 }, true); } return win(undefined, undefined, { int: 4, behave: 7, hap: 1 }); } },
  {
    id: 'p_message', energy: 1, block: (s) => (!s.prison || !s.crime.gang ? 'gang' : null),
    run: (s) => {
      const heavy = inEbi(s);
      if (rand(s) < (heavy ? 0.58 : 0.78) + (s.stats.intelligence - 50) / 250) return win(undefined, { gang: s.crime.gang!.name }, { loyal: 14, terr: 3, tension: -6, dirty: heavy ? 30000 : 12000, respect: 4, con: 2 });
      if (!isLife(s.prison!.sentence)) s.prison!.yearsLeft += 1;
      return lose(undefined, undefined, { behave: -22, loyal: -6, hap: -7 }, true);
    },
  },
  { id: 'p_work', energy: 1, block: (s) => (!s.prison ? 'none' : inEbi(s) ? 'ebi' : null), run: () => win(undefined, undefined, { behave: 9, cash: 600 }) },
  { id: 'p_call', energy: 1, block: (s) => (s.prison && [...parentsOf(s), ...childrenOf(s), ...byKind(s, 'spouse', 'partner', 'sibling')].some((c) => c.alive) ? null : 'none'), run: (s) => { const c = pick(s, [...parentsOf(s), ...childrenOf(s).filter((k) => k.alive), ...byKind(s, 'spouse', 'partner', 'sibling')]); return win({ x: c.id }, undefined, { rel: { x: 10 }, hap: 5 }); } },
  { id: 'p_appeal', energy: 1, block: (s) => (!s.prison ? 'none' : s.flags.appealed === s.age ? 'done' : s.prison.yearsLeft < 1 || isLife(s.prison.sentence) ? 'none' : s.cash < 4000 ? 'cash' : null), run: (s) => { s.flags.appealed = s.age; const p = s.prison!; if (rand(s) < 0.16 + (p.behaviour - 50) / 180) { const n = Math.max(1, Math.round(p.yearsLeft * 0.4)); p.yearsLeft = Math.max(0.5, p.yearsLeft - n); return win(undefined, { n, amt: 4000 }, { amt: -1, hap: 14 }, true); } return lose(undefined, { amt: 4000 }, { amt: -1, hap: -6 }); } },
];

const trapBlock = (s: GameState): Block | null => free(s) ?? (s.crime.trap ? null : 'none');
/** What a hired cook asks for one round. */
export const cookFee = (s: GameState) => (s.crime.trap ? nice(trapSize(s.crime.trap).yield * 0.15) : 0);
const gangBlock = (s: GameState, lead: boolean): Block | null => (s.prison ? 'prison' : !s.crime.gang ? 'gang' : lead && !s.crime.gang.leader && crimeRank(s) < 4 ? 'rank' : null);
const bizTurnover = (s: GameState) => s.businesses.reduce((t, b) => t + b.value, 0);
export const giftCost = (s: GameState) => (s.age < 18 ? 15 : nice(Math.max(60, Math.min(20000, s.cash * 0.02))));
export const tripCost = (s: GameState) => nice(s.lifestyle === 'luxury' ? 9500 : s.lifestyle === 'frugal' ? 900 : 2200);
export const styleCost = (s: GameState) => (s.age < 18 ? 60 : s.lifestyle === 'luxury' ? 4500 : 650);
export const loanSize = (s: GameState) => nice(Math.max(5000, s.lastYear.income * 0.4));
export const canBorrow = (s: GameState, n: number) => {
  const room = Math.max(8000, s.lastYear.income * 5 + (s.invested + s.properties.reduce((t, p) => t + p.value - p.mortgage, 0)) * 0.6) - s.debt - s.properties.reduce((t, p) => t + p.mortgage, 0);
  // A bank that once closed your account has a long memory.
  if (s.flags.blacklist && s.age - s.flags.blacklist < 8) return false;
  return n <= room && !(s.bankruptcies && s.flags.ruined && s.age - s.flags.ruined < 5);
};

const MAP = new Map(DEFS.map((d) => [d.id, d]));
export const ACTIONS = DEFS;
export const actionById = (id: string) => MAP.get(id);

/** A short life has one free moment per jump, so there nothing takes more than one. */
export const costOf = (s: GameState, id: string) => { const e = actionById(id)?.energy ?? 0; return s.mode === 'short' ? Math.min(1, e) : e; };

export function actionBlock(s: GameState, id: string, arg?: string): Block | null {
  const d = MAP.get(id);
  if (!d || !s.alive) return 'none';
  if (s.current) return 'event';
  const b = d.block(s, arg);
  if (b) return b;
  return s.energy < costOf(s, id) ? 'energy' : null;
}

export function act(s: GameState, id: string, arg?: string): HistoryEntry | 'silent' | null {
  if (actionBlock(s, id, arg)) return null;
  const d = MAP.get(id)!;
  const before = snapshot(s);
  const r = d.run(s, arg);
  s.energy -= costOf(s, id);
  applyFx(s, r.fx, r.cast ?? {}, r.vars ?? {}, { e: id });
  const deltas = diff(s, before);
  let out: HistoryEntry | 'silent' = 'silent';
  if (!r.silent) {
    out = { a: s.age, k: 'action', e: r.as ?? id, o: r.o, ...(r.cast ? { cast: r.cast } : {}), ...(r.vars ? { vars: r.vars } : {}), d: deltas, i: impactOf(s, before, deltas, r.fx), ...(r.major ? { m: 1 as const } : {}) };
    record(s, out);
  }
  if (s.alive && s.stats.health <= 0.5) applyFx(s, { die: 'collapse' }, {}, {});
  trackWealth(s);
  checkAchievements(s);
  pump(s);
  return out;
}

export { BUSINESSES, CAREERS, MISSIONS, PROGRAMS, PROPERTIES, RACKETS };
