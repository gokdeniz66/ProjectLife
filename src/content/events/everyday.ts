import type { EventDef } from '../../engine/types';

/** Small moments that may come back every few years, so that no year of a long life feels empty. */
export const everyday: EventDef[] = [
  { id: 'd_peekaboo', cat: 'family', age: [0, 1], w: 2, cast: { p: 'parent' }, choices: [
    { id: 'laugh', fx: { hap: 6, rel: { p: 5 } } }, { id: 'serious', fx: { int: 3 } }, { id: 'cry', fx: { hap: -1, rel: { p: 2 } } } ] },
  { id: 'd_sunbeam', cat: 'hobby', age: [0, 2], w: 2, choices: [
    { id: 'catch', fx: { int: 2, hap: 3 } }, { id: 'sleep', fx: { hp: 3, hap: 2 } } ] },
  { id: 'd_spoon', cat: 'family', age: [1, 3], w: 2, cast: { p: 'parent' }, choices: [
    { id: 'throw', fx: { con: 3, hap: 3, rel: { p: -2 } } }, { id: 'self', fx: { con: 4, int: 1 } }, { id: 'share', fx: { rel: { p: 6 }, hap: 2 } } ] },
  { id: 'd_puddle', cat: 'fortune', age: [2, 5], w: 1.6, choices: [
    { id: 'jump', fx: { hap: 6, hp: 1 } }, { id: 'look', fx: { int: 3, hap: 2 } }, { id: 'around', fx: { rep: 1, con: -1 } } ] },
  { id: 'd_bathtime', cat: 'family', age: [0, 4], w: 1.6, cast: { p: 'parent' }, choices: [
    { id: 'splash', fx: { hap: 5, rel: { p: 2 } } }, { id: 'boat', fx: { int: 2, hap: 3 } } ] },

  { id: 'd_rain_bus', cat: 'fortune', age: [18, 80], w: 0.7, cd: 11, cast: { n: 'new:acquaintance' }, choices: [
    { id: 'umbrella', fx: { rep: 2, hap: 4, rel: { n: 8 } } }, { id: 'talk', p: ['con', 0.55], fx: { hap: 5, con: 2, kind: { n: 'friend' }, rel: { n: 14 } }, lose: { con: -1 } }, { id: 'music', fx: { hap: 2 } } ] },
  { id: 'd_sunday', cat: 'family', age: [24, 90], w: 0.7, cd: 9, cast: { o: 'closest' }, choices: [
    { id: 'cook', fx: { rel: { o: 9 }, hap: 5 } }, { id: 'walk', fx: { hp: 2, rel: { o: 6 }, hap: 3 } }, { id: 'sofa', fx: { hap: 4 } } ] },
  { id: 'd_old_song', cat: 'hobby', age: [28, 95], w: 0.7, cd: 14, choices: [
    { id: 'dance', fx: { hap: 7, con: 2, hp: 1 } }, { id: 'call', fx: { hap: 5, do: (s) => { const l = Object.values(s.chars).filter((c) => c.alive && c.kind === 'friend').sort((a, b) => b.metAge - a.metAge).at(-1); if (l) { l.rel = Math.min(100, l.rel + 9); l.lastContact = s.age; } } } }, { id: 'off', fx: { hap: -2 } } ] },
  { id: 'd_broken_fridge', cat: 'money', age: [22, 90], w: 0.7, cd: 10, choices: [
    { id: 'new', fx: { cash: -700, hap: 1 } }, { id: 'fix', p: ['int', 0.5], fx: { int: 2, con: 3, cash: -40 }, lose: { cash: -780, hap: -3 } }, { id: 'neighbours', fx: { rep: 2, hap: 3 } } ] },
  { id: 'd_night_walk', cat: 'health', age: [20, 88], w: 0.6, cd: 12, choices: [
    { id: 'far', fx: { hp: 3, hap: 4 } }, { id: 'think', fx: { int: 2, con: 1 } }, { id: 'bed', fx: { hp: 1, hap: -1 } } ] },
  { id: 'd_lost_wallet', cat: 'money', age: [18, 85], w: 0.7, cd: 16, choices: [
    { id: 'return', fx: { rep: 4, hap: 4, cash: 50 } }, { id: 'keep', fx: { cash: 340, hap: -3, rep: -1 } }, { id: 'police', fx: { rep: 2 } } ] },
  { id: 'd_mirror', cat: 'ageing', age: [30, 75], w: 0.6, cd: 13, vars: (s) => ({ ageNow: s.age }), choices: [
    { id: 'accept', fx: { con: 4, hap: 4 } }, { id: 'dye', fx: { app: 4, cash: -120 } }, { id: 'sport', fx: { hp: 4, app: 1, hap: -1 } } ] },
  { id: 'd_neighbour_noise', cat: 'housing', age: [20, 88], w: 0.6, cd: 12, cast: { n: 'new:acquaintance' }, choices: [
    { id: 'ring', p: ['con', 0.5], fx: { hap: 5, rel: { n: 12 } }, lose: { hap: -4, rel: { n: -20 } } }, { id: 'join', fx: { hap: 6, hp: -1, rel: { n: 14 } } }, { id: 'earplugs', fx: { hap: -2 } } ] },
  { id: 'd_dentist', cat: 'health', age: [20, 85], w: 0.6, cd: 12, choices: [
    { id: 'go', fx: { hp: 3, cash: -160, hap: -1 } }, { id: 'delay', p: 0.5, fx: { hap: 1 }, lose: { hp: -4, cash: -900, hap: -4 } } ] },
  { id: 'd_photo_box', cat: 'ageing', age: [35, 100], w: 0.7, cd: 15, choices: [
    { id: 'sort', fx: { hap: 5, int: 1 } }, { id: 'send', fx: { hap: 4, do: (s) => { for (const c of Object.values(s.chars)) if (c.alive && ['sibling', 'child', 'mother', 'father'].includes(c.kind)) c.rel = Math.min(100, c.rel + 5); } } }, { id: 'close', fx: { hap: -2 } } ] },
  { id: 'd_stray_evening', cat: 'friends', age: [22, 80], w: 0.7, cd: 9, cast: { f: 'friend' }, choices: [
    { id: 'late', fx: { hap: 7, hp: -2, rel: { f: 10 } } }, { id: 'one', fx: { hap: 3, rel: { f: 5 } } }, { id: 'cancel', fx: { rel: { f: -7 }, hp: 1 } } ] },

  { id: 'd_bakery', cat: 'fortune', age: [60, 110], w: 1, cd: 7, choices: [
    { id: 'chat', fx: { hap: 5, rep: 1 } }, { id: 'pay', fx: { cash: -12, rep: 3, hap: 3 } }, { id: 'quick', fx: { hp: 1 } } ] },
  { id: 'd_garden', cat: 'hobby', age: [58, 110], w: 1, cd: 8, choices: [
    { id: 'plant', fx: { hap: 6, hp: 1 } }, { id: 'give', fx: { rep: 3, hap: 4 } }, { id: 'weeds', fx: { hap: 3, int: 1 } } ] },
  { id: 'd_radio', cat: 'ageing', age: [66, 110], w: 1, cd: 8, choices: [
    { id: 'write', fx: { int: 2, hap: 4, rep: 1 } }, { id: 'shout', fx: { hap: 3, con: 2 } }, { id: 'off', fx: { hap: 1 } } ] },
  { id: 'd_stairs', cat: 'health', age: [68, 110], w: 1, cd: 7, choices: [
    { id: 'slow', fx: { hp: 2, con: 1 } }, { id: 'race', p: ['hp', 0.55], fx: { con: 5, hap: 5, hp: 1 }, lose: { hp: -7, hap: -2 } }, { id: 'lift', fx: { hap: 1 } } ] },
  { id: 'd_bench_company', cat: 'friends', age: [64, 110], w: 1, cd: 9, cast: { n: 'new:friend:old' }, choices: [
    { id: 'sit', fx: { hap: 6, rel: { n: 12 } } }, { id: 'chess', fx: { int: 3, hap: 4, rel: { n: 9 } } }, { id: 'nod', fx: { rel: { n: -8 } } } ] },
  { id: 'd_phone_child', cat: 'family', age: [60, 110], w: 1.1, cd: 6, cast: { k: 'grownchild' }, choices: [
    { id: 'listen', fx: { rel: { k: 9 }, hap: 6 } }, { id: 'advice', p: ['int', 0.4], fx: { rel: { k: 7 }, con: 3 }, lose: { rel: { k: -5 }, hap: -2 } }, { id: 'fine', fx: { rel: { k: 2 } } } ] },
  { id: 'd_morning', cat: 'ageing', age: [70, 110], w: 1, cd: 6, choices: [
    { id: 'window', fx: { hap: 6 } }, { id: 'list', fx: { con: 3, int: 1 } }, { id: 'turn', fx: { hp: 2 } } ] },
  { id: 'd_forgotten_word', cat: 'ageing', age: [66, 110], w: 1, cd: 8, choices: [
    { id: 'puzzle', fx: { int: 3 } }, { id: 'laugh', fx: { hap: 5 } }, { id: 'hide', fx: { con: -3, hap: -2 } } ] },
  { id: 'd_young_visitor', cat: 'friends', age: [66, 110], w: 1, cd: 10, choices: [
    { id: 'tell', fx: { hap: 7, rep: 3 } }, { id: 'ask', fx: { int: 3, hap: 4 } }, { id: 'door', fx: { hap: -3 } } ] },

  { id: 'd_pr_letter', cat: 'prison', age: [16, 110], w: 1, cd: 3, where: 'prison', choices: [
    { id: 'answer', fx: { hap: 5, int: 1, behave: 2 } }, { id: 'keep', fx: { hap: 3 } }, { id: 'tear', fx: { hap: -4, respect: 2 } } ] },
  { id: 'd_pr_soup', cat: 'prison', age: [16, 110], w: 1, cd: 3, where: 'prison', cast: { i: 'inmate' }, choices: [
    { id: 'share', fx: { rel: { i: 10 }, respect: 2 } }, { id: 'trade', fx: { respect: 5, behave: -2 } }, { id: 'eat', fx: { hp: 2 } } ] },
  { id: 'd_pr_chess', cat: 'prison', age: [16, 110], w: 1, cd: 6, where: 'prison', cast: { i: 'inmate' }, choices: [
    { id: 'play', fx: { int: 4, rel: { i: 12 }, hap: 3 } }, { id: 'cheat', p: ['int', 0.45], fx: { respect: 5, con: 2 }, lose: { rel: { i: -14 }, respect: -6 } }, { id: 'watch', fx: { int: 2 } } ] },
  { id: 'd_pr_birthday', cat: 'prison', age: [16, 110], w: 1, cd: 7, where: 'prison', choices: [
    { id: 'tell', fx: { hap: 8, respect: 1 } }, { id: 'silent', fx: { hap: -5, con: 2 } }, { id: 'call', fx: { hap: 2, int: 1 } } ] },
  { id: 'd_pr_newbie', cat: 'prison', age: [22, 110], w: 1, cd: 6, where: 'prison', cast: { n: 'new:inmate' }, choices: [
    { id: 'help', fx: { rel: { n: 20 }, behave: 5, hap: 4 } }, { id: 'price', fx: { respect: 7, cash: 120, rel: { n: -6 } } }, { id: 'ignore', fx: { hap: -2 } } ] },
  { id: 'd_pr_laundry', cat: 'prison', age: [16, 110], w: 1, cd: 5, where: 'prison', choices: [
    { id: 'return', fx: { behave: 8, respect: 3 } }, { id: 'sell', p: 0.55, fx: { cash: 80, respect: 5 }, lose: { behave: -14, hap: -4 } }, { id: 'wear', fx: { hap: 4, behave: -3 } } ] },
  { id: 'd_pr_storm', cat: 'prison', age: [16, 110], w: 1, cd: 6, where: 'prison', choices: [
    { id: 'sing', fx: { hap: 7, respect: 4 } }, { id: 'count', fx: { con: 3 } }, { id: 'shout', fx: { respect: 5, behave: -8 } } ] },
  { id: 'd_pr_teacher', cat: 'prison', age: [20, 110], w: 1, cd: 7, where: 'prison', cast: { i: 'inmate' }, choices: [
    { id: 'teach', fx: { rel: { i: 18 }, hap: 7, behave: 7 } }, { id: 'write', fx: { rel: { i: 7 }, int: 1 } }, { id: 'no', fx: { hap: -2, respect: 1 } } ] },
  { id: 'd_pr_chapel', cat: 'prison', age: [16, 110], w: 1, cd: 4, where: 'prison', choices: [
    { id: 'sit', fx: { hap: 5, behave: 4 } }, { id: 'sing', fx: { con: 4, hap: 3, respect: -2 } }, { id: 'sleep', fx: { hp: 2 } } ] },
];
