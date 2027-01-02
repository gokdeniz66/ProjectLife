import { careerById, programById } from '../content/careers';
import { isLife, missionById, racketById } from '../content/assets';
import { GANGS } from './names';
import { addChar, all, byKind, changeRel, childrenOf, parentsOf, partnerOf, setKind } from './people';
import { addCash, startSalary } from './money';
import { chance, clamp, int, nice, pick, range } from './rng';
import type { Cast, Cine, CineType, GameState, Vars } from './types';

/* ------------------------------------------------------------------ queue */

/** Puts an event in the future. delay 0 = this same year, before anything else. */
export function queue(s: GameState, id: string, delay = 0, cast: Cast = {}, vars: Vars = {}) {
  const item = { id, age: s.age + delay, cast, vars };
  // Two causes can lead to the same moment; it still happens only once.
  if (!id.startsWith('sys_') && !id.startsWith('mission_') && s.scheduled.some((e) => e.id === id && e.age === item.age)) return;
  if (delay === 0) s.scheduled.unshift(item);
  else s.scheduled.push(item);
}

export function cine(s: GameState, type: CineType, cast?: Cast, vars?: Vars) {
  const c: Cine = { type };
  if (cast && Object.keys(cast).length) c.cast = cast;
  if (vars && Object.keys(vars).length) c.vars = vars;
  s.cines.push(c);
}

export function milestone(s: GameState, key: string, cast?: Cast, vars?: Vars) {
  s.milestones.push({ age: s.age, key, ...(cast ? { cast } : {}), ...(vars ? { vars } : {}) });
}

/* ------------------------------------------------------------------- work */

export function hire(s: GameState, career: string, level = 0) {
  endJob(s);
  const def = careerById(career);
  let lvl = level;
  if (!level) {
    if (career === 'construction' && s.education.fields.includes('trades')) lvl = 1;
    if ((career === 'retail' || career === 'hospitality') && s.education.fields.includes('business')) lvl = 2;
    if (career === 'technology' && s.education.level >= 5) lvl = 1;
  }
  lvl = Math.min(lvl, def.pay.length - 1);
  s.job = { career, level: lvl, years: 0, yearsInLevel: 0, performance: 50, salary: startSalary(s, career, lvl) };
  s.jobHistory.push({ career, level: lvl, from: s.age, to: null });
  s.retired = false;
  for (const c of byKind(s, 'colleague', 'boss')) setKind(s, c.id, 'acquaintance');
  addChar(s, 'boss', { age: Math.min(64, s.age + int(s, 4, 22)), rel: 50 });
  addChar(s, 'colleague', { age: Math.max(18, s.age + int(s, -5, 9)), rel: 48 });
  milestone(s, 'hired', undefined, { job: jobVar(s) });
}

export const jobVar = (s: GameState) => (s.job ? `@jobs.${s.job.career}.${s.job.level}` : '@jobs.none');

export function endJob(s: GameState) {
  if (!s.job) return;
  const rec = s.jobHistory[s.jobHistory.length - 1];
  if (rec && rec.to === null) {
    rec.to = s.age;
    rec.level = Math.max(rec.level, s.job.level);
  }
  for (const c of byKind(s, 'boss')) setKind(s, c.id, 'acquaintance');
  s.flags.last_salary = s.job.salary;
  s.job = null;
}

export function promote(s: GameState, steps = 1) {
  if (!s.job) return;
  const def = careerById(s.job.career);
  const to = Math.min(def.pay.length - 1, s.job.level + steps);
  if (to === s.job.level) return;
  s.job.level = to;
  s.job.yearsInLevel = 0;
  s.job.performance = 52;
  s.job.salary = Math.max(nice(s.job.salary * 1.08), startSalary(s, s.job.career, to));
  const rec = s.jobHistory[s.jobHistory.length - 1];
  if (rec) rec.level = to;
  if (def.fame) s.fame = clamp(s.fame + def.fame * to);
  milestone(s, 'promoted', undefined, { job: jobVar(s) });
  if (to >= 2) cine(s, def.fame && to >= 3 ? 'fame' : 'promotion', undefined, { job: jobVar(s), amt: s.job.salary });
}

export function raise(s: GameState, pct: number) {
  if (!s.job) return;
  // A good negotiator ends well above the going rate, but not in another profession.
  const top = careerById(s.job.career).pay[s.job.level]! * 1.6;
  s.job.salary = Math.max(s.job.salary, Math.min(top, nice(s.job.salary * (1 + pct))));
}

export function retire(s: GameState) {
  const salary = s.job?.salary ?? s.flags.last_salary ?? 0;
  const worked = s.jobHistory.reduce((t, r) => t + ((r.to ?? s.age) - r.from), 0);
  endJob(s);
  s.retired = true;
  s.pension = nice(15600 + Math.min(95000, salary * Math.min(0.5, worked * 0.0125)));
  milestone(s, 'retired');
}

/* -------------------------------------------------------------- education */

export function enrol(s: GameState, program: string) {
  s.education.current = { program, yearsLeft: programById(program).years };
  milestone(s, 'enrolled', undefined, { program: `@programs.${program}` });
}

export function graduate(s: GameState) {
  const cur = s.education.current;
  if (!cur) return;
  const p = programById(cur.program);
  s.education.level = Math.max(s.education.level, p.gives) as GameState['education']['level'];
  if (p.field && !s.education.fields.includes(p.field)) s.education.fields.push(p.field);
  s.education.done.push({ program: cur.program, age: s.age });
  s.education.current = null;
  s.stats.intelligence = clamp(s.stats.intelligence + 4);
  s.stats.confidence = clamp(s.stats.confidence + 5);
  milestone(s, 'graduated', undefined, { program: `@programs.${cur.program}` });
  cine(s, 'graduation', undefined, { program: `@programs.${cur.program}` });
}

export function dropOut(s: GameState) {
  s.education.current = null;
  s.education.droppedOut = true;
}

/* ------------------------------------------------------------------- love */

export function startRelationship(s: GameState, id: string) {
  for (const c of byKind(s, 'partner', 'spouse')) if (c.id !== id) breakUp(s, c.id);
  setKind(s, id, 'partner');
  const c = s.chars[id]!;
  c.rel = Math.max(c.rel, 62);
  s.flags.partner_since = s.age;
  delete s.flags.engaged;
  delete s.flags.cohabit;
  milestone(s, 'together', { p: id });
}

export function breakUp(s: GameState, id: string) {
  const c = s.chars[id];
  if (!c) return;
  const wasSpouse = c.kind === 'spouse';
  setKind(s, id, 'ex');
  c.rel = clamp(c.rel - 20, 5, 60);
  delete s.flags.engaged;
  delete s.flags.cohabit;
  delete s.flags.expecting;
  if (wasSpouse) {
    const split = Math.round(Math.max(0, s.cash + s.invested) * 0.38);
    const fromCash = Math.min(s.cash, split);
    s.cash -= fromCash;
    s.invested = Math.max(0, s.invested - (split - fromCash));
    s.flags.divorced = (s.flags.divorced ?? 0) + 1;
    milestone(s, 'divorced', { p: id });
  }
}

export function marry(s: GameState, id: string) {
  setKind(s, id, 'spouse');
  s.flags.married = (s.flags.married ?? 0) + 1;
  s.flags.married_at = s.age;
  s.flags.cohabit = s.age;
  s.flags.left_home = s.flags.left_home ?? s.age;
  delete s.flags.engaged;
  changeRel(s, id, 10);
  milestone(s, 'married', { p: id });
  cine(s, 'wedding', { p: id });
}

export function haveChild(s: GameState, adopted = false): string {
  const c = addChar(s, 'child', { age: adopted ? int(s, 2, 6) : 0, last: s.surname, rel: adopted ? 55 : 82 });
  delete s.flags.expecting;
  s.flags.child_at = s.age;
  const p = partnerOf(s);
  milestone(s, adopted ? 'adopted' : 'childBorn', { k: c.id });
  cine(s, 'childBorn', { k: c.id, ...(p ? { p: p.id } : {}) });
  return c.id;
}

/* ------------------------------------------------------------------ crime */

/** 0 none · 1 beginner · 2 street · 3 gang member · 4 organiser · 5 boss · 6 underworld leader */
export function crimeRank(s: GameState): number {
  const { rep, gang, left } = s.crime;
  if (left || rep < 1) return 0;
  if (gang?.leader && rep >= 84 && gang.territory >= 55) return 6;
  if (gang?.leader && rep >= 48) return 5;
  if (gang && rep >= 38) return 4;
  if (gang) return 3;
  return rep >= 10 ? 2 : 1;
}

export const streetSense = (s: GameState) =>
  clamp(s.crime.rep * 0.45 + s.stats.confidence * 0.3 + s.stats.intelligence * 0.3 + (s.crime.gang ? 6 : 0));

export function joinGang(s: GameState, leader = false, name?: string) {
  const own = name ?? pick(s, GANGS);
  s.crime.gang = {
    name: own,
    leader,
    members: leader ? 4 : int(s, 9, 22),
    loyalty: 55,
    territory: leader ? 6 : int(s, 18, 35),
    rival: pick(s, GANGS.filter((g) => g !== own)),
    tension: 20,
    joined: s.age,
  };
  s.crime.left = false;
  milestone(s, leader ? 'gangFounded' : 'gangJoined', undefined, { gang: own });
  if (!byKind(s, 'contact').length) addChar(s, 'contact', { age: Math.max(18, s.age + int(s, 0, 8)), rel: 55 });
}

export function becomeBoss(s: GameState) {
  if (!s.crime.gang) return;
  s.crime.gang.leader = true;
  s.crime.rep = Math.max(s.crime.rep, 50);
  milestone(s, 'boss', undefined, { gang: s.crime.gang.name });
  cine(s, 'boss', undefined, { gang: s.crime.gang.name });
}

export function leaveCrime(s: GameState) {
  s.crime.left = true;
  s.crime.gang = null;
  s.crime.rackets = [];
  s.crime.trap = null;
  for (const k of ['c_dock', 'c_customs', 'c_cop', 'owe']) delete s.flags[k];
  s.crime.heat = Math.round(s.crime.heat * 0.6);
  s.flags.redeemed = s.age;
  s.scheduled = s.scheduled.filter((e) => !e.id.startsWith('mission_'));
  milestone(s, 'leftCrime');
  cine(s, 'redemption');
}

export function arrest(s: GameState, charge: string, years: [number, number], evidence = 50) {
  if (s.prison || !s.alive) return;
  s.scheduled = s.scheduled.filter((e) => !e.id.startsWith('mission_') && !e.id.startsWith('sys_arrest') && !/^sys_(trial|lawyer|hearing)/.test(e.id));
  const yrs = s.age < 16 ? 0 : s.age < 18 ? Math.min(1, years[1]) : int(s, years[0], years[1]) + Math.min(3, s.crime.convictions.length);
  cine(s, 'arrest', undefined, { charge: `@charges.${charge}` });
  queue(s, 'sys_arrest', 0, {}, { charge: `@charges.${charge}`, chargeId: charge, years: yrs, evidence, amt: nice(2500 + Math.min(25, yrs) * 3500) });
}

export function convict(s: GameState, charge: string, years: number, fine: number) {
  s.crime.convictions.push({ age: s.age, charge, years, fine });
  if (fine) addCash(s, -fine);
  s.stats.reputation = clamp(s.stats.reputation - 6 - years * 2);
  if (years > 0) imprison(s, years);
  // A real sentence comes with a second bill: what crime brought in goes back.
  if (years > 0 && s.crime.dirty + (s.flags.shaky ?? 0) >= 6000) queue(s, 'sys_seize', 0);
}

export function imprison(s: GameState, years: number) {
  // The very biggest names go to the heaviest wing in the country.
  const heavy = (crimeRank(s) >= 5 && years >= 4) || isLife(years);
  delete s.flags.ebi;
  if (heavy && !s.flags.crown) s.flags.ebi = s.age;
  for (const k of ['c_dock', 'c_customs', 'c_cop']) delete s.flags[k];
  s.crime.trap = null;
  for (const k of ['wanted', 'wanted_hid', 'wanted_robbery']) delete s.flags[k];
  s.prison = { yearsLeft: years, sentence: years, behaviour: 55, respect: clamp(20 + s.crime.rep * 0.5), since: s.age };
  if (s.job) endJob(s);
  s.education.current = null;
  s.crime.heat = Math.round(s.crime.heat * 0.3);
  const p = partnerOf(s);
  if (p) changeRel(s, p.id, -12);
  for (const c of parentsOf(s)) changeRel(s, c.id, -6);
  if (!byKind(s, 'inmate').length) addChar(s, 'inmate', { age: Math.max(18, s.age + int(s, -4, 14)), rel: 45, gender: 'm' });
  milestone(s, s.flags.ebi ? 'ebi' : 'jailed', undefined, { years });
}

export function release(s: GameState) {
  s.prison = null;
  for (const c of byKind(s, 'inmate')) setKind(s, c.id, 'acquaintance');
  s.flags.released = s.age;
  milestone(s, 'released');
  cine(s, 'release');
  delete s.flags.ebi;
  queue(s, 'sys_release', 0);
  if (s.flags.crown && !s.flags.new_identity) queue(s, 'sys_newname', 0);
  const p = partnerOf(s);
  if (s.flags.engaged && p && !s.scheduled.some((e) => e.id === 'sys_wedding')) queue(s, 'sys_wedding', 1, { p: p.id });
}

/** Opens the story of a big job. */
export function startMission(s: GameState, id: string, prep = 0) {
  s.crime.crimes += 1;
  s.crime.missions += 1;
  queue(s, missionById(id).start ?? 'mission_plan', 0, {}, { mission: `@missions.${id}`, mid: id, prep });
}

/** Chance of a mission succeeding: skill, crew and planning against the size of the job. */
export function missionOdds(s: GameState, id: string, prep: number) {
  const m = missionById(id);
  const g = s.crime.gang;
  return clamp(m.base + (streetSense(s) - 50) / 160 + (g ? (g.loyalty - 50) / 320 : -0.04) + prep / 100 + (s.flags.phones ? 0.04 : 0) - s.crime.heat / 420, 0.06, 0.9);
}

export function addRacket(s: GameState, id: string) {
  if (!s.crime.rackets.includes(id)) s.crime.rackets.push(id);
  s.crime.heat = clamp(s.crime.heat + racketById(id).heat);
}

/* ----------------------------------------------------------------- health */

export function fallIll(s: GameState, id: string) {
  s.illness = id;
  s.flags.ill_at = s.age;
}

export function die(s: GameState, cause: string) {
  if (!s.alive) return;
  s.alive = false;
  s.death = { cause, age: s.age };
  s.current = null;
  s.scheduled = [];
  if (s.job) endJob(s);
  s.cines = s.cines.filter((c) => c.type !== 'release');
  cine(s, 'death', undefined, { cause: `@causes.${cause}` });
}

/* ------------------------------------------------------------------- misc */

export function inherit(s: GameState, from: 'parent' | 'grandparent' | 'spouse'): number {
  const siblings = all(s).filter((c) => c.kind === 'sibling' && c.alive).length;
  const base = from === 'spouse' ? 30000 : from === 'parent' ? [6000, 48000, 420000][s.familyWealth]! : [800, 6000, 45000][s.familyWealth]!;
  return nice((base * range(s, 0.5, 1.5)) / (from === 'spouse' ? 1 : siblings + 1));
}

export const minorKids = (s: GameState) => childrenOf(s).filter((c) => c.alive && c.age < 18);
export { chance };
