import { arrest, convict, die, joinGang, queue, crimeRank } from '../../engine/core';
import { caughtKilling } from '../../engine/hitman';
import { addCash } from '../../engine/money';
import { byKind, changeRel, childrenOf, partnerOf } from '../../engine/people';
import { chance, clamp, int } from '../../engine/rng';
import { otherCity } from '../../engine/trap';
import { becomeCrown, caughtOrganised, contactsOf, dealOdds, dealSize, goneDark, hasContact, inEbi, loseContact, payFrom, wrongAgain } from '../../engine/underworld';
import type { EventDef, GameState, Vars } from '../../engine/types';
import { CONTACTS, PHONES } from '../assets';

/** How it really goes: who gets used, who talks, and what comes through the letterbox. Abstract on purpose, like the rest of the shadow path. */
const ev = (id: string, cat: EventDef['cat'], rest: Omit<EventDef, 'id' | 'cat' | 'age' | 'w'> & Partial<Pick<EventDef, 'age' | 'w'>>): EventDef => ({ id, cat, age: [14, 110], w: 0, cd: 0, where: 'free', ...rest });
const amt = (v: Vars) => Number(v.amt ?? 0);
const fatal = (s: GameState) => { if (s.stats.health < 8) die(s, 'violence'); };
const household = (s: GameState) => [partnerOf(s), ...childrenOf(s)].filter((c) => c?.alive);
const shake = (s: GameState, d: number) => { for (const c of household(s)) changeRel(s, c!.id, d); };
const caughtInPort = (s: GameState) => arrest(s, 'trafficking', s.age < 18 ? [0, 1] : [1, 2], int(s, 55, 85));
const paid = (s: GameState) => { s.crime.crimes += 1; if (chance(s, 0.45)) queue(s, 'uw_port_next', s.mode === 'short' ? 0 : 1); };
/** After the bang the town hall has an opinion as well. */
const mayor = (s: GameState) => { delete s.flags.owe; if (chance(s, 0.6)) queue(s, 'uw_mayor', 0, {}, { town: s.hometown }); };
const aftermath = (s: GameState, _c: unknown, v: Vars) => queue(s, 'uw_blast_after', 0, {}, { rival: String(v.rival) });
const who = (v: Vars) => String(v.whoId ?? 'dock');

export const underworld: EventDef[] = [
  /* ---- the bottom rung */
  ev('uw_port', 'crime', { choices: [
    { id: 'run', p: (s) => clamp(0.56 + (s.stats.health - 50) / 180 + (hasContact(s, 'dock') ? 0.15 : 0), 0.2, 0.9), fx: { dirty: 5000, crim: 5, heat: 5, con: 3, hap: 2, major: true, do: paid }, lose: { hp: -6, hap: -8, crim: 2, major: true, do: caughtInPort } },
    { id: 'wait', p: (s) => clamp(0.66 + (s.stats.health - 50) / 160 + (hasContact(s, 'dock') ? 0.15 : 0), 0.25, 0.92), fx: { dirty: 6500, crim: 6, heat: 3, hp: -7, hap: -3, major: true, do: paid }, lose: { hp: -22, hap: -12, major: true, do: (s) => { if (s.stats.health < 6) die(s, 'accident'); else caughtInPort(s); } } },
    { id: 'leave', fx: { crim: -2, hap: 2, con: 1, do: (s) => queue(s, 'uw_port_debt', 0) } } ] }),
  ev('uw_port_next', 'crime', { cast: { j: 'new:acquaintance:sixteen' }, choices: [
    { id: 'up', p: ['street', 0.5], fx: { crim: 9, con: 5, hap: 3, major: true, do: (s) => { if (!s.crime.gang) joinGang(s); } }, lose: { hap: -7, con: -4, crim: -2 } },
    { id: 'warn', fx: { rep: 4, hap: 5, crim: -4, rel: { j: 18 } } },
    { id: 'out', fx: { hap: 6, crim: -3, hp: 1 } } ] }),
  ev('uw_port_debt', 'crime', { choices: [
    { id: 'again', fx: { con: -2, do: (s) => queue(s, 'uw_port', 1) } },
    { id: 'pay', fx: { hap: -4, crim: -1, do: (s) => payFrom(s, 2500) } },
    { id: 'tell', p: 0.62, fx: { hap: 7, rep: 4, crim: -6, major: true, do: (s) => { for (const c of byKind(s, 'mother', 'father')) changeRel(s, c.id, 10); } }, lose: { hp: -16, hap: -7, crim: -4, major: true } } ] }),
  ev('uw_mule', 'money', { age: [16, 24], w: 1.5, if: (s) => !s.flags.mule && s.cash < 9000, choices: [
    { id: 'yes', fx: { cash: 1200, hap: 3, flag: 'mule', major: true, do: (s) => { s.crime.crimes += 1; queue(s, 'uw_mule_bank', 1); } } },
    { id: 'no', fx: { con: 2, rep: 1 } },
    { id: 'report', fx: { rep: 3, hap: 1, int: 1 } } ] }),
  ev('uw_mule_bank', 'police', { choices: [
    { id: 'honest', fx: { hap: -6, rep: -3, flag: 'blacklist', major: true, do: (s) => { addCash(s, -2400); convict(s, 'fraud', 0, s.age < 18 ? 200 : 600); } } },
    { id: 'name', p: 0.55, fx: { rep: 2, crim: -3, flag: 'blacklist', major: true, do: (s) => addCash(s, -1200) }, lose: { hp: -12, hap: -8, flag: 'blacklist', major: true, do: (s) => addCash(s, -1200) } },
    { id: 'deny', p: ['int', 0.3], fx: { con: 4, flag: 'blacklist', major: true }, lose: { hap: -9, flag: 'blacklist', major: true, do: (s) => arrest(s, 'fraud', [0, 1], 72) } } ] }),

  /* ---- people you pay */
  ev('uw_corrupt', 'crime', { choices: [
    { id: 'pay', fx: { hap: -2, major: true, do: (s, _c, v) => { payFrom(s, amt(v)); s.flags[`c_${who(v)}`] = s.age; } } },
    { id: 'press', p: ['street', 0.48], fx: { crim: 5, hap: -4, major: true, do: (s, _c, v) => { s.flags[`c_${who(v)}`] = s.age; } }, lose: { hap: -7, heat: 12, major: true, do: (s, _c, v) => { loseContact(s, who(v)); arrest(s, 'bribery', [1, 4], int(s, 55, 80)); } } },
    { id: 'end', p: 0.66, fx: { hap: 4, heat: -3, do: (s, _c, v) => loseContact(s, who(v)) }, lose: { hap: -6, heat: 24, major: true, do: (s, _c, v) => loseContact(s, who(v)) } } ] }),
  ev('uw_phones', 'police', { cast: { f: 'contact?' }, choices: [
    { id: 'dump', p: 0.42, fx: { heat: 12, hap: -3, con: 4, unflag: 'phones', major: true }, lose: { hap: -9, unflag: 'phones', major: true, do: (s) => caughtOrganised(s, 86) } },
    { id: 'contest', fx: { hap: -6, unflag: 'phones', major: true, do: (s) => { payFrom(s, 12000); caughtOrganised(s, 56); } } },
    { id: 'run', fx: { hap: -8, unflag: 'phones', major: true, do: goneDark } } ] }),
  ev('uw_crown', 'police', { cast: { c: 'contact?' }, choices: [
    { id: 'settle', p: 0.5, fx: { dirty: -60000, hap: -3, loyal: 6, major: true, rel: { c: 10 } }, lose: { dirty: -60000, hap: -9, major: true, rel: { c: -40 }, kind: { c: 'rival' }, do: (s, c) => { jail(s, c.c); caughtOrganised(s, 84); } } },
    { id: 'first', fx: { crim: -40, hap: -11, rep: 4, flag: 'snitch', major: true, do: (s) => becomeCrown(s, int(s, 8, 14)) } },
    { id: 'run', fx: { hap: -8, loyal: -20, major: true, do: (s, c) => { jail(s, c.c); goneDark(s); } } },
    { id: 'face', fx: { con: 4, hap: -6, loyal: 10, major: true, do: (s, c) => { jail(s, c.c); caughtOrganised(s, 66); } } } ] }),
  ev('uw_stash', 'crime', { choices: [
    { id: 'hunt', p: ['street', 0.4], fx: { crim: 6, con: 4, heat: 6 }, lose: { hp: -12, hap: -8, unflag: 'stash', major: true } },
    { id: 'let', fx: { hap: -6, unflag: 'stash', major: true } } ] }),

  /* ---- the door */
  ev('uw_blast', 'crime', { choices: [
    { id: 'look', fx: { hp: -7, hap: -8, con: 2, major: true, flag: 'blast', milestone: 'blast', do: (s, c, v) => { shake(s, -5); aftermath(s, c, v); } } },
    { id: 'wake', fx: { hp: -1, hap: -7, major: true, flag: 'blast', milestone: 'blast', do: (s, c, v) => { shake(s, 4); aftermath(s, c, v); } } },
    { id: 'shout', p: ['street', 0.34], fx: { con: 7, crim: 5, hap: -2, major: true, do: (s) => { delete s.flags.owe; } }, lose: { hp: -16, hap: -9, major: true, flag: ['blast', 'scar'], milestone: 'blast', do: (s, c, v) => { shake(s, -6); aftermath(s, c, v); if (s.stats.health < 6) die(s, 'violence'); } } } ] }),
  ev('uw_blast_after', 'crime', { choices: [
    { id: 'family', fx: { cash: -5000, hap: -4, major: true, do: (s) => { shake(s, -3); mayor(s); } } },
    { id: 'pay', fx: { tension: -45, crim: -5, hap: -3, major: true, do: (s) => { payFrom(s, 40000); mayor(s); } } },
    { id: 'hit', p: ['street', 0.44], fx: { tension: -22, crim: 10, heat: 14, hap: -3, major: true, do: mayor }, lose: { hp: -28, tension: 14, heat: 12, hap: -8, flag: 'scar', major: true, do: (s) => { mayor(s); fatal(s); } } },
    { id: 'police', fx: { rep: 4, crim: -9, heat: 10, tension: -12, hap: 2, major: true, do: mayor } } ] }),
  ev('uw_mayor', 'legal', { vars: (s) => ({ city: otherCity(s) }), choices: [
    { id: 'accept', fx: { hap: -7, rep: -7, do: (s) => { addCash(s, -6000); shake(s, -4); } } },
    { id: 'court', p: ['int', 0.36], fx: { cash: -3000, hap: 6, con: 5, major: true }, lose: { cash: -9000, hap: -9, rep: -8, major: true } },
    { id: 'move', fx: { cash: -4000, hap: -3, tension: -14, heat: -5, major: true, do: (s, _c, v) => { s.hometown = String(v.city); for (const c of byKind(s, 'friend')) changeRel(s, c.id, -7); } } } ] }),

  /* ---- the big deal */
  ev('uw_deal', 'crime', { choices: [
    { id: 'check', p: (s) => dealOdds(s, 0.7), fx: { amtDirty: 0.8, crim: 6, heat: 6, con: 3, major: true, do: done }, lose: { hap: -8, major: true, do: owed } },
    { id: 'crew', if: (s) => !!s.crime.gang, p: (s) => dealOdds(s, 0.62), fx: { amtDirty: 1.05, crim: 8, heat: 9, loyal: 6, con: 3, major: true, do: done }, lose: { hap: -8, loyal: -6, major: true, do: owed } },
    { id: 'trust', p: (s) => dealOdds(s, 0.46), fx: { amtDirty: 1.6, crim: 9, heat: 6, con: 6, hap: 4, major: true, do: done }, lose: { hap: -11, con: -5, major: true, do: owed } },
    { id: 'off', fx: { crim: -2, hap: 2 } } ] }),
  ev('uw_rip', 'crime', { choices: [
    { id: 'pay', fx: { hap: -9, crim: 2, major: true, do: (s, _c, v) => payFrom(s, amt(v)) } },
    { id: 'split', p: ['con', 0.46], fx: { con: 6, hap: -4, major: true, do: (s, _c, v) => payFrom(s, Math.round(amt(v) / 2)) }, lose: { hp: -18, hap: -8, major: true, do: (s, _c, v) => { payFrom(s, amt(v)); fatal(s); } } },
    { id: 'hunt', p: ['street', 0.42], fx: { crim: 12, heat: 14, hp: -5, con: 6, major: true }, lose: { hp: -32, hap: -10, flag: ['scar', 'owe'], major: true, do: fatal } },
    { id: 'refuse', fx: { crim: 3, hap: -4, flag: 'owe', major: true } } ] }),

  /* ---- the wrong man */
  ev('uw_wrong', 'crime', { choices: [
    { id: 'silent', fx: { amtDirty: -1, hap: -18, con: -6, flag: 'wrong_man', milestone: 'wrongMan', major: true, do: wrongAgain } },
    { id: 'money', fx: { amtDirty: -1, hap: -12, flag: 'wrong_man', milestone: 'wrongMan', major: true, do: (s) => { payFrom(s, 20000); wrongAgain(s); } } },
    { id: 'police', fx: { amtDirty: -1, hap: -8, rep: 6, flag: 'wrong_man', milestone: 'wrongMan', major: true, do: (s) => caughtKilling(s, 'debtor') } } ] }),
  ev('uw_wrong_back', 'crime', { cast: { k: 'new:acquaintance:grown' }, choices: [
    { id: 'walk', fx: { hap: -12, con: -3, do: wrongAgain } },
    { id: 'help', fx: { cash: -5000, hap: -5, rel: { k: 20 }, major: true } },
    { id: 'tell', fx: { hap: 3, rep: 5, major: true, rel: { k: -60 }, do: (s) => caughtKilling(s, 'debtor') } } ] }),

  /* ---- the heaviest wing */
  ev('ebi_glass', 'prison', { where: 'prison', w: 4, cd: 4, if: inEbi, cast: { p: 'closest' }, choices: [
    { id: 'hand', fx: { hap: 6, rel: { p: 12 } } },
    { id: 'strong', fx: { hap: -2, con: 3, rel: { p: 2 } } },
    { id: 'nomore', fx: { hap: -10, rel: { p: -22 }, major: true } } ] }),
  ev('ebi_hour', 'prison', { where: 'prison', w: 4, cd: 3, if: inEbi, choices: [
    { id: 'run', fx: { hp: 5, behave: 2 } },
    { id: 'sky', fx: { hap: 5 } },
    { id: 'stay', fx: { hap: -6, hp: -2 } } ] }),
  ev('ebi_voice', 'prison', { where: 'prison', w: 3, cd: 6, if: inEbi, choices: [
    { id: 'answer', fx: { hap: 7, behave: -3, int: 1 } },
    { id: 'silent', fx: { behave: 5, hap: -3 } } ] }),
  ev('ebi_visit', 'police', { where: 'prison', w: 2, cd: 8, if: (s) => inEbi(s) && !!s.crime.gang, choices: [
    { id: 'talk', fx: { crim: -40, hap: -6, rep: 4, flag: ['snitch', 'crown'], major: true, do: (s) => { const p = s.prison!; p.yearsLeft = Math.max(1, Math.round(Math.min(p.yearsLeft, 30) / 2)); p.sentence = Math.min(p.sentence, 40); s.crime.gang = null; s.crime.rackets = []; s.crime.left = true; delete s.flags.ebi; } } },
    { id: 'no', fx: { con: 4, respect: 8, loyal: 12 } } ] }),
  ev('ebi_move', 'prison', { where: 'prison', choices: [
    { id: 'eat', fx: { hap: 13, major: true } },
    { id: 'quiet', fx: { hap: 8, behave: 4, major: true } } ] }),
];

/** Turns in the road for a short life, where the side panels hardly come into it. */
export const underworldRoads: EventDef[] = [
  { id: 'x_port', cat: 'crime', age: [14, 24], w: 0, if: (s) => !s.prison && !s.flags.wanted && !s.crime.left && (s.crime.rep >= 5 || s.stats.reputation < 42), choices: [
    { id: 'go', fx: { con: 2, do: (s) => queue(s, 'uw_port', 0) } },
    { id: 'no', fx: { hap: 2, rep: 2 } },
    { id: 'account', if: (s) => s.age >= 16 && !s.flags.mule, fx: { cash: 1200, hap: 2, crim: 3, flag: 'mule', major: true, do: (s) => { s.crime.crimes += 1; queue(s, 'uw_mule_bank', 1); } } } ] },
  { id: 'x_tools', cat: 'crime', age: [20, 62], w: 0, cd: 11, if: (s) => !s.prison && !s.flags.wanted && !!s.crime.gang && crimeRank(s) >= 3 && (!s.flags.phones || contactsOf(s).length < 2), choices: [
    { id: 'phones', if: (s) => !s.flags.phones, fx: { crim: 4, con: 2, loyal: 6, flag: 'phones', major: true, do: (s) => payFrom(s, PHONES) } },
    { id: 'cop', if: (s) => !hasContact(s, 'cop'), p: 0.7, fx: { crim: 5, con: 3, major: true, do: (s) => { payFrom(s, CONTACTS[2]!.cost); s.flags.c_cop = s.age; } }, lose: { heat: 20, hap: -5, major: true } },
    { id: 'dock', if: (s) => !hasContact(s, 'dock'), p: 0.8, fx: { crim: 5, con: 3, major: true, do: (s) => { payFrom(s, CONTACTS[0]!.cost); s.flags.c_dock = s.age; } }, lose: { heat: 12, hap: -3, major: true } },
    { id: 'none', fx: { hap: 1, heat: -3 } } ] },
  { id: 'x_deal', cat: 'crime', age: [20, 64], w: 0, cd: 14, if: (s) => !s.prison && !s.flags.wanted && !s.crime.left && crimeRank(s) >= 3, choices: [
    { id: 'meet', fx: { con: 2, do: (s) => queue(s, 'uw_deal', 0, {}, { amt: dealSize(s) }) } },
    { id: 'no', fx: { hap: 2, crim: -2 } } ] },
];

function jail(s: GameState, id?: string) { const c = id ? s.chars[id] : undefined; if (c) { c.away = 'prison'; c.kind = 'rival'; c.rel = clamp(c.rel - 50); } }
function done(s: GameState) { s.crime.crimes += 1; s.crime.missions += 1; }
function owed(s: GameState, _c: unknown, v: Vars) { s.crime.crimes += 1; queue(s, 'uw_rip', 0, {}, { amt: amt(v) }); }
