import {
  arrest, breakUp, convict, die, endJob, enrol, fallIll, haveChild, hire, leaveCrime, marry, missionOdds, promote, queue, raise, release, retire, startRelationship, dropOut,
} from '../../engine/core';
import { bankrupt, netWorth } from '../../engine/money';
import { byKind, changeRel, childrenOf, has, parentsOf, partnerOf } from '../../engine/people';
import { clamp, nice, pick, range } from '../../engine/rng';
import { inherit, jobVar } from '../../engine/core';
import { isLife, LIFE, missionById, type MissionDef } from '../assets';
import { LAST } from '../../engine/names';
import { otherCity } from '../../engine/trap';
import { becomeCrown, claimable, crownOffer, newIdentity, payFrom, seize } from '../../engine/underworld';
import type { EventDef, GameState, Vars } from '../../engine/types';

const ANY: [number, number] = [0, 130];
const n = (v: Vars, k: string) => Number(v[k] ?? 0);
const sys = (id: string, cat: EventDef['cat'], rest: Omit<EventDef, 'id' | 'cat' | 'age' | 'w'>): EventDef => ({ id, cat, age: ANY, w: 0, where: 'any', cd: 0, ...rest });

const toTrial = (s: GameState, v: Vars, ev: number, cut = 0) => {
  const years = Math.max(0, n(v, 'years') - cut);
  queue(s, years > 0 ? 'sys_lawyer' : 'sys_court', 0, {}, { ...v, years, top: n(v, 'amt') * 3, short: isLife(years) ? 25 : Math.max(1, Math.round(years * 0.6)), evidence: clamp(n(v, 'evidence') + ev, 5, 95) });
};
/** 0 appointed, 1 good, 2 the best there is. It weighs on the evidence and on the sentence. */
const lawyer = (s: GameState, v: Vars, law: number) => {
  payFrom(s, law === 2 ? n(v, 'top') : law === 1 ? n(v, 'amt') : 0);
  s.flags.law = law;
  const life = isLife(n(v, 'years'));
  const years = life ? LIFE : Math.max(1, n(v, 'years') - law);
  queue(s, 'sys_hearing', 0, {}, { ...v, law, years, more: life ? LIFE : years + 2, short: life ? 27 - law * 2 : Math.max(1, Math.round(years * (0.7 - law * 0.08))) });
};
const means = (s: GameState) => s.cash + s.crime.dirty;
const sentence = (s: GameState, v: Vars, key: string) => convict(s, String(v.chargeId), n(v, key), 0);
const mission = (s: GameState, v: Vars, prep: number, next: string) => queue(s, next, 0, {}, { ...v, prep: n(v, 'prep') + prep });
/** A job that goes as planned right away when time is short, and never quite does otherwise. */
const twist = (s: GameState) => (s.mode === 'short' ? 'mission_go' : pick(s, TWISTS));
const TWISTS = ['mission_guard', 'mission_nerves', 'mission_change', 'mission_witness'];
const loot = (s: GameState, m: MissionDef) => nice(Math.min(m.max, range(s, m.min, m.max) * (1 + (s.crime.gang?.territory ?? 0) / 260)));
const caughtRacing = (s: GameState, _c: unknown, v: Vars) => { const m = missionById(String(v.mid)); arrest(s, m.charge, m.years, 70); };
const study = (id: string, min: number) => ({
  id, need: { ok: (s: GameState) => s.education.grades >= min, why: 'int' as const },
  fx: { hap: 5, con: 3, major: true, flag: 'left_home', do: (s: GameState) => enrol(s, id) },
});

export const system: EventDef[] = [
  /* ---- growing up */
  sys('sys_sibling_born', 'family', { cast: { b: 'sibling' }, choices: [
    { id: 'hold', fx: { rel: { b: 14 }, hap: 5 } },
    { id: 'return', fx: { con: 2, rel: { b: -6 }, hap: -2 } },
    { id: 'teach', fx: { rel: { b: 10 }, int: 2 } } ] }),
  sys('sys_after_school', 'school', { choices: [
    { id: 'university', need: { ok: (s) => s.education.level >= 2 && s.education.grades >= 40, why: 'int' }, fx: { hap: 3, do: (s) => queue(s, 'sys_pick_study') } },
    { id: 'vocational', if: (s) => s.education.level >= 2, fx: { con: 3, do: (s) => queue(s, 'sys_pick_trade') } },
    { id: 'retry', if: (s) => s.education.level < 2, fx: { int: 2, hap: -2, major: true, do: (s) => enrol(s, 'evening') } },
    { id: 'work', fx: { con: 3, cash: 300, major: true, do: (s) => { if (!s.job) hire(s, pick(s, ['retail', 'hospitality', 'construction'])); } } },
    { id: 'gap', fx: { hap: 9, con: 4, int: 2, debt: 1500, flag: 'gap_year', major: true } } ] }),
  sys('sys_pick_study', 'school', { choices: [study('ba_business', 50), study('ba_tech', 58), study('ba_arts', 40), study('ba_education', 45), study('law', 65), study('medicine', 78)] }),
  sys('sys_pick_trade', 'school', { choices: [study('voc_trades', 0), study('voc_care', 30), study('voc_it', 35)] }),
  sys('sys_field_offer', 'work', { choices: [
    { id: 'take', fx: { hap: 9, con: 6, major: true, do: (s, _c, v) => hire(s, String(v.career)) } },
    { id: 'terms', p: ['con', 0.5], fx: { hap: 10, con: 7, major: true, do: (s, _c, v) => { hire(s, String(v.career)); raise(s, 0.1); } }, lose: { hap: -6, con: -4 } },
    { id: 'pass', fx: { hap: 2 } } ] }),
  sys('sys_study_trouble', 'school', { vars: (s) => ({ program: `@programs.${s.education.current?.program ?? 'secondary'}` }), choices: [
    { id: 'fight', p: ['int', 0.6], fx: { grades: 16, hap: -3, con: 4 }, lose: { hap: -8, con: -6, major: true, do: dropOut } },
    { id: 'help', fx: { grades: 10, con: 2, cash: -250 } },
    { id: 'quit', fx: { hap: 4, con: -4, major: true, do: dropOut } } ] }),

  /* ---- work */
  sys('sys_interview', 'work', { choices: [
    { id: 'honest', p: (s) => 0.55 + (s.stats.intelligence - 50) / 130 + (s.stats.reputation - 50) / 250 - s.crime.convictions.length * 0.14, fx: { con: 4, hap: 6, major: true, do: (s, _c, v) => hire(s, String(v.career)) }, lose: { hap: -4, con: -2 } },
    { id: 'charm', p: (s) => 0.5 + (s.stats.confidence - 50) / 90 - s.crime.convictions.length * 0.12, fx: { con: 5, hap: 6, major: true, do: (s, _c, v) => { hire(s, String(v.career)); raise(s, 0.06); } }, lose: { hap: -4, con: -4 } },
    { id: 'bluff', p: (s) => 0.34 + (s.stats.confidence - 50) / 120 + (s.stats.intelligence - 50) / 200, fx: { con: 6, hap: 7, flag: 'fake_cv', major: true, do: (s, _c, v) => { hire(s, String(v.career)); raise(s, 0.18); } }, lose: { rep: -5, hap: -5 } },
    { id: 'leave', fx: { con: -3 } } ] }),
  sys('sys_promotion', 'work', { cast: { b: 'boss?' }, choices: [
    { id: 'accept', fx: { hap: 8, con: 5, rel: { b: 5 }, major: true, do: (s) => promote(s) } },
    { id: 'negotiate', p: ['con', 0.55], fx: { hap: 10, con: 7, major: true, do: (s) => { promote(s); raise(s, 0.12); } }, lose: { hap: -4, perf: -6, rel: { b: -7 } } },
    { id: 'decline', fx: { hap: 3, hp: 2, perf: -4, rel: { b: -4 } } } ] }),
  sys('sys_fired', 'work', { cast: { b: 'boss?' }, choices: [
    { id: 'dignity', fx: { hap: -10, con: -3, rep: 1, major: true, do: endJob } },
    { id: 'scene', fx: { hap: -5, con: 2, rep: -8, rel: { b: -25 }, major: true, do: endJob } },
    { id: 'sue', p: ['int', 0.35], fx: { hap: -4, con: 4, major: true, do: (s) => { s.cash += Math.round(s.job!.salary * 0.5); endJob(s); } }, lose: { hap: -12, cash: -2500, major: true, do: endJob } } ] }),
  sys('sys_layoff', 'work', { cast: { k: 'colleague?' }, choices: [
    { id: 'package', fx: { hap: -7, major: true, do: (s) => { s.cash += Math.round(s.job!.salary * 0.35); endJob(s); } } },
    { id: 'place', fx: { rel: { k: 25 }, rep: 5, hap: -6, major: true, do: endJob } },
    { id: 'stay', p: (s) => 0.25 + (s.job?.performance ?? 50) / 200, fx: { hap: -2, con: 4, perf: 5 }, lose: { hap: -11, con: -4, major: true, do: endJob } } ] }),
  sys('sys_career_over', 'work', { vars: (s) => ({ job: jobVar(s) }), choices: [
    { id: 'speech', fx: { hap: -4, rep: 8, fame: 5, major: true, do: endJob } },
    { id: 'coach', fx: { hap: 2, rep: 4, major: true, do: (s) => hire(s, 'freelance', 2) } },
    { id: 'silent', fx: { hap: -10, con: -5, major: true, do: endJob } } ] }),
  sys('sys_retire', 'ageing', { cast: { k: 'colleague?' }, vars: (s) => ({ job: jobVar(s) }), choices: [
    { id: 'party', fx: { hap: 8, rel: { k: 10 }, major: true, do: retire } },
    { id: 'quiet', fx: { hap: 4, hp: 2, major: true, do: retire } },
    { id: 'goon', fx: { con: 3, hp: -2, flag: 'work_on' } } ] }),
  sys('sys_biz_fail', 'business', { choices: [
    { id: 'close', fx: { hap: -11, con: -5, rep: -3, amt: 1, major: true, do: (s, _c, v) => { s.businesses = s.businesses.filter((b) => b.uid !== v.bizId); } } },
    { id: 'pour', if: (s) => s.cash > 8000, p: ['int', 0.4], fx: { cash: -8000, hap: 5, con: 6, do: (s, _c, v) => { const b = s.businesses.find((x) => x.uid === v.bizId); if (b) b.quality = 48; } }, lose: { cash: -8000, hap: -13, con: -6, major: true, do: (s, _c, v) => { s.businesses = s.businesses.filter((b) => b.uid !== v.bizId); } } },
    { id: 'staff', fx: { hap: -7, rep: 8, major: true, do: (s, _c, v) => { s.businesses = s.businesses.filter((b) => b.uid !== v.bizId); } } } ] }),
  sys('sys_debt', 'money', { choices: [
    { id: 'plan', fx: { debt: 0, hap: -4, con: 2, do: (s) => { s.debt = Math.round(s.debt * 0.78); s.lifestyle = 'frugal'; } } },
    { id: 'family', if: (s) => parentsOf(s).length + byKind(s, 'sibling').length > 0, fx: { hap: -5, con: -4, do: (s) => { const c = [...parentsOf(s), ...byKind(s, 'sibling')].sort((a, b) => b.rel - a.rel)[0]!; changeRel(s, c.id, -14); s.debt = Math.round(s.debt * (c.rel > 45 ? 0.6 : 0.9)); } } },
    { id: 'ignore', fx: { amtDebt: 0.12, hap: -6, hp: -2 } },
    { id: 'bankrupt', if: (s) => s.debt > 30000 && netWorth(s) < 0, fx: { rep: -14, hap: -9, con: -7, cine: 'ruin', milestone: 'bankrupt', major: true, do: bankrupt } } ] }),

  /* ---- love and family */
  sys('sys_new_love', 'romance', { cast: { n: 'flame' }, choices: [
    { id: 'again', p: ['con', 0.72], fx: { hap: 11, con: 3, rel: { n: 12 }, major: true, do: (s, c) => startRelationship(s, c.n!) }, lose: { hap: -5, rel: { n: -8 } } },
    { id: 'friends', fx: { hap: 3, rel: { n: 6 }, kind: { n: 'friend' } } },
    { id: 'no', fx: { rel: { n: -8 } } } ] }),
  sys('sys_wedding', 'marriage', { cast: { p: 'lover' }, vars: (s) => ({ amt: nice(Math.max(6000, Math.min(90000, 9000 + s.cash * 0.25))) }), choices: [
    { id: 'big', fx: { amt: -1, hap: 14, rep: 4, rel: { p: 8 }, major: true, do: (s, c) => marry(s, c.p!) } },
    { id: 'small', fx: { cash: -1800, hap: 13, rel: { p: 10 }, major: true, do: (s, c) => marry(s, c.p!) } },
    { id: 'registry', fx: { cash: -120, hap: 9, rel: { p: 3 }, major: true, do: (s, c) => marry(s, c.p!) } },
    { id: 'run', fx: { hap: -14, rep: -8, rel: { p: -50 }, major: true, do: (s, c) => breakUp(s, c.p!) } } ] }),
  sys('sys_birth', 'parenting', { choices: [
    { id: 'hold', fx: { hap: 15, major: true, do: (s) => { haveChild(s); } } },
    { id: 'promise', fx: { hap: 12, con: 4, flag: 'child_promise', major: true, do: (s) => { haveChild(s); } } },
    { id: 'afraid', fx: { hap: 7, int: 2, major: true, do: (s) => { haveChild(s); } } } ] }),
  sys('sys_grandchild', 'family', { cast: { k: 'child', g: 'grandchild' }, choices: [
    { id: 'drive', fx: { hap: 13, rel: { k: 9, g: 10 } } },
    { id: 'knit', fx: { hap: 9, rel: { g: 8 } } },
    { id: 'advice', fx: { hap: 6, rel: { k: -5, g: 4 } } } ] }),
  sys('sys_partner_leaves', 'romance', { cast: { p: 'partner' }, choices: [
    { id: 'accept', fx: { hap: -14, con: -3, major: true, rel: { p: 4 }, do: (s, c) => breakUp(s, c.p!) } },
    { id: 'therapy', if: (s) => !s.prison, p: ['con', 0.4], fx: { cash: -900, hap: 4, rel: { p: 34 }, flag: 'reconciled', major: true }, lose: { cash: -900, hap: -15, major: true, do: (s, c) => breakUp(s, c.p!) } },
    { id: 'rage', fx: { hap: -12, rep: -5, rel: { p: -30 }, major: true, do: (s, c) => breakUp(s, c.p!) } } ] }),

  /* ---- loss */
  sys('sys_loss_parent', 'family', { vars: (s) => ({ amt: inherit(s, 'parent') }), choices: [
    { id: 'speak', fx: { amt: 1, hap: -13, con: 4, major: true } },
    { id: 'silent', fx: { amt: 1, hap: -17, major: true } },
    { id: 'house', fx: { amt: 1, hap: -12, int: 2, flag: 'keepsake', major: true } } ] }),
  sys('sys_loss_partner', 'family', { vars: (s) => ({ amt: inherit(s, 'spouse') }), choices: [
    { id: 'side', fx: { amt: 1, hap: -26, hp: -5, major: true } },
    { id: 'family', fx: { amt: 1, hap: -20, hp: -3, major: true, do: (s) => childrenOf(s).forEach((k) => changeRel(s, k.id, 8)) } },
    { id: 'work', fx: { amt: 1, hap: -23, hp: -7, perf: 8, major: true } } ] }),
  sys('sys_loss_child', 'family', { choices: [
    { id: 'hold', fx: { hap: -38, hp: -8, major: true, do: (s) => { const p = partnerOf(s); if (p) changeRel(s, p.id, 8); } } },
    { id: 'alone', fx: { hap: -42, hp: -10, major: true, do: (s) => { const p = partnerOf(s); if (p) changeRel(s, p.id, -25); } } },
    { id: 'fund', fx: { hap: -34, rep: 10, hp: -6, major: true } } ] }),
  sys('sys_loss_other', 'family', { choices: [
    { id: 'go', fx: { hap: -9, con: 1 } },
    { id: 'letter', fx: { hap: -7, int: 1 } },
    { id: 'miss', fx: { hap: -12, con: -3 } } ] }),

  /* ---- health */
  sys('sys_diagnosis', 'health', { choices: [
    { id: 'treat', p: (s) => 0.34 + (s.stats.health - 40) / 160, fx: { hp: -3, hap: -3, flag: 'survived', major: true }, lose: { hp: -9, hap: -9, major: true, do: (s, _c, v) => fallIll(s, String(v.illId)) } },
    { id: 'tell', fx: { hp: -6, hap: -3, major: true, do: (s, _c, v) => { fallIll(s, String(v.illId)); s.stats.health = clamp(s.stats.health + 4); [...childrenOf(s), ...byKind(s, 'spouse', 'partner', 'sibling')].forEach((c) => changeRel(s, c.id, 6)); } } },
    { id: 'deny', fx: { hp: -13, con: -2, major: true, do: (s, _c, v) => fallIll(s, String(v.illId)) } } ] }),
  sys('sys_all_clear', 'health', { choices: [
    { id: 'live', fx: { hap: 16, cine: 'survival', major: true } },
    { id: 'thank', fx: { hap: 12, rep: 4, cine: 'survival', major: true } } ] }),
  sys('sys_dark_time', 'health', { cast: { x: 'closest?' }, choices: [
    { id: 'call', fx: { hap: 17, rel: { x: 12 }, major: true } },
    { id: 'doctor', fx: { hap: 14, con: 2, major: true } },
    { id: 'hide', fx: { hap: -4, major: true, do: (s) => fallIll(s, 'depression') } } ] }),
  sys('sys_last_days', 'ageing', { cast: { x: 'closest' }, choices: [
    { id: 'say', fx: { hap: 14, rel: { x: 20 }, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } },
    { id: 'forgive', fx: { hap: 10, major: true, do: (s, _c, v) => { Object.values(s.chars).forEach((c) => { if (c.alive && c.estranged) { c.estranged = false; c.rel = clamp(c.rel + 25); } }); die(s, String(v.causeId)); } } },
    { id: 'window', fx: { hap: 8, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } },
    { id: 'joke', fx: { hap: 12, rel: { x: 12 }, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } } ] }),
  sys('sys_last_alone', 'ageing', { choices: [
    { id: 'nurse', fx: { hap: 8, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } },
    { id: 'letter', fx: { hap: 6, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } },
    { id: 'window', fx: { hap: 5, major: true, do: (s, _c, v) => die(s, String(v.causeId)) } } ] }),

  /* ---- law */
  sys('sys_investigation', 'police', { choices: [
    { id: 'calm', p: ['con', 0.55], fx: { heat: -14, con: 2 }, lose: { heat: 12, hap: -5 } },
    { id: 'lawyer', fx: { cash: -3000, heat: -20 } },
    { id: 'pause', fx: { heat: -24, hap: -3, do: (s) => { s.crime.rackets.pop(); } } },
    { id: 'threaten', if: (s) => s.crime.rep >= 30, p: ['street', 0.35], fx: { heat: -10, crim: 4, rep: -4 }, lose: { heat: 30, crim: 2, rep: -6 } } ] }),
  sys('sys_arrest', 'police', { choices: [
    { id: 'silent', fx: { con: 1, major: true, do: (s, _c, v) => toTrial(s, v, -8) } },
    { id: 'confess', fx: { hap: 2, rep: 2, major: true, do: (s, _c, v) => toTrial(s, v, 14, n(v, 'years') > 1 ? 1 : 0) } },
    { id: 'lie', p: ['con', 0.42], fx: { con: 4, major: true, do: (s, _c, v) => toTrial(s, v, -22) }, lose: { con: -4, major: true, do: (s, _c, v) => toTrial(s, v, 18) } },
    { id: 'crown', if: (s, _c, v) => crownOffer(s, v), fx: { crim: -40, hap: -9, rep: 4, flag: 'snitch', major: true, do: (s, _c, v) => becomeCrown(s, n(v, 'years'), String(v.chargeId)) } },
    { id: 'snitch', if: (s, _c, v) => !crownOffer(s, v) && (!!s.crime.gang || byKind(s, 'contact').length > 0), fx: { crim: -14, rep: 2, hap: -5, flag: 'snitch', major: true, do: (s, _c, v) => {
      byKind(s, 'contact').forEach((c) => { changeRel(s, c.id, -60); c.kind = 'rival'; c.away = 'prison'; });
      s.crime.gang = null; s.crime.rackets = [];
      queue(s, 'snitch_revenge', 6);
      toTrial(s, v, -10, Math.ceil(n(v, 'years') * 0.6)); } } } ] }),
  sys('sys_lawyer', 'legal', { choices: [
    { id: 'duty', fx: { do: (s, _c, v) => lawyer(s, v, 0) } },
    { id: 'good', need: { ok: (s, _c, v) => means(s) >= n(v, 'amt'), why: 'cash' }, fx: { con: 2, do: (s, _c, v) => lawyer(s, v, 1) } },
    { id: 'top', need: { ok: (s, _c, v) => means(s) >= n(v, 'top'), why: 'cash' }, fx: { con: 4, do: (s, _c, v) => lawyer(s, v, 2) } } ] }),
  sys('sys_hearing', 'legal', { choices: [
    { id: 'silent', p: (_s, _c, v) => 0.88 - n(v, 'evidence') / 100 + n(v, 'law') * 0.13, fx: { hap: 14, con: 4, major: true }, lose: { hap: -16, con: -4, major: true, do: (s, _c, v) => sentence(s, v, 'years') } },
    { id: 'confess', fx: { hap: -10, rep: 3, major: true, do: (s, _c, v) => sentence(s, v, 'short') } },
    { id: 'lie', p: (s, _c, v) => 0.9 - n(v, 'evidence') / 100 + n(v, 'law') * 0.1 + (s.stats.confidence - 45) / 200, fx: { hap: 12, con: 8, major: true }, lose: { hap: -19, rep: -5, major: true, do: (s, _c, v) => sentence(s, v, 'more') } } ] }),
  sys('sys_seize', 'legal', { vars: (s) => ({ amt: claimable(s) }), choices: [
    { id: 'hand', fx: { hap: -9, major: true, do: (s) => seize(s) } },
    { id: 'fight', p: (s) => 0.28 + (s.flags.law ?? 0) * 0.2, fx: { hap: -2, con: 3, major: true, do: (s) => seize(s, 0.45) }, lose: { hap: -12, major: true, do: (s) => seize(s) } },
    { id: 'hide', if: (s) => s.crime.dirty >= 5000, p: ['con', 0.42], fx: { con: 5, hap: 2, major: true, do: (s) => { const d = Math.round(s.crime.dirty * 0.55); s.crime.dirty -= d; s.flags.stash = (s.flags.stash ?? 0) + d; seize(s); } },
      lose: { hap: -13, behave: -15, major: true, do: (s) => { seize(s); if (s.prison && !isLife(s.prison.sentence)) s.prison.yearsLeft += 1; } } } ] }),
  sys('sys_newname', 'legal', { where: 'free', vars: (s) => ({ name: `${s.name} ${pick(s, LAST.filter((x) => x !== s.surname))}`, town: otherCity(s) }), choices: [
    { id: 'alone', fx: { hap: -9, con: 4, major: true, do: (s, _c, v) => newIdentity(s, String(v.name).slice(s.name.length + 1), String(v.town), false) } },
    { id: 'family', if: (s) => !!partnerOf(s) || childrenOf(s).some((c) => c.alive && c.age < 18), fx: { hap: -2, cash: -3000, major: true, do: (s, _c, v) => newIdentity(s, String(v.name).slice(s.name.length + 1), String(v.town), true) } },
    { id: 'stay', fx: { hap: 5, con: 6, major: true, do: (s) => queue(s, 'snitch_revenge', 1) } } ] }),
  sys('sys_trial', 'legal', { choices: [
    { id: 'guilty', fx: { hap: -12, major: true, do: (s, _c, v) => convict(s, String(v.chargeId), n(v, 'short'), 0) } },
    { id: 'duty', p: (_s, _c, v) => 0.92 - n(v, 'evidence') / 100, fx: { hap: 14, con: 5, major: true }, lose: { hap: -17, con: -5, major: true, do: (s, _c, v) => convict(s, String(v.chargeId), n(v, 'years'), 0) } },
    { id: 'expensive', p: (_s, _c, v) => 1.22 - n(v, 'evidence') / 100, fx: { amt: -1, hap: 12, con: 5, major: true }, lose: { amt: -1, hap: -18, major: true, do: (s, _c, v) => convict(s, String(v.chargeId), Math.max(1, n(v, 'years') - 1), 0) } } ] }),
  sys('sys_court', 'legal', { choices: [
    { id: 'sorry', fx: { hap: -5, int: 2, rep: -1, do: (s, _c, v) => { convict(s, String(v.chargeId), 0, s.age < 18 ? 150 : 900); parentsOf(s).forEach((p) => changeRel(s, p.id, s.age < 21 ? -6 : -2)); } } },
    { id: 'deny', p: (_s, _c, v) => 0.8 - n(v, 'evidence') / 110, fx: { con: 4, hap: 4 }, lose: { hap: -8, rep: -3, do: (s, _c, v) => convict(s, String(v.chargeId), 0, s.age < 18 ? 300 : 2200) } } ] }),
  sys('sys_release', 'prison', { vars: () => ({}), choices: [
    { id: 'family', if: (s) => parentsOf(s).length + childrenOf(s).filter((c) => c.alive).length + byKind(s, 'sibling', 'spouse', 'partner').length > 0, fx: { hap: 14, major: true, do: (s) => [...parentsOf(s), ...childrenOf(s), ...byKind(s, 'sibling', 'spouse', 'partner')].forEach((c) => changeRel(s, c.id, 9)) } },
    { id: 'straight', fx: { con: 6, rep: 5, hap: 7, major: true, do: (s) => { if (!s.crime.left && s.crime.rep > 0) leaveCrime(s); } } },
    { id: 'crew', if: (s) => !!s.crime.gang || byKind(s, 'contact').length > 0, fx: { crim: 6, dirty: 5000, hap: 5, loyal: 10 } },
    { id: 'sea', fx: { hap: 12, hp: 3 } } ] }),

  /* ---- underworld */
  sys('sys_leave_gang', 'crime', { cast: { c: 'contact?' }, vars: (s) => ({ gang: s.crime.gang?.name ?? '' }), choices: [
    { id: 'pay', fx: { hap: 8, con: 4, major: true, do: (s) => { const cost = 15000 + s.crime.rep * 400; const d = Math.min(cost, s.crime.dirty); s.crime.dirty -= d; s.cash -= cost - d; if (s.cash < 0) { s.debt -= s.cash; s.cash = 0; } leaveCrime(s); } } },
    { id: 'talk', p: ['con', 0.5], fx: { hap: 10, con: 7, rel: { c: -10 }, major: true, do: leaveCrime }, lose: { hp: -22, hap: -6, rel: { c: -30 }, major: true, do: leaveCrime } },
    { id: 'vanish', fx: { hap: -4, cash: -4000, major: true, do: (s) => { leaveCrime(s); byKind(s, 'friend').forEach((f) => changeRel(s, f.id, -25)); queue(s, 'snitch_revenge', 5); } } },
    { id: 'stay', fx: { hap: -4, loyal: 4 } } ] }),
  sys('sys_betrayal', 'crime', { cast: { c: 'contact?' }, choices: [
    { id: 'confront', p: ['street', 0.5], fx: { loyal: 30, crim: 6, rel: { c: -25 } }, lose: { hp: -24, loyal: 6, hap: -7, rel: { c: -40 }, kind: { c: 'rival' } } },
    { id: 'forgive', p: (s, c) => (has(s.chars[c.c!]!, 'loyal') ? 0.75 : 0.45), fx: { loyal: 26, rel: { c: 26 }, major: true }, lose: { dirty: -40000, loyal: -6, rel: { c: -35 }, heat: 14, kind: { c: 'rival' } } },
    { id: 'share', fx: { loyal: 32, do: (s) => { s.crime.dirty = Math.round(s.crime.dirty * 0.55); } } } ] }),
  sys('sys_gang_war', 'crime', { choices: [
    { id: 'strike', p: (s) => 0.35 + (s.crime.gang?.members ?? 5) / 70 + (s.crime.gang?.loyalty ?? 50) / 400, fx: { terr: 16, crim: 9, tension: -45, heat: 16, hap: -3, major: true }, lose: { terr: -14, hp: -28, tension: -20, heat: 14, hap: -9, major: true, flag: 'scar' } },
    { id: 'talks', p: ['con', 0.5], fx: { tension: -45, crim: 4, con: 5 }, lose: { hp: -12, tension: 5, terr: -6 } },
    { id: 'yield', fx: { terr: -12, tension: -40, crim: -4, loyal: -10 } } ] }),
  sys('mission_plan', 'crime', { where: 'free', choices: [
    { id: 'patient', fx: { hp: -1, do: (s, _c, v) => mission(s, v, 12, twist(s)) } },
    { id: 'crew', fx: { loyal: 6, heat: 3, do: (s, _c, v) => mission(s, v, s.crime.gang ? 12 : 5, twist(s)) } },
    { id: 'fast', fx: { con: 2, do: (s, _c, v) => mission(s, v, -7, 'mission_go') } },
    { id: 'off', fx: { con: -1, hap: 1, loyal: -3 } } ] }),
  sys('mission_guard', 'crime', { where: 'free', choices: [
    { id: 'wait', fx: { do: (s, _c, v) => mission(s, v, 6, 'mission_go') } },
    { id: 'push', fx: { con: 2, heat: 3, do: (s, _c, v) => mission(s, v, -8, 'mission_go') } },
    { id: 'off', fx: { hap: 2, loyal: -5 } } ] }),
  sys('mission_nerves', 'crime', { where: 'free', cast: { c: 'contact?' }, choices: [
    { id: 'calm', p: ['con', 0.55], fx: { rel: { c: 10 }, do: (s, _c, v) => mission(s, v, 8, 'mission_go') }, lose: { rel: { c: -5 }, do: (s, _c, v) => mission(s, v, -10, 'mission_go') } },
    { id: 'replace', fx: { rel: { c: -22 }, do: (s, _c, v) => mission(s, v, -2, 'mission_go') } },
    { id: 'off', fx: { rel: { c: 8 }, loyal: -3 } } ] }),
  sys('mission_change', 'crime', { where: 'free', choices: [
    { id: 'adapt', p: ['int', 0.5], fx: { int: 2, do: (s, _c, v) => mission(s, v, 9, 'mission_go') }, lose: { do: (s, _c, v) => mission(s, v, -8, 'mission_go') } },
    { id: 'stick', fx: { do: (s, _c, v) => mission(s, v, -5, 'mission_go') } },
    { id: 'off', fx: { hap: 1, loyal: -5 } } ] }),
  sys('mission_witness', 'crime', { where: 'free', choices: [
    { id: 'let', fx: { rep: 2, hap: 2, do: (s, _c, v) => mission(s, v, -9, 'mission_go') } },
    { id: 'pay', fx: { dirty: -2500, do: (s, _c, v) => mission(s, v, 3, 'mission_go') } },
    { id: 'off', fx: { hap: 3, loyal: -4 } } ] }),
  sys('mission_go', 'crime', { where: 'free', vars: (s) => { void s; return {}; }, choices: [
    { id: 'go', p: (s, _c, v) => missionOdds(s, String(v.mid), n(v, 'prep')), fx: { con: 6, hap: 7, major: true, do: (s, _c, v) => {
      const m = missionById(String(v.mid));
      const amt = loot(s, m);
      s.crime.dirty += amt; s.crime.rep = clamp(s.crime.rep + m.rep); s.crime.heat = clamp(s.crime.heat + m.heat);
      if (m.id === 'bank') s.flags.won_bank = s.age;
      queue(s, 'mission_split', 0, {}, { mission: v.mission!, mid: m.id, amt }); } },
      lose: { hap: -12, major: true, do: (s, _c, v) => {
        const m = missionById(String(v.mid));
        s.crime.heat = clamp(s.crime.heat + m.heat * 0.6);
        queue(s, 'mission_escape', 0, {}, { ...v }); } } },
    { id: 'off', fx: { hap: 2, con: -3, loyal: -8 } } ] }),
  sys('mission_escape', 'crime', { where: 'free', choices: [
    { id: 'run', p: ['hp', 0.5], fx: { hp: -6, con: 3, cine: 'survival', flag: 'survived', major: true }, lose: { hp: -14, major: true, do: (s, _c, v) => { const m = missionById(String(v.mid)); arrest(s, m.charge, m.years, 75); } } },
    { id: 'others', fx: { hp: -18, loyal: 30, crim: 6, major: true, do: (s, _c, v) => { if (s.stats.health < 14) { die(s, 'violence'); return; } const m = missionById(String(v.mid)); arrest(s, m.charge, m.years, 82); } } },
    { id: 'surrender', fx: { hap: -5, rep: 1, major: true, do: (s, _c, v) => { const m = missionById(String(v.mid)); arrest(s, m.charge, [m.years[0], Math.max(m.years[0], m.years[1] - 2)], 78); } } } ] }),
  sys('mission_split', 'crime', { where: 'free', cast: { c: 'contact?' }, choices: [
    { id: 'equal', fx: { amtDirty: -0.45, loyal: 18, rel: { c: 16 }, rep: 1 } },
    { id: 'greedy', p: ['street', 0.45], fx: { amtDirty: -0.15, loyal: -12, rel: { c: -14 } }, lose: { amtDirty: -0.3, loyal: -24, rel: { c: -45 }, kind: { c: 'rival' }, heat: 14 } },
    { id: 'anon', fx: { amtDirty: -0.7, hap: 9, rep: 5, loyal: 4, rel: { c: -4 }, flag: 'robin' } } ] }),

  /* the street race: no table, no crew, just a car and a stake */
  sys('mission_race', 'crime', { where: 'free', choices: [
    { id: 'car', fx: { do: (s, _c, v) => mission(s, v, 10, 'mission_race_go') } },
    { id: 'route', fx: { hp: -1, int: 1, do: (s, _c, v) => mission(s, v, 8, 'mission_race_go') } },
    { id: 'bluff', p: ['con', 0.5], fx: { con: 3, do: (s, _c, v) => mission(s, v, 15, 'mission_race_go') }, lose: { con: -2, do: (s, _c, v) => mission(s, v, -6, 'mission_race_go') } },
    { id: 'off', fx: { hap: 1, con: -2 } } ] }),
  sys('mission_race_go', 'crime', { where: 'free', choices: [
    { id: 'go', p: (s, _c, v) => missionOdds(s, String(v.mid), n(v, 'prep')), fx: { con: 6, hap: 9, major: true, do: (s, _c, v) => {
      const m = missionById(String(v.mid));
      s.crime.dirty += loot(s, m); s.crime.rep = clamp(s.crime.rep + m.rep); s.crime.heat = clamp(s.crime.heat + m.heat); } },
      lose: { hap: -8, major: true, do: (s, _c, v) => {
        s.crime.heat = clamp(s.crime.heat + missionById(String(v.mid)).heat * 0.6);
        queue(s, 'mission_race_stop', 0, {}, { ...v }); } } },
    { id: 'off', fx: { hap: 2, con: -3 } } ] }),
  sys('mission_race_stop', 'crime', { where: 'free', choices: [
    { id: 'gas', p: ['street', 0.45], fx: { con: 4, crim: 3, heat: 8, major: true }, lose: { hp: -18, major: true, do: caughtRacing } },
    { id: 'walk', p: 0.5, fx: { hap: -3, con: 2 }, lose: { hap: -5, major: true, do: caughtRacing } },
    { id: 'park', fx: { hap: -3, rep: 1, major: true, do: (s, _c, v) => arrest(s, missionById(String(v.mid)).charge, [0, 0], 70) } } ] }),
];
void release;
