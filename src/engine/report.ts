import { equity, netWorth } from './money';
import { all, childrenOf, living } from './people';
import { crimeRank } from './core';
import type { Character, EduLevel, GameState, HistoryEntry, JobRecord, Milestone, Mode } from './types';

export type Archetype =
  | 'kingpin' | 'redeemed' | 'outlaw' | 'star' | 'tycoon' | 'scholar' | 'matriarch' | 'beloved' | 'phoenix'
  | 'solitary' | 'brief' | 'worker' | 'wanderer';

/** Everything the final report shows, derived only from what was actually saved. */
export interface Report {
  id: string;
  mode: Mode;
  name: string;
  age: number;
  born: number;
  cause: string;
  archetype: Archetype;
  score: number;
  netWorth: number;
  peakWealth: number;
  lowWealth: number;
  assets: number;
  debt: number;
  education: EduLevel;
  programs: string[];
  jobs: JobRecord[];
  topJob: JobRecord | null;
  businesses: number;
  convictions: GameState['crime']['convictions'];
  crimes: number;
  missions: number;
  /** Contracts carried out. */
  hits: number;
  prisonYears: number;
  highestRank: number;
  marriages: number;
  divorces: number;
  children: number;
  grandchildren: number;
  closest: Character[];
  missing: Character[];
  reputation: number;
  happiness: number;
  decisions: number;
  achievements: string[];
  successes: HistoryEntry[];
  regrets: HistoryEntry[];
  turning: HistoryEntry[];
  milestones: Milestone[];
  wealthLog: number[];
  happyLog: number[];
  finishedAt: number;
}

const spread = (list: HistoryEntry[], n: number) => {
  const seen = new Set<string>();
  const out: HistoryEntry[] = [];
  for (const h of list) {
    if (out.length >= n) break;
    if (seen.has(h.e)) continue;
    seen.add(h.e);
    out.push(h);
  }
  return out.sort((a, b) => a.a - b.a);
};

export function archetypeOf(s: GameState): Archetype {
  const loved = living(s).filter((c) => c.rel >= 60 && c.kind !== 'acquaintance').length;
  const top = s.jobHistory.reduce((m, j) => Math.max(m, j.level), 0);
  const worked = s.jobHistory.reduce((t, r) => t + (r.to ?? s.age) - r.from, 0);
  const rank = crimeRank(s);
  if (rank >= 5) return 'kingpin';
  if (s.flags.redeemed && s.crime.crimes >= 3) return 'redeemed';
  if (s.crime.crimes >= 6 && (rank >= 2 || s.prisonYears >= 3)) return 'outlaw';
  if (s.age < 32) return 'brief';
  if (s.fame >= 55) return 'star';
  if (s.flags.recovered) return 'phoenix';
  if (s.peakWealth >= 2_000_000 && (s.flags.biz_success || top >= 4)) return 'tycoon';
  if (s.education.level >= 6 || s.stats.intelligence >= 90) return 'scholar';
  if (childrenOf(s).length >= 3 && loved >= 4) return 'matriarch';
  if (loved >= 5) return 'beloved';
  if (loved === 0) return 'solitary';
  if (worked >= 25) return 'worker';
  return 'wanderer';
}

export function buildReport(s: GameState, now: number): Report {
  const avgHappy = s.happyLog.reduce((a, b) => a + b, 0) / Math.max(1, s.happyLog.length);
  const weighed = s.history.filter((h) => !h.q && Math.abs(h.i) >= 3);
  const top = [...s.jobHistory].sort((a, b) => b.level - a.level || (b.to ?? s.age) - b.from - ((a.to ?? s.age) - a.from))[0] ?? null;
  const loved = living(s).filter((c) => c.rel >= 60).length;
  const n = netWorth(s);
  const score = Math.round(
    Math.min(30, s.age * 0.3) + avgHappy * 0.3 + Math.min(14, loved * 2) + s.stats.reputation * 0.1
    + Math.max(0, Math.min(10, Math.log10(Math.max(1, n)) * 1.5)) + Math.min(8, s.achievements.length * 0.4)
    - Math.min(18, s.prisonYears * 0.6) - Math.min(20, (s.flags.hits ?? 0) * 4),
  );
  const major = s.history.filter((h) => !h.q && h.k === 'event' && h.m && !h.e.startsWith('sys_last'));
  const turning = spread([...major].sort((a, b) => Math.abs(b.i) - Math.abs(a.i)), 6);
  // A moment is told once: what already counts as a turning point isn't repeated below.
  const rest = weighed.filter((h) => !turning.includes(h));
  return {
    id: s.id,
    mode: s.mode ?? 'full',
    name: `${s.name} ${s.surname}`.trim(),
    age: s.age,
    born: s.birthYear,
    cause: s.death?.cause ?? 'old_age',
    archetype: archetypeOf(s),
    score: Math.min(100, Math.max(0, score)),
    netWorth: n,
    peakWealth: Math.max(s.peakWealth, n),
    lowWealth: s.lowWealth,
    assets: Math.round(equity(s)),
    debt: Math.round(s.debt),
    education: s.education.level,
    programs: s.education.done.map((d) => d.program),
    jobs: s.jobHistory,
    topJob: top,
    businesses: s.milestones.filter((m) => m.key === 'bizStarted').length,
    convictions: s.crime.convictions,
    crimes: s.crime.crimes,
    missions: s.crime.missions,
    hits: s.flags.hits ?? 0,
    prisonYears: s.prisonYears,
    highestRank: s.flags.top_rank ?? crimeRank(s),
    marriages: s.flags.married ?? 0,
    divorces: s.flags.divorced ?? 0,
    children: childrenOf(s).length,
    grandchildren: all(s).filter((c) => c.kind === 'grandchild').length,
    closest: living(s).filter((c) => c.rel >= 45 && c.kind !== 'acquaintance').sort((a, b) => b.rel - a.rel).slice(0, 5),
    missing: living(s).filter((c) => c.rel < 25 && ['mother', 'father', 'sibling', 'child', 'ex', 'friend'].includes(c.kind)).slice(0, 3),
    reputation: Math.round(s.stats.reputation),
    happiness: Math.round(avgHappy),
    decisions: s.history.filter((h) => h.k === 'event' && !h.q).length,
    achievements: s.achievements,
    successes: spread(rest.filter((h) => h.i > 0).sort((a, b) => b.i - a.i), 4),
    regrets: spread(rest.filter((h) => h.i < 0 && !h.e.startsWith('sys_loss') && h.e !== 'sys_diagnosis').sort((a, b) => a.i - b.i), 4),
    turning,
    milestones: s.milestones,
    wealthLog: s.wealthLog,
    happyLog: s.happyLog,
    finishedAt: now,
  };
}
