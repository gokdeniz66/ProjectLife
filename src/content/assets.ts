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

export interface RacketDef { id: string; cost: number; income: number; heat: number; rank: number }
/** Illegal operations exist only as abstract numbers: set-up cost, yearly dirty income and attention. */
export const RACKETS: RacketDef[] = [
  { id: 'fencing', cost: 4000, income: 14000, heat: 3, rank: 2 },
  { id: 'protection', cost: 9000, income: 34000, heat: 6, rank: 3 },
  { id: 'gambling', cost: 32000, income: 78000, heat: 6, rank: 4 },
  { id: 'substances', cost: 55000, income: 165000, heat: 11, rank: 4 },
  { id: 'smuggling', cost: 140000, income: 360000, heat: 12, rank: 5 },
];
export const racketById = (id: string) => RACKETS.find((r) => r.id === id)!;

export interface PettyDef { id: string; rank: number; min: number; max: number; base: number; heat: number; rep: number; years: [number, number]; minAge: number }
export const PETTY: PettyDef[] = [
  { id: 'shoplift', rank: 0, min: 20, max: 180, base: 0.72, heat: 4, rep: 1, years: [0, 0], minAge: 10 },
  { id: 'pickpocket', rank: 0, min: 40, max: 450, base: 0.6, heat: 5, rep: 2, years: [0, 1], minAge: 12 },
  { id: 'fence', rank: 1, min: 300, max: 2200, base: 0.68, heat: 5, rep: 2, years: [0, 1], minAge: 15 },
  { id: 'scam', rank: 1, min: 500, max: 6000, base: 0.58, heat: 7, rep: 3, years: [0, 2], minAge: 16 },
  { id: 'burglary', rank: 2, min: 1500, max: 12000, base: 0.52, heat: 10, rep: 4, years: [1, 3], minAge: 16 },
  { id: 'fraud', rank: 2, min: 5000, max: 42000, base: 0.47, heat: 12, rep: 5, years: [1, 4], minAge: 20 },
];
export const pettyById = (id: string) => PETTY.find((p) => p.id === id)!;

export interface MissionDef { id: string; rank: number; stake: number; min: number; max: number; base: number; heat: number; rep: number; years: [number, number] }
export const MISSIONS: MissionDef[] = [
  { id: 'cargo', rank: 2, stake: 3000, min: 25000, max: 80000, base: 0.5, heat: 16, rep: 8, years: [2, 4] },
  { id: 'jewel', rank: 3, stake: 12000, min: 90000, max: 320000, base: 0.42, heat: 24, rep: 12, years: [3, 6] },
  { id: 'paper', rank: 3, stake: 18000, min: 120000, max: 480000, base: 0.44, heat: 20, rep: 10, years: [2, 5] },
  { id: 'bank', rank: 4, stake: 40000, min: 400000, max: 1600000, base: 0.34, heat: 36, rep: 18, years: [6, 11] },
  { id: 'port', rank: 5, stake: 150000, min: 1500000, max: 6000000, base: 0.32, heat: 42, rep: 22, years: [7, 14] },
];
export const missionById = (id: string) => MISSIONS.find((m) => m.id === id)!;
