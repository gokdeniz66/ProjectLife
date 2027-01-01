import { hire, joinGang } from '../../engine/core';
import { partnerOf } from '../../engine/people';
import { startRelationship } from '../../engine/core';
import type { EventDef } from '../../engine/types';

const single = (s: Parameters<NonNullable<EventDef['if']>>[0]) => !partnerOf(s);
const inSchool = (s: Parameters<NonNullable<EventDef['if']>>[0]) => !s.education.droppedOut;

export const teen: EventDef[] = [
  { id: 'skip_class', cat: 'school', age: [13, 17], w: 2, if: inSchool, cast: { f: 'friend?', o: 'parent' }, choices: [
    { id: 'go', p: 0.6, fx: { rel: { f: 10 }, hap: 5, attend: -10 }, lose: { rel: { f: 8, o: -9 }, attend: -14, hap: -2 } },
    { id: 'refuse', fx: { rel: { f: -6 }, grades: 4 } },
    { id: 'tell', fx: { rel: { f: -16, o: 7 } } },
    { id: 'early', fx: { rel: { f: 2 }, int: 2, attend: -5 } } ] },
  { id: 'first_kiss', cat: 'romance', age: [13, 17], w: 3, if: single, cast: { n: 'new:acquaintance:love' }, choices: [
    { id: 'kiss', p: ['con', 0.62], fx: { hap: 11, con: 6, rel: { n: 14 }, flag: 'first_kiss', major: true }, lose: { con: -4, hap: -2, rel: { n: 6 } } },
    { id: 'talk', fx: { rel: { n: 12 }, hap: 5 } },
    { id: 'flee', fx: { con: -6, hap: -4, rel: { n: -8 } } } ] },
  { id: 'first_love', cat: 'romance', age: [15, 19], w: 3, if: single, cast: { n: 'new:acquaintance:love' }, choices: [
    { id: 'yes', fx: { hap: 13, con: 4, rel: { n: 16 }, major: true, do: (s, c) => startRelationship(s, c.n!) } },
    { id: 'slow', fx: { rel: { n: 10 }, hap: 3, int: 1 } },
    { id: 'no', fx: { rel: { n: -14 }, hap: -2, grades: 3 } } ] },
  { id: 'house_party', cat: 'party', age: [14, 17], w: 2, cast: { f: 'friend?' }, choices: [
    { id: 'drink', p: 0.55, fx: { hap: 7, con: 3, rel: { f: 6 }, addict: 4 }, lose: { hap: -6, rep: -5, hp: -4, addict: 4 } },
    { id: 'dance', p: ['con', 0.6], fx: { hap: 8, con: 6 }, lose: { con: -4, hap: -1 } },
    { id: 'care', fx: { rel: { f: 15 }, rep: 3 } },
    { id: 'neighbours', fx: { rep: -4, int: 2, hap: -2 } } ] },
  { id: 'friend_scars', cat: 'friends', age: [13, 18], w: 1.6, cast: { f: 'friend' }, choices: [
    { id: 'promise', fx: { rel: { f: 9 }, hap: -6, next: ['friend_scars_later', 1, 1] } },
    { id: 'adult', fx: { rel: { f: -6 }, rep: 2, hap: 1, flag: 'saved_friend', next: ['friend_thanks', 9, 14] } },
    { id: 'stay', fx: { rel: { f: 20 }, hap: -2, next: ['friend_thanks', 9, 14] } } ] },
  { id: 'friend_scars_later', cat: 'friends', age: [14, 20], w: 0, cast: { f: 'friend' }, choices: [
    { id: 'sit', fx: { rel: { f: 14 }, hap: -6, int: 2, major: true } },
    { id: 'guilt', fx: { hap: -11, con: -4 } } ] },
  { id: 'friend_thanks', cat: 'friends', age: [20, 40], w: 0, cast: { f: 'friend' }, choices: [
    { id: 'hug', fx: { rel: { f: 20 }, hap: 13, major: true } },
    { id: 'shrug', fx: { rel: { f: 8 }, hap: 6 } } ] },
  { id: 'group_chat', cat: 'bullying', age: [13, 17], cast: { r: 'rival?' }, choices: [
    { id: 'post', p: ['con', 0.45], fx: { con: 9, rep: 5, hap: 3 }, lose: { hap: -9, rep: -4 } },
    { id: 'leave', fx: { hap: -4, int: 2 } },
    { id: 'face', p: ['con', 0.5], fx: { con: 9, rel: { r: 12 } }, lose: { con: -4, rel: { r: -12 } } } ] },
  { id: 'side_job', cat: 'work', age: [15, 17], w: 3, if: (s) => !s.job, choices: [
    { id: 'super', fx: { con: 3, int: -1, do: (s) => hire(s, 'retail') } },
    { id: 'kitchen', fx: { con: 4, hp: -1, do: (s) => hire(s, 'hospitality') } },
    { id: 'free', fx: { hap: 3, grades: 4 } } ] },
  { id: 'phone_read', cat: 'family', age: [13, 17], cast: { m: 'mother' }, choices: [
    { id: 'rage', fx: { rel: { m: -12 }, con: 3 } },
    { id: 'talk', fx: { rel: { m: 10 }, int: 2 } },
    { id: 'code', fx: { rel: { m: -4 }, int: 2 } } ] },
  { id: 'scooter', cat: 'fortune', age: [15, 18], cast: { f: 'friend?' }, choices: [
    { id: 'ride', p: 0.62, fx: { hap: 8, rel: { f: 9 }, con: 3 }, lose: { hp: -22, hap: -8, rel: { f: 2 }, flag: 'survived' } },
    { id: 'helmet', p: 0.9, fx: { hap: 5, rel: { f: 4 } }, lose: { hp: -6, rel: { f: 5 } } },
    { id: 'walk', fx: { hp: 1, rel: { f: -4 }, int: 1 } } ] },
  { id: 'leaked_exam', cat: 'school', age: [15, 17], w: 1.5, if: inSchool, choices: [
    { id: 'buy', p: 0.62, fx: { grades: 16, cash: -40, flag: 'cheater' }, lose: { grades: -22, rep: -9, cash: -40, hap: -6 } },
    { id: 'study', fx: { grades: 8, int: 4, hap: -3 } },
    { id: 'report', fx: { rep: 4, hap: -5, grades: 3, con: 3 } },
    { id: 'resell', p: ['street', 0.6], fx: { cash: 380, rep: 2, crim: 2, flag: 'trader' }, lose: { rep: -12, grades: -14, hap: -6 } } ] },
  { id: 'friend_steals', cat: 'crime', age: [13, 17], cast: { f: 'friend?' }, choices: [
    { id: 'cover', p: 0.6, fx: { rel: { f: 13 }, crim: 1 }, lose: { rep: -7, heat: 6, rel: { f: 8 } } },
    { id: 'back', fx: { rel: { f: -4 }, con: 3 } },
    { id: 'join', p: ['street', 0.6], fx: { crim: 3, dirty: 90, rel: { f: 10 }, flag: 'light_fingers' }, lose: { rep: -9, heat: 10, hap: -6 } } ] },
  { id: 'band_audition', cat: 'hobby', age: [14, 19], w: 3, if: (s) => !!(s.flags.hobby_music || s.flags.loves_music || s.flags.stage), cast: { n: 'new:friend:peer' }, choices: [
    { id: 'own', p: ['con', 0.55], fx: { con: 9, hap: 9, fame: 3, rel: { n: 12 }, flag: 'band', major: true }, lose: { con: -5, hap: -3 } },
    { id: 'cover', fx: { hap: 5, rel: { n: 8 }, flag: 'band' } },
    { id: 'skip', fx: { hap: -5 } } ] },
  { id: 'scout', cat: 'hobby', age: [14, 18], w: 5, if: (s) => !!s.flags.hobby_sport && s.stats.health > 62, cast: { v: 'parent' }, choices: [
    { id: 'sign', p: ['hp', 0.5], fx: { con: 8, hp: 5, grades: -8, flag: 'pro_sport', major: true, do: (s) => hire(s, 'sports') }, lose: { hap: -9, con: -4, hp: 2 } },
    { id: 'school', fx: { grades: 7, hap: -4, rel: { v: 5 } } },
    { id: 'terms', p: ['int', 0.45], fx: { grades: 2, con: 7, cash: 2500, do: (s) => hire(s, 'sports') }, lose: { hap: -6, int: 2 } } ] },
  { id: 'older_crowd', cat: 'crime', age: [15, 18], w: 1.7, cast: { c: 'new:contact' }, choices: [
    { id: 'hang', fx: { con: 6, rel: { c: 14 }, crim: 3, attend: -8, flag: 'knows_contact', next: ['package', 0, 2] } },
    { id: 'polite', fx: { rel: { c: 2 }, int: 2 } },
    { id: 'no', fx: { con: 3, rel: { c: -14 } } } ] },
  { id: 'package', cat: 'crime', age: [15, 24], w: 0, cast: { c: 'contact' }, choices: [
    { id: 'carry', p: 0.78, fx: { dirty: 350, crim: 5, heat: 5, rel: { c: 12 }, hap: -1, next: ['package_more', 1, 2] }, lose: { heat: 18, hap: -8, rep: -6, rel: { c: -6 } } },
    { id: 'ask', fx: { rel: { c: -5 }, int: 3, con: 2 } },
    { id: 'refuse', fx: { rel: { c: -14 }, con: 4, unflag: 'knows_contact' } } ] },
  { id: 'package_more', cat: 'crime', age: [16, 26], w: 0, if: (s) => !s.crime.gang, cast: { c: 'contact' }, choices: [
    { id: 'in', fx: { crim: 8, con: 4, rel: { c: 14 }, major: true, do: (s) => joinGang(s) } },
    { id: 'freelance', fx: { dirty: 600, crim: 3, heat: 4, rel: { c: -2 } } },
    { id: 'out', fx: { rel: { c: -18 }, hap: 4, con: 5, do: (s) => { s.crime.left = true; } } } ] },
  { id: 'mirror', cat: 'health', age: [13, 18], choices: [
    { id: 'train', fx: { app: 5, hp: 4, con: 3 } },
    { id: 'starve', fx: { app: 2, hp: -8, hap: -6 } },
    { id: 'friendtalk', fx: { con: 5, hap: 4 } } ] },
  { id: 'climate_march', cat: 'school', age: [14, 19], choices: [
    { id: 'speech', p: ['con', 0.5], fx: { con: 9, rep: 7, attend: -3, flag: 'activist' }, lose: { con: -3, rep: 2 } },
    { id: 'walk', fx: { hap: 5, rep: 2, attend: -3 } },
    { id: 'class', fx: { grades: 3 } } ] },
  { id: 'graffiti', cat: 'police', age: [14, 18], cast: { f: 'friend?' }, choices: [
    { id: 'run', p: ['hp', 0.45], fx: { con: 5, rel: { f: 9 }, crim: 1 }, lose: { rep: -6, hap: -5, cash: -120, heat: 5 } },
    { id: 'stand', fx: { rep: -3, con: 4, hp: 1 } },
    { id: 'blame', fx: { rel: { f: -28 }, con: -2 } } ] },
  { id: 'accused', cat: 'school', age: [13, 17], if: inSchool, choices: [
    { id: 'calm', p: ['int', 0.5], fx: { con: 6, rep: 4 }, lose: { hap: -6, rep: -4, grades: -4 } },
    { id: 'shout', fx: { con: 2, rep: -5, attend: -6 } },
    { id: 'silent', fx: { con: -6, hap: -5 } } ] },
  { id: 'dumped', cat: 'romance', age: [15, 22], w: 2, if: (s) => !!partnerOf(s) && !s.flags.cohabit, cast: { p: 'lover' }, choices: [
    { id: 'beg', p: 0.25, fx: { rel: { p: 10 }, con: -5 }, lose: { hap: -13, con: -8, do: (s, c) => { s.chars[c.p!]!.kind = 'ex'; } } },
    { id: 'dignity', fx: { hap: -9, con: 4, rel: { p: 4 }, do: (s, c) => { s.chars[c.p!]!.kind = 'ex'; } } },
    { id: 'song', fx: { hap: -5, int: 2, flag: 'loves_music', do: (s, c) => { s.chars[c.p!]!.kind = 'ex'; } } } ] },
  { id: 'runaway', cat: 'friends', age: [14, 17], cast: { f: 'friend', o: 'parent' }, choices: [
    { id: 'hide', fx: { rel: { f: 16, o: -6 }, hap: -2 } },
    { id: 'parents', fx: { rel: { f: 9, o: 8 }, rep: 2 } },
    { id: 'money', fx: { cash: -60, rel: { f: 7 }, hap: -5 } } ] },
  { id: 'rumour', cat: 'bullying', age: [13, 17], choices: [
    { id: 'laugh', p: ['con', 0.55], fx: { con: 8, rep: 4 }, lose: { con: -4, hap: -5 } },
    { id: 'source', fx: { int: 3, hap: -3, rep: 1 } },
    { id: 'home', fx: { hap: -8, attend: -10 } } ] },
  { id: 'care_home', cat: 'achievement', age: [14, 18], cast: { g: 'new:mentor:old' }, choices: [
    { id: 'listen', fx: { int: 5, rel: { g: 22 }, rep: 3, hap: 3, next: ['mentor_letter', 2, 5] } },
    { id: 'cards', fx: { rel: { g: 14 }, hap: 5 } },
    { id: 'phone', fx: { rep: -2, rel: { g: -6 } } } ] },
  { id: 'mentor_letter', cat: 'fortune', age: [16, 24], w: 0, cast: { g: 'mentor' }, choices: [
    { id: 'read', fx: { cash: 1500, hap: 2, int: 3, con: 5, major: true } },
    { id: 'visit', fx: { hap: 7, rel: { g: 15 }, cash: 1500 } } ] },
  { id: 'school_trip', cat: 'travel', age: [14, 17], cast: { f: 'friend?' }, choices: [
    { id: 'sneak', p: 0.55, fx: { hap: 10, con: 4, rel: { f: 12 } }, lose: { hap: -2, rel: { f: 8 }, rep: -5 } },
    { id: 'tower', fx: { int: 4, hap: 5 } },
    { id: 'hotel', fx: { rel: { f: 5 }, hp: 1, hap: 2 } } ] },
  { id: 'parent_ill', cat: 'family', age: [13, 30], cast: { o: 'parent' }, choices: [
    { id: 'care', fx: { rel: { o: 16 }, hap: -5, int: 2, grades: -6 } },
    { id: 'away', fx: { rel: { o: -8 }, hap: -4 } },
    { id: 'balance', fx: { rel: { o: 8 }, hap: -3 } } ] },
  { id: 'viral', cat: 'achievement', age: [13, 25], choices: [
    { id: 'more', p: ['app', 0.4], fx: { fame: 9, con: 6, rep: 4, hap: 4 }, lose: { con: -5, hap: -5, fame: 2 } },
    { id: 'delete', fx: { int: 2, hap: 1 } },
    { id: 'sell', fx: { cash: 420, fame: 4, rep: -2 } } ] },
  { id: 'fight_back', cat: 'bullying', age: [13, 18], cast: { n: 'new:friend:peer' }, choices: [
    { id: 'step', p: ['con', 0.5], fx: { con: 9, rep: 6, rel: { n: 24 } }, lose: { hp: -9, rep: 4, rel: { n: 22 } } },
    { id: 'film', fx: { rep: -5, rel: { n: -14 }, hap: -3 } },
    { id: 'teacher', fx: { rel: { n: 10 }, rep: 1 } } ] },
  { id: 'smoke', cat: 'health', age: [14, 18], choices: [
    { id: 'try', fx: { addict: 14, hp: -3, con: 2, rep: 1 } },
    { id: 'pretend', fx: { con: -1, hap: 1 } },
    { id: 'no', fx: { con: 4, hp: 1 } } ] },
  { id: 'exam_night', cat: 'school', age: [17, 17], w: 8, if: inSchool, cast: { f: 'friend?' }, choices: [
    { id: 'cram', p: ['int', 0.55], fx: { grades: 14, int: 3, hp: -2 }, lose: { grades: 2, hap: -5 } },
    { id: 'sleep', fx: { grades: 6, hp: 2 } },
    { id: 'friend', fx: { grades: 7, rel: { f: 10 }, hap: 2 } } ] },
  { id: 'driving', cat: 'achievement', age: [17, 22], w: 1.5, choices: [
    { id: 'confident', p: ['con', 0.55], fx: { con: 6, hap: 6, flag: 'licence' }, lose: { con: -4, cash: -150 } },
    { id: 'careful', p: 0.65, fx: { int: 2, hap: 4, flag: 'licence' }, lose: { con: -2, cash: -150 } },
    { id: 'bike', fx: { hp: 3 } } ] },
  { id: 'concert', cat: 'party', age: [14, 24], cast: { f: 'friend?' }, choices: [
    { id: 'front', fx: { hap: 9, rel: { f: 9 }, hp: -1 } },
    { id: 'fence', p: 0.5, fx: { hap: 11, rel: { f: 13 }, con: 3 }, lose: { hp: -5, rel: { f: 9 }, rep: -2 } },
    { id: 'give', fx: { rep: 4, hap: 4 } } ] },
  { id: 'career_day', cat: 'school', age: [15, 17], if: inSchool, choices: [
    { id: 'honest', fx: { con: 5, int: 2 } },
    { id: 'expected', fx: { con: -3, rep: 2, hap: -2 } },
    { id: 'rich', fx: { con: 3, int: 1, flag: 'wants_money' } } ] },
  { id: 'sibling_secret', cat: 'family', age: [12, 20], cast: { b: 'sibling', o: 'parent' }, choices: [
    { id: 'keep', fx: { rel: { b: 14 }, hap: -1 } },
    { id: 'tell', fx: { rel: { b: -18, o: 7 } } },
    { id: 'price', fx: { rel: { b: -6 }, cash: 40, int: 1 } } ] },
];
