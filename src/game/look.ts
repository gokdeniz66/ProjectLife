import type { Mood } from '../audio/tracks';
import { eventById } from '../content/events';
import { crimeRank } from '../engine/core';
import { netWorth } from '../engine/money';
import { childrenOf, partnerOf } from '../engine/people';
import type { Character, CineType, GameState } from '../engine/types';
import { her } from '../scenes/kit';
import type { SceneId } from '../scenes/paint';
import type { Sfx } from '../audio/sfx';

/** What this life feels like right now. Drives both the music and the accent colour. */
export function moodFor(s: GameState): Mood {
  if (!s.alive) return 'death';
  const cat = s.current ? eventById(s.current.id)?.cat : undefined;
  if (s.prison || s.stats.happiness < 24 || s.stats.health < 14) return 'collapse';
  if (cat === 'crime' || cat === 'police' || crimeRank(s) >= 3 || s.crime.heat > 45) return 'crime';
  const p = partnerOf(s);
  if (cat === 'marriage' || (p && s.age - (s.flags.partner_since ?? -9) <= 1) || (p && s.age - (s.flags.married_at ?? -9) <= 1)) return 'romance';
  if (s.lifestyle === 'luxury' || netWorth(s) > 1_500_000) return 'luxury';
  return 'normal';
}

export const ACCENT: Record<Mood, string> = {
  home: '#e9a15b', normal: '#e9a15b', romance: '#e39a93', crime: '#d86252', luxury: '#dcb967', collapse: '#86a8c9', death: '#d9c3a3', survival: '#8fc0b0',
};

/** How a scene draws this person. */
export const drawn = (c: Character) => (c.gender === 'f' ? her(c.age) : c.age);

export function sceneFor(s: GameState): { id: SceneId; ages: number[] } {
  const alone = [s.age];
  if (s.prison) return { id: 'prison', ages: alone };
  if (s.age < 4) return { id: 'nursery', ages: alone };
  const cat = s.current ? eventById(s.current.id)?.cat : undefined;
  const partner = partnerOf(s);
  const kids = childrenOf(s).filter((c) => c.alive && c.age < 18 && c.age > 0).map(drawn);
  const together = [s.age, ...(partner && (s.flags.cohabit || cat === 'romance' || cat === 'marriage') ? [drawn(partner)] : []), ...(cat === 'romance' ? [] : kids)];
  if (s.age < 12) return { id: cat === 'school' ? 'school' : 'suburb', ages: alone };
  if (cat === 'crime' || cat === 'police') return { id: 'underworld', ages: alone };
  if (cat === 'health' || cat === 'ageing' && s.stats.health < 35) return { id: 'hospital', ages: alone };
  if (s.age < 18) return { id: cat === 'family' ? 'suburb' : cat === 'party' || cat === 'romance' ? 'city' : 'school', ages: alone };
  if (cat === 'marriage') return { id: 'altar', ages: [s.age, partner ? drawn(partner) : her(s.age)] };
  if (cat === 'travel') return { id: 'horizon', ages: together.slice(0, 2) };
  if (s.education.current && !['family', 'parenting', 'housing'].includes(cat ?? '')) return { id: 'campus', ages: alone };
  if (s.fame > 45 && (cat === 'work' || cat === 'achievement')) return { id: 'stage', ages: alone };
  if (cat === 'work' || cat === 'business') return { id: (s.job && s.job.level >= 2) || s.businesses.length ? 'office' : 'city', ages: alone };
  if (crimeRank(s) >= 3 && !cat) return { id: 'underworld', ages: alone };
  if (netWorth(s) > 1_500_000 || s.lifestyle === 'luxury') return { id: 'luxury', ages: together };
  if (['family', 'parenting', 'housing'].includes(cat ?? '') || (!cat && together.length > 1)) return { id: 'home', ages: together };
  if (s.age >= 64) return { id: 'park', ages: together.slice(0, 2) };
  return { id: 'city', ages: cat === 'romance' ? together : alone };
}

export interface CineLook { scene: SceneId; mood: Mood; sfx?: Sfx; accent: string; who: 'self' | 'pair' | 'none' }
export const CINE: Record<CineType, CineLook> = {
  born: { scene: 'nursery', mood: 'normal', sfx: 'baby', accent: '#e9a15b', who: 'self' },
  childBorn: { scene: 'home', mood: 'romance', sfx: 'baby', accent: '#e9b98a', who: 'pair' },
  wedding: { scene: 'altar', mood: 'romance', sfx: 'bell', accent: '#f0b7a4', who: 'pair' },
  graduation: { scene: 'campus', mood: 'normal', sfx: 'applause', accent: '#e9c07a', who: 'self' },
  business: { scene: 'office', mood: 'luxury', sfx: 'money', accent: '#dcb967', who: 'self' },
  wealth: { scene: 'luxury', mood: 'luxury', sfx: 'money', accent: '#dcb967', who: 'self' },
  promotion: { scene: 'office', mood: 'normal', sfx: 'good', accent: '#e9a15b', who: 'self' },
  fame: { scene: 'stage', mood: 'luxury', sfx: 'flash', accent: '#e9a15b', who: 'self' },
  arrest: { scene: 'underworld', mood: 'crime', sfx: 'siren', accent: '#d86252', who: 'self' },
  release: { scene: 'horizon', mood: 'survival', sfx: 'door', accent: '#8fc0b0', who: 'self' },
  survival: { scene: 'hospital', mood: 'survival', sfx: 'heart', accent: '#8fc0b0', who: 'self' },
  ruin: { scene: 'city', mood: 'collapse', sfx: 'glass', accent: '#86a8c9', who: 'self' },
  recovery: { scene: 'suburb', mood: 'survival', sfx: 'good', accent: '#e9a15b', who: 'self' },
  redemption: { scene: 'horizon', mood: 'survival', sfx: 'door', accent: '#8fc0b0', who: 'self' },
  boss: { scene: 'underworld', mood: 'crime', sfx: 'door', accent: '#d86252', who: 'self' },
  farewell: { scene: 'park', mood: 'death', accent: '#d9c3a3', who: 'self' },
  death: { scene: 'horizon', mood: 'death', accent: '#d9c3a3', who: 'self' },
};
