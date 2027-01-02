export interface PropertyDef { id: string; price: number; upkeep: number; joy: number }
export const PROPERTIES: PropertyDef[] = [
  { id: 'studio', price: 145000, upkeep: 2200, joy: 2 },
  { id: 'apartment', price: 265000, upkeep: 3600, joy: 3 },
  { id: 'terraced', price: 390000, upkeep: 5200, joy: 4 },
  { id: 'canal', price: 1150000, upkeep: 15000, joy: 6 },
  { id: 'villa', price: 2900000, upkeep: 42000, joy: 7 },
  { id: 'island', price: 14500000, upkeep: 260000, joy: 9 },
];
export const propertyById = (id: string) => PROPERTIES.find((p) => p.id === id)!;

export interface BusinessDef { id: string; cost: number; margin: number; risk: number; key: 'intelligence' | 'confidence' | 'reputation'; field?: string }
export const BUSINESSES: BusinessDef[] = [
  { id: 'webshop', cost: 8000, margin: 0.34, risk: 0.5, key: 'intelligence' },
  { id: 'cafe', cost: 45000, margin: 0.24, risk: 0.35, key: 'confidence' },
  { id: 'garage', cost: 60000, margin: 0.22, risk: 0.22, key: 'reputation' },
  { id: 'studio', cost: 95000, margin: 0.38, risk: 0.55, key: 'intelligence' },
  { id: 'restaurant', cost: 160000, margin: 0.26, risk: 0.42, key: 'reputation' },
  { id: 'label', cost: 380000, margin: 0.36, risk: 0.65, key: 'confidence' },
  { id: 'developer', cost: 1200000, margin: 0.27, risk: 0.45, key: 'reputation' },
];
export const businessById = (id: string) => BUSINESSES.find((b) => b.id === id)!;

/** `charge` is what an arrest over it is called; a `front` also makes dirty money easier to launder. */
export interface RacketDef { id: string; cost: number; income: number; heat: number; rank: number; charge: string; front?: boolean }
/** Illegal operations exist only as abstract numbers: set-up cost, yearly dirty income and attention. */
export const RACKETS: RacketDef[] = [
  { id: 'fencing', cost: 4000, income: 14000, heat: 3, rank: 2, charge: 'theft' },
  { id: 'protection', cost: 9000, income: 34000, heat: 6, rank: 3, charge: 'extortion' },
  { id: 'cars', cost: 18000, income: 50000, heat: 7, rank: 3, charge: 'theft' },
  { id: 'gambling', cost: 32000, income: 78000, heat: 6, rank: 4, charge: 'fraud' },
  { id: 'nightclub', cost: 75000, income: 120000, heat: 5, rank: 4, charge: 'fraud', front: true },
  { id: 'substances', cost: 55000, income: 165000, heat: 11, rank: 4, charge: 'trafficking' },
  { id: 'smuggling', cost: 140000, income: 360000, heat: 12, rank: 5, charge: 'trafficking' },
];
export const racketById = (id: string) => RACKETS.find((r) => r.id === id)!;

export interface PettyDef { id: string; rank: number; min: number; max: number; base: number; heat: number; rep: number; years: [number, number]; minAge: number; charge: string; /** What it costs in good name. */ good?: number }
export const PETTY: PettyDef[] = [
  { id: 'shoplift', rank: 0, min: 20, max: 180, base: 0.72, heat: 4, rep: 1, years: [0, 0], minAge: 10, charge: 'theft' },
  { id: 'lookout', rank: 0, min: 20, max: 150, base: 0.84, heat: 2, rep: 1, years: [0, 0], minAge: 12, charge: 'theft' },
  { id: 'bikes', rank: 0, min: 60, max: 400, base: 0.66, heat: 5, rep: 2, years: [0, 0], minAge: 13, charge: 'theft' },
  { id: 'pickpocket', rank: 0, min: 40, max: 450, base: 0.6, heat: 5, rep: 2, years: [0, 1], minAge: 12, charge: 'theft' },
  { id: 'parcel', rank: 1, min: 250, max: 1500, base: 0.74, heat: 5, rep: 2, years: [0, 1], minAge: 15, charge: 'trafficking' },
  { id: 'fence', rank: 1, min: 300, max: 2200, base: 0.68, heat: 5, rep: 2, years: [0, 1], minAge: 15, charge: 'theft' },
  { id: 'tickets', rank: 1, min: 400, max: 3000, base: 0.64, heat: 5, rep: 2, years: [0, 1], minAge: 16, charge: 'fraud' },
  { id: 'scam', rank: 1, min: 500, max: 6000, base: 0.58, heat: 7, rep: 3, years: [0, 2], minAge: 16, charge: 'fraud' },
  { id: 'debts', rank: 2, min: 1500, max: 8000, base: 0.62, heat: 7, rep: 6, years: [0, 2], minAge: 18, charge: 'extortion', good: 4 },
  { id: 'burglary', rank: 2, min: 1500, max: 12000, base: 0.52, heat: 10, rep: 4, years: [1, 3], minAge: 16, charge: 'burglary' },
  { id: 'cars', rank: 2, min: 4000, max: 20000, base: 0.5, heat: 15, rep: 4, years: [1, 3], minAge: 18, charge: 'theft' },
  { id: 'fraud', rank: 2, min: 5000, max: 42000, base: 0.47, heat: 12, rep: 5, years: [1, 4], minAge: 20, charge: 'fraud' },
];
/** People with a uniform or a pass, who look the other way for a price. */
export const CONTACTS: { id: string; cost: number; rank: number; base: number }[] = [
  { id: 'dock', cost: 12000, rank: 2, base: 0.78 },
  { id: 'customs', cost: 30000, rank: 3, base: 0.68 },
  { id: 'cop', cost: 40000, rank: 3, base: 0.62 },
];
export const PHONES = 15000;
export const pettyById = (id: string) => PETTY.find((p) => p.id === id)!;

export interface MissionDef { id: string; rank: number; stake: number; min: number; max: number; base: number; heat: number; rep: number; years: [number, number]; charge: string; /** First story moment, when it is not the usual table and plan. */ start?: string }
export const MISSIONS: MissionDef[] = [
  { id: 'race', rank: 2, stake: 8000, min: 20000, max: 60000, base: 0.5, heat: 12, rep: 7, years: [0, 1], charge: 'racing', start: 'mission_race' },
  { id: 'cargo', rank: 2, stake: 3000, min: 25000, max: 80000, base: 0.5, heat: 16, rep: 8, years: [2, 4], charge: 'robbery' },
  { id: 'jewel', rank: 3, stake: 12000, min: 90000, max: 320000, base: 0.42, heat: 24, rep: 12, years: [3, 6], charge: 'robbery' },
  { id: 'paper', rank: 3, stake: 18000, min: 120000, max: 480000, base: 0.44, heat: 20, rep: 10, years: [2, 5], charge: 'robbery' },
  { id: 'art', rank: 4, stake: 25000, min: 200000, max: 700000, base: 0.4, heat: 27, rep: 14, years: [3, 7], charge: 'burglary' },
  { id: 'transport', rank: 4, stake: 35000, min: 350000, max: 1200000, base: 0.36, heat: 33, rep: 16, years: [5, 10], charge: 'robbery' },
  { id: 'bank', rank: 4, stake: 40000, min: 400000, max: 1600000, base: 0.34, heat: 36, rep: 18, years: [6, 11], charge: 'robbery' },
  { id: 'port', rank: 5, stake: 150000, min: 1500000, max: 6000000, base: 0.32, heat: 42, rep: 22, years: [7, 14], charge: 'robbery' },
  { id: 'casino', rank: 6, stake: 250000, min: 2500000, max: 8000000, base: 0.3, heat: 46, rep: 24, years: [8, 15], charge: 'robbery' },
];
export const missionById = (id: string) => MISSIONS.find((m) => m.id === id)!;

/** A sentence of this many years is a life sentence. */
export const LIFE = 99;
export const isLife = (years: number) => years >= LIFE - 9;

export interface HitDef { id: string; pay: number; /** Criminal standing needed before anyone asks you. */ rep: number; base: number; heat: number; crim: number; /** Contracts carried out before this one is offered. */ hits?: number; once?: boolean }
/** Contracts on people: only a price, a chance and what it stirs up. */
export const HITS: HitDef[] = [
  { id: 'snitch', pay: 25000, rep: 30, base: 0.6, heat: 14, crim: 6 },
  { id: 'debtor', pay: 40000, rep: 30, base: 0.66, heat: 12, crim: 4 },
  { id: 'rival', pay: 120000, rep: 42, base: 0.48, heat: 20, crim: 10 },
  { id: 'cop', pay: 300000, rep: 55, base: 0.42, heat: 60, crim: 10 },
  { id: 'witness', pay: 750000, rep: 68, base: 0.32, heat: 40, crim: 14 },
  { id: 'don', pay: 3000000, rep: 80, base: 0.24, heat: 45, crim: 20, hits: 3, once: true },
];
export const hitById = (id: string) => HITS.find((h) => h.id === id)!;

export interface TrapDef { id: string; cost: number; rank: number; /** Worth of one round in the kitchen. */ yield: number; /** Most it can hold. */ room: number; heat: number; years: [number, number]; /** What a rival's house of this size has lying around. */ loot: [number, number] }
/** Trap houses, from small to large. Bigger earns more and stands out more. */
export const TRAPS: TrapDef[] = [
  { id: 'squat', cost: 4000, rank: 2, yield: 9000, room: 25000, heat: 3, years: [1, 3], loot: [5000, 20000] },
  { id: 'rowhouse', cost: 35000, rank: 3, yield: 34000, room: 90000, heat: 6, years: [2, 5], loot: [30000, 90000] },
  { id: 'warehouse', cost: 160000, rank: 4, yield: 110000, room: 280000, heat: 10, years: [4, 8], loot: [90000, 280000] },
];
export interface SecureDef { id: string; cost: number }
export const SECURITY: SecureDef[] = [{ id: 'camera', cost: 3000 }, { id: 'lookout', cost: 6000 }, { id: 'exit', cost: 9000 }, { id: 'door', cost: 14000 }];
