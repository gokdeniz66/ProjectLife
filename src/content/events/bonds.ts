import { breakUp, haveChild, queue, startRelationship } from '../../engine/core';
import { childrenOf, partnerOf, spouseOf } from '../../engine/people';
import { nice, range } from '../../engine/rng';
import type { EventDef, GameState } from '../../engine/types';

const single = (s: GameState) => !partnerOf(s);
const cohabit = (s: GameState) => !!s.flags.cohabit;

/** Love, marriage, family, parenting and friendship. */
export const bonds: EventDef[] = [
  /* romance */
  { id: 'train_stranger', cat: 'romance', age: [18, 60], w: 1.6, cd: 14, if: single, cast: { n: 'new:acquaintance:love' }, choices: [
    { id: 'speak', p: ['con', 0.55], fx: { hap: 8, con: 3, rel: { n: 14 }, next: ['sys_new_love', 0, 0] }, lose: { con: -3, hap: -2 } },
    { id: 'note', p: ['app', 0.4], fx: { hap: 7, rel: { n: 10 }, next: ['sys_new_love', 1, 1] }, lose: { hap: -1 } },
    { id: 'nothing', fx: { hap: -4, flag: 'missed_love' } } ] },
  { id: 'setup_dinner', cat: 'romance', age: [22, 65], w: 1.4, cd: 16, if: single, cast: { f: 'friend', n: 'new:acquaintance:love' }, choices: [
    { id: 'stay', p: ['hap', 0.55], fx: { hap: 8, rel: { n: 14, f: 4 }, next: ['sys_new_love', 0, 0] }, lose: { hap: -3, rel: { f: -3, n: 4 } } },
    { id: 'honest', fx: { rel: { f: 5, n: 10 }, con: 3, kind: { n: 'friend' } } },
    { id: 'escape', fx: { rel: { f: -8 }, hap: 2 } } ] },
  { id: 'old_flame', cat: 'romance', age: [26, 75], w: 1.8, cd: 15, cast: { n: 'flame' }, choices: [
    { id: 'coffee', fx: { hap: 6, rel: { n: 14 } } },
    { id: 'more', if: single, p: ['con', 0.55], fx: { hap: 13, rel: { n: 20 }, major: true, do: (s, c) => startRelationship(s, c.n!) }, lose: { hap: -5, rel: { n: -6 } } },
    { id: 'wave', fx: { hap: -2, int: 1 } } ] },
  { id: 'temptation', cat: 'romance', age: [24, 60], w: 1.2, cd: 14, if: (s) => !!partnerOf(s), cast: { p: 'partner', n: 'new:acquaintance:love' }, choices: [
    { id: 'kiss', fx: { hap: 3, rel: { n: 14 }, flag: 'affair', major: true, next: ['affair_out', 1, 3] } },
    { id: 'leave', fx: { rel: { p: 5 }, con: 3 } },
    { id: 'tellp', fx: { rel: { p: 9 }, hap: 1 } } ] },
  { id: 'affair_out', cat: 'marriage', age: [25, 66], w: 0, if: (s) => !!partnerOf(s), cast: { p: 'partner' }, choices: [
    { id: 'truth', p: (s, c) => 0.3 + (s.chars[c.p!]!.rel - 50) / 110, fx: { rel: { p: -25 }, hap: -9, unflag: 'affair', flag: 'forgiven', major: true }, lose: { hap: -18, rep: -4, major: true, do: (s, c) => breakUp(s, c.p!) } },
    { id: 'deny', p: 0.35, fx: { rel: { p: -14 }, hap: -7 }, lose: { hap: -16, rep: -6, rel: { p: -30 }, major: true, do: (s, c) => breakUp(s, c.p!) } },
    { id: 'leave', fx: { hap: -8, rel: { p: -30 }, major: true, do: (s, c) => breakUp(s, c.p!) } } ] },
  { id: 'partner_habit', cat: 'romance', age: [20, 85], w: 1.1, cd: 13, if: (s) => !!partnerOf(s), cast: { p: 'partner' }, choices: [
    { id: 'laugh', fx: { rel: { p: 8 }, hap: 4 } },
    { id: 'fight', fx: { rel: { p: -11 }, hap: -4 } },
    { id: 'list', fx: { rel: { p: 4 }, int: 1 } } ] },
  { id: 'partner_abroad', cat: 'romance', age: [23, 50], w: 1.2, if: (s) => !!partnerOf(s), cast: { p: 'partner' }, choices: [
    { id: 'along', fx: { rel: { p: 20 }, hap: 6, perf: -15, int: 3, flag: 'lived_abroad', major: true } },
    { id: 'distance', p: (s, c) => 0.3 + (s.chars[c.p!]!.rel - 45) / 90, fx: { rel: { p: 6 }, hap: -4, con: 3 }, lose: { hap: -12, major: true, do: (s, c) => breakUp(s, c.p!) } },
    { id: 'stay', fx: { rel: { p: -18 }, hap: 2 } } ] },
  { id: 'proposal_received', cat: 'romance', age: [23, 70], w: 2.4, cd: 8, if: (s) => !!partnerOf(s) && !spouseOf(s) && !s.flags.engaged && (partnerOf(s)?.rel ?? 0) > 66 && s.age - (s.flags.partner_since ?? s.age) >= 2, cast: { p: 'lover' }, choices: [
    { id: 'yes', fx: { hap: 15, rel: { p: 14 }, flag: 'engaged', milestone: 'engaged', major: true, next: ['sys_wedding', 1, 1] } },
    { id: 'time', fx: { rel: { p: -9 }, hap: -2 } },
    { id: 'no', fx: { rel: { p: -32 }, hap: -7 } } ] },
  { id: 'ex_returns', cat: 'romance', age: [24, 80], w: 1.3, cd: 18, cast: { x: 'ex' }, choices: [
    { id: 'open', fx: { rel: { x: 22 }, hap: 5, flag: 'reconciled', kind: { x: 'friend' } } },
    { id: 'again', if: single, p: 0.45, fx: { hap: 9, rel: { x: 25 }, major: true, do: (s, c) => startRelationship(s, c.x!) }, lose: { hap: -12, rel: { x: -15 } } },
    { id: 'closed', fx: { con: 4, rel: { x: -8 } } } ] },

  /* marriage */
  { id: 'hidden_money', cat: 'marriage', age: [25, 70], w: 2.2, if: (s) => !!spouseOf(s) && s.debt > 9000, cast: { p: 'spouse' }, choices: [
    { id: 'truth', fx: { rel: { p: 6 }, hap: -4, con: 3 } },
    { id: 'hide', fx: { rel: { p: -24 }, hap: -6, debt: 2500 } },
    { id: 'help', fx: { rel: { p: 10 }, hap: 2, do: (s) => { s.debt = Math.round(s.debt * 0.8); } } },
    { id: 'split', fx: { rel: { p: -11 }, int: 2 } } ] },
  { id: 'anniversary', cat: 'marriage', age: [24, 95], w: 1.3, cd: 12, if: (s) => !!spouseOf(s), cast: { p: 'spouse' }, choices: [
    { id: 'forgot', fx: { rel: { p: -6 }, hap: -2, cash: -90 } },
    { id: 'first', fx: { rel: { p: 14 }, hap: 8, cash: -120 } },
    { id: 'letter', fx: { rel: { p: 17 }, hap: 6 } } ] },
  { id: 'silent_dinner', cat: 'marriage', age: [32, 78], w: 1.4, cd: 16, if: (s) => !!spouseOf(s) && (spouseOf(s)?.rel ?? 99) < 72, cast: { p: 'spouse' }, choices: [
    { id: 'ask', p: ['con', 0.6], fx: { rel: { p: 19 }, hap: 7, major: true }, lose: { rel: { p: -7 }, hap: -5 } },
    { id: 'tv', fx: { rel: { p: -8 }, hap: -3 } },
    { id: 'dance', fx: { rel: { p: 13 }, hap: 6 } } ] },
  { id: 'child_wish', cat: 'marriage', age: [25, 42], w: 2.2, cd: 5, if: (s) => cohabit(s) && !childrenOf(s).length && !s.flags.expecting, cast: { p: 'partner' }, choices: [
    { id: 'yes', fx: { rel: { p: 12 }, hap: 7, flag: 'expecting', major: true } },
    { id: 'later', fx: { rel: { p: -5 } } },
    { id: 'never', fx: { rel: { p: -20 }, hap: -3, con: 2, major: true } },
    { id: 'adopt', fx: { rel: { p: 10 }, hap: 10, major: true, do: (s) => { haveChild(s, true); } } } ] },
  { id: 'surprise_pregnancy', cat: 'family', age: [20, 41], w: 0.9, if: (s) => !!partnerOf(s) && !s.flags.expecting && childrenOf(s).length < 4, cast: { p: 'partner' }, choices: [
    { id: 'joy', fx: { hap: 9, rel: { p: 11 }, flag: 'expecting', major: true } },
    { id: 'panic', fx: { hap: -2, rel: { p: -5 }, flag: 'expecting', major: true } },
    { id: 'not', fx: { hap: -7, rel: { p: -4 }, major: true } } ] },

  /* parenting */
  { id: 'sleepless', cat: 'parenting', age: [18, 60], w: 2.5, cd: 4, cast: { k: 'baby' }, choices: [
    { id: 'walk', fx: { rel: { k: 9 }, hp: -3, hap: 3 } },
    { id: 'drive', fx: { rel: { k: 5 }, hp: -2, hap: 1 } },
    { id: 'other', fx: { hp: 1, do: (s) => { const p = partnerOf(s); if (p) p.rel = Math.max(0, p.rel - 5); } } } ] },
  { id: 'kid_question', cat: 'parenting', age: [22, 70], w: 1.8, cd: 9, cast: { k: 'kid' }, choices: [
    { id: 'honest', fx: { rel: { k: 10 }, int: 1, hap: 2 } },
    { id: 'story', fx: { rel: { k: 8 }, hap: 4 } },
    { id: 'later', fx: { rel: { k: -6 } } } ] },
  { id: 'kid_bullied', cat: 'parenting', age: [24, 65], w: 1.8, cast: { k: 'kid' }, choices: [
    { id: 'school', fx: { rel: { k: 8 }, con: 2 } },
    { id: 'parents', p: ['con', 0.5], fx: { rel: { k: 10 }, rep: 2 }, lose: { rep: -5, rel: { k: -4 } } },
    { id: 'own', fx: { rel: { k: 15 }, hap: 2 } } ] },
  { id: 'kid_play', cat: 'parenting', age: [24, 66], w: 1.8, if: (s) => !!s.job, cast: { k: 'kid' }, choices: [
    { id: 'go', fx: { rel: { k: 15 }, hap: 6, perf: -9 } },
    { id: 'miss', fx: { rel: { k: -14 }, hap: -5, perf: 8 } },
    { id: 'late', fx: { rel: { k: 2 }, hap: -1, perf: -2 } } ] },
  { id: 'teen_door', cat: 'parenting', age: [31, 75], w: 2.2, cd: 6, cast: { k: 'teen' }, choices: [
    { id: 'knock', p: (s, c) => 0.35 + (s.chars[c.k!]!.rel - 45) / 90, fx: { rel: { k: 15 }, hap: 5 }, lose: { rel: { k: -3 }, hap: -3 } },
    { id: 'rules', fx: { rel: { k: -12 }, con: 1 } },
    { id: 'food', fx: { rel: { k: 9 }, hap: 2 } } ] },
  { id: 'teen_police', cat: 'parenting', age: [32, 75], w: 1.5, cast: { k: 'teen' }, choices: [
    { id: 'calm', fx: { rel: { k: 13 }, hap: -3 } },
    { id: 'punish', fx: { rel: { k: -13 }, hap: -4 } },
    { id: 'own_past', if: (s) => s.crime.crimes > 0, fx: { rel: { k: 20 }, hap: 2, major: true } },
    { id: 'night', fx: { rel: { k: -8 }, hap: -5, int: 1 } } ] },
  { id: 'kid_talent', cat: 'parenting', age: [25, 65], w: 1.3, cast: { k: 'kid' }, choices: [
    { id: 'push', fx: { rel: { k: -8 }, cash: -900, rep: 2 } },
    { id: 'let', fx: { rel: { k: 10 }, hap: 4 } },
    { id: 'invest', fx: { rel: { k: 7 }, cash: -2400, hap: 2, next: ['kid_success', 12, 16] } } ] },
  { id: 'kid_success', cat: 'parenting', age: [30, 90], w: 0, cast: { k: 'child' }, choices: [
    { id: 'front', fx: { hap: 16, rel: { k: 14 }, major: true } },
    { id: 'wings', fx: { hap: 12, rel: { k: 10 } } } ] },
  { id: 'leaves_home', cat: 'parenting', age: [37, 80], w: 3, cd: 4, cast: { k: 'grownchild' }, choices: [
    { id: 'help', fx: { rel: { k: 11 }, hap: -4, cash: -500 } },
    { id: 'cry', fx: { rel: { k: 6 }, hap: -6 } },
    { id: 'gym', fx: { rel: { k: -4 }, hap: 4 } } ] },
  { id: 'child_money', cat: 'parenting', age: [42, 90], w: 1.5, cd: 12, cast: { k: 'grownchild' }, vars: (s) => ({ amt: nice(range(s, 3000, 14000)) }), choices: [
    { id: 'give', fx: { amt: -1, rel: { k: 13 }, hap: 2 } },
    { id: 'lend', fx: { amt: -1, rel: { k: 2 }, next: ['child_repays', 3, 6] } },
    { id: 'no', fx: { rel: { k: -14 }, hap: -3 } } ] },
  { id: 'child_repays', cat: 'family', age: [45, 100], w: 0, cast: { k: 'child' }, choices: [
    { id: 'accept', fx: { amt: 1, rel: { k: 8 }, hap: 6 } },
    { id: 'tear', fx: { rel: { k: 18 }, hap: 10 } } ] },
  { id: 'child_distant', cat: 'family', age: [45, 95], w: 2, cd: 14, if: (s) => childrenOf(s).some((c) => c.alive && c.age > 20 && c.rel < 42), cast: { k: 'grownchild' }, choices: [
    { id: 'drive', p: ['hap', 0.55], fx: { rel: { k: 32 }, hap: 12, flag: 'reconciled', major: true }, lose: { rel: { k: 3 }, hap: -9 } },
    { id: 'letter', fx: { rel: { k: 14 }, hap: 2 } },
    { id: 'wait', fx: { rel: { k: -6 }, hap: -6 } } ] },

  /* family */
  { id: 'dad_secret', cat: 'family', age: [20, 55], w: 1.3, cast: { o: 'parent' }, choices: [
    { id: 'meet', fx: { hap: 5, int: 3, rel: { o: 4 }, flag: 'half_sibling', major: true, do: (s) => { queue(s, 'half_sib', 0); } } },
    { id: 'angry', fx: { rel: { o: -24 }, hap: -7 } },
    { id: 'hear', fx: { rel: { o: 12 }, int: 2 } } ] },
  { id: 'half_sib', cat: 'family', age: [20, 60], w: 0, cast: { b: 'new:sibling' }, choices: [
    { id: 'talk', fx: { rel: { b: 20 }, hap: 9 } },
    { id: 'polite', fx: { rel: { b: 4 }, hap: 1 } } ] },
  { id: 'sibling_loan', cat: 'family', age: [22, 70], w: 1.3, cd: 20, cast: { b: 'sibling' }, vars: (s) => ({ amt: nice(range(s, 1500, 9000)) }), choices: [
    { id: 'give', fx: { amt: -1, rel: { b: 16 }, hap: 2 } },
    { id: 'terms', fx: { amt: -1, rel: { b: 3 }, int: 1, next: ['sibling_pays', 2, 4] } },
    { id: 'no', fx: { rel: { b: -18 }, hap: -3 } } ] },
  { id: 'sibling_pays', cat: 'family', age: [24, 80], w: 0, cast: { b: 'sibling' }, choices: [
    { id: 'take', fx: { amt: 1.1, rel: { b: 5 } } },
    { id: 'dinner', fx: { amt: 0.5, rel: { b: 16 }, hap: 7 } } ] },
  { id: 'parent_care', cat: 'family', age: [36, 72], w: 2.3, cast: { o: 'parent' }, if: (s) => Object.values(s.chars).some((c) => c.alive && ['mother', 'father'].includes(c.kind) && c.age >= 70), choices: [
    { id: 'home', fx: { rel: { o: 24 }, hap: -4, hp: -3, rep: 3, major: true } },
    { id: 'facility', fx: { rel: { o: -7 }, cash: -4000, hap: -3 } },
    { id: 'visit', fx: { rel: { o: 11 }, hap: 1, hp: -1 } } ] },
  { id: 'christmas', cat: 'family', age: [19, 90], w: 1.1, cd: 15, cast: { o: 'sibling' }, choices: [
    { id: 'peace', p: ['con', 0.55], fx: { rel: { o: 12 }, hap: 6, rep: 1 }, lose: { rel: { o: -6 }, hap: -4 } },
    { id: 'wine', fx: { addict: 4, hap: 1 } },
    { id: 'walkout', fx: { rel: { o: -14 }, con: 3, hap: -3 } } ] },
  { id: 'recipe', cat: 'family', age: [25, 75], w: 1, cast: { o: 'parent' }, choices: [
    { id: 'cook', fx: { rel: { o: 12 }, hap: 7, flag: 'keepsake' } },
    { id: 'film', fx: { rel: { o: 9 }, hap: 5, flag: 'keepsake' } },
    { id: 'busy', fx: { rel: { o: -5 }, hap: -2 } } ] },

  /* friends */
  { id: 'friend_couch', cat: 'friends', age: [19, 60], w: 1.3, cd: 18, cast: { f: 'friend' }, choices: [
    { id: 'key', fx: { rel: { f: 18 }, hap: 1, next: ['friend_pays_back', 4, 12] } },
    { id: 'week', fx: { rel: { f: 6 } } },
    { id: 'no', fx: { rel: { f: -20 }, hap: -3 } } ] },
  { id: 'friend_pays_back', cat: 'friends', age: [23, 80], w: 0, cast: { f: 'friend' }, vars: (s) => ({ amt: nice(range(s, 4000, 20000)) }), choices: [
    { id: 'accept', fx: { amt: 1, rel: { f: 12 }, hap: 9 } },
    { id: 'refuse', fx: { rel: { f: 20 }, hap: 8, con: 3 } } ] },
  { id: 'old_friend_back', cat: 'friends', age: [28, 90], w: 2.6, cd: 30, cast: { f: 'oldfriend' }, choices: [
    { id: 'meet', fx: { rel: { f: 30 }, hap: 11, major: true, kind: { f: 'friend' }, do: (s, c) => { delete s.chars[c.f!]!.away; } } },
    { id: 'heart', fx: { rel: { f: 5 }, hap: 2 } },
    { id: 'ignore', fx: { rel: { f: -12 }, hap: -4 } } ] },
  { id: 'friend_business', cat: 'business', age: [24, 52], w: 1.8, cast: { f: 'bestfriend' }, if: (s) => s.cash > 12000, choices: [
    { id: 'in', fx: { cash: -12000, rel: { f: 14 }, hap: 7, kind: { f: 'bizpartner' }, major: true, flag: 'partner_biz', do: (s, c) => { s.businesses.push({ uid: `b${s.nextUid++}`, type: 'studio', name: s.chars[c.f!]!.last, value: 48000, quality: 54, age: 0, lastProfit: 0, partner: c.f! }); }, next: ['partner_betrayal', 5, 11] } },
    { id: 'silent', fx: { cash: -5000, rel: { f: 8 }, next: ['silent_return', 4, 8] } },
    { id: 'no', fx: { rel: { f: -7 }, int: 2 } } ] },
  { id: 'silent_return', cat: 'money', age: [28, 70], w: 0, cast: { f: 'friend' }, vars: (s) => ({ amt: nice(range(s, 500, 42000)) }), choices: [
    { id: 'cash', fx: { amt: 1, rel: { f: 4 }, hap: 6 } },
    { id: 'keep', p: 0.5, fx: { amt: 2.4, rel: { f: 8 }, hap: 9 }, lose: { hap: -6, rel: { f: -4 } } } ] },
  { id: 'partner_betrayal', cat: 'business', age: [29, 68], w: 0, cast: { f: 'bizpartner' }, if: (s) => s.businesses.some((b) => b.partner), choices: [
    { id: 'sue', p: ['int', 0.5], fx: { cash: 38000, rel: { f: -50 }, kind: { f: 'rival' }, hap: -5, major: true, do: (s) => { s.businesses = s.businesses.filter((b) => !b.partner); } }, lose: { cash: -14000, rel: { f: -50 }, kind: { f: 'rival' }, hap: -14, major: true, do: (s) => { s.businesses = s.businesses.filter((b) => !b.partner); } } },
    { id: 'talk', p: (s, c) => 0.3 + (s.chars[c.f!]!.rel - 40) / 100, fx: { rel: { f: 12 }, hap: 3, con: 4, major: true }, lose: { rel: { f: -30 }, kind: { f: 'acquaintance' }, hap: -11, do: (s) => { s.businesses = s.businesses.filter((b) => !b.partner); } } },
    { id: 'buyout', fx: { cash: -25000, rel: { f: -14 }, kind: { f: 'acquaintance' }, con: 4, do: (s) => { s.businesses.forEach((b) => { delete b.partner; }); } } } ] },
  { id: 'friend_wedding_speech', cat: 'friends', age: [23, 50], w: 1.2, cd: 20, cast: { f: 'friend' }, choices: [
    { id: 'heart', p: ['con', 0.6], fx: { rel: { f: 15 }, con: 6, hap: 6 }, lose: { con: -3, rel: { f: 6 } } },
    { id: 'joke', p: 0.5, fx: { rel: { f: 10 }, rep: 3, hap: 6 }, lose: { rel: { f: -15 }, rep: -4 } },
    { id: 'pass', fx: { rel: { f: -8 } } } ] },
  { id: 'lost_friend_fix', cat: 'friends', age: [24, 90], w: 1.6, cd: 16, cast: { f: 'lostfriend' }, choices: [
    { id: 'first', p: 0.65, fx: { rel: { f: 34 }, hap: 9, flag: 'reconciled', kind: { f: 'friend' }, major: true }, lose: { rel: { f: 3 }, hap: -3 } },
    { id: 'pride', fx: { hap: -4 } },
    { id: 'gift', fx: { cash: -60, rel: { f: 16 }, hap: 3 } } ] },
  { id: 'friend_ill', cat: 'friends', age: [35, 88], w: 1.2, cd: 18, cast: { f: 'friend' }, choices: [
    { id: 'every', fx: { rel: { f: 24 }, hap: -3, rep: 2, int: 2 } },
    { id: 'list', fx: { rel: { f: 20 }, hap: 5, cash: -600 } },
    { id: 'avoid', fx: { rel: { f: -18 }, hap: -8 } } ] },
];
