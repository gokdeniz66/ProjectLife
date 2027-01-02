import { bizValue, netWorth } from '../engine/money';
import { all, childrenOf, living, partnerOf } from '../engine/people';
import { crimeRank } from '../engine/core';
import type { GameState } from '../engine/types';

export interface AchievementDef { id: string; group: 'life' | 'love' | 'work' | 'money' | 'crime' | 'end'; test: (s: GameState) => boolean }

const dead = (s: GameState) => !s.alive;
/** Names and descriptions live in the translation files under ui:ach.<id>. */
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first_steps', group: 'life', test: (s) => s.age >= 1 },
  { id: 'teen', group: 'life', test: (s) => s.age >= 13 },
  { id: 'adult', group: 'life', test: (s) => s.age >= 18 },
  { id: 'half_century', group: 'life', test: (s) => s.age >= 50 },
  { id: 'centenarian', group: 'life', test: (s) => s.age >= 100 },
  { id: 'radiant', group: 'life', test: (s) => s.age >= 30 && s.stats.happiness >= 90 },
  { id: 'genius', group: 'life', test: (s) => s.stats.intelligence >= 94 },
  { id: 'fit', group: 'life', test: (s) => s.age >= 60 && s.stats.health >= 80 },
  { id: 'survivor', group: 'life', test: (s) => !!s.flags.survived },
  { id: 'clean', group: 'life', test: (s) => !!s.flags.sober },
  { id: 'graduate', group: 'work', test: (s) => s.education.level >= 4 },
  { id: 'doctor', group: 'work', test: (s) => s.education.level >= 6 },
  { id: 'first_job', group: 'work', test: (s) => s.jobHistory.length > 0 },
  { id: 'top', group: 'work', test: (s) => s.job?.level === 4 },
  { id: 'many_hats', group: 'work', test: (s) => new Set(s.jobHistory.map((j) => j.career)).size >= 5 },
  { id: 'famous', group: 'work', test: (s) => s.fame >= 60 },
  { id: 'founder', group: 'work', test: (s) => !!s.flags.biz_success },
  { id: 'dropout_boss', group: 'work', test: (s) => s.education.level <= 1 && s.age >= 18 && bizValue(s) >= 250000 },
  { id: 'first_love', group: 'love', test: (s) => !!partnerOf(s) },
  { id: 'wed', group: 'love', test: (s) => !!s.flags.married },
  { id: 'golden', group: 'love', test: (s) => !!s.flags.married_at && s.age - s.flags.married_at >= 40 && living(s).some((c) => c.kind === 'spouse') },
  { id: 'parent', group: 'love', test: (s) => childrenOf(s).length > 0 },
  { id: 'full_house', group: 'love', test: (s) => childrenOf(s).length >= 4 },
  { id: 'grand', group: 'love', test: (s) => all(s).some((c) => c.kind === 'grandchild') },
  { id: 'old_friends', group: 'love', test: (s) => living(s).some((c) => c.origin === 'friend' && c.kind === 'friend' && c.metAge <= 18 && s.age - c.metAge >= 40 && c.rel >= 50) },
  { id: 'reconciled', group: 'love', test: (s) => !!s.flags.reconciled },
  { id: 'homeowner', group: 'money', test: (s) => s.properties.length > 0 },
  { id: 'landlord', group: 'money', test: (s) => s.properties.filter((p) => p.rented).length >= 3 },
  { id: 'millionaire', group: 'money', test: (s) => netWorth(s) >= 1e6 },
  { id: 'tycoon', group: 'money', test: (s) => netWorth(s) >= 5e7 },
  { id: 'billionaire', group: 'money', test: (s) => netWorth(s) >= 1e9 },
  { id: 'phoenix', group: 'money', test: (s) => !!s.flags.recovered },
  { id: 'rock_bottom', group: 'money', test: (s) => s.bankruptcies > 0 },
  { id: 'first_crime', group: 'crime', test: (s) => s.crime.crimes > 0 },
  { id: 'made', group: 'crime', test: (s) => !!s.crime.gang },
  { id: 'heist', group: 'crime', test: (s) => !!s.flags.won_bank },
  { id: 'trap', group: 'crime', test: (s) => !!s.flags.traps },
  { id: 'escaped', group: 'crime', test: (s) => !!s.flags.escaped },
  { id: 'kingpin', group: 'crime', test: (s) => crimeRank(s) === 6 },
  { id: 'ghost', group: 'crime', test: (s) => !!s.flags.new_identity },
  { id: 'glass', group: 'crime', test: (s) => !!s.prison && !!s.flags.ebi },
  { id: 'inside', group: 'crime', test: (s) => !!s.prison },
  { id: 'redeemed', group: 'crime', test: (s) => !!s.flags.redeemed && s.age - s.flags.redeemed >= 10 && !s.crime.gang },
  { id: 'spotless', group: 'end', test: (s) => dead(s) && s.age >= 60 && s.crime.crimes === 0 && s.crime.convictions.length === 0 },
  { id: 'short_story', group: 'end', test: (s) => dead(s) && s.age < 30 },
  { id: 'rich_alone', group: 'end', test: (s) => dead(s) && netWorth(s) >= 1e6 && !living(s).some((c) => c.rel >= 50) },
  { id: 'poor_loved', group: 'end', test: (s) => dead(s) && netWorth(s) < 20000 && living(s).filter((c) => c.rel >= 65).length >= 5 },
];
