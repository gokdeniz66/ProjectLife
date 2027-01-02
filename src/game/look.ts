import type { Feel, Mood } from '../audio/tracks';
import { HITS } from '../content/assets';
import { eventById } from '../content/events';
import { crimeRank } from '../engine/core';
import { netWorth } from '../engine/money';
import { childrenOf, partnerOf } from '../engine/people';
import type { Character, CineType, GameState, HistoryEntry } from '../engine/types';
import { her, type Gear } from '../scenes/kit';
import type { SceneId } from '../scenes/paint';
import type { Sfx } from '../audio/sfx';

/** What this life feels like right now. Drives the accent colour, and the music off the shadow path. */
export function moodFor(s: GameState): Feel {
  if (!s.alive) return 'death';
  const cat = s.current ? eventById(s.current.id)?.cat : undefined;
  if (s.prison || s.stats.happiness < 24 || s.stats.health < 14) return 'collapse';
  if (cat === 'crime' || cat === 'police' || crimeRank(s) >= 3 || s.crime.heat > 45) return 'crime';
  const p = partnerOf(s);
  if (cat === 'marriage' || (p && s.age - (s.flags.partner_since ?? -9) <= 1) || (p && s.age - (s.flags.married_at ?? -9) <= 1)) return 'romance';
  if (s.lifestyle === 'luxury' || netWorth(s) > 1_500_000) return 'luxury';
  return 'normal';
}

/** Living off crime right now, not just one stolen bike years ago. */
export const onShadowPath = (s: GameState) => s.age >= 12 && !s.crime.left && (s.crime.rep >= 5 || !!s.crime.gang || !!s.crime.trap || s.crime.rackets.length > 0);

const CHASED = ['trap_raid', 'trap_rip', 'chase_start', 'chase_end', 'hit_go', 'hit_attempt', 'rip_go', 'rip_trouble', 'mission_go', 'mission_escape', 'snitch_revenge', 'uw_blast', 'uw_rip', 'uw_wrong_back'];
/** Moments that should stay quiet, whatever path you are on. */
const QUIET = ['trap_overdose', 'uw_wrong'];

/** The music: rap beats for as long as you walk the shadow path, and the ordinary score the rest of the time. */
export function musicFor(s: GameState, shown?: HistoryEntry | null): Mood {
  const feel = moodFor(s);
  // While an outcome is on screen its own event still sets the tone.
  const id = shown?.e ?? s.current?.id;
  const ev = id ? eventById(id) : undefined;
  if (!s.alive || s.prison || s.stats.health < 14 || !onShadowPath(s)) return feel;
  if (ev && QUIET.includes(ev.id)) return 'collapse';
  if (ev?.cat === 'marriage') return 'romance';
  if (s.flags.wanted || s.crime.heat > 65 || ev?.cat === 'police' || (ev && CHASED.includes(ev.id))) return 'drill';
  const rank = crimeRank(s);
  const own: Mood = rank >= 5 ? 'boss' : rank >= 3 || s.crime.trap ? 'trap' : 'street';
  // Every few years the other record goes on, so a long career does not sound the same throughout.
  const other: Mood = own === 'trap' ? 'street' : own === 'boss' ? 'trap' : own;
  return Math.floor(s.age / 4) % 2 ? other : own;
}

export const ACCENT: Record<Feel, string> = {
  home: '#e9a15b', normal: '#e9a15b', romance: '#e39a93', crime: '#d86252', luxury: '#dcb967', collapse: '#86a8c9', death: '#d9c3a3', survival: '#8fc0b0',
};

/** How a scene draws this person. */
export const drawn = (c: Character) => (c.gender === 'f' ? her(c.age) : c.age);

/** Jobs you do with your face covered. The quiet ones, such as fraud or a parcel, you do as yourself. */
const MASKED = ['petty_burglary', 'petty_cars', 'mission_guard', 'mission_nerves', 'mission_change', 'mission_witness', 'mission_go', 'mission_escape', 'rip_go', 'rip_loot', 'rip_trouble', 'uw_port'];
const CONTRACT = ['hit_known', 'hit_prep', 'hit_go', 'hit_escape', 'hit_manhunt', ...HITS.map((h) => `hit_${h.id}`)];
export const gearFor = (id: string | undefined): Gear | undefined => (!id ? undefined : MASKED.includes(id) ? 'mask' : CONTRACT.includes(id) ? 'shades' : undefined);

/** `shown` is the outcome on screen, so a disguise stays on until you have read how it went. */
export function sceneFor(s: GameState, shown?: HistoryEntry | null): { id: SceneId; ages: number[]; gear?: Gear } {
  const alone = [s.age];
  const job = shown ? shown.e : s.current?.id;
  const gear = gearFor(job);
  // A big job is never done alone.
  if (gear && (shown || !s.prison)) return { id: 'underworld', ages: gear === 'mask' && !job!.startsWith('petty_') ? [s.age, 34, 27] : alone, gear };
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
  arrest: { scene: 'underworld', mood: 'drill', sfx: 'siren', accent: '#d86252', who: 'self' },
  release: { scene: 'horizon', mood: 'survival', sfx: 'door', accent: '#8fc0b0', who: 'self' },
  survival: { scene: 'hospital', mood: 'survival', sfx: 'heart', accent: '#8fc0b0', who: 'self' },
  ruin: { scene: 'city', mood: 'collapse', sfx: 'glass', accent: '#86a8c9', who: 'self' },
  recovery: { scene: 'suburb', mood: 'survival', sfx: 'good', accent: '#e9a15b', who: 'self' },
  redemption: { scene: 'horizon', mood: 'survival', sfx: 'door', accent: '#8fc0b0', who: 'self' },
  boss: { scene: 'underworld', mood: 'boss', sfx: 'door', accent: '#d86252', who: 'self' },
  farewell: { scene: 'park', mood: 'death', accent: '#d9c3a3', who: 'self' },
  death: { scene: 'horizon', mood: 'death', accent: '#d9c3a3', who: 'self' },
};
