import { becomeBoss, crimeRank, joinGang, leaveCrime, queue, arrest, hire, die } from '../../engine/core';
import { byKind, changeRel, childrenOf, parentsOf } from '../../engine/people';
import { clamp, nice, range } from '../../engine/rng';
import type { EventDef, GameState } from '../../engine/types';

const active = (s: GameState) => !s.crime.left && s.crime.rep >= 3;
const gang = (s: GameState) => !!s.crime.gang;
const boss = (s: GameState) => !!s.crime.gang?.leader;
const ex = (s: GameState) => s.crime.left && s.crime.rep >= 6;

/** The criminal underworld, prison, and the road back. Everything stays abstract and story-driven. */
export const shadow: EventDef[] = [
  { id: 'envelope', cat: 'crime', age: [18, 60], w: 1.6, cd: 14, if: active, cast: { c: 'contact?' }, vars: (s) => ({ amt: nice(range(s, 2000, 9000) * (1 + s.crime.rep / 40)) }), choices: [
    { id: 'take', fx: { amtDirty: 1, heat: 7, crim: 3, rel: { c: 8 } } },
    { id: 'ask', p: ['street', 0.5], fx: { amtDirty: 1.5, heat: 5, crim: 4 }, lose: { rel: { c: -12 }, heat: 3 } },
    { id: 'no', fx: { hap: 2, rel: { c: -9 } } } ] },
  { id: 'fake_art', cat: 'crime', age: [22, 75], w: 1.3, if: active, cast: { c: 'contact?' }, choices: [
    { id: 'sell', p: ['int', 0.5], fx: { dirty: 42000, crim: 6, heat: 8, int: 2 }, lose: { heat: 20, rep: -6, cash: -6000 } },
    { id: 'keep', fx: { hap: 5 } },
    { id: 'expert', fx: { dirty: 9000, heat: 2, rel: { c: 5 } } } ] },
  { id: 'rival_drink', cat: 'crime', age: [19, 65], w: 1.8, cd: 12, if: gang, cast: { r: 'rival?' }, choices: [
    { id: 'sit', p: ['con', 0.55], fx: { tension: -25, rel: { r: 22 }, crim: 3 }, lose: { tension: 12, hp: -6, rel: { r: -10 } } },
    { id: 'leave', fx: { tension: 4, crim: -1 } },
    { id: 'pay', fx: { dirty: -300, tension: -10, crim: 2, rel: { r: 8 } } } ] },
  { id: 'young_recruit', cat: 'crime', age: [22, 70], w: 1.8, cd: 15, if: (s) => gang(s) && crimeRank(s) >= 3, cast: { n: 'new:acquaintance:sixteen' }, choices: [
    { id: 'send', fx: { rep: 4, hap: 7, loyal: -3, rel: { n: 24 }, next: ['recruit_later', 8, 14] } },
    { id: 'use', fx: { crim: 3, loyal: 5, hap: -6, rel: { n: 10 }, kind: { n: 'contact' }, next: ['recruit_falls', 1, 4] } },
    { id: 'scare', fx: { hap: 1, rel: { n: -12 } } } ] },
  { id: 'recruit_later', cat: 'fortune', age: [28, 90], w: 0, cast: { n: 'acquaintance?' }, choices: [
    { id: 'coffee', fx: { hap: 12, rep: 3, rel: { n: 16 }, major: true } },
    { id: 'hide', fx: { hap: 4 } } ] },
  { id: 'recruit_falls', cat: 'crime', age: [23, 75], w: 0, cast: { n: 'contact?' }, choices: [
    { id: 'visit', fx: { hap: -11, rep: 2, heat: 5, major: true } },
    { id: 'money', fx: { dirty: -10000, hap: -7 } },
    { id: 'business', fx: { crim: 4, hap: -14, loyal: -6 } } ] },
  { id: 'crown', cat: 'crime', age: [23, 65], w: 3.5, if: (s) => gang(s) && !boss(s) && s.crime.rep >= 40, cast: { c: 'contact?' }, choices: [
    { id: 'take', p: ['street', 0.5], fx: { crim: 12, heat: 10, con: 9, major: true, do: becomeBoss }, lose: { hp: -26, crim: -5, loyal: -25, rel: { c: -35 }, major: true, flag: 'survived' } },
    { id: 'loyal', fx: { loyal: 20, rel: { c: 22 }, crim: 3 } },
    { id: 'out', fx: { con: 4, hap: 5, next: ['sys_leave_gang', 0, 0] } } ] },
  { id: 'double_life', cat: 'family', age: [20, 75], w: 2, cd: 14, if: (s) => active(s) && crimeRank(s) >= 2, cast: { p: 'partner' }, choices: [
    { id: 'truth', p: (s, c) => 0.3 + (s.chars[c.p!]!.rel - 50) / 90, fx: { rel: { p: 12 }, hap: 6, flag: 'partner_knows', major: true }, lose: { rel: { p: -38 }, hap: -9, major: true } },
    { id: 'lie', fx: { rel: { p: -11 }, hap: -4 } },
    { id: 'promise', fx: { rel: { p: 7 }, flag: 'promised_out', next: ['promise_due', 1, 3] } } ] },
  { id: 'promise_due', cat: 'family', age: [21, 78], w: 0, if: active, cast: { p: 'partner' }, choices: [
    { id: 'keep', fx: { rel: { p: 24 }, hap: 9, major: true, do: (s) => { if (s.crime.gang) queue(s, 'sys_leave_gang', 0, {}, { gang: s.crime.gang.name }); else leaveCrime(s); } } },
    { id: 'more', fx: { rel: { p: -26 }, hap: -5 } } ] },
  { id: 'kid_finds', cat: 'parenting', age: [26, 75], w: 2.2, if: active, cast: { k: 'teen' }, choices: [
    { id: 'truth', fx: { rel: { k: 10 }, hap: -5, con: 2 } },
    { id: 'lie', fx: { rel: { k: -14 }, hap: -4 } },
    { id: 'stop', fx: { rel: { k: 22 }, hap: 6, major: true, do: (s) => { if (s.crime.gang) queue(s, 'sys_leave_gang', 0, {}, { gang: s.crime.gang.name }); else leaveCrime(s); } } } ] },
  { id: 'detective', cat: 'police', age: [20, 75], w: 2, cd: 12, if: (s) => active(s) && s.crime.heat > 22, cast: { d: 'new:rival' }, choices: [
    { id: 'chat', p: ['int', 0.5], fx: { heat: -14, int: 2, rel: { d: 14 } }, lose: { heat: 14, rel: { d: 6 } } },
    { id: 'deal', fx: { heat: -32, crim: -6, loyal: -14, flag: 'informant', next: ['informant_risk', 1, 4] } },
    { id: 'cold', fx: { heat: 3, con: 2 } } ] },
  { id: 'informant_risk', cat: 'crime', age: [21, 79], w: 0, if: (s) => active(s), cast: { c: 'contact?' }, choices: [
    { id: 'bluff', p: ['con', 0.5], fx: { con: 5, loyal: 5, hap: -3 }, lose: { hp: -30, hap: -10, rel: { c: -60 }, major: true, flag: 'survived', do: (s) => { s.crime.gang = null; if (s.stats.health < 6) die(s, 'violence'); } } },
    { id: 'flee', fx: { hap: -8, cash: -6000, major: true, do: (s) => { leaveCrime(s); byKind(s, 'friend').forEach((f) => changeRel(s, f.id, -20)); } } } ] },
  { id: 'luxury_police', cat: 'police', age: [20, 70], w: 1.8, cd: 15, if: (s) => active(s) && s.crime.dirty > 40000, choices: [
    { id: 'buy', fx: { dirty: -35000, hap: 8, app: 4, heat: 16 } },
    { id: 'quiet', fx: { int: 2, heat: -4 } },
    { id: 'mother', fx: { dirty: -30000, hap: 5, heat: 6, do: (s) => parentsOf(s).forEach((p) => changeRel(s, p.id, 12)) } } ] },
  { id: 'wounded', cat: 'crime', age: [19, 70], w: 1.5, if: gang, cast: { c: 'contact?' }, choices: [
    { id: 'hospital', fx: { heat: 14, rel: { c: 35 }, loyal: 14, rep: 1 } },
    { id: 'vet', p: 0.6, fx: { rel: { c: 24 }, loyal: 8, dirty: -3000 }, lose: { hap: -14, loyal: -10, dirty: -3000, do: (s, c) => { const x = s.chars[c.c!]; if (x) { x.alive = false; x.diedAtAge = s.age; } } } },
    { id: 'leave', fx: { crim: 1, loyal: -26, hap: -13, rel: { c: -60 } } } ] },
  { id: 'tax_of_street', cat: 'crime', age: [20, 70], w: 1.5, cd: 14, if: (s) => gang(s) && crimeRank(s) >= 3, choices: [
    { id: 'collect', fx: { dirty: 6000, crim: 4, rep: -7, hap: -5, heat: 6 } },
    { id: 'skip', fx: { rep: 6, hap: 6, loyal: -5 } },
    { id: 'protect', fx: { rep: 3, crim: 2, terr: 4, dirty: -1500 } } ] },
  { id: 'hit_attempt', cat: 'crime', age: [21, 75], w: (s) => 0.6 + (s.crime.gang?.tension ?? 0) / 35, cd: 10, if: (s) => gang(s) && crimeRank(s) >= 4, choices: [
    { id: 'duck', p: ['hp', 0.6], fx: { hap: -7, tension: 18, crim: 5, cine: 'survival', flag: 'survived', major: true }, lose: { hp: -36, hap: -10, flag: ['survived', 'scar'], major: true, do: (s) => { if (s.stats.health < 8) die(s, 'violence'); } } },
    { id: 'shield', fx: { hp: -20, loyal: 30, crim: 8, rep: 3, major: true, flag: 'scar', do: (s) => { if (s.stats.health < 6) die(s, 'violence'); } } } ] },
  { id: 'empire_lonely', cat: 'crime', age: [32, 80], w: 2.6, cd: 12, if: (s) => crimeRank(s) >= 5, choices: [
    { id: 'legit', fx: { rep: 8, hap: 6, loyal: -8, major: true, dirty: -60000, cash: 25000 } },
    { id: 'more', fx: { terr: 9, crim: 6, hap: -8, heat: 9 } },
    { id: 'call', fx: { hap: 8, do: (s) => [...parentsOf(s), ...childrenOf(s).filter((k) => k.alive), ...byKind(s, 'sibling')].forEach((c) => changeRel(s, c.id, 9)) } } ] },

  /* after the life */
  { id: 'old_associate', cat: 'crime', age: [28, 80], w: 2.6, cd: 11, if: ex, cast: { c: 'contact?' }, choices: [
    { id: 'meet', fx: { crim: 4, heat: 9, dirty: 14000, rel: { c: 14 }, unflag: 'redeemed', major: true, do: (s) => { s.crime.left = false; } } },
    { id: 'refuse', fx: { con: 6, hap: 3, rel: { c: -16 } } },
    { id: 'police', fx: { rep: 6, rel: { c: -60 }, kind: { c: 'rival' }, next: ['snitch_revenge', 2, 6] } },
    { id: 'ask', fx: { int: 2, next: ['old_associate_truth', 0, 0] } } ] },
  { id: 'old_associate_truth', cat: 'crime', age: [28, 82], w: 0, cast: { c: 'contact?' }, choices: [
    { id: 'help', fx: { cash: -5000, rel: { c: 30 }, hap: 7, rep: 1, major: true } },
    { id: 'drive', fx: { rel: { c: 22 }, hap: 5, hp: -1 } },
    { id: 'no', fx: { rel: { c: -20 }, hap: -4 } } ] },
  { id: 'snitch_revenge', cat: 'crime', age: [20, 88], w: 0, choices: [
    { id: 'run', p: ['hp', 0.6], fx: { hap: -6, cine: 'survival', flag: 'survived' }, lose: { hp: -32, hap: -10, flag: ['survived', 'scar'], major: true, do: (s) => { if (s.stats.health < 7) die(s, 'violence'); } } },
    { id: 'talk', p: ['con', 0.45], fx: { con: 9, hap: 5, major: true }, lose: { hp: -24, hap: -8, flag: 'scar', major: true } },
    { id: 'police', fx: { rep: 2, hap: -5, cash: -2500 } } ] },
  { id: 'past_at_work', cat: 'work', age: [22, 66], w: 2.4, cd: 14, if: (s) => !!s.job && s.crime.convictions.length > 0, cast: { b: 'boss' }, choices: [
    { id: 'admit', p: (s) => 0.5 + (s.stats.reputation - 40) / 150, fx: { rep: 7, rel: { b: 16 }, con: 6 }, lose: { hap: -9, major: true, do: (s) => { s.job = null; } } },
    { id: 'deny', p: 0.4, fx: { hap: -3 }, lose: { rep: -8, hap: -10, major: true, do: (s) => { s.job = null; } } } ] },
  { id: 'victim_letter', cat: 'legal', age: [20, 88], w: 2, if: (s) => s.crime.convictions.length > 0, choices: [
    { id: 'meet', fx: { hap: 6, con: 5, rep: 6, int: 3, major: true } },
    { id: 'write', fx: { hap: 3, rep: 2 } },
    { id: 'burn', fx: { hap: -7 } } ] },
  { id: 'youth_talk', cat: 'achievement', age: [26, 88], w: 2.2, if: (s) => !!s.flags.redeemed, choices: [
    { id: 'tell', fx: { rep: 11, hap: 10, con: 4, major: true } },
    { id: 'soft', fx: { rep: 3, hap: 2 } },
    { id: 'no', fx: { hap: -2 } } ] },
  { id: 'second_chance_boss', cat: 'work', age: [20, 60], w: 3.2, if: (s) => !s.job && !!s.flags.released && !s.crime.gang, cast: { b: 'new:mentor' }, choices: [
    { id: 'yes', fx: { con: 7, rep: 5, hap: 7, rel: { b: 24 }, major: true, do: (s) => hire(s, 'construction') } },
    { id: 'test', p: 0.5, fx: { rel: { b: 30 }, con: 6, do: (s) => hire(s, 'construction', 1) }, lose: { rel: { b: -10 }, hap: -5 } },
    { id: 'no', fx: { hap: -4, rel: { b: -6 } } } ] },

  /* prison */
  ...([
    { id: 'pr_first_night', cat: 'prison', w: 9, cast: { i: 'inmate' }, choices: [
      { id: 'talk', fx: { rel: { i: 16 }, hap: 3 } },
      { id: 'silent', fx: { respect: 4, hap: -4 } },
      { id: 'cry', fx: { hap: 1, respect: -5 } } ] },
    { id: 'pr_table', cat: 'prison', w: 2, choices: [
      { id: 'sit', p: ['con', 0.5], fx: { respect: 14, con: 4 }, lose: { hp: -9, respect: 4 } },
      { id: 'alone', fx: { respect: -3, int: 1 } },
      { id: 'kitchen', fx: { behave: 8, hap: 3 } } ] },
    { id: 'pr_visit', cat: 'family', w: 3, cd: 2, cast: { o: 'closest' }, choices: [
      { id: 'smile', fx: { rel: { o: 9 }, hap: 5 } },
      { id: 'honest', fx: { rel: { o: 16 }, hap: 6 } },
      { id: 'refuse', fx: { rel: { o: -18 }, hap: -9 } } ] },
    { id: 'pr_debt', cat: 'prison', w: 2, cast: { i: 'inmate' }, choices: [
      { id: 'hide', fx: { rel: { i: 20 }, behave: -12, respect: 8 } },
      { id: 'guard', fx: { behave: 12, respect: -16, rel: { i: -25 } } },
      { id: 'pay', fx: { cash: -300, rel: { i: 16 }, respect: 2 } } ] },
    { id: 'pr_library', cat: 'prison', w: 2.2, cast: { m: 'new:mentor:old' }, choices: [
      { id: 'law', fx: { int: 7, behave: 4, rel: { m: 14 } } },
      { id: 'poems', fx: { hap: 7, int: 4, rel: { m: 18 } } },
      { id: 'warm', fx: { hap: 2 } } ] },
    { id: 'pr_fight', cat: 'prison', w: 2, cd: 4, cast: { r: 'new:inmate' }, choices: [
      { id: 'hit', p: ['hp', 0.5], fx: { respect: 18, behave: -20, hp: -4, rel: { r: -12 } }, lose: { hp: -20, behave: -14, respect: 4, do: (s) => { if (s.stats.health < 5) die(s, 'prison'); } } },
      { id: 'word', p: ['con', 0.5], fx: { respect: 12, behave: 6, rel: { r: 20 } }, lose: { hp: -11, respect: -4 } },
      { id: 'walk', fx: { behave: 7, respect: -8, hap: -3 } } ] },
    { id: 'pr_escape', cat: 'prison', w: 1.4, cast: { i: 'inmate' }, if: (s: GameState) => (s.prison?.yearsLeft ?? 0) >= 2, choices: [
      { id: 'go', p: 0.16, fx: { con: 10, hap: 6, heat: 60, major: true, cine: 'survival', flag: 'fugitive', do: (s: GameState) => { s.prison = null; queue(s, 'fugitive_night', 1); } }, lose: { hp: -10, hap: -10, behave: -40, major: true, do: (s: GameState) => { if (s.prison) s.prison.yearsLeft += 2; } } },
      { id: 'stay', fx: { behave: 2, rel: { i: -4 } } },
      { id: 'tell', fx: { behave: 18, respect: -25, rel: { i: -60 }, do: (s: GameState) => { if (s.prison) s.prison.yearsLeft = Math.max(1, s.prison.yearsLeft - 1); } } } ] },
    { id: 'pr_funeral', cat: 'family', w: 1, if: (s: GameState) => parentsOf(s).some((p) => p.age > 60), cast: { o: 'parent' }, choices: [
      { id: 'call', fx: { rel: { o: 15 }, hap: -2 } },
      { id: 'write', fx: { rel: { o: 12 }, int: 1 } },
      { id: 'nothing', fx: { rel: { o: -8 }, hap: -7 } } ] },
    { id: 'pr_dog', cat: 'prison', w: 1.8, choices: [
      { id: 'train', fx: { hap: 13, behave: 12, con: 4, major: true } },
      { id: 'pass', fx: { hap: -2 } } ] },
    { id: 'pr_parole', cat: 'legal', w: 2.5, cd: 2, if: (s: GameState) => (s.prison?.yearsLeft ?? 0) >= 1 && s.prison!.yearsLeft <= s.prison!.sentence / 2 && (s.prison?.behaviour ?? 0) >= 55, choices: [
      { id: 'regret', p: (s: GameState) => 0.2 + ((s.prison?.behaviour ?? 50) - 50) / 90, fx: { hap: 14, major: true, do: (s: GameState) => { if (s.prison) s.prison.yearsLeft = 0.5; } }, lose: { hap: -9 } },
      { id: 'plan', p: (s: GameState) => 0.15 + ((s.prison?.behaviour ?? 50) - 50) / 90 + s.education.level * 0.05, fx: { hap: 14, con: 4, major: true, do: (s: GameState) => { if (s.prison) s.prison.yearsLeft = 0.5; } }, lose: { hap: -9 } },
      { id: 'angry', fx: { behave: -14, respect: 7, hap: -4 } } ] },
    { id: 'pr_offer', cat: 'crime', w: 2, cast: { i: 'inmate' }, if: (s: GameState) => !s.crime.gang, choices: [
      { id: 'join', fx: { crim: 9, respect: 20, behave: -10, rel: { i: 20 }, major: true, do: (s: GameState) => joinGang(s) } },
      { id: 'no', fx: { respect: -5, behave: 6, con: 4 } },
      { id: 'ally', p: ['con', 0.5], fx: { respect: 8, rel: { i: 12 } }, lose: { respect: -8, hp: -6 } } ] },
    { id: 'pr_window', cat: 'prison', w: 1.5, cd: 3, choices: [
      { id: 'list', fx: { hap: 5, con: 2 } },
      { id: 'pushups', fx: { hp: 6, respect: 3 } },
      { id: 'sleep', fx: { hap: -4 } } ] },
  ] as Omit<EventDef, 'age' | 'where'>[]).map((e): EventDef => ({ cd: 5, ...e, age: [16, 110], where: 'prison' })),
  { id: 'fugitive_night', cat: 'police', age: [18, 95], w: 0, choices: [
    { id: 'surrender', fx: { hap: 4, major: true, do: (s) => { s.prison = { yearsLeft: 3, sentence: 3, behaviour: 50, respect: 55, since: s.age }; delete s.flags.fugitive; } } },
    { id: 'border', p: 0.35, fx: { hap: 2, con: 8, heat: -40, flag: 'new_name', major: true, do: (s) => { Object.values(s.chars).forEach((c) => { if (c.alive) c.rel = clamp(c.rel - 30); }); } }, lose: { hap: -12, major: true, do: (s) => arrest(s, 'escape', [3, 6], 90) } } ] },
];
