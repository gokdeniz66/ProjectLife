import { endJob, hire, jobVar, promote, raise } from '../../engine/core';
import { marketCrash, netWorth, ownHome } from '../../engine/money';
import { nice, pick, range } from '../../engine/rng';
import type { EventDef, GameState } from '../../engine/types';

const job = (...ids: string[]) => (s: GameState) => !!s.job && (!ids.length || ids.includes(s.job.career));
const salaryPart = (f: number) => (s: GameState) => ({ amt: nice(Math.max(400, (s.job?.salary ?? 20000) * f)) });

/** Work, career-specific moments, money, business and housing. */
export const work: EventDef[] = [
  { id: 'job_or_crime', cat: 'work', age: [19, 32], w: 2, if: (s) => !s.crime.left && (s.crime.crimes > 0 || !!s.flags.knows_contact || !!s.flags.light_fingers), cast: { c: 'contact?' }, choices: [
    { id: 'legit', fx: { con: 4, rep: 3, rel: { c: -6 }, do: (s) => { if (!s.job) hire(s, pick(s, ['retail', 'hospitality', 'construction'])); else raise(s, 0.06); } } },
    { id: 'illegal', fx: { dirty: 9000, crim: 8, heat: 9, rel: { c: 15 }, major: true, do: (s) => { s.crime.crimes += 1; } } },
    { id: 'negotiate', p: ['con', 0.5], fx: { con: 7, cash: 2000, do: (s) => { if (!s.job) hire(s, 'hospitality', 1); else raise(s, 0.12); } }, lose: { hap: -5, con: -2 } },
    { id: 'neither', fx: { int: 3, hap: 1, rel: { c: -4 } } } ] },
  { id: 'stolen_idea', cat: 'work', age: [20, 64], w: 1.4, cd: 20, if: job(), cast: { k: 'colleague?' }, choices: [
    { id: 'public', p: ['con', 0.5], fx: { perf: 14, con: 7, rel: { k: -18 } }, lose: { perf: -6, rep: -3, rel: { k: -14 } } },
    { id: 'private', fx: { rel: { k: 8 }, perf: 4, int: 1 } },
    { id: 'swallow', fx: { hap: -6, con: -4 } } ] },
  { id: 'boss_weekend', cat: 'work', age: [19, 64], w: 1.2, cd: 16, if: job(), cast: { b: 'boss' }, choices: [
    { id: 'yes', fx: { perf: 12, hap: -5, hp: -2, rel: { b: 8 } } },
    { id: 'no', fx: { perf: -5, hap: 4, con: 4, rel: { b: -6 } } },
    { id: 'trade', p: ['con', 0.55], fx: { perf: 6, cash: 700, con: 3, rel: { b: 3 } }, lose: { perf: -4, rel: { b: -5 } } } ] },
  { id: 'big_mistake', cat: 'work', age: [19, 66], w: 1.3, cd: 18, if: job(), cast: { b: 'boss', k: 'colleague?' }, choices: [
    { id: 'own', p: (s) => 0.5 + (s.stats.reputation - 50) / 150, fx: { rep: 6, perf: 4, rel: { b: 10 }, con: 3 }, lose: { perf: -18, rel: { b: -8 }, rep: 3 } },
    { id: 'hide', p: 0.5, fx: { hap: -4, int: 1 }, lose: { perf: -28, rep: -8, hap: -6, rel: { b: -20 } } },
    { id: 'blame', fx: { rel: { k: -35 }, perf: 3, hap: -5, kind: { k: 'rival' } } } ] },
  { id: 'headhunter', cat: 'work', age: [26, 58], w: 1.4, cd: 12, if: (s) => !!s.job && s.job.performance > 52 && s.job.years >= 2, vars: salaryPart(0.18), choices: [
    { id: 'go', fx: { con: 5, hap: 4, rep: -1, do: (s) => { raise(s, 0.18); if (s.job) { s.job.performance = 48; s.job.yearsInLevel = 0; } } } },
    { id: 'leverage', p: ['con', 0.5], fx: { con: 6, perf: 3, do: (s) => raise(s, 0.11) }, lose: { perf: -12, hap: -3 } },
    { id: 'stay', fx: { rep: 3, perf: 5 } } ] },
  { id: 'whistle', cat: 'work', age: [24, 64], w: 1, if: (s) => !!s.job && s.job.level >= 1, cast: { b: 'boss' }, choices: [
    { id: 'blow', fx: { rep: 14, hap: -5, con: 8, rel: { b: -60 }, major: true, kind: { b: 'rival' }, do: endJob } },
    { id: 'hush', fx: { cash: 15000, rep: -3, hap: -6, rel: { b: 8 }, flag: 'hush_money' } },
    { id: 'look', fx: { hap: -5, con: -3 } } ] },
  { id: 'office_party', cat: 'party', age: [20, 60], w: 1, cd: 22, if: job(), cast: { b: 'boss', k: 'colleague?' }, choices: [
    { id: 'karaoke', p: ['con', 0.55], fx: { rep: 3, rel: { k: 14, b: 8 }, hap: 7 }, lose: { rep: -3, rel: { k: 8 }, hap: 2 } },
    { id: 'early', fx: { hp: 1, rel: { k: -3 } } },
    { id: 'truth', p: 0.35, fx: { rel: { b: 16 }, perf: 12, con: 6 }, lose: { rel: { b: -24 }, perf: -18 } } ] },
  { id: 'intern', cat: 'work', age: [32, 66], w: 1.1, cd: 20, if: (s) => !!s.job && s.job.level >= 1, cast: { n: 'new:colleague:young' }, choices: [
    { id: 'teach', fx: { rel: { n: 24 }, rep: 3, hap: 4, next: ['intern_returns', 8, 15] } },
    { id: 'use', fx: { perf: 9, rel: { n: -18 }, rep: -2 } },
    { id: 'ignore', fx: { rel: { n: -6 } } } ] },
  { id: 'intern_returns', cat: 'work', age: [40, 90], w: 0, cast: { n: 'colleague?' }, choices: [
    { id: 'proud', fx: { hap: 12, rel: { n: 14 }, rep: 4, major: true } },
    { id: 'favour', fx: { hap: 5, cash: 12000, rel: { n: 4 } } } ] },
  { id: 'burnout_sign', cat: 'health', age: [25, 62], w: 1.5, cd: 15, if: (s) => !!s.job && (s.stats.health < 62 || s.stats.happiness < 48), choices: [
    { id: 'stop', fx: { hp: 9, hap: 7, perf: -14 } },
    { id: 'coffee', fx: { hp: -9, perf: 7, hap: -5, addict: 4 } },
    { id: 'four', fx: { hp: 5, hap: 6, perf: -4, do: (s) => raise(s, -0.15) } } ] },
  { id: 'strike', cat: 'work', age: [20, 64], w: 1, if: job('retail', 'nursing', 'teaching', 'construction', 'hospitality', 'police'), cast: { k: 'colleague?' }, choices: [
    { id: 'front', fx: { rep: 7, con: 5, perf: -9, rel: { k: 14 }, do: (s) => raise(s, 0.05) } },
    { id: 'work', fx: { perf: 12, rel: { k: -24 }, rep: -3 } },
    { id: 'soup', fx: { rel: { k: 10 }, hap: 3, cash: -40 } } ] },

  /* career-specific */
  { id: 'job_medicine', cat: 'work', age: [24, 68], w: 3, if: job('medicine', 'nursing'), choices: [
    { id: 'procedure', p: ['int', 0.6], fx: { rep: 10, hap: 10, con: 7, perf: 10, major: true }, lose: { hap: -14, con: -7, perf: -5, major: true } },
    { id: 'senior', fx: { int: 3, perf: 2 } },
    { id: 'hand', fx: { hap: -3, rep: 3, int: 2 } } ] },
  { id: 'job_law', cat: 'work', age: [24, 70], w: 3, if: job('law'), choices: [
    { id: 'win', p: ['int', 0.55], fx: { rep: 4, perf: 14, cash: 9000, hap: -4 }, lose: { perf: -8, hap: -3 } },
    { id: 'drop', fx: { rep: 6, perf: -10, hap: 5 } },
    { id: 'settle', fx: { perf: 5, int: 2 } } ] },
  { id: 'job_teaching', cat: 'work', age: [22, 68], w: 3, if: job('teaching'), cast: { n: 'new:acquaintance:young' }, choices: [
    { id: 'stay', fx: { rel: { n: 30 }, hap: 8, rep: 4, next: ['pupil_letter', 9, 16] } },
    { id: 'report', fx: { rel: { n: 8 }, rep: 2 } },
    { id: 'bell', fx: { hap: -5, rel: { n: -10 } } } ] },
  { id: 'pupil_letter', cat: 'achievement', age: [30, 95], w: 0, cast: { n: 'acquaintance?' }, choices: [
    { id: 'frame', fx: { hap: 15, rep: 3, major: true } },
    { id: 'call', fx: { hap: 12, rel: { n: 16 } } } ] },
  { id: 'job_tech', cat: 'work', age: [20, 62], w: 3, if: job('technology', 'freelance'), choices: [
    { id: 'night', p: ['int', 0.6], fx: { perf: 16, hp: -3, con: 6, cash: 2500 }, lose: { perf: -10, hp: -4, hap: -5 } },
    { id: 'team', fx: { perf: 7, rep: 3 } },
    { id: 'honest', fx: { rep: 5, perf: -3, con: 2 } } ] },
  { id: 'job_police', cat: 'police', age: [20, 62], w: 3, if: job('police'), choices: [
    { id: 'door', p: ['hp', 0.55], fx: { rep: 10, con: 8, perf: 14, hap: 3, major: true }, lose: { hp: -24, rep: 9, con: 3, flag: 'survived', major: true } },
    { id: 'backup', fx: { perf: 4, int: 2 } },
    { id: 'talk', p: ['con', 0.5], fx: { rep: 12, perf: 12, hap: 8 }, lose: { hap: -9, perf: 2 } } ] },
  { id: 'job_build', cat: 'work', age: [18, 64], w: 2.5, if: job('construction'), cast: { k: 'colleague?' }, choices: [
    { id: 'stop', fx: { rep: 5, perf: -6, rel: { k: 16 } } },
    { id: 'go', p: 0.6, fx: { perf: 9, cash: 800 }, lose: { hp: -22, hap: -6, flag: 'scar' } },
    { id: 'self', fx: { perf: 5, hp: -2, con: 3 } } ] },
  { id: 'job_kitchen', cat: 'work', age: [17, 62], w: 2.5, if: job('hospitality'), choices: [
    { id: 'special', p: ['con', 0.5], fx: { rep: 9, perf: 15, con: 6 }, lose: { perf: -6, con: -3 } },
    { id: 'menu', fx: { perf: 4 } },
    { id: 'speak', fx: { rep: -3, con: 5, hap: 6 } } ] },
  { id: 'job_retail', cat: 'work', age: [16, 64], w: 2.5, if: job('retail'), choices: [
    { id: 'pay', fx: { cash: -25, hap: 7, rep: 3 } },
    { id: 'rules', fx: { perf: 4, hap: -4 } },
    { id: 'turn', fx: { hap: 2, int: 1 } } ] },
  { id: 'job_corporate', cat: 'work', age: [22, 66], w: 3, if: job('corporate'), cast: { k: 'colleague?' }, choices: [
    { id: 'sign', fx: { perf: 16, rep: -7, hap: -7, cash: 12000, rel: { k: -22 } } },
    { id: 'fight', p: ['int', 0.45], fx: { rep: 9, perf: 9, hap: 8, rel: { k: 20 } }, lose: { perf: -14, rep: 5 } },
    { id: 'first', fx: { rep: 12, hap: 2, major: true, rel: { k: 24 }, do: endJob } } ] },
  { id: 'job_acting', cat: 'achievement', age: [18, 70], w: 3.5, cd: 9, if: job('acting'), choices: [
    { id: 'blockbuster', p: ['app', 0.5], fx: { fame: 14, cash: 60000, perf: 15, rep: -1 }, lose: { fame: 3, cash: 20000, perf: -8, rep: -4 } },
    { id: 'indie', p: ['con', 0.42], fx: { fame: 16, rep: 10, hap: 10, perf: 18, major: true, do: (s) => promote(s) }, lose: { hap: 4, perf: -2, cash: 900 } },
    { id: 'theatre', fx: { hap: 8, rep: 4, cash: 4000, con: 4 } } ] },
  { id: 'job_music', cat: 'achievement', age: [17, 75], w: 3.5, cd: 9, if: job('music'), choices: [
    { id: 'contract', p: ['int', 0.5], fx: { fame: 15, cash: 45000, perf: 12, major: true, do: (s) => promote(s) }, lose: { fame: 9, cash: 6000, hap: -8 } },
    { id: 'indie', fx: { fame: 5, hap: 9, rep: 5, perf: 6 } },
    { id: 'song', p: 0.35, fx: { fame: 22, cash: 160000, hap: 8, perf: 20 }, lose: { hap: 3, perf: 2 } } ] },
  { id: 'job_sports', cat: 'achievement', age: [16, 40], w: 4, cd: 6, if: job('sports'), choices: [
    { id: 'take', p: ['con', 0.52], fx: { fame: 15, con: 10, hap: 12, perf: 20, cash: 25000, major: true }, lose: { con: -8, hap: -10, perf: -8, fame: 3 } },
    { id: 'pass', fx: { rep: 6, perf: 6, hap: 4 } },
    { id: 'needle', fx: { perf: 18, hp: -9, flag: 'doping', next: ['doping_test', 1, 3] } } ] },
  { id: 'doping_test', cat: 'legal', age: [17, 45], w: 0, if: job('sports'), choices: [
    { id: 'confess', fx: { rep: -10, hap: -10, fame: -10, con: 2, major: true, do: endJob } },
    { id: 'deny', p: 0.35, fx: { rep: -3, hap: -5 }, lose: { rep: -24, hap: -14, fame: -14, major: true, do: endJob } } ] },
  { id: 'job_politics', cat: 'work', age: [22, 80], w: 4, cd: 7, if: job('politics'), choices: [
    { id: 'principle', p: ['rep', 0.5], fx: { rep: 12, perf: 12, con: 5, major: true }, lose: { perf: -14, rep: 5, hap: -3 } },
    { id: 'deal', fx: { perf: 12, rep: -7, cash: 8000, flag: 'favours' } },
    { id: 'crowd', p: ['con', 0.55], fx: { rep: 8, perf: 9, fame: 7 }, lose: { rep: -7, perf: -5 } } ] },
  { id: 'fame_price', cat: 'achievement', age: [18, 85], w: 2.4, cd: 10, if: (s) => s.fame >= 35, choices: [
    { id: 'sue', fx: { cash: 9000, rep: 2, hap: -3 } },
    { id: 'post', fx: { fame: 7, hap: 2, rep: 3 } },
    { id: 'vanish', fx: { fame: -14, hap: 9, hp: 3 } } ] },

  /* jobless */
  { id: 'jobless_morning', cat: 'work', age: [20, 64], w: 2.5, cd: 7, if: (s) => !s.job && !s.education.current && !s.retired && s.businesses.length === 0, choices: [
    { id: 'routine', fx: { hap: 4, con: 3 } },
    { id: 'anything', fx: { con: 2, hap: -1, do: (s) => hire(s, pick(s, ['retail', 'hospitality'])) } },
    { id: 'sofa', fx: { hap: -5, hp: -3, con: -4 } } ] },

  /* money */
  { id: 'hot_tip', cat: 'money', age: [21, 75], w: 1.4, cd: 16, if: (s) => s.cash > 3000, vars: (s) => ({ amt: nice(Math.min(400000, s.cash * 0.35)) }), choices: [
    { id: 'all', p: 0.36, fx: { amt: 2.2, hap: 10, con: 5 }, lose: { amt: -1, hap: -10, con: -3 } },
    { id: 'small', p: 0.45, fx: { amt: 0.25, hap: 4 }, lose: { amt: -0.2, hap: -2 } },
    { id: 'no', fx: { int: 2 } } ] },
  { id: 'crash', cat: 'money', age: [22, 95], w: 1.6, cd: 14, if: (s) => s.invested > 8000, choices: [
    { id: 'hold', fx: { hap: -4, int: 3, do: marketCrash, next: ['crash_after', 2, 3] } },
    { id: 'sell', fx: { hap: -7, do: (s) => { marketCrash(s); s.cash += s.invested; s.invested = 0; } } },
    { id: 'buy', p: 0.62, fx: { con: 8, do: (s) => { const x = s.cash * 0.5; s.cash = Math.round(s.cash - x); s.invested = Math.round(s.invested * 0.7 + x * 1.9); } }, lose: { con: -4, hap: -6, do: (s) => { const x = s.cash * 0.5; s.cash = Math.round(s.cash - x); s.invested = Math.round(s.invested * 0.6 + x * 0.5); } } } ] },
  { id: 'crash_after', cat: 'money', age: [24, 98], w: 0, if: (s) => s.invested > 0, choices: [
    { id: 'smile', fx: { hap: 8, do: (s) => { s.invested = Math.round(s.invested * 1.75); } } },
    { id: 'cash', fx: { hap: 5, do: (s) => { s.cash += Math.round(s.invested * 1.7); s.invested = 0; } } } ] },
  { id: 'tax_letter', cat: 'money', age: [21, 85], w: 1.1, cd: 18, if: (s) => s.lastYear.income > 15000, vars: (s) => ({ amt: nice(Math.max(300, s.lastYear.income * range(s, 0.03, 0.09))) }), choices: [
    { id: 'honest', p: 0.4, fx: { amt: 1, hap: 5 }, lose: { amt: -1, hap: -3 } },
    { id: 'creative', p: 0.6, fx: { amt: 2, hap: 2, flag: 'tax_trick' }, lose: { amt: -3.5, rep: -6, hap: -7 } },
    { id: 'expert', fx: { cash: -300, amt: 0.6, int: 1 } } ] },
  { id: 'car_dies', cat: 'money', age: [19, 80], w: 1.1, cd: 16, vars: (s) => ({ amt: nice(range(s, 900, 3800)) }), choices: [
    { id: 'repair', fx: { amt: -1, hap: -2 } },
    { id: 'self', p: ['int', 0.4], fx: { cash: -140, con: 6, hap: 4 }, lose: { amt: -1.4, hap: -5 } },
    { id: 'bike', fx: { hp: 5, hap: 1 } } ] },
  { id: 'dream_buy', cat: 'money', age: [20, 75], w: 1.1, cd: 20, if: (s) => s.cash > 9000, vars: (s) => ({ amt: nice(Math.min(180000, s.cash * 0.3)) }), choices: [
    { id: 'buy', fx: { amt: -1, hap: 9, app: 2 } },
    { id: 'walk', fx: { int: 1, hap: -1 } },
    { id: 'someone', fx: { amt: -0.5, hap: 7, rep: 2 } } ] },
  { id: 'rich_strangers', cat: 'money', age: [25, 90], w: 1.8, cd: 15, if: (s) => netWorth(s) > 600000, cast: { n: 'new:acquaintance' }, choices: [
    { id: 'fund', fx: { cash: -30000, rep: 12, hap: 8 } },
    { id: 'suspicious', fx: { hap: -4, int: 2, rel: { n: -10 } } },
    { id: 'listen', p: 0.4, fx: { cash: 90000, rel: { n: 16 }, hap: 4 }, lose: { cash: -45000, rel: { n: -35 }, hap: -6 } } ] },
  { id: 'empty_mansion', cat: 'money', age: [30, 95], w: 2, cd: 20, if: (s) => netWorth(s) > 1500000 && s.stats.happiness < 58, choices: [
    { id: 'invite', fx: { hap: 12, cash: -4000, do: (s) => { Object.values(s.chars).forEach((c) => { if (c.alive && ['friend', 'sibling', 'child'].includes(c.kind)) c.rel = Math.min(100, c.rel + 8); }); } } },
    { id: 'buy', fx: { hap: 2, cash: -60000 } },
    { id: 'give', fx: { hap: 13, rep: 12, cash: -200000, major: true } } ] },
  { id: 'lottery', cat: 'fortune', age: [18, 95], w: 0.5, choices: [
    { id: 'check', p: 0.06, fx: { cash: 2400000, hap: 14, major: true }, lose: { cash: 20, hap: 1 } },
    { id: 'give', p: 0.04, fx: { hap: -12, rep: 6 }, lose: { hap: 3, rep: 1 } } ] },

  /* business */
  { id: 'biz_review', cat: 'business', age: [20, 80], w: 2, cd: 10, if: (s) => s.businesses.length > 0, vars: (s) => ({ biz: s.businesses[0]!.name }), choices: [
    { id: 'reply', p: ['con', 0.5], fx: { rep: 6, hap: 3, do: (s) => { s.businesses[0]!.quality += 8; } }, lose: { rep: -5, do: (s) => { s.businesses[0]!.quality -= 8; } } },
    { id: 'fix', fx: { cash: -900, do: (s) => { s.businesses[0]!.quality += 11; } } },
    { id: 'ignore', fx: { do: (s) => { s.businesses[0]!.quality -= 5; } } } ] },
  { id: 'biz_offer', cat: 'business', age: [22, 85], w: 2, cd: 9, if: (s) => s.businesses.some((b) => b.age >= 3 && b.quality > 50), vars: (s) => { const b = [...s.businesses].sort((x, y) => y.value - x.value)[0]!; return { biz: b.name, bizId: b.uid, amt: nice(b.value * range(s, 1.3, 2.1)) }; }, choices: [
    { id: 'sell', fx: { amt: 1, hap: 3, con: 4, milestone: 'bizSold', major: true, do: (s, _c, v) => { s.businesses = s.businesses.filter((b) => b.uid !== v.bizId); } } },
    { id: 'double', p: ['con', 0.35], fx: { amt: 1.5, hap: 10, con: 8, milestone: 'bizSold', major: true, do: (s, _c, v) => { s.businesses = s.businesses.filter((b) => b.uid !== v.bizId); } }, lose: { hap: -3 } },
    { id: 'keep', fx: { con: 4, hap: 4, do: (s, _c, v) => { const b = s.businesses.find((x) => x.uid === v.bizId); if (b) b.quality += 6; } } } ] },
  { id: 'biz_employee', cat: 'business', age: [22, 80], w: 1.8, cd: 14, if: (s) => s.businesses.length > 0, cast: { n: 'new:colleague' }, vars: (s) => ({ biz: s.businesses[0]!.name }), choices: [
    { id: 'chance', p: 0.68, fx: { rel: { n: 32 }, rep: 4, hap: 6, do: (s) => { s.businesses[0]!.quality += 10; } }, lose: { cash: -3000, rel: { n: -20 }, hap: -4 } },
    { id: 'fire', fx: { rel: { n: -35 }, hap: -3 } },
    { id: 'police', fx: { rel: { n: -50 }, hap: -4, rep: 1 } } ] },

  /* housing */
  { id: 'first_place', cat: 'housing', age: [18, 29], w: 3.5, if: (s) => !s.flags.left_home && !ownHome(s), cast: { o: 'parent' }, choices: [
    { id: 'attic', fx: { hap: 8, con: 7, hp: -1, flag: 'left_home', rel: { o: -2 }, major: true } },
    { id: 'shared', fx: { hap: 7, con: 4, flag: 'left_home', major: true } },
    { id: 'stay', fx: { rel: { o: 6 }, con: -3, cash: 900 } } ] },
  { id: 'neighbours', cat: 'housing', age: [19, 85], w: 1.1, cd: 18, if: (s) => !!s.flags.left_home, cast: { n: 'new:acquaintance' }, choices: [
    { id: 'cake', p: ['con', 0.6], fx: { rel: { n: 24 }, hap: 5, kind: { n: 'friend' } }, lose: { rel: { n: 4 }, hap: -1 } },
    { id: 'broom', fx: { rel: { n: -16 }, hap: -2 } },
    { id: 'join', fx: { hap: 8, hp: -2, rel: { n: 20 }, kind: { n: 'friend' } } } ] },
  { id: 'burst_pipe', cat: 'housing', age: [22, 90], w: 1.2, cd: 16, if: (s) => !!ownHome(s), vars: (s) => ({ amt: nice(range(s, 1800, 9000)) }), choices: [
    { id: 'plumber', fx: { amt: -1, hap: -2 } },
    { id: 'self', p: ['int', 0.4], fx: { cash: -200, con: 7, hap: 3 }, lose: { amt: -1.7, hap: -6 } },
    { id: 'bucket', fx: { hap: -5, do: (s) => { const h = ownHome(s); if (h) h.value = nice(h.value * 0.93); } } } ] },
  { id: 'wall_find', cat: 'housing', age: [22, 90], w: 0.9, if: (s) => !!ownHome(s), choices: [
    { id: 'search', fx: { hap: 9, rep: 5, int: 2 } },
    { id: 'keep', fx: { cash: 6500, hap: -2 } },
    { id: 'back', fx: { hap: 4 } } ] },
  { id: 'childhood_home', cat: 'housing', age: [35, 90], w: 1, choices: [
    { id: 'ring', p: 0.7, fx: { hap: 11 }, lose: { hap: -2 } },
    { id: 'buy', if: (s) => s.cash > 90000, fx: { cash: -90000, hap: 15, major: true, do: (s) => { s.properties.push({ uid: `h${s.nextUid++}`, type: 'terraced', value: 390000, mortgage: 300000, bought: s.age, rented: !!ownHome(s) }); } } },
    { id: 'drive', fx: { hap: -2, int: 1 } } ] },
];
void jobVar;
