import { nice, range } from '../../engine/rng';
import type { EventDef, Fx } from '../../engine/types';

const gone: Fx['do'] = (s, c) => { s.chars[c.f!]!.away = 'abroad'; };
const DIPLOMA: [number, number] = [5, 8];

export const childhood: EventDef[] = [
  { id: 'first_word', cat: 'family', age: [0, 1], w: 3, cast: { m: 'mother', v: 'father' }, choices: [
    { id: 'mama', fx: { rel: { m: 9 }, hap: 2 } },
    { id: 'papa', fx: { rel: { v: 9 }, hap: 2 } },
    { id: 'no', fx: { con: 5 } },
    { id: 'silent', fx: { int: 4 } } ] },
  { id: 'night_crying', cat: 'family', age: [0, 2], cast: { o: 'parent' }, choices: [
    { id: 'louder', fx: { con: 3, rel: { o: -2 } } },
    { id: 'hand', fx: { rel: { o: 8 }, hap: 3 } },
    { id: 'self', fx: { con: 2, int: 2 } } ] },
  { id: 'first_steps', cat: 'achievement', age: [0, 1], w: 3, cast: { o: 'parent' }, choices: [
    { id: 'run', p: 0.55, fx: { con: 6, hp: 1, rel: { o: 3 } }, lose: { hp: -3, con: 2 } },
    { id: 'hold', fx: { rel: { o: 6 }, con: 1 } },
    { id: 'sit', fx: { int: 2, hap: 2 } } ] },
  { id: 'lullaby', cat: 'family', age: [0, 3], cast: { g: 'grandparent' }, choices: [
    { id: 'hum', fx: { rel: { g: 10 }, flag: 'loves_music', hap: 3 } },
    { id: 'sleep', fx: { hp: 2, rel: { g: 5 } } },
    { id: 'glasses', fx: { int: 2, rel: { g: 4 }, hap: 2 } } ] },
  { id: 'big_dog', cat: 'fortune', age: [1, 4], choices: [
    { id: 'pet', p: 0.8, fx: { con: 5, hap: 4, flag: 'loves_dogs' }, lose: { con: -3, hp: -1 } },
    { id: 'hide', fx: { con: -2, int: 1 } },
    { id: 'bark', fx: { con: 4, hap: 3 } } ] },
  { id: 'spinach', cat: 'family', age: [1, 4], cast: { o: 'parent' }, choices: [
    { id: 'eat', fx: { hp: 4, rel: { o: 4 } } },
    { id: 'throw', fx: { con: 3, rel: { o: -5 }, hap: 2 } },
    { id: 'trade', fx: { int: 3, con: 1 } } ] },
  { id: 'daycare', cat: 'friends', age: [2, 3], w: 2, cast: { n: 'new:friend' }, choices: [
    { id: 'share', fx: { rel: { n: 12 }, hap: 3 } },
    { id: 'grab', fx: { con: 4, rel: { n: -9 } } },
    { id: 'watch', fx: { int: 3 } } ] },
  { id: 'crayon', cat: 'hobby', age: [2, 5], cast: { m: 'mother' }, choices: [
    { id: 'proud', fx: { con: 4, flag: 'loves_art', rel: { m: 3 } } },
    { id: 'blame', fx: { int: 2, rel: { m: -6 } } },
    { id: 'clean', fx: { rel: { m: 8 }, hap: 1 } } ] },
  { id: 'thunder', cat: 'family', age: [2, 6], cast: { o: 'parent' }, choices: [
    { id: 'bed', fx: { rel: { o: 8 }, hap: 3 } },
    { id: 'count', fx: { int: 4, con: 2 } },
    { id: 'blanket', fx: { con: -2 } } ] },
  { id: 'hide_seek', cat: 'family', age: [2, 5], cast: { v: 'father' }, choices: [
    { id: 'stay', fx: { con: 3, rel: { v: -4 } } },
    { id: 'giggle', fx: { rel: { v: 8 }, hap: 4 } },
    { id: 'sleep', fx: { rel: { v: 3 }, hp: 1 } } ] },
  { id: 'toy_shop', cat: 'money', age: [3, 6], cast: { m: 'mother' }, choices: [
    { id: 'scream', p: 0.4, fx: { hap: 5, rel: { m: -6 } }, lose: { hap: -4, rel: { m: -8 } } },
    { id: 'wait', fx: { int: 3, rel: { m: 6 } } },
    { id: 'pocket', p: 0.5, fx: { hap: 3, flag: 'light_fingers' }, lose: { rel: { m: -10 }, con: -3 } } ] },

  { id: 'first_school', cat: 'school', age: [4, 5], w: 5, cast: { n: 'new:friend:peer' }, choices: [
    { id: 'sitnext', fx: { rel: { n: 14 }, hap: 5, con: 2 } },
    { id: 'cry', fx: { hap: -3, con: -3 } },
    { id: 'joke', p: ['con', 0.55], fx: { con: 6, rel: { n: 8 } }, lose: { con: -4, hap: -2 } },
    { id: 'books', fx: { int: 5, grades: 5 } } ] },
  { id: 'imaginary', cat: 'hobby', age: [4, 7], cast: { m: 'mother' }, choices: [
    { id: 'chair', fx: { hap: 5, int: 2, flag: 'imagination' } },
    { id: 'deny', fx: { con: -2, rel: { m: 2 } } },
    { id: 'goodbye', fx: { int: 2, con: 2 } } ] },
  { id: 'tooth', cat: 'fortune', age: [5, 8], choices: [
    { id: 'pillow', fx: { cash: 5, hap: 4 } },
    { id: 'letter', fx: { cash: 10, int: 2, con: 1 } },
    { id: 'sell', p: ['con', 0.4], fx: { cash: 15, con: 4 }, lose: { con: -2, hap: -1 } } ] },
  { id: 'lunch_bully', cat: 'bullying', age: [6, 10], w: 2, cast: { r: 'new:rival:peer' }, choices: [
    { id: 'give', fx: { con: -6, hap: -5, flag: 'bullied', rel: { r: -2 } } },
    { id: 'hit', p: ['con', 0.45], fx: { con: 8, rel: { r: -15 }, rep: -2 }, lose: { hp: -5, con: -3, flag: 'bullied', rel: { r: -12 } } },
    { id: 'tell', fx: { int: 1, rel: { r: -8 }, flag: 'told_teacher' } },
    { id: 'split', p: ['con', 0.4], fx: { con: 5, rel: { r: 30 }, kind: { r: 'friend' }, major: true }, lose: { hap: -4, flag: 'bullied' } } ] },
  { id: 'bully_gate', cat: 'bullying', age: [8, 13], w: 3, if: (s) => !!s.flags.bullied, cast: { r: 'rival', b: 'friend?' }, choices: [
    { id: 'stand', p: ['con', 0.45], fx: { con: 12, hap: 7, unflag: 'bullied', rel: { b: 8 }, major: true }, lose: { con: -6, hp: -4, hap: -6 } },
    { id: 'detour', fx: { con: -4, hap: -3 } },
    { id: 'parents', fx: { hap: 4, unflag: 'bullied', con: 1 } },
    { id: 'together', fx: { rel: { b: 14 }, con: 5, unflag: 'bullied' } } ] },
  { id: 'school_play', cat: 'school', age: [6, 11], choices: [
    { id: 'lead', p: ['con', 0.5], fx: { con: 9, hap: 6, flag: 'stage' }, lose: { con: -5, hap: -3 } },
    { id: 'tree', fx: { hap: 4, con: 1 } },
    { id: 'lights', fx: { int: 4, con: 2 } },
    { id: 'sick', fx: { con: -4, hp: 1 } } ] },
  { id: 'vase', cat: 'family', age: [5, 10], cast: { m: 'mother' }, choices: [
    { id: 'confess', fx: { rel: { m: 9 }, con: 2 } },
    { id: 'glue', p: ['int', 0.35], fx: { int: 4, hap: 2 }, lose: { rel: { m: -7 } } },
    { id: 'cat', fx: { rel: { m: -8 }, hap: -2, flag: 'liar' } } ] },
  { id: 'bike', cat: 'achievement', age: [5, 8], cast: { v: 'father' }, choices: [
    { id: 'letgo', p: 0.6, fx: { con: 7, hap: 6, rel: { v: 8 } }, lose: { hp: -5, con: 2, rel: { v: 6 } } },
    { id: 'hold', fx: { rel: { v: 8 }, con: -1 } },
    { id: 'alone', p: ['con', 0.4], fx: { con: 10, rel: { v: 2 } }, lose: { hp: -7, con: -2 } } ] },
  { id: 'not_invited', cat: 'friends', age: [6, 11], cast: { f: 'friend?' }, choices: [
    { id: 'ask', p: ['con', 0.5], fx: { rel: { f: 10 }, con: 4 }, lose: { hap: -6, rel: { f: -12 } } },
    { id: 'pretend', fx: { hap: -5, rel: { f: -6 } } },
    { id: 'own', fx: { hap: 5, con: 4, rel: { f: -2 } } } ] },
  { id: 'pick_club', cat: 'hobby', age: [6, 9], w: 6, choices: [
    { id: 'football', fx: { hp: 5, con: 3, flag: 'hobby_sport' } },
    { id: 'piano', fx: { int: 3, hap: 2, flag: 'hobby_music' } },
    { id: 'drawing', fx: { int: 2, hap: 4, flag: 'hobby_art' } },
    { id: 'chess', fx: { int: 6, flag: 'hobby_chess' } } ] },
  { id: 'club_match', cat: 'hobby', age: [9, 13], w: 2, if: (s) => !!(s.flags.hobby_sport || s.flags.hobby_chess || s.flags.hobby_music || s.flags.hobby_art), choices: [
    { id: 'train', p: 0.65, fx: { con: 8, hap: 7, rep: 3, flag: 'gifted' }, lose: { con: -2, hap: -3, int: 2 } },
    { id: 'fun', fx: { hap: 5 } },
    { id: 'quit', fx: { hap: -2, unflag: ['hobby_sport', 'hobby_chess', 'hobby_music', 'hobby_art'], grades: 4 } } ] },
  { id: 'stray_cat', cat: 'fortune', age: [5, 12], cast: { o: 'parent' }, choices: [
    { id: 'keep', p: 0.5, fx: { hap: 9, flag: 'cat', rel: { o: 4 } }, lose: { hap: -4, rel: { o: -5 } } },
    { id: 'hide', fx: { hap: 7, flag: 'cat', rel: { o: -5 } } },
    { id: 'poster', fx: { rep: 3, cash: 20, hap: 1 } } ] },
  { id: 'cat_dies', cat: 'family', age: [13, 24], w: 2, if: (s) => !!s.flags.cat, choices: [
    { id: 'bury', fx: { hap: -4, con: 2, unflag: 'cat' } },
    { id: 'cry', fx: { hap: -7, unflag: 'cat', rel: {} } },
    { id: 'photo', fx: { hap: -5, int: 1, unflag: 'cat' } } ] },
  { id: 'maths_contest', cat: 'school', age: [8, 12], choices: [
    { id: 'enter', p: ['int', 0.4], fx: { int: 5, con: 7, grades: 8, rep: 3 }, lose: { con: -3, int: 2 } },
    { id: 'help', fx: { int: 2, hap: 3, rep: 2 } },
    { id: 'skip', fx: { con: -2, hap: 1 } } ] },
  { id: 'candy_dare', cat: 'crime', age: [8, 12], cast: { f: 'friend' }, choices: [
    { id: 'steal', p: 0.6, fx: { rel: { f: 8 }, hap: 2, flag: 'light_fingers', crim: 1 }, lose: { hap: -7, rep: -5, rel: { f: 2 }, flag: 'caught_young' } },
    { id: 'pay', fx: { int: 2, con: 3, cash: -3 } },
    { id: 'walk', fx: { con: 3, rel: { f: -7 } } },
    { id: 'distract', fx: { rel: { f: 6 }, con: 2, hap: -2 } } ] },
  { id: 'parents_fight', cat: 'family', age: [5, 14], cast: { m: 'mother', v: 'father' }, choices: [
    { id: 'between', fx: { con: 3, hap: -5, rel: { m: 6, v: 6 } } },
    { id: 'headphones', fx: { hap: -4 } },
    { id: 'mother', fx: { rel: { m: 9, v: -8 }, hap: -3 } },
    { id: 'father', fx: { rel: { v: 9, m: -8 }, hap: -3 } } ] },
  { id: 'friend_moves', cat: 'friends', age: [7, 12], cast: { f: 'friend' }, choices: [
    { id: 'letters', fx: { do: gone, rel: { f: 10 }, hap: -3, flag: 'penpal' } },
    { id: 'bracelet', fx: { do: gone, rel: { f: 14 }, hap: -4, flag: 'bracelet' } },
    { id: 'angry', fx: { do: gone, rel: { f: -20 }, hap: -7 } } ] },
  { id: 'den', cat: 'friends', age: [7, 12], cast: { f: 'friend?' }, choices: [
    { id: 'rules', fx: { con: 5, rel: { f: 6 } } },
    { id: 'secret', fx: { rel: { f: 13 }, hap: 5 } },
    { id: 'roof', p: 0.5, fx: { con: 6, hap: 7, rel: { f: 8 } }, lose: { hp: -9, rel: { f: 6 }, flag: 'scar' } } ] },
  { id: 'swimming', cat: 'achievement', age: DIPLOMA, choices: [
    { id: 'dive', p: 0.7, fx: { con: 7, hp: 3, hap: 4 }, lose: { con: -3, hp: 1 } },
    { id: 'slow', fx: { hp: 3, con: 2 } },
    { id: 'refuse', fx: { con: -4, hap: -1 } } ] },
  { id: 'watch_gift', cat: 'family', age: [7, 13], w: 2, cast: { g: 'grandparent' }, choices: [
    { id: 'wear', fx: { rel: { g: 12 }, hap: 5, flag: 'watch', major: true } },
    { id: 'ask', fx: { rel: { g: 15 }, int: 4, flag: 'watch', major: true } },
    { id: 'sell', fx: { cash: 90, rel: { g: -18 }, hap: -2, flag: 'sold_watch' } } ] },
  { id: 'cheat_note', cat: 'school', age: [9, 14], cast: { f: 'friend?' }, choices: [
    { id: 'use', p: 0.6, fx: { grades: 8, flag: 'cheater' }, lose: { grades: -12, rep: -5, hap: -4 } },
    { id: 'pass', p: 0.65, fx: { rel: { f: 10 } }, lose: { rel: { f: 8 }, grades: -7 } },
    { id: 'ignore', fx: { int: 3, grades: 2 } } ] },
  { id: 'new_kid', cat: 'friends', age: [7, 13], w: 1.5, cast: { n: 'new:friend:peer' }, choices: [
    { id: 'draw', fx: { rel: { n: 20 }, rep: 3, hap: 4 } },
    { id: 'teach', fx: { rel: { n: 16 }, int: 3 } },
    { id: 'ignore', fx: { rel: { n: -15 } , kind: { n: 'acquaintance' } } } ] },
  { id: 'share_room', cat: 'family', age: [6, 13], cast: { b: 'sibling' }, choices: [
    { id: 'tape', fx: { con: 3, rel: { b: -7 } } },
    { id: 'night', fx: { rel: { b: 13 }, hap: 4 } },
    { id: 'attic', fx: { con: 3, hap: 1, rel: { b: -2 } } } ] },
  { id: 'flea_market', cat: 'money', age: [7, 12], choices: [
    { id: 'haggle', p: ['con', 0.5], fx: { cash: 45, con: 5, flag: 'trader' }, lose: { cash: 8, con: -1 } },
    { id: 'lemonade', fx: { cash: 22, hap: 4, flag: 'trader' } },
    { id: 'give', fx: { hap: 5, rep: 4 } } ] },
  { id: 'found_wallet', cat: 'fortune', age: [8, 15], vars: (s) => ({ amt: nice(range(s, 60, 180)) }), choices: [
    { id: 'return', fx: { rep: 5, hap: 5, cash: 20 } },
    { id: 'keep', fx: { amt: 1, hap: -3, flag: 'kept_wallet' } },
    { id: 'half', fx: { amt: 0.5, hap: -2, int: 1 } } ] },
  { id: 'museum_lost', cat: 'school', age: [6, 11], choices: [
    { id: 'guard', fx: { int: 2, con: 2 } },
    { id: 'explore', fx: { int: 5, con: 4, hap: 3 } },
    { id: 'panic', fx: { con: -5, hap: -4 } } ] },
  { id: 'teacher_note', cat: 'school', age: [7, 12], if: (s) => s.stats.intelligence > 52, cast: { o: 'parent' }, choices: [
    { id: 'skip', fx: { int: 6, grades: 8, hap: -4, flag: 'skipped_grade' } },
    { id: 'extra', fx: { int: 5, grades: 5 } },
    { id: 'hide', fx: { rel: { o: -3 }, hap: 2, int: -1 } } ] },
  { id: 'appendix', cat: 'health', age: [6, 16], choices: [
    { id: 'say', fx: { hp: -3, int: 1, hap: 1 } },
    { id: 'tough', p: 0.5, fx: { hp: -5, con: 3 }, lose: { hp: -16, hap: -4, flag: 'survived' } },
    { id: 'comfort', fx: { hp: -3, hap: 3, rep: 2 } } ] },
  { id: 'class_hamster', cat: 'school', age: [6, 10], choices: [
    { id: 'truth', fx: { rep: 3, con: 3, hap: -3 } },
    { id: 'replace', p: 0.5, fx: { int: 3, cash: -12, hap: 2 }, lose: { rep: -4, hap: -3, flag: 'liar' } },
    { id: 'funeral', fx: { hap: 1, rep: 4, int: 1 } } ] },
  { id: 'online_stranger', cat: 'police', age: [10, 13], cast: { o: 'parent' }, choices: [
    { id: 'block', fx: { int: 4, con: 2 } },
    { id: 'parents', fx: { rel: { o: 9 }, int: 2 } },
    { id: 'reply', p: 0.5, fx: { hap: -4, int: 2 }, lose: { hap: -9, con: -6, rel: { o: 3 } } } ] },
  { id: 'first_crush', cat: 'romance', age: [11, 14], w: 9, choices: [
    { id: 'boy', fx: { hap: 5, do: (s) => { s.orientation = 'm'; } } },
    { id: 'girl', fx: { hap: 5, do: (s) => { s.orientation = 'f'; } } },
    { id: 'both', fx: { hap: 5, con: 1, do: (s) => { s.orientation = 'any'; } } } ] },
  { id: 'camp', cat: 'travel', age: [8, 13], cast: { n: 'new:friend:peer' }, choices: [
    { id: 'story', fx: { con: 6, rel: { n: 8 }, hap: 5 } },
    { id: 'raid', p: 0.6, fx: { rel: { n: 14 }, hap: 7 }, lose: { rel: { n: 10 }, hap: -2, rep: -2 } },
    { id: 'home', fx: { hap: -3, con: -4, rel: { n: -5 } } } ] },
  { id: 'parent_jobless', cat: 'money', age: [7, 16], if: (s) => s.familyWealth < 2, cast: { o: 'parent' }, choices: [
    { id: 'savings', fx: { rel: { o: 14 }, hap: 1, do: (s) => { s.cash = 0; } } },
    { id: 'quiet', fx: { rel: { o: 5 }, hap: -2 } },
    { id: 'complain', fx: { rel: { o: -10 }, hap: -4 } } ] },
  { id: 'capsule', cat: 'school', age: [9, 12], w: 3, choices: [
    { id: 'dream', fx: { hap: 3, flag: 'capsule_dream', next: ['capsule_open', 22, 26] } },
    { id: 'promise', fx: { con: 2, flag: 'capsule_promise', next: ['capsule_open', 22, 26] } },
    { id: 'joke', fx: { hap: 4, flag: 'capsule_joke', next: ['capsule_open', 22, 26] } } ] },
  { id: 'capsule_open', cat: 'achievement', age: [30, 40], w: 0, choices: [
    { id: 'smile', fx: { hap: 8 } },
    { id: 'change', fx: { con: 7, hap: 3, flag: 'new_course', major: true } },
    { id: 'burn', fx: { hap: -5 } } ] },
  { id: 'snow_day', cat: 'friends', age: [5, 12], cast: { f: 'friend?' }, choices: [
    { id: 'fort', fx: { rel: { f: 8 }, hap: 6 } },
    { id: 'shovel', fx: { cash: 15, hp: 2, rep: 2 } },
    { id: 'ice', p: 0.55, fx: { con: 6, hap: 5, rel: { f: 5 } }, lose: { hp: -10, con: -3 } } ] },
  { id: 'dark_cellar', cat: 'fortune', age: [5, 10], choices: [
    { id: 'down', fx: { con: 7, hap: 1 } },
    { id: 'torch', fx: { int: 3, con: 3 } },
    { id: 'later', fx: { con: -3 } } ] },
  { id: 'grand_garden', cat: 'family', age: [4, 12], cast: { g: 'grandparent' }, choices: [
    { id: 'plant', fx: { rel: { g: 11 }, hp: 1, hap: 4, flag: 'green' } },
    { id: 'listen', fx: { rel: { g: 9 }, int: 3 } },
    { id: 'strawberries', fx: { hap: 5, rel: { g: 2 } } } ] },
];
