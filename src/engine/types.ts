/** Core data model. Everything here is language-neutral: only ids, numbers and proper names are stored. */

export type StatKey = 'health' | 'happiness' | 'intelligence' | 'confidence' | 'appearance' | 'reputation';
export type Stats = Record<StatKey, number>;
export type Gender = 'm' | 'f';

export type Category =
  | 'family' | 'school' | 'friends' | 'bullying' | 'hobby' | 'party' | 'romance' | 'work' | 'money'
  | 'business' | 'housing' | 'marriage' | 'parenting' | 'health' | 'crime' | 'police' | 'prison'
  | 'legal' | 'travel' | 'achievement' | 'fortune' | 'ageing';

export type CharKind =
  | 'mother' | 'father' | 'sibling' | 'grandparent' | 'friend' | 'partner' | 'spouse' | 'ex' | 'child' | 'grandchild'
  | 'colleague' | 'boss' | 'bizpartner' | 'contact' | 'rival' | 'inmate' | 'acquaintance' | 'mentor';

export type Trait =
  | 'loyal' | 'jealous' | 'funny' | 'ambitious' | 'reckless' | 'gentle' | 'proud' | 'secretive'
  | 'generous' | 'stubborn' | 'anxious' | 'charming';

export interface Memory {
  age: number;
  /** Event or action id plus choice id; text is looked up in the active language. */
  e: string;
  c?: string;
  tone: 1 | -1;
}

export interface Character {
  id: string;
  first: string;
  last: string;
  gender: Gender;
  age: number;
  kind: CharKind;
  /** How this person first entered the story; never changes. */
  origin: CharKind;
  rel: number;
  traits: Trait[];
  memories: Memory[];
  metAge: number;
  lastContact: number;
  alive: boolean;
  diedAtAge?: number;
  estranged?: boolean;
  /** Locked up, abroad, … */
  away?: 'prison' | 'abroad';
}

export type Cast = Record<string, string>;
export type Vars = Record<string, number | string>;

export interface HistoryEntry {
  a: number;
  k: 'event' | 'action';
  e: string;
  c?: string;
  /** 0 = first outcome text, 1 = alternative (failed check) outcome. */
  o: 0 | 1;
  cast?: Cast;
  vars?: Vars;
  d?: Deltas;
  i: number;
  m?: 1;
  /** Happened in passing, in years a short life skipped. */
  q?: 1;
}

export type DeltaKey = StatKey | 'cash' | 'debt' | 'dirty' | 'heat' | 'crim';
export type Deltas = Partial<Record<DeltaKey, number>> & { rel?: Record<string, number> };

export interface PendingEvent {
  uid: number;
  id: string;
  cast: Cast;
  vars: Vars;
}

export interface ScheduledEvent {
  id: string;
  age: number;
  cast: Cast;
  vars: Vars;
}

export type FieldId = 'health' | 'law' | 'tech' | 'business' | 'arts' | 'education' | 'trades';
/** 0 none · 1 primary · 2 secondary · 3 vocational · 4 bachelor · 5 master · 6 doctorate */
export type EduLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface Education {
  level: EduLevel;
  fields: FieldId[];
  grades: number;
  attendance: number;
  current: { program: string; yearsLeft: number } | null;
  done: { program: string; age: number }[];
  droppedOut?: boolean;
}

export interface Job {
  career: string;
  level: number;
  years: number;
  yearsInLevel: number;
  performance: number;
  salary: number;
}

export interface JobRecord {
  career: string;
  level: number;
  from: number;
  to: number | null;
}

export interface PropertyOwned {
  uid: string;
  type: string;
  value: number;
  mortgage: number;
  bought: number;
  rented: boolean;
}

export interface BusinessOwned {
  uid: string;
  type: string;
  name: string;
  value: number;
  quality: number;
  age: number;
  lastProfit: number;
  partner?: string;
  manager?: boolean;
}

export interface Gang {
  name: string;
  leader: boolean;
  members: number;
  loyalty: number;
  territory: number;
  rival: string;
  tension: number;
  joined: number;
}

export interface Trap {
  city: string;
  /** Index into TRAPS. */
  size: number;
  secure: string[];
  /** Street value of what is lying there. */
  stock: number;
  /** How much the hired cook could tell. */
  talk: number;
  since: number;
}

export interface CrimeState {
  rep: number;
  heat: number;
  dirty: number;
  gang: Gang | null;
  rackets: string[];
  convictions: { age: number; charge: string; years: number; fine: number }[];
  crimes: number;
  missions: number;
  trap: Trap | null;
  left: boolean;
}

export interface PrisonState {
  yearsLeft: number;
  sentence: number;
  behaviour: number;
  respect: number;
  since: number;
}

export type Lifestyle = 'frugal' | 'normal' | 'luxury';

export type CineType =
  | 'born' | 'childBorn' | 'wedding' | 'graduation' | 'business' | 'wealth' | 'promotion' | 'fame' | 'arrest'
  | 'release' | 'survival' | 'ruin' | 'recovery' | 'redemption' | 'boss' | 'farewell' | 'death';

export interface Cine {
  type: CineType;
  cast?: Cast;
  vars?: Vars;
}

export interface Milestone {
  age: number;
  key: string;
  cast?: Cast;
  vars?: Vars;
}

export interface YearSummary {
  income: number;
  taxes: number;
  expenses: number;
  net: number;
}

/** A full life goes year by year; a short one jumps from moment to moment. */
export type Mode = 'full' | 'short';

export interface GameState {
  v: number;
  /** Missing in saves from before the short mode: those are full lives. */
  mode?: Mode;
  /** Age at which the latest jump of a short life started. */
  leapFrom?: number;
  id: string;
  name: string;
  surname: string;
  rng: number;
  nextUid: number;
  birthYear: number;
  hometown: string;
  age: number;
  alive: boolean;
  death?: { cause: string; age: number };
  familyWealth: 0 | 1 | 2;
  stats: Stats;
  addiction: number;
  illness: string | null;
  cash: number;
  debt: number;
  invested: number;
  peakWealth: number;
  lowWealth: number;
  lifestyle: Lifestyle;
  lastYear: YearSummary;
  properties: PropertyOwned[];
  businesses: BusinessOwned[];
  bankruptcies: number;
  fame: number;
  education: Education;
  job: Job | null;
  jobHistory: JobRecord[];
  retired: boolean;
  pension: number;
  crime: CrimeState;
  prison: PrisonState | null;
  prisonYears: number;
  chars: Record<string, Character>;
  /** flag -> age at which it was set (or a counter). */
  flags: Record<string, number>;
  seen: Record<string, number>;
  history: HistoryEntry[];
  scheduled: ScheduledEvent[];
  current: PendingEvent | null;
  planned: number;
  resolved: number;
  yearCats: Category[];
  energy: number;
  cines: Cine[];
  milestones: Milestone[];
  achievements: string[];
  wealthLog: number[];
  happyLog: number[];
  createdAt: number;
  updatedAt: number;
}

export type Need =
  | 'cash' | 'int' | 'con' | 'rep' | 'crew' | 'skill';

/** Data-driven consequence block. Numbers are deltas. */
export interface Fx {
  hp?: number; hap?: number; int?: number; con?: number; app?: number; rep?: number;
  cash?: number;
  /** Multiplier on vars.amt, added to cash. */
  amt?: number;
  /** Multiplier on vars.amt, added to debt. */
  amtDebt?: number;
  /** Multiplier on vars.amt, added to dirty money. */
  amtDirty?: number;
  debt?: number;
  dirty?: number;
  heat?: number;
  crim?: number;
  grades?: number;
  attend?: number;
  perf?: number;
  fame?: number;
  addict?: number;
  loyal?: number;
  terr?: number;
  tension?: number;
  respect?: number;
  behave?: number;
  rel?: Record<string, number>;
  kind?: Record<string, CharKind>;
  flag?: string | string[];
  unflag?: string | string[];
  /** [eventId, minYears, maxYears] – 0 means this same year, straight after this event. */
  next?: [string, number, number] | [string, number, number][];
  cine?: CineType;
  milestone?: string;
  die?: string;
  major?: boolean;
  do?: (s: GameState, cast: Cast, vars: Vars) => void;
}

export type CheckStat = 'int' | 'con' | 'app' | 'rep' | 'hp' | 'hap' | 'street' | 'luck';

export interface ChoiceDef {
  id: string;
  /** Hidden when false. */
  if?: (s: GameState, cast: Cast, vars: Vars) => boolean;
  /** Shown but disabled when false; `why` is a translation key under ui:need. */
  need?: { ok: (s: GameState, cast: Cast, vars: Vars) => boolean; why: Need };
  /** Either a fixed chance or [stat, base chance at stat 50]. */
  p?: number | [CheckStat, number] | ((s: GameState, cast: Cast, vars: Vars) => number);
  fx?: Fx;
  /** Consequences when the check fails. */
  lose?: Fx;
}

export interface EventDef {
  id: string;
  cat: Category;
  age: [number, number];
  /** Selection weight. 0 = only through `next` or a system. */
  w?: number | ((s: GameState) => number);
  /** Years before it may return. Omitted = once per life. */
  cd?: number;
  where?: 'free' | 'prison' | 'any';
  if?: (s: GameState) => boolean;
  /** role name -> character query, see people.ts */
  cast?: Record<string, string>;
  vars?: (s: GameState, cast: Cast) => Vars;
  choices: ChoiceDef[];
}
