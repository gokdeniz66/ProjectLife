import { chance, clamp, int, pick, rand } from './rng';
import { FEMALE, LAST, MALE, OLD_FEMALE, OLD_MALE } from './names';
import type { Cast, Character, CharKind, GameState, Gender, Trait } from './types';

export const TRAITS: Trait[] = ['loyal', 'jealous', 'funny', 'ambitious', 'reckless', 'gentle', 'proud', 'secretive', 'generous', 'stubborn', 'anxious', 'charming'];

export const all = (s: GameState) => Object.values(s.chars);
export const living = (s: GameState) => all(s).filter((c) => c.alive);
export const byKind = (s: GameState, ...k: CharKind[]) => living(s).filter((c) => k.includes(c.kind));
export const partnerOf = (s: GameState) => byKind(s, 'spouse', 'partner')[0] ?? null;
export const spouseOf = (s: GameState) => byKind(s, 'spouse')[0] ?? null;
export const childrenOf = (s: GameState) => all(s).filter((c) => c.kind === 'child');
export const parentsOf = (s: GameState) => byKind(s, 'mother', 'father');
export const isFamily = (k: CharKind) => ['mother', 'father', 'sibling', 'grandparent', 'child', 'grandchild', 'spouse'].includes(k);
export const has = (c: Character, t: Trait) => c.traits.includes(t);

export interface NewChar {
  gender?: Gender;
  age?: number;
  last?: string;
  rel?: number;
}

export function addChar(s: GameState, kind: CharKind, o: NewChar = {}): Character {
  const gender: Gender = o.gender ?? (chance(s, 0.5) ? 'm' : 'f');
  const age = o.age ?? Math.max(0, s.age + int(s, -2, 2));
  const used = new Set(living(s).map((c) => c.first));
  const pool = age > 58 ? (gender === 'm' ? OLD_MALE : OLD_FEMALE) : gender === 'm' ? MALE : FEMALE;
  const free = pool.filter((n) => !used.has(n) && n !== s.name);
  const t1 = pick(s, TRAITS);
  let t2 = pick(s, TRAITS);
  if (t2 === t1) t2 = TRAITS[(TRAITS.indexOf(t1) + 5) % TRAITS.length]!;
  const c: Character = {
    id: `c${s.nextUid++}`,
    first: pick(s, free.length ? free : pool),
    last: o.last ?? pick(s, LAST),
    gender,
    age,
    kind,
    origin: kind,
    rel: o.rel ?? int(s, 45, 65),
    traits: [t1, t2],
    memories: [],
    metAge: s.age,
    lastContact: s.age,
    alive: true,
  };
  s.chars[c.id] = c;
  return c;
}

/** The player is a man who falls for women, so every love in the game is one. */
export const LOVE: Gender = 'f';

const inTouch = (c: Character) => c.alive && !c.estranged && !c.away;

/** Living characters matching a role query, most meaningful first. */
export function query(s: GameState, q: string): Character[] {
  const L = living(s);
  const k = (...kinds: CharKind[]) => L.filter((c) => kinds.includes(c.kind));
  switch (q) {
    case 'mother': return k('mother');
    case 'father': return k('father');
    case 'parent': return k('mother', 'father');
    case 'sibling': return k('sibling');
    case 'grandparent': return k('grandparent');
    case 'friend': return k('friend').filter(inTouch);
    case 'bestfriend': return k('friend').filter((c) => inTouch(c) && c.rel >= 60).sort((a, b) => b.rel - a.rel).slice(0, 1);
    case 'oldfriend': return L.filter((c) => ['friend', 'acquaintance'].includes(c.kind) && c.origin === 'friend' && c.metAge < 20 && s.age - c.lastContact >= 6);
    case 'lostfriend': return L.filter((c) => c.origin === 'friend' && (c.estranged || c.rel < 30));
    case 'partner': return k('partner', 'spouse').filter((c) => !c.away);
    case 'lover': return k('partner').filter((c) => !c.away);
    case 'spouse': return k('spouse').filter((c) => !c.away);
    case 'ex': return k('ex').filter((c) => c.gender === LOVE);
    case 'child': return k('child');
    case 'baby': return k('child').filter((c) => c.age <= 3);
    case 'kid': return k('child').filter((c) => c.age >= 4 && c.age <= 12);
    case 'teen': return k('child').filter((c) => c.age >= 13 && c.age <= 18);
    case 'grownchild': return k('child').filter((c) => c.age >= 19);
    case 'grandchild': return k('grandchild');
    case 'colleague': return k('colleague').filter(inTouch);
    case 'boss': return k('boss');
    case 'bizpartner': return k('bizpartner').filter(inTouch);
    case 'contact': return k('contact').filter((c) => !c.away);
    case 'rival': return k('rival').filter((c) => !c.away);
    case 'schoolrival': return k('rival').filter((c) => c.metAge < 18 && !c.away);
    case 'inmate': return k('inmate');
    case 'exinmate': return k('inmate', 'contact').filter((c) => c.origin === 'inmate');
    case 'mentor': return k('mentor');
    case 'closest': return L.filter((c) => c.rel >= 35 && c.kind !== 'acquaintance' && c.kind !== 'rival').sort((a, b) => b.rel - a.rel).slice(0, 1);
    case 'flame': return L.filter((c) => c.gender === LOVE && c.kind === 'acquaintance' && c.origin === 'acquaintance' && c.memories.length > 0 && Math.abs(c.age - s.age) < 12);
    default: return [];
  }
}

function createFor(s: GameState, spec: string): Character {
  const [kindRaw, mod] = spec.split(':') as [string, string | undefined];
  const kind = (kindRaw === 'bestfriend' ? 'friend' : kindRaw) as CharKind;
  const o: NewChar = {};
  if (mod === 'love') {
    o.gender = LOVE;
    o.age = Math.max(s.age < 18 ? s.age : 18, s.age + int(s, -4, 4));
    o.rel = 50;
  } else if (mod === 'young') o.age = Math.max(6, s.age - int(s, 18, 35));
  else if (mod === 'sixteen') o.age = 16;
  else if (mod === 'peer') o.age = s.age;
  else if (mod === 'grown') o.age = int(s, 19, 27);
  else if (mod === 'old') o.age = int(s, 64, 80);
  else if (kind === 'boss' || kind === 'mentor') o.age = Math.min(66, Math.max(28, s.age + int(s, 5, 20)));
  else if (kind === 'contact' || kind === 'rival' || kind === 'inmate' || kind === 'colleague' || kind === 'bizpartner')
    o.age = s.age < 18 ? s.age + int(s, 0, 3) : Math.max(18, s.age + int(s, -6, 10));
  return addChar(s, kind, o);
}

/** Whether an event's cast can be filled from the current life. */
export function canCast(s: GameState, spec: Record<string, string> | undefined): boolean {
  if (!spec) return true;
  const taken = new Map<string, number>();
  for (const q of Object.values(spec)) {
    if (q.startsWith('new:') || q.endsWith('?')) continue;
    const n = (taken.get(q) ?? 0) + 1;
    if (query(s, q).length < n) return false;
    taken.set(q, n);
  }
  return true;
}

export function buildCast(s: GameState, spec: Record<string, string> | undefined, given: Cast = {}): Cast | null {
  const cast: Cast = { ...given };
  if (!spec) return cast;
  const used = new Set(Object.values(given));
  for (const [role, raw] of Object.entries(spec)) {
    if (cast[role]) continue;
    if (raw.startsWith('new:')) {
      cast[role] = createFor(s, raw.slice(4)).id;
    } else {
      const optional = raw.endsWith('?');
      const q = optional ? raw.slice(0, -1) : raw;
      const found = query(s, q.split(':')[0]!).filter((c) => !used.has(c.id));
      if (!found.length) {
        if (!optional) return null;
        cast[role] = createFor(s, q).id;
      } else {
        // People with shared history are likelier to show up again.
        const weights = found.map((c) => 1 + c.memories.length * 0.8 + c.rel / 50);
        let r = rand(s) * weights.reduce((a, b) => a + b, 0);
        let chosen = found[0]!;
        for (let i = 0; i < found.length; i++) {
          r -= weights[i]!;
          if (r <= 0) { chosen = found[i]!; break; }
        }
        cast[role] = chosen.id;
      }
    }
    used.add(cast[role]!);
  }
  return cast;
}

export function changeRel(s: GameState, id: string, delta: number): number {
  const c = s.chars[id];
  if (!c || !c.alive) return 0;
  const before = c.rel;
  let d = delta;
  if (d < 0 && has(c, 'loyal')) d *= 0.75;
  if (d < 0 && has(c, 'proud')) d *= 1.2;
  if (d > 0 && has(c, 'stubborn')) d *= 0.8;
  c.rel = clamp(Math.round(c.rel + d));
  c.lastContact = s.age;
  if (c.rel >= 35) c.estranged = false;
  if (c.rel <= 8 && c.kind !== 'partner' && c.kind !== 'spouse') c.estranged = true;
  return c.rel - before;
}

export function setKind(s: GameState, id: string, kind: CharKind) {
  const c = s.chars[id];
  if (c) {
    c.kind = kind;
    c.estranged = false;
  }
}

/** Yearly chance of dying, by age; a smoothed life table. */
export const mortality = (age: number) => (age < 35 ? 0.0006 : Math.min(0.6, 0.00005 * Math.exp(0.088 * age)));

/** Ages every character one year. Returns those who died. */
export function agePeople(s: GameState): Character[] {
  const dead: Character[] = [];
  for (const c of living(s)) {
    c.age += 1;
    if (!isFamily(c.kind) && c.kind !== 'partner' && s.age - c.lastContact >= 1) {
      c.rel = clamp(c.rel - (c.rel > 70 ? 1 : 2));
      if (c.kind === 'colleague' && !s.job) c.kind = 'acquaintance';
      if (c.kind === 'friend' && c.rel < 22) c.estranged = true;
    } else if (isFamily(c.kind) && s.age >= 18 && s.age - c.lastContact >= 2) {
      c.rel = clamp(c.rel - 1);
    }
    const factor = c.kind === 'contact' || c.kind === 'rival' ? 4 : 1;
    if (c.age > 30 && chance(s, mortality(c.age) * factor)) {
      c.alive = false;
      c.diedAtAge = s.age;
      dead.push(c);
    }
  }
  return dead;
}
