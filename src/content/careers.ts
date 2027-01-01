import type { EduLevel, FieldId } from '../engine/types';

export interface CareerDef {
  id: string;
  /** Gross yearly salary for each rung; its length is the length of the ladder. */
  pay: number[];
  edu: EduLevel;
  field?: FieldId;
  minInt?: number;
  minCon?: number;
  minApp?: number;
  minHealth?: number;
  minRep?: number;
  maxStartAge?: number;
  retireAt?: number;
  /** Stat that drives performance. */
  key: 'intelligence' | 'confidence' | 'appearance' | 'health' | 'reputation';
  cleanRecord?: boolean;
  fame?: number;
  stress: number;
}

export const CAREERS: CareerDef[] = [
  { id: 'retail', pay: [22000, 26500, 32000, 44000, 82000], edu: 0, key: 'confidence', stress: 1 },
  { id: 'hospitality', pay: [21500, 26000, 34000, 48000, 90000], edu: 0, key: 'confidence', stress: 2 },
  { id: 'construction', pay: [25000, 33000, 42000, 58000, 98000], edu: 0, key: 'health', minHealth: 45, stress: 2 },
  { id: 'nursing', pay: [27000, 36000, 43000, 54000, 76000], edu: 3, field: 'health', key: 'intelligence', stress: 3 },
  { id: 'medicine', pay: [48000, 72000, 118000, 165000, 230000], edu: 5, field: 'health', key: 'intelligence', minInt: 68, stress: 3, cleanRecord: true },
  { id: 'law', pay: [34000, 56000, 86000, 155000, 240000], edu: 5, field: 'law', key: 'intelligence', minInt: 62, stress: 3, cleanRecord: true },
  { id: 'teaching', pay: [27000, 41000, 50000, 61000, 78000], edu: 4, field: 'education', key: 'intelligence', stress: 2, cleanRecord: true },
  { id: 'technology', pay: [36000, 52000, 74000, 105000, 190000], edu: 3, field: 'tech', key: 'intelligence', minInt: 55, stress: 2 },
  { id: 'corporate', pay: [33000, 48000, 78000, 135000, 420000], edu: 4, field: 'business', key: 'confidence', stress: 3 },
  { id: 'police', pay: [31000, 40000, 51000, 66000, 104000], edu: 2, key: 'confidence', minHealth: 50, stress: 3, cleanRecord: true },
  { id: 'freelance', pay: [18000, 34000, 56000, 92000, 160000], edu: 2, key: 'intelligence', stress: 2 },
  { id: 'acting', pay: [9000, 24000, 78000, 420000, 1600000], edu: 0, key: 'appearance', minApp: 50, minCon: 45, stress: 2, fame: 9 },
  { id: 'music', pay: [7000, 19000, 68000, 380000, 1400000], edu: 0, key: 'confidence', minCon: 45, stress: 2, fame: 9 },
  { id: 'sports', pay: [14000, 46000, 190000, 950000, 3200000], edu: 0, key: 'health', minHealth: 74, maxStartAge: 23, retireAt: 37, stress: 2, fame: 8 },
  { id: 'politics', pay: [30000, 46000, 82000, 125000, 185000], edu: 2, key: 'reputation', minRep: 50, stress: 3, cleanRecord: true, fame: 6 },
];

export const careerById = (id: string) => CAREERS.find((c) => c.id === id)!;

export interface ProgramDef {
  id: string;
  years: number;
  cost: number;
  requires: EduLevel;
  gives: EduLevel;
  field?: FieldId;
  grades: number;
}

export const PROGRAMS: ProgramDef[] = [
  { id: 'evening', years: 2, cost: 800, requires: 1, gives: 2, grades: 0 },
  { id: 'voc_trades', years: 2, cost: 1200, requires: 2, gives: 3, field: 'trades', grades: 0 },
  { id: 'voc_care', years: 3, cost: 1200, requires: 2, gives: 3, field: 'health', grades: 30 },
  { id: 'voc_it', years: 3, cost: 1300, requires: 2, gives: 3, field: 'tech', grades: 35 },
  { id: 'ba_business', years: 4, cost: 2600, requires: 2, gives: 4, field: 'business', grades: 50 },
  { id: 'ba_education', years: 4, cost: 2500, requires: 2, gives: 4, field: 'education', grades: 45 },
  { id: 'ba_tech', years: 4, cost: 2600, requires: 2, gives: 4, field: 'tech', grades: 58 },
  { id: 'ba_arts', years: 4, cost: 2800, requires: 2, gives: 4, field: 'arts', grades: 40 },
  { id: 'law', years: 5, cost: 3100, requires: 2, gives: 5, field: 'law', grades: 65 },
  { id: 'medicine', years: 6, cost: 3400, requires: 2, gives: 5, field: 'health', grades: 78 },
  { id: 'master', years: 2, cost: 4200, requires: 4, gives: 5, grades: 58 },
  { id: 'phd', years: 4, cost: 1500, requires: 5, gives: 6, grades: 72 },
];
export const programById = (id: string) => PROGRAMS.find((p) => p.id === id)!;
