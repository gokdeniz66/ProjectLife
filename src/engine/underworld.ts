import { CONTACTS } from '../content/assets';
import { arrest, convict, crimeRank, milestone, queue } from './core';
import { addCash, equity } from './money';
import { byKind, living, query } from './people';
import { chance, clamp, int, nice, pick } from './rng';
import { becomeWanted, rivalName } from './trap';
import type { GameState, Vars } from './types';

/**
 * What makes the underworld close in: people you pay, phones that remember, a crew that talks, a bang at the door.
 * Everything is a number, a flag and a choice. Nothing here explains how any of it is done.
 */

/* ---------------------------------------------------------------- who works for you */

export const hasContact = (s: GameState, id: string) => !!s.flags[`c_${id}`];
export const contactsOf = (s: GameState) => CONTACTS.filter((c) => hasContact(s, c.id));
export const loseContact = (s: GameState, id: string) => { delete s.flags[`c_${id}`]; };

/** Pays out of the hidden money first, and out of your own pocket for the rest. */
export function payFrom(s: GameState, amt: number) {
  const d = Math.min(amt, s.crime.dirty);
  s.crime.dirty -= d;
  if (amt > d) addCash(s, -(amt - d));
}

/* ------------------------------------------------------------------------- big deals */

/** What a supplier trusts you with. */
export const dealSize = (s: GameState) => { const r = crimeRank(s); return r >= 5 ? 220000 : r >= 4 ? 90000 : 35000; };
export const dealOdds = (s: GameState, base: number) => clamp(base + (s.crime.rep - 40) / 300 + (hasContact(s, 'dock') ? 0.08 : 0), 0.15, 0.9);

/* ----------------------------------------------------------------------- consequences */

const bossYears = (s: GameState): [number, number] => { const r = crimeRank(s); return r >= 5 ? [7, 13] : r >= 4 ? [5, 9] : [2, 6]; };
export const caughtOrganised = (s: GameState, evidence: number) => arrest(s, 'organised', bossYears(s), evidence);
export const goneDark = (s: GameState) => becomeWanted(s, 'organised');

/** Only someone who knows a lot, and faces a lot, is offered this. */
export const crownOffer = (s: GameState, v: Vars) => !!s.crime.gang && crimeRank(s) >= 4 && Number(v.years ?? 0) >= 4;

/** You tell everything about everyone. Half the sentence, and no way back. */
export function becomeCrown(s: GameState, years: number, charge = 'organised') {
  for (const c of byKind(s, 'contact')) { c.rel = clamp(c.rel - 70); c.kind = 'rival'; c.away = 'prison'; }
  s.crime.gang = null;
  s.crime.rackets = [];
  s.crime.left = true;
  s.flags.crown = s.age;
  convict(s, charge, Math.max(1, Math.round(Math.min(years, 30) / 2)), 0);
}

/** A new surname, another city, and almost nobody who still knows your number. */
export function newIdentity(s: GameState, surname: string, town: string, household: boolean) {
  const home = household ? ['partner', 'spouse', 'child'] : [];
  for (const c of living(s)) {
    if (home.includes(c.kind)) continue;
    c.rel = clamp(c.rel - (['mother', 'father', 'sibling', 'child'].includes(c.kind) ? 18 : 35));
    if (c.kind === 'friend' || c.kind === 'colleague') c.estranged = true;
  }
  s.surname = surname;
  s.hometown = town;
  s.flags.new_identity = s.age;
  s.scheduled = s.scheduled.filter((e) => e.id !== 'snitch_revenge');
  milestone(s, 'newName', undefined, { name: `${s.name} ${surname}` });
}

/** What the state can claim: hidden cash, and money that was never washed well enough to have a story. */
export const claimable = (s: GameState) => nice(s.crime.dirty * 0.9 + Math.min(s.flags.shaky ?? 0, Math.max(0, s.cash + s.invested + equity(s))));

/** Takes the claim: hidden money first, then the bank, then investments, then houses. */
export function seize(s: GameState, part = 1) {
  const fromDirty = Math.round(s.crime.dirty * 0.9 * part);
  s.crime.dirty -= fromDirty;
  let left = Math.round(Math.min(s.flags.shaky ?? 0, Math.max(0, s.cash + s.invested + equity(s))) * part);
  const total = fromDirty + left;
  const cash = Math.min(left, s.cash); s.cash -= cash; left -= cash;
  const inv = Math.min(left, s.invested); s.invested -= inv; left -= inv;
  for (const p of [...s.properties].sort((a, b) => b.value - b.mortgage - (a.value - a.mortgage))) {
    if (left <= 0) break;
    s.properties = s.properties.filter((x) => x.uid !== p.uid);
    const worth = Math.max(0, p.value - p.mortgage);
    if (worth > left) s.cash += Math.round(worth - left);
    left -= worth;
  }
  delete s.flags.shaky;
  milestone(s, 'seized', undefined, { amt: nice(total) });
}

/* ------------------------------------------------------------------ the heavy wing */

export const inEbi = (s: GameState) => !!s.prison && !!s.flags.ebi;
/** With a door between you and everyone else, most of ordinary prison life simply does not reach you. */
const SOCIAL = ['d_pr_laundry', 'd_pr_chapel', 'pr_dog', 'pr_offer', 'pr_escape'];
export const reachesCell = (id: string, cast?: Record<string, string>) => !SOCIAL.includes(id) && !Object.values(cast ?? {}).some((q) => q.includes('inmate') || q.includes('mentor'));

export function ebiYear(s: GameState) {
  if (!inEbi(s)) return;
  s.stats.happiness = clamp(s.stats.happiness - 3);
  if (s.age - s.flags.ebi! >= 2 && s.prison!.behaviour >= 58 && chance(s, 0.4)) { delete s.flags.ebi; queue(s, 'ebi_move', 0); }
}

/* --------------------------------------------------------------------- once a year */

/** At most one of these per year, and never two years running. */
export function underworldYear(s: GameState) {
  if (s.prison) return;
  const f = s.flags;
  // What lies hidden can also simply be found by somebody else.
  if (f.stash && chance(s, 0.04)) { queue(s, 'uw_stash', 0, {}, { amt: nice(f.stash) }); return; }
  if (f.wanted || s.age - (f.uw_at ?? -9) < 2) return;
  const g = s.crime.gang;
  const calm = s.mode === 'short' ? 0.5 : 1;
  const go = (id: string, p: number, vars: Vars = {}, cast = {}) => {
    if (!chance(s, p * calm)) return false;
    f.uw_at = s.age;
    queue(s, id, 0, cast, vars);
    return true;
  };
  const rest = (id: string, years: number) => s.seen[id] === undefined || s.age - s.seen[id]! >= years;
  if (f.owe && go('uw_blast', 0.6 / calm, { rival: rivalName(s) })) return;
  if (f.phones && s.age - f.phones >= 3 && go('uw_phones', 0.17)) return;
  if (g && crimeRank(s) >= 4 && rest('uw_crown', 10)) {
    const c = query(s, 'contact')[0];
    if (go('uw_crown', g.loyalty < 45 ? 0.16 : 0.05, { gang: g.name }, c ? { c: c.id } : {})) return;
  }
  if (g && g.tension > 40 && rest('uw_blast', 6) && go('uw_blast', (g.tension - 30) / 260, { rival: g.rival })) return;
  const mine = contactsOf(s).filter((c) => s.age - f[`c_${c.id}`]! >= 2);
  if (mine.length) { const c = pick(s, mine); go('uw_corrupt', 0.2, { who: `@corrupt.${c.id}`, whoId: c.id, amt: c.cost }); }
}

/** How often the wrong person opens the door. Taking your time makes it rarer, never impossible. */
export const wrongMan = (s: GameState, prep: number) => chance(s, prep > 0 ? 0.05 : 0.14);
export const wrongAgain = (s: GameState) => { if (!s.scheduled.some((e) => e.id === 'uw_wrong_back')) queue(s, 'uw_wrong_back', int(s, 4, 9)); };
