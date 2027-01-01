import { nice, range } from '../../engine/rng';
import { partnerOf } from '../../engine/people';
import { die } from '../../engine/core';
import type { EventDef } from '../../engine/types';

/** Health, travel, chance, achievements and ageing. */
export const life: EventDef[] = [
  { id: 'gap_hostel', cat: 'travel', age: [18, 30], w: 2, cast: { n: 'new:friend' }, choices: [
    { id: 'north', fx: { hap: 10, con: 5, rel: { n: 18 }, cash: -300 } },
    { id: 'alone', fx: { con: 7, int: 2, hap: 4 } },
    { id: 'home', fx: { hap: -2, hp: 1 } } ] },
  { id: 'marathon', cat: 'achievement', age: [20, 68], w: 1.1, if: (s) => s.stats.health > 50, choices: [
    { id: 'run', p: ['hp', 0.55], fx: { hp: 8, con: 9, hap: 9 }, lose: { hp: -5, con: 2, hap: -2 } },
    { id: 'half', fx: { hp: 4, con: 3, hap: 3 } },
    { id: 'cheer', fx: { hap: 3, rep: 1 } } ] },
  { id: 'lump', cat: 'health', age: [28, 85], w: 1.3, cd: 18, choices: [
    { id: 'today', fx: { hp: 5, hap: 3 } },
    { id: 'search', fx: { hap: -7, int: 1 } },
    { id: 'wait', p: 0.72, fx: { hap: -2 }, lose: { hp: -13, hap: -6 } } ] },
  { id: 'drinking', cat: 'health', age: [22, 75], w: (s) => 1 + s.addiction / 12, cd: 7, if: (s) => s.addiction > 14, choices: [
    { id: 'stop', p: (s) => 0.35 + (s.stats.confidence - 40) / 120, fx: { addict: -30, hp: 6, hap: 4, con: 7, flag: 'sober', major: true }, lose: { addict: -6, hap: -7, con: -4 } },
    { id: 'group', fx: { addict: -20, hap: 2, con: 3 } },
    { id: 'fine', fx: { addict: 12, hp: -5 } } ] },
  { id: 'night_bridge', cat: 'fortune', age: [20, 80], w: 1, cast: { n: 'new:acquaintance' }, choices: [
    { id: 'talk', fx: { hap: 6, con: 4, rep: 2, rel: { n: 30 }, major: true, next: ['bridge_thanks', 5, 12] } },
    { id: 'call', fx: { hap: 2, rel: { n: 12 } } },
    { id: 'walk', fx: { hap: -12, con: -4 } } ] },
  { id: 'bridge_thanks', cat: 'fortune', age: [25, 95], w: 0, cast: { n: 'acquaintance?' }, choices: [
    { id: 'sit', fx: { hap: 14, rel: { n: 24 }, kind: { n: 'friend' }, major: true } },
    { id: 'nod', fx: { hap: 9 } } ] },
  { id: 'car_crash', cat: 'health', age: [18, 85], w: 0.8, choices: [
    { id: 'swerve', p: 0.7, fx: { hp: -6, con: 2, flag: 'survived' }, lose: { hp: -28, hap: -9, flag: ['survived', 'scar'], major: true } },
    { id: 'brake', p: 0.62, fx: { hp: -3, hap: -2 }, lose: { hp: -22, hap: -7, flag: 'survived' } },
    { id: 'help', fx: { hp: -9, rep: 7, hap: 5 } } ] },
  { id: 'house_fire', cat: 'fortune', age: [20, 80], w: 0.7, choices: [
    { id: 'in', p: ['hp', 0.55], fx: { rep: 14, con: 9, hp: -7, hap: 6, cine: 'survival', flag: 'survived', major: true }, lose: { hp: -34, rep: 14, flag: ['survived', 'scar'], major: true } },
    { id: 'neighbours', fx: { rep: 6, con: 3 } },
    { id: 'wait', fx: { hap: -4 } } ] },
  { id: 'adopt_dog', cat: 'fortune', age: [20, 80], w: 1.1, if: (s) => !s.flags.dog, choices: [
    { id: 'old', fx: { hap: 11, hp: 2, flag: 'dog', rep: 1, next: ['dog_dies', 4, 7] } },
    { id: 'puppy', fx: { hap: 9, hp: 3, cash: -400, flag: 'dog', next: ['dog_dies', 11, 14] } },
    { id: 'no', fx: { hap: -2 } } ] },
  { id: 'dog_dies', cat: 'family', age: [24, 98], w: 0, choices: [
    { id: 'floor', fx: { hap: -8, unflag: 'dog', con: 1 } },
    { id: 'again', fx: { hap: -3, next: ['dog_dies', 9, 13] } } ] },
  { id: 'northern_lights', cat: 'travel', age: [22, 88], w: 1, if: (s) => s.cash > 2500, choices: [
    { id: 'go', p: 0.6, fx: { cash: -1900, hap: 14, int: 1 }, lose: { cash: -1900, hap: 5 } },
    { id: 'someone', if: (s) => !!partnerOf(s), fx: { cash: -3400, hap: 12, do: (s) => { const p = partnerOf(s); if (p) p.rel = Math.min(100, p.rel + 14); } } },
    { id: 'later', fx: { hap: -3, flag: 'later' } } ] },
  { id: 'learn_late', cat: 'hobby', age: [27, 80], w: 1.2, cd: 20, choices: [
    { id: 'instrument', fx: { hap: 7, int: 3, flag: 'loves_music' } },
    { id: 'language', p: ['int', 0.6], fx: { int: 7, con: 4 }, lose: { int: 2, hap: 1 } },
    { id: 'dance', fx: { hap: 7, hp: 3, con: 4 } } ] },
  { id: 'write_book', cat: 'achievement', age: [26, 90], w: 1, if: (s) => s.stats.intelligence > 55 || !!s.flags.imagination, choices: [
    { id: 'send', p: ['int', 0.3], fx: { fame: 14, rep: 9, cash: 18000, hap: 14, con: 9, major: true }, lose: { hap: -4, con: 2 } },
    { id: 'family', fx: { hap: 8 } },
    { id: 'drawer', fx: { hap: -2, int: 2 } } ] },
  { id: 'class_reunion', cat: 'friends', age: [30, 70], w: 1.5, cd: 18, cast: { r: 'rival?' }, choices: [
    { id: 'go', p: ['con', 0.6], fx: { hap: 7, con: 5, rel: { r: 20 } }, lose: { hap: -5, con: -3, rel: { r: -6 } } },
    { id: 'lie', p: 0.5, fx: { hap: 4, con: 2 }, lose: { rep: -5, hap: -6 } },
    { id: 'skip', fx: { hap: -1 } } ] },
  { id: 'bully_apology', cat: 'bullying', age: [25, 75], w: 2.2, cast: { r: 'schoolrival' }, choices: [
    { id: 'forgive', fx: { hap: 12, con: 6, rel: { r: 45 }, kind: { r: 'acquaintance' }, flag: 'reconciled', major: true } },
    { id: 'tell', fx: { con: 9, hap: 4, rel: { r: 8 } } },
    { id: 'silence', fx: { hap: -3, con: 2 } } ] },
  { id: 'watch_stops', cat: 'family', age: [25, 90], w: 2.4, if: (s) => !!s.flags.watch, choices: [
    { id: 'repair', fx: { cash: -180, hap: 9 } },
    { id: 'pass', fx: { hap: 11, rep: 2, unflag: 'watch', flag: 'watch_passed', major: true } },
    { id: 'drawer', fx: { hap: -2 } } ] },
  { id: 'sold_watch_back', cat: 'fortune', age: [28, 80], w: 3, if: (s) => !!s.flags.sold_watch, choices: [
    { id: 'buy', fx: { cash: -850, hap: 13, unflag: 'sold_watch', flag: 'watch', major: true } },
    { id: 'look', fx: { hap: -6, int: 2, unflag: 'sold_watch' } } ] },
  { id: 'jury', cat: 'legal', age: [25, 75], w: 0.9, choices: [
    { id: 'doubt', p: ['con', 0.5], fx: { rep: 7, con: 7, hap: 7 }, lose: { hap: -6, con: 2 } },
    { id: 'group', fx: { hap: -8, con: -3 } },
    { id: 'reread', fx: { int: 5, hap: 2 } } ] },
  { id: 'dna_test', cat: 'family', age: [24, 80], w: 0.8, choices: [
    { id: 'open', p: 0.6, fx: { hap: 6, int: 2 }, lose: { hap: -7, con: -2, flag: 'not_father' } },
    { id: 'burn', fx: { hap: 2 } } ] },
  { id: 'bird', cat: 'fortune', age: [18, 99], w: 0.9, cd: 30, choices: [
    { id: 'box', fx: { hap: 6 } },
    { id: 'vet', fx: { cash: -60, hap: 5, rep: 1 } },
    { id: 'leave', fx: { hap: -2 } } ] },
  { id: 'power_cut', cat: 'party', age: [19, 90], w: 0.9, cd: 25, cast: { f: 'friend?' }, choices: [
    { id: 'street', fx: { hap: 8, rel: { f: 9 }, rep: 2 } },
    { id: 'stars', fx: { hap: 6, int: 2 } },
    { id: 'sleep', fx: { hp: 2 } } ] },
  { id: 'midlife', cat: 'ageing', age: [42, 54], w: 2.6, choices: [
    { id: 'motor', p: 0.7, fx: { cash: -9000, hap: 9, con: 5 }, lose: { cash: -9000, hp: -14, hap: 2, flag: 'scar' } },
    { id: 'mountain', fx: { hp: 3, hap: 7, int: 3 } },
    { id: 'quit', fx: { hap: 5, con: 6, flag: 'new_course', major: true } },
    { id: 'tie', fx: { hap: -5 } } ] },
  { id: 'letter_self', cat: 'achievement', age: [29, 60], w: 1, choices: [
    { id: 'kind', fx: { hap: 8, con: 6 } },
    { id: 'hard', fx: { int: 3, hap: -3 } },
    { id: 'send', fx: { hap: 4, next: ['letter_arrives', 10, 20] } } ] },
  { id: 'letter_arrives', cat: 'achievement', age: [39, 85], w: 0, choices: [
    { id: 'read', fx: { hap: 11 } },
    { id: 'answer', fx: { hap: 7, con: 5 } } ] },
  { id: 'dream_place', cat: 'travel', age: [24, 78], w: 1.1, cd: 18, if: (s) => s.cash > 4000, choices: [
    { id: 'map', p: 0.65, fx: { cash: -2100, hap: 12, con: 5 }, lose: { cash: -2600, hp: -6, hap: 4 } },
    { id: 'guide', fx: { cash: -2900, hap: 8, int: 2 } },
    { id: 'photo', fx: { hap: -2 } } ] },
  { id: 'pickpocketed', cat: 'police', age: [18, 85], w: 0.9, cd: 30, choices: [
    { id: 'chase', p: ['hp', 0.45], fx: { con: 8, rep: 4 }, lose: { hp: -7, cash: -220 } },
    { id: 'report', fx: { cash: -220, int: 1 } },
    { id: 'talk', p: ['con', 0.35], fx: { hap: 8, rep: 4 }, lose: { cash: -220, hap: -2 } } ] },
  { id: 'insomnia', cat: 'health', age: [25, 90], w: 1, cd: 16, choices: [
    { id: 'walk', fx: { hp: 3, hap: 3 } },
    { id: 'pills', fx: { hp: -3, addict: 9 } },
    { id: 'write', fx: { int: 3, hap: 4 } } ] },
  { id: 'volunteer_flood', cat: 'achievement', age: [18, 75], w: 0.8, cast: { n: 'new:friend' }, choices: [
    { id: 'dike', fx: { rep: 9, hp: -4, hap: 8, rel: { n: 20 } } },
    { id: 'house', fx: { rep: 7, hap: 7, rel: { n: 10 } } },
    { id: 'own', fx: { rep: -3, hap: -4 } } ] },
  { id: 'scar_question', cat: 'fortune', age: [20, 90], w: 1.4, if: (s) => !!s.flags.scar, choices: [
    { id: 'truth', fx: { con: 6, hap: 3 } },
    { id: 'shark', fx: { hap: 5 } },
    { id: 'cover', fx: { con: -4 } } ] },
  { id: 'later_list', cat: 'ageing', age: [50, 88], w: 2, if: (s) => !!s.flags.later || !!s.flags.missed_love, choices: [
    { id: 'today', fx: { hap: 13, hp: 2, cash: -1500, unflag: ['later', 'missed_love'] } },
    { id: 'burn', fx: { hap: -4, int: 2 } } ] },

  /* ageing */
  { id: 'glasses', cat: 'ageing', age: [44, 62], w: 2, choices: [
    { id: 'wear', fx: { app: 1, int: 1, hap: 1 } },
    { id: 'squint', fx: { con: -2, hp: -1 } },
    { id: 'bright', fx: { app: 4, con: 4, cash: -300 } } ] },
  { id: 'pension_empty', cat: 'ageing', age: [64, 82], w: 2.4, if: (s) => s.retired, choices: [
    { id: 'workshop', fx: { hap: 9, int: 2 } },
    { id: 'volunteer', fx: { rep: 7, hap: 8 } },
    { id: 'window', fx: { hap: -6, hp: -2 } } ] },
  { id: 'park_chess', cat: 'friends', age: [60, 96], w: 2.2, cast: { n: 'new:friend:old' }, choices: [
    { id: 'play', fx: { hap: 8, int: 3, rel: { n: 20 } } },
    { id: 'watch', fx: { hap: 3, rel: { n: 6 } } },
    { id: 'correct', fx: { int: 1, rel: { n: 14 }, hap: 5 } } ] },
  { id: 'stairs', cat: 'health', age: [66, 98], w: 2, cd: 9, choices: [
    { id: 'rail', fx: { hp: 3, cash: -400, con: -1 } },
    { id: 'stubborn', p: 0.55, fx: { con: 4 }, lose: { hp: -17, hap: -6 } },
    { id: 'move', fx: { hp: 4, hap: -3 } } ] },
  { id: 'funeral_suit', cat: 'ageing', age: [68, 99], w: 2, cd: 10, cast: { f: 'friend?' }, choices: [
    { id: 'toast', fx: { hap: 4, rel: { f: 12 } } },
    { id: 'count', fx: { hap: -8 } },
    { id: 'plan', fx: { int: 2, hap: 2, con: 3, flag: 'own_funeral' } } ] },
  { id: 'grandkid_visit', cat: 'family', age: [55, 99], w: 2.6, cd: 7, cast: { g: 'grandchild' }, choices: [
    { id: 'story', fx: { rel: { g: 14 }, hap: 10 } },
    { id: 'rules', fx: { rel: { g: 17 }, hap: 9 } },
    { id: 'tired', fx: { rel: { g: -4 }, hp: 1 } } ] },
  { id: 'lost_word', cat: 'health', age: [68, 99], w: 1.9, cd: 8, choices: [
    { id: 'test', fx: { int: 2, hap: -2, hp: 2 } },
    { id: 'laugh', fx: { hap: 3, int: -4 } },
    { id: 'puzzle', fx: { int: 4 } } ] },
  { id: 'dance_hall', cat: 'romance', age: [60, 95], w: 2, if: (s) => !partnerOf(s), cast: { n: 'new:acquaintance:love' }, choices: [
    { id: 'dance', fx: { hap: 13, rel: { n: 20 }, hp: 1, next: ['sys_new_love', 0, 1] } },
    { id: 'sit', fx: { hap: 4, rel: { n: 10 } } },
    { id: 'ring', fx: { hap: -2 } } ] },
  { id: 'will', cat: 'ageing', age: [64, 98], w: 2.4, if: (s) => s.age > 62, choices: [
    { id: 'family', fx: { hap: 5, flag: 'will_family', major: true, do: (s) => { Object.values(s.chars).forEach((c) => { if (c.alive && ['child', 'grandchild', 'sibling'].includes(c.kind)) c.rel = Math.min(100, c.rel + 6); }); } } },
    { id: 'charity', fx: { rep: 12, hap: 7, flag: 'will_charity', major: true, do: (s) => { Object.values(s.chars).forEach((c) => { if (c.alive && c.kind === 'child') c.rel = Math.max(0, c.rel - 9); }); } } },
    { id: 'cat', fx: { hap: 8, rep: -2, flag: 'will_cat' } },
    { id: 'later', fx: { hap: -2 } } ] },
  { id: 'young_neighbour', cat: 'friends', age: [66, 99], w: 1.9, cast: { n: 'new:friend:young' }, choices: [
    { id: 'tea', fx: { rel: { n: 22 }, hap: 9 } },
    { id: 'phone', fx: { int: 4, rel: { n: 16 }, hap: 4 } },
    { id: 'door', fx: { hap: -4, rel: { n: -12 } } } ] },
  { id: 'old_songs', cat: 'ageing', age: [65, 100], w: 1.8, cd: 12, choices: [
    { id: 'loud', fx: { hap: 9 } },
    { id: 'cry', fx: { hap: 4, int: 1 } },
    { id: 'off', fx: { hap: -3 } } ] },
  { id: 'sea_again', cat: 'travel', age: [67, 100], w: 1.9, cd: 12, choices: [
    { id: 'swim', p: ['hp', 0.55], fx: { hap: 14, con: 6 }, lose: { hp: -11, hap: 8 } },
    { id: 'feet', fx: { hap: 9 } },
    { id: 'bench', fx: { hap: 6, int: 1 } } ] },
  { id: 'medal', cat: 'achievement', age: [60, 100], w: 2.2, if: (s) => s.stats.reputation >= 68, choices: [
    { id: 'speech', fx: { rep: 6, hap: 11, con: 3, major: true } },
    { id: 'refuse', fx: { rep: 3, con: 6, hap: 3 } } ] },
  { id: 'photo_box', cat: 'ageing', age: [62, 100], w: 2, cd: 13, choices: [
    { id: 'names', fx: { hap: 8, rep: 1, int: 1 } },
    { id: 'one', fx: { hap: 6 } },
    { id: 'lid', fx: { hap: -5 } } ] },
  { id: 'scam_call', cat: 'money', age: [66, 98], w: 1.8, cd: 15, vars: (s) => ({ amt: nice(Math.max(400, Math.min(60000, s.cash * range(s, 0.12, 0.3)))) }), choices: [
    { id: 'hang', fx: { int: 2, con: 3 } },
    { id: 'pay', fx: { amt: -1, hap: -10, con: -6 } },
    { id: 'play', p: ['int', 0.5], fx: { hap: 11, rep: 4 }, lose: { amt: -0.5, hap: -5 } } ] },
  { id: 'hundred', cat: 'achievement', age: [100, 100], w: 30, choices: [
    { id: 'secret', fx: { hap: 12, fame: 4 } },
    { id: 'mayor', fx: { hap: 9, rep: 5 } },
    { id: 'nap', fx: { hp: 4, hap: 6 } } ] },
  { id: 'new_heart', cat: 'health', age: [55, 92], w: (s) => (s.stats.health < 45 ? 2.4 : 0.4), choices: [
    { id: 'operate', p: (s) => 0.55 + (s.stats.health - 30) / 130, fx: { hp: 25, hap: 6, flag: 'survived', major: true }, lose: { hp: -12, hap: -6, major: true, do: (s) => { if (s.stats.health < 9) die(s, 'complications'); } } },
    { id: 'pills', fx: { hp: 6 } },
    { id: 'no', fx: { hp: -6, hap: 5, con: 4 } } ] },
  { id: 'quiet_morning', cat: 'ageing', age: [70, 110], w: 1.6, cd: 6, choices: [
    { id: 'coffee', fx: { hap: 6 } },
    { id: 'call', fx: { hap: 5, do: (s) => { const c = Object.values(s.chars).filter((x) => x.alive && x.rel > 30).sort((a, b) => a.lastContact - b.lastContact)[0]; if (c) { c.rel = Math.min(100, c.rel + 9); c.lastContact = s.age; } } } },
    { id: 'garden', fx: { hp: 2, hap: 4 } } ] },
  { id: 'doctor_drive', cat: 'ageing', age: [74, 96], w: 1.8, choices: [
    { id: 'keys', fx: { rep: 3, hap: -5, hp: 2 } },
    { id: 'refuse', p: 0.6, fx: { con: 3 }, lose: { hp: -14, rep: -7, hap: -9 } },
    { id: 'last', fx: { hap: 7 } } ] },
  { id: 'apple_tree', cat: 'ageing', age: [58, 92], w: 1.5, choices: [
    { id: 'plant', fx: { hap: 8, hp: 1, flag: 'tree' } },
    { id: 'laugh', fx: { hap: 1 } } ] },
  { id: 'tree_bears', cat: 'ageing', age: [66, 110], w: 3, if: (s) => !!s.flags.tree && s.age - s.flags.tree >= 7, choices: [
    { id: 'pie', fx: { hap: 11, rep: 2 } },
    { id: 'first', fx: { hap: 9 } } ] },
];
