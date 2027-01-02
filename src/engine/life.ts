import { isLife, racketById } from '../content/assets';
import { CAREERS, careerById, programById } from '../content/careers';
import { eventById } from '../content/events';
import { CITIES } from './names';
import { addChar, agePeople, byKind, changeRel, childrenOf, isFamily, living, mortality, parentsOf, partnerOf, query, setKind } from './people';
import { arrest, cine, crimeRank, die, endJob, graduate, milestone, queue, release, retire } from './core';
import { caughtKilling, hitsOf } from './hitman';
import { trapYear } from './trap';
import { ebiYear, underworldYear } from './underworld';
import { addCash, atHome, netWorth, yearMoney } from './money';
import { bump } from './effects';
import { dueNow, letPass, mustStop, offerCrossroads, planYear, pump } from './director';
import { checkAchievements } from './achievements';
import { chance, clamp, int, pick, range } from './rng';
import type { GameState, Mode, Stats } from './types';

export const SAVE_VERSION = 3;
export const ENERGY = 5;
/** A short life keeps a little room for the side panels, so it stays short. */
export const SHORT_ENERGY = 1;

export function createLife(name: string, seed: number, now: number, mode: Mode = 'full'): GameState {
  const clean = name.trim().replace(/\s+/g, ' ');
  const parts = clean.split(' ');
  const s: GameState = {
    v: SAVE_VERSION,
    ...(mode === 'short' ? { mode } : {}),
    id: `life-${now.toString(36)}-${(seed >>> 0).toString(36)}`,
    name: parts[0]!,
    surname: parts.slice(1).join(' '),
    rng: seed | 0,
    nextUid: 1,
    birthYear: new Date(now).getFullYear(),
    hometown: '',
    age: 0,
    alive: true,
    familyWealth: 1,
    stats: { health: 80, happiness: 70, intelligence: 50, confidence: 50, appearance: 50, reputation: 50 },
    addiction: 0,
    illness: null,
    cash: 0,
    debt: 0,
    invested: 0,
    peakWealth: 0,
    lowWealth: 0,
    lifestyle: 'normal',
    lastYear: { income: 0, taxes: 0, expenses: 0, net: 0 },
    properties: [],
    businesses: [],
    bankruptcies: 0,
    fame: 0,
    education: { level: 0, fields: [], grades: 50, attendance: 90, current: null, done: [] },
    job: null,
    jobHistory: [],
    retired: false,
    pension: 0,
    crime: { rep: 0, heat: 0, dirty: 0, gang: null, rackets: [], convictions: [], crimes: 0, missions: 0, trap: null, left: false },
    prison: null,
    prisonYears: 0,
    chars: {},
    flags: {},
    seen: {},
    history: [],
    scheduled: [],
    current: null,
    planned: 0,
    resolved: 0,
    yearCats: [],
    energy: 0,
    cines: [],
    milestones: [],
    achievements: [],
    wealthLog: [0],
    happyLog: [70],
    createdAt: now,
    updatedAt: now,
  };
  s.hometown = pick(s, CITIES);
  const w = range(s, 0, 1);
  s.familyWealth = w < 0.32 ? 0 : w < 0.88 ? 1 : 2;
  const roll = () => Math.round((range(s, 22, 82) + range(s, 22, 82)) / 2);
  s.stats = { health: clamp(roll() + 24), happiness: 72, intelligence: roll(), confidence: roll(), appearance: roll(), reputation: 50 } satisfies Stats;
  s.education.grades = Math.round(s.stats.intelligence * 0.7 + 18);

  const mother = addChar(s, 'mother', { gender: 'f', age: int(s, 21, 38), rel: int(s, 72, 92), ...(s.surname ? { last: s.surname } : {}) });
  if (!s.surname) s.surname = mother.last;
  const father = addChar(s, 'father', { gender: 'm', age: clamp(mother.age + int(s, -3, 8), 20, 52), rel: int(s, 62, 90), last: s.surname });
  mother.memories.push({ age: 0, e: 'born', tone: 1 });
  father.memories.push({ age: 0, e: 'born', tone: 1 });
  if (chance(s, 0.45)) addChar(s, 'sibling', { age: int(s, 1, 6), rel: int(s, 50, 75), last: s.surname });
  addChar(s, 'grandparent', { age: mother.age + int(s, 24, 31), rel: 76 });
  if (chance(s, 0.6)) addChar(s, 'grandparent', { age: father.age + int(s, 24, 32), rel: 70, last: s.surname });

  milestone(s, 'born', undefined, { town: s.hometown });
  cine(s, 'born', { m: mother.id, v: father.id }, { town: s.hometown });
  planYear(s);
  pump(s);
  return s;
}

export const canAge = (s: GameState) => s.alive && !s.current && !dueNow(s) && s.resolved >= s.planned;

function schoolYear(s: GameState) {
  const e = s.education;
  const compulsory = s.age >= 4 && s.age <= 17 && !e.droppedOut;
  if (compulsory || e.current) {
    // A job next to a full study costs grades, a demanding one most of all.
    const load = e.current && s.job ? 10 + careerById(s.job.career).stress * 4 + (s.job.level >= 2 ? 10 : 0) : 0;
    const target = -load + s.stats.intelligence * 0.72 + (e.attendance - 70) * 0.35 + 14 + (s.stats.happiness - 50) * 0.12;
    e.grades = clamp(e.grades + (target - e.grades) * 0.3 + range(s, -4, 4));
    e.attendance = clamp(e.attendance + (88 - e.attendance) * 0.3);
  }
  if (s.age === 12) {
    e.level = 1;
    milestone(s, 'primaryDone');
  }
  if (s.age === 18 && !s.prison) {
    if (!e.droppedOut && e.grades >= 27) {
      e.level = 2;
      milestone(s, 'secondaryDone');
      cine(s, 'graduation', undefined, { program: '@programs.secondary' });
    } else if (!e.droppedOut) s.flags.failed_school = 18;
    queue(s, 'sys_after_school');
  }
  if (e.current) {
    const p = programById(e.current.program);
    if (s.cash >= p.cost) s.cash -= p.cost;
    else if (s.familyWealth === 2 && parentsOf(s).some((x) => x.rel > 40)) void 0;
    else s.debt += p.cost;
    e.current.yearsLeft -= 1;
    if (e.grades < Math.max(30, p.grades - 12) && chance(s, 0.4)) queue(s, 'sys_study_trouble');
    else if (e.current.yearsLeft <= 0) { graduate(s); fieldOffer(s, p.field); }
  }
}

function workYear(s: GameState) {
  const j = s.job;
  if (!j) return;
  const def = careerById(j.career);
  j.years += 1;
  j.yearsInLevel += 1;
  j.performance = clamp(j.performance + (s.stats[def.key] - 52) / 7 + (s.stats.intelligence - 50) / 22 - s.addiction / 12 + range(s, -6, 6));
  bump(s, 'health', -0.35 * def.stress);
  if (def.stress === 3) bump(s, 'happiness', -1.2);
  if (def.fame) s.fame = clamp(s.fame + (j.level - 1) * def.fame * 0.35);
  if (def.retireAt && s.age >= def.retireAt) {
    queue(s, 'sys_career_over');
  } else if (j.performance < 29 && chance(s, 0.5)) {
    queue(s, 'sys_fired', 0, {}, { job: `@jobs.${j.career}.${j.level}` });
  } else if (j.level < def.pay.length - 1 && j.yearsInLevel >= 2 && j.performance > 58 + j.level * 4 && chance(s, 0.5)) {
    queue(s, 'sys_promotion', 0, {}, { job: `@jobs.${j.career}.${j.level + 1}` });
  } else if (chance(s, 0.014)) {
    queue(s, 'sys_layoff', 0, {}, { job: `@jobs.${j.career}.${j.level}` });
  } else {
    j.salary = Math.max(j.salary, Math.min(def.pay[j.level]! * 1.6, Math.round(j.salary * 1.008)));
  }
  if (s.age >= 67 && s.job && !s.flags.work_on) queue(s, 'sys_retire');
}

function healthYear(s: GameState) {
  const a = s.age;
  const decline = (a < 30 ? -0.6 : a < 45 ? 0.2 : a < 60 ? 0.6 : a < 75 ? 1 : 1.7) - (s.stats.health < 45 && !s.illness && a < 75 ? 1.6 : 0);
  s.stats.health = clamp(s.stats.health - decline - s.addiction / 22 - (s.stats.happiness < 25 ? 1.2 : 0) + range(s, -1, 1));
  // The very top takes upkeep: what is not used slowly settles.
  for (const k of ['intelligence', 'confidence', 'reputation'] as const) s.stats[k] = clamp(s.stats[k] - Math.max(0, s.stats[k] - 74) * 0.08);
  if (a > 45) s.stats.appearance = clamp(s.stats.appearance - 0.6);
  if (s.addiction > 0) s.addiction = clamp(s.addiction - 1.5);
  if (s.illness) s.stats.health = clamp(s.stats.health - (s.illness === 'cancer' ? 6 : s.illness === 'heart' ? 3 : 1.4));

  // Lighter complaints can pass on their own; serious illness needs a doctor.
  const mends = s.illness === 'back' || s.illness === 'burnout' ? 0.3 : s.illness === 'depression' ? 0.16 : 0;
  if (mends && s.age > (s.flags.ill_at ?? 0) && chance(s, mends)) s.illness = null;

  // Happiness drifts toward what this life actually looks like. Money only softens worry.
  const close = living(s).filter((c) => !c.estranged && c.rel >= 60 && c.kind !== 'acquaintance').length;
  const base = 40 + Math.min(18, close * 3.2) + (s.stats.health - 50) * 0.16 + (partnerOf(s) ? (partnerOf(s)!.rel - 50) * 0.16 : 0)
    + (s.lifestyle === 'luxury' ? 3 : s.lifestyle === 'frugal' ? -3 : 0) - Math.min(12, s.debt / 9000) - s.addiction * 0.2
    - (s.prison ? 32 : 0) - (s.illness ? 8 : 0) + Math.min(4, s.properties.length)
    // Some things do not wear off, though leaving that life behind helps.
    - (s.flags.wrong_man ? 5 : 0)
    - Math.min(14, hitsOf(s) * 3.5) * (s.crime.left ? 0.5 : 1);
  s.stats.happiness = clamp(s.stats.happiness + (base - s.stats.happiness) * 0.24);

  if (!s.illness && a > 24) {
    const risk = (100 - s.stats.health) / 1500 + Math.max(0, a - 45) / 2200;
    if (chance(s, risk)) queue(s, 'sys_diagnosis', 0, {}, illnessVars(s));
  }
  if (!s.illness && a >= 14 && s.stats.happiness < 22 && chance(s, 0.35)) queue(s, 'sys_dark_time');

  const h = s.stats.health;
  const factor = h > 75 ? 0.45 : h > 50 ? 0.8 : h > 30 ? 1.6 : h > 15 ? 3.2 : 7;
  const risk = mortality(a) * factor * 0.85 + (s.illness === 'cancer' ? 0.07 : s.illness === 'heart' ? 0.03 : 0) + (h < 8 ? 0.2 : 0);
  if (chance(s, risk)) {
    const cause = s.illness === 'cancer' || s.illness === 'heart' || (s.illness === 'diabetes' && h < 35) ? s.illness : a >= 72 ? 'old_age' : a < 35 ? 'accident' : pick(s, ['heart', 'stroke', 'accident']);
    if (cause === 'accident' || cause === 'stroke') die(s, cause);
    else {
      // A death one can see coming gets its last conversation.
      s.scheduled = s.scheduled.filter((e) => e.age > a);
      queue(s, query(s, 'closest').length ? 'sys_last_days' : 'sys_last_alone', 0, {}, { cause: `@causes.${cause}`, causeId: cause });
    }
  }
}

function illnessVars(s: GameState) {
  const id = s.age > 42 ? pick(s, ['cancer', 'heart', 'diabetes', 'back']) : pick(s, ['back', 'burnout', 'diabetes', 'burnout', 'cancer']);
  return { illness: `@illness.${id}`, illId: id };
}

function crimeYear(s: GameState) {
  const c = s.crime;
  const active = c.rackets.length > 0 || !!c.gang;
  c.heat = clamp(c.heat * (active ? 0.9 : 0.76) - (s.flags.phones ? 4 : 1));
  // Nobody is picked up again in the very year they walk out.
  if (s.prison || s.flags.released === s.age) return;
  if (c.gang) {
    const g = c.gang;
    g.loyalty = clamp(g.loyalty - range(s, 0, 5));
    g.tension = clamp(g.tension + range(s, -4, 9));
    if (g.leader) {
      const pay = g.members * 1800;
      if (c.dirty >= pay) c.dirty -= pay;
      else { c.dirty = 0; g.loyalty = clamp(g.loyalty - 12); }
    }
    if (g.loyalty < 24 && chance(s, 0.4)) queue(s, 'sys_betrayal');
    else if (g.tension > 68 && chance(s, 0.45)) queue(s, 'sys_gang_war', 0, {}, { rival: g.rival, gang: g.name });
  }
  trapYear(s);
  if (s.scheduled.some((e) => e.id === 'trap_raid' && e.age <= s.age)) return;
  const told = s.scheduled.length;
  underworldYear(s);
  if (s.scheduled.length > told) return;
  if (c.heat > 30 && !s.flags.wanted && chance(s, ((c.heat - 22) / 190) * (s.flags.c_cop ? 0.65 : 1))) {
    const rank = crimeRank(s);
    if (hitsOf(s) && s.age - (s.flags.hit_at ?? 0) <= 3 && chance(s, 0.4)) caughtKilling(s);
    else if (c.heat > 62 || chance(s, 0.35)) {
      const charge = pick(s, c.rackets.length ? c.rackets.map((r) => racketById(r).charge) : [c.gang ? 'organised' : rank >= 2 ? 'fraud' : 'theft']);
      arrest(s, charge, rank >= 4 ? [3, 9] : rank >= 2 ? [1, 4] : [0, 1], 30 + c.heat * 0.5);
    } else queue(s, 'sys_investigation');
  }
}

/** A finished degree opens the door it was meant for: an offer from the field itself. */
function fieldOffer(s: GameState, field?: string) {
  if (!field || s.prison) return;
  const fits = CAREERS.filter((c) => c.field === field && c.id !== s.job?.career && c.edu <= s.education.level
    && s.stats.intelligence >= (c.minInt ?? 0) && !(c.cleanRecord && s.crime.convictions.length));
  const best = fits.sort((a, b) => b.pay[0]! - a.pay[0]!)[0];
  if (best) queue(s, 'sys_field_offer', 0, {}, { career: best.id, job: `@jobs.${best.id}.0`, amt: best.pay[0]! });
}

function prisonYear(s: GameState) {
  const p = s.prison;
  if (!p) return;
  s.prisonYears += 1;
  ebiYear(s);
  p.yearsLeft -= 1;
  p.behaviour = clamp(p.behaviour + range(s, -3, 5));
  if (p.yearsLeft >= 1 && p.behaviour >= 72 && chance(s, 0.35)) p.yearsLeft -= 1;
  // Life means life, unless a judge looks again after twenty-five years.
  if (isLife(p.sentence) && s.age - p.since >= 25 && p.behaviour >= 60 && chance(s, 0.07)) p.yearsLeft = 0;
  bump(s, 'health', -1);
  const partner = partnerOf(s);
  if (partner) {
    changeRel(s, partner.id, -5);
    if (partner.rel < 30 && chance(s, 0.6)) queue(s, 'sys_partner_leaves', 0, { p: partner.id });
  }
  if (p.yearsLeft <= 0) release(s);
}

function familyYear(s: GameState) {
  const dead = agePeople(s);
  let told = 0;
  let cards = 0;
  for (const c of dead) {
    const close = isFamily(c.kind) || c.kind === 'partner' || (c.kind === 'friend' && c.rel >= 50);
    if (!close) continue;
    milestone(s, 'loss', { x: c.id });
    if (told++ >= 2) continue;
    const id = c.kind === 'mother' || c.kind === 'father' ? 'sys_loss_parent'
      : c.kind === 'spouse' || c.kind === 'partner' ? 'sys_loss_partner'
      : c.kind === 'child' ? 'sys_loss_child' : 'sys_loss_other';
    if (id === 'sys_loss_other' && cards++) continue;
    queue(s, id, 0, { x: c.id });
  }
  const partner = partnerOf(s);
  if (partner && !s.prison) {
    changeRelQuiet(s, partner.id, partner.rel > 75 ? -2 : -1);
    if (partner.rel < 20 && chance(s, 0.55)) queue(s, 'sys_partner_leaves', 0, { p: partner.id });
  }
  if (s.flags.expecting && !s.prison) {
    queue(s, 'sys_birth', 0, partner ? { p: partner.id } : {});
  }
  for (const k of childrenOf(s)) {
    if (!k.alive) continue;
    if (k.age >= 25 && k.age <= 40 && chance(s, 0.05) && byKind(s, 'grandchild').length < 6) {
      const g = addChar(s, 'grandchild', { age: 0, last: k.last, rel: 70 });
      queue(s, 'sys_grandchild', 0, { k: k.id, g: g.id });
      milestone(s, 'grandchild', { g: g.id, k: k.id });
    }
  }
  if (s.age >= 3 && s.age <= 7 && !byKind(s, 'sibling').length && !s.flags.sib && chance(s, 0.18)) {
    const m = byKind(s, 'mother')[0];
    if (m && m.age < 44) {
      s.flags.sib = s.age;
      const b = addChar(s, 'sibling', { age: 0, last: s.surname, rel: 60 });
      queue(s, 'sys_sibling_born', 0, { b: b.id });
    }
  }
}

function changeRelQuiet(s: GameState, id: string, d: number) {
  const c = s.chars[id];
  if (c) c.rel = clamp(c.rel + d);
}

function wealthYear(s: GameState) {
  const n = netWorth(s);
  s.wealthLog.push(n);
  s.happyLog.push(Math.round(s.stats.happiness));
  if (n >= 1_000_000 && !s.flags.millionaire) {
    s.flags.millionaire = s.age;
    milestone(s, 'millionaire');
    cine(s, 'wealth', undefined, { amt: n });
  }
  if (n >= 1_000_000_000 && !s.flags.billionaire) {
    s.flags.billionaire = s.age;
    milestone(s, 'billionaire');
    cine(s, 'wealth', undefined, { amt: n });
  }
  if (!s.flags.ruined && s.peakWealth >= 250_000 && n <= 0) {
    s.flags.ruined = s.age;
    milestone(s, 'ruined');
    cine(s, 'ruin', undefined, { amt: s.peakWealth });
  }
  if (s.flags.ruined && !s.flags.recovered && n >= 60_000) {
    s.flags.recovered = s.age;
    milestone(s, 'recovered');
    cine(s, 'recovery', undefined, { amt: n });
  }
  const winner = s.businesses.find((b) => b.lastProfit >= 20000);
  if (winner && !s.flags.biz_success) {
    s.flags.biz_success = s.age;
    milestone(s, 'bizSuccess', undefined, { biz: winner.name });
    cine(s, 'business', undefined, { biz: winner.name, amt: winner.lastProfit });
  }
  for (const b of [...s.businesses]) {
    if (b.quality < 22 && b.age >= 2) queue(s, 'sys_biz_fail', 0, {}, { biz: b.name, bizId: b.uid, amt: Math.round(b.value * 0.4) });
  }
  if (s.age >= 18 && !s.education.current && s.debt > Math.max(45000, s.lastYear.income * 1.6) && n < 0 && chance(s, 0.45)) queue(s, 'sys_debt', 0, {}, { amt: Math.round(s.debt) });
  trackWealth(s);
}

export function trackWealth(s: GameState) {
  const n = netWorth(s);
  s.peakWealth = Math.max(s.peakWealth, n);
  s.lowWealth = Math.min(s.lowWealth, n);
}

/** Everything one year does to a life, apart from the moments the player answers. */
function passYear(s: GameState) {
  s.age += 1;
  prisonYear(s);
  familyYear(s);
  schoolYear(s);
  workYear(s);
  yearMoney(s);
  crimeYear(s);
  s.flags.top_rank = Math.max(s.flags.top_rank ?? 0, crimeRank(s));
  wealthYear(s);
  if (s.age >= 30 && atHome(s)) s.flags.left_home = s.age;
  healthYear(s);
}

/** How many years a short life skips from here, if nothing big gets in the way. */
const leapYears = (s: GameState) => (s.age < 15 ? 5 : s.age < 18 ? 3 : s.age < 48 ? 6 : 8);

function leap(s: GameState) {
  const from = s.age;
  const span = leapYears(s);
  const films = s.cines.length;
  s.leapFrom = from;
  for (let i = 0; i < span; i++) {
    // Nobody can keep in touch during years that are not played, so what was close stays close.
    if (i) {
      for (const c of living(s)) if (c.rel >= 45) c.lastContact = s.age;
      const p = partnerOf(s);
      if (p && !s.prison) changeRelQuiet(s, p.id, 1);
      const g = s.crime.gang;
      if (g) { g.loyalty = clamp(g.loyalty + 2); g.tension = clamp(g.tension - 2); }
    }
    // Students work on the side; the full life leaves that to the player.
    if (s.age >= 17 && s.education.current && !s.job) addCash(s, 12000);
    passYear(s);
    if (!s.alive) break;
    letPass(s);
    if (mustStop(s)) break;
  }
  const fresh = s.cines.splice(films).filter((c) => c.type !== 'promotion');
  s.cines.push(...(s.alive ? fresh.slice(-2) : fresh.filter((c) => c.type === 'death')));
}

/** Sitting out a sentence in one go: possible whenever nothing outside prison life is waiting for an answer. */
export const canServe = (s: GameState) => s.alive && !!s.prison
  && (!s.current || eventById(s.current.id)?.where === 'prison')
  && !s.scheduled.some((e) => e.age <= s.age && e.id.startsWith('sys_'));

/** Passes the years until the gate opens, in either mode. Only the end of a life stops it earlier. */
export function serveTime(s: GameState): boolean {
  if (!canServe(s)) return false;
  const from = s.age;
  const films = s.cines.length;
  s.current = null;
  s.leapFrom = from;
  while (s.prison && s.alive) {
    for (const c of living(s)) if (c.rel >= 45) c.lastContact = s.age;
    passYear(s);
    letPass(s);
    // What could not pass by itself waits outside the gate, once each.
    const told = new Set<string>();
    s.scheduled = s.scheduled.filter((e) => {
      const key = `${e.id}${JSON.stringify(e.cast)}`;
      if (e.age > s.age || !e.id.startsWith('sys_')) return true;
      return !told.has(key) && !!told.add(key);
    });
    if (s.scheduled.some((e) => e.age <= s.age && e.id.startsWith('sys_last'))) break;
  }
  const gate = s.scheduled.findIndex((e) => e.id === 'sys_release');
  if (gate > 0) s.scheduled.unshift(...s.scheduled.splice(gate, 1));
  const fresh = s.cines.splice(films);
  s.cines.push(...fresh.filter((c) => c.type === (s.alive ? 'release' : 'death')));
  newYear(s, from);
  return true;
}

export function ageUp(s: GameState): boolean {
  if (!canAge(s)) return false;
  const from = s.age;
  delete s.leapFrom;
  if (s.mode === 'short') leap(s); else passYear(s);
  newYear(s, from);
  return true;
}

/** Hands the year, or the year the player lands in, back to the player. */
function newYear(s: GameState, from: number) {
  const short = s.mode === 'short';
  s.energy = short
    ? (s.age < 18 ? 0 : SHORT_ENERGY)
    : s.age < 6 ? 0 : s.age < 13 ? 2 : s.age < 18 ? 4 : s.prison ? 3 : s.age > 82 ? 3 : ENERGY;
  if (s.alive) {
    planYear(s);
    if (short && s.age - from < 3) s.planned = 1;
    if (short) offerCrossroads(s);
    // The very last conversation should not be drowned out by ordinary life.
    if (s.scheduled.some((e) => e.id.startsWith('sys_last'))) s.planned = 1;
    pump(s);
  }
  checkAchievements(s);
}

export { addCash, endJob, retire, setKind };
