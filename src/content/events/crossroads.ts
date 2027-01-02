import { addRacket, becomeBoss, crimeRank, enrol, hire, joinGang, queue, startMission, startRelationship, streetSense } from '../../engine/core';
import { addCash, ownHome } from '../../engine/money';
import { BIZ_NAMES } from '../../engine/names';
import { childrenOf, partnerOf } from '../../engine/people';
import { clamp, nice, pick } from '../../engine/rng';
import type { EventDef, GameState } from '../../engine/types';
import { MISSIONS, propertyById, RACKETS } from '../assets';
import { trapEvents } from './trap';
import { underworldRoads } from './underworld';
import { CAREERS } from '../careers';

/**
 * Crossroads belong to the short mode. A full life finds work, love and trouble through the side panels;
 * a short one gets the same turns in the road as a story moment. The director offers at most one per jump, in this order.
 */
const road = (id: string, cat: EventDef['cat'], age: [number, number], rest: Omit<EventDef, 'id' | 'cat' | 'age' | 'w'>): EventDef => ({ id, cat, age, w: 0, ...rest });

/** The best-paid job this person could be hired for today. */
function bestJob(s: GameState) {
  const open = CAREERS.filter((c) => c.edu <= s.education.level && !c.fame && (!c.field || s.education.fields.includes(c.field))
    && !(c.cleanRecord && s.crime.convictions.length) && s.stats.intelligence >= (c.minInt ?? 0) && s.stats.health >= (c.minHealth ?? 0));
  return open.sort((a, b) => b.pay[1]! - a.pay[1]!)[0]!;
}
/** One of the biggest few within reach. It goes by age, so one moment always speaks of the same one. */
const among = <T,>(s: GameState, list: T[]): T | undefined => { const top = list.slice(-3); return top[s.age % top.length]; };
const nextRacket = (s: GameState) => among(s, RACKETS.filter((r) => r.rank <= crimeRank(s) && !s.crime.rackets.includes(r.id)));
const nextMission = (s: GameState) => among(s, MISSIONS.filter((m) => m.rank <= crimeRank(s)));
const homeFor = (s: GameState) => propertyById(s.cash > 420000 ? 'terraced' : s.cash > 90000 ? 'apartment' : 'studio');

export const crossroads: EventDef[] = [
  road('x_path', 'school', [13, 17], { if: (s) => !s.prison && !s.education.droppedOut, choices: [
    { id: 'books', fx: { grades: 24, int: 9, hap: -2, major: true } },
    { id: 'people', fx: { con: 9, hap: 7, rep: 4, grades: -4, major: true } },
    { id: 'street', fx: { con: 5, crim: 12, heat: 8, rep: -6, grades: -12, major: true, do: (s) => { s.crime.crimes += 1; if (!s.crime.gang) joinGang(s); s.crime.dirty += 1500; } } } ] }),
  ...underworldRoads.filter((e) => e.id === 'x_port'),
  road('x_work', 'work', [18, 61], { cd: 3, if: (s) => !s.job && !s.education.current && !s.retired && !s.prison && !s.crime.gang && !s.businesses.length,
    vars: (s) => { const c = bestJob(s); return { career: c.id, job: `@jobs.${c.id}.0`, amt: c.pay[0]! }; }, choices: [
      { id: 'aim', p: (s) => 0.62 + (s.stats.intelligence - 50) / 140 - s.crime.convictions.length * 0.08, fx: { con: 6, hap: 7, major: true, do: (s, _c, v) => hire(s, String(v.career)) }, lose: { hap: -3, major: true, do: (s) => hire(s, 'retail') } },
      { id: 'sure', fx: { hap: 2, hp: 2, major: true, do: (s) => hire(s, pick(s, ['hospitality', 'retail', 'construction'])) } },
      { id: 'school', if: (s) => s.education.level < 4 && s.age < 45, fx: { int: 4, con: 3, major: true, do: (s) => enrol(s, s.education.level < 2 ? 'evening' : s.education.grades >= 50 ? 'ba_business' : 'voc_it') } },
      { id: 'none', fx: { hap: 8, con: -2 } } ] }),
  ...trapEvents.filter((e) => e.id === 'x_trap'),
  ...underworldRoads.filter((e) => e.id === 'x_tools'),
  road('x_crew', 'crime', [18, 66], { cd: 5, if: (s) => !!s.crime.gang && !s.prison, vars: (s) => ({ gang: s.crime.gang!.name, racket: `@rackets.${nextRacket(s)?.id ?? 'fencing'}` }), choices: [
    { id: 'job', if: (s) => !!nextMission(s), fx: { crim: 3, do: (s) => startMission(s, nextMission(s)!.id, 4) } },
    { id: 'trade', if: (s) => !!nextRacket(s), fx: { crim: 9, con: 3, major: true, do: (s) => { s.crime.crimes += 1; addRacket(s, nextRacket(s)!.id); } } },
    { id: 'chair', if: (s) => !s.crime.gang!.leader && s.crime.rep >= 30, p: (s) => 0.3 + (streetSense(s) - 40) / 110, fx: { crim: 14, con: 8, hap: 6, heat: 8, major: true, do: becomeBoss }, lose: { hp: -24, crim: -4, hap: -8, major: true } },
    { id: 'out', fx: { do: (s) => queue(s, 'sys_leave_gang', 0, {}, { gang: s.crime.gang!.name }) } } ] }),
  ...underworldRoads.filter((e) => e.id === 'x_deal'),
  road('x_love', 'romance', [19, 62], { cd: 6, if: (s) => !partnerOf(s) && !s.prison, cast: { n: 'new:acquaintance:love' }, choices: [
    { id: 'stay', p: (s) => 0.68 + (s.stats.confidence - 50) / 160, fx: { hap: 12, con: 3, rel: { n: 14 }, major: true, do: (s, c) => startRelationship(s, c.n!) }, lose: { hap: -5, con: -1 } },
    { id: 'number', p: 0.45, fx: { hap: 8, rel: { n: 10 }, major: true, do: (s, c) => startRelationship(s, c.n!) }, lose: { hap: -2 } },
    { id: 'train', fx: { con: 3, hap: 1 } } ] }),
  road('x_family', 'romance', [22, 46], { cd: 4, cast: { p: 'partner' }, if: (s) => !s.prison && !s.flags.expecting && !s.flags.x_enough && childrenOf(s).length < 3 && !(partnerOf(s)?.kind === 'partner' && s.flags.engaged), choices: [
    { id: 'ring', if: (s) => partnerOf(s)?.kind === 'partner', p: (s) => 0.55 + ((partnerOf(s)?.rel ?? 50) - 50) / 90, fx: { hap: 10, con: 4, rel: { p: 12 }, flag: 'engaged', milestone: 'engaged', major: true, do: (s, c) => queue(s, 'sys_wedding', 0, { p: c.p! }) }, lose: { hap: -11, con: -4, rel: { p: -8 }, major: true } },
    { id: 'child', p: (s) => (s.age < 35 ? 0.9 : s.age < 41 ? 0.65 : 0.25), fx: { hap: 9, rel: { p: 6 }, flag: 'expecting' }, lose: { hap: -6, rel: { p: 4 } } },
    { id: 'us', fx: { hap: 6, rel: { p: 9 }, flag: 'x_enough' } } ] }),
  road('x_money', 'money', [26, 66], { cd: 12, if: (s) => s.cash >= 30000 && !s.prison, vars: (s) => ({ amt: nice(Math.min(400000, s.cash * 0.6)), home: `@homes.${homeFor(s).id}` }), choices: [
    { id: 'home', if: (s) => !ownHome(s), fx: { hap: 9, con: 3, major: true, milestone: 'homeBought', do: (s) => { const p = homeFor(s); const down = Math.min(p.price, Math.round(s.cash * 0.6)); addCash(s, -down); s.properties.push({ uid: `h${s.nextUid++}`, type: p.id, value: p.price, mortgage: p.price - down, bought: s.age, rented: false }); } } },
    { id: 'market', fx: { amt: -1, con: 2, do: (s, _c, v) => { s.invested += Number(v.amt); } } },
    { id: 'shop', if: (s) => s.cash >= 30000 && s.businesses.length < 2, fx: { amt: -1, hap: 7, con: 6, major: true, do: (s, _c, v) => { const name = pick(s, BIZ_NAMES); s.businesses.push({ uid: `b${s.nextUid++}`, type: Number(v.amt) >= 45000 ? 'cafe' : 'webshop', name, value: Number(v.amt), quality: clamp(44 + (s.stats.confidence - 50) / 2.5), age: 0, lastProfit: 0 }); s.milestones.push({ age: s.age, key: 'bizStarted', vars: { biz: name } }); } } },
    { id: 'trip', fx: { cash: -9000, hap: 14, hp: 3 } } ] }),
];
