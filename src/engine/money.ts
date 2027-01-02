import { businessById, propertyById, racketById } from '../content/assets';
import { careerById } from '../content/careers';
import { chance, clamp, nice, range } from './rng';
import { childrenOf, partnerOf } from './people';
import type { GameState, YearSummary } from './types';

export const equity = (s: GameState) => s.properties.reduce((t, p) => t + p.value - p.mortgage, 0);
export const bizValue = (s: GameState) => s.businesses.reduce((t, b) => t + b.value, 0);
export const netWorth = (s: GameState) =>
  Math.round(s.cash + s.crime.dirty + (s.flags.stash ?? 0) + s.invested + equity(s) + bizValue(s) - s.debt);
export const assetsTotal = (s: GameState) =>
  Math.round(s.invested + s.properties.reduce((t, p) => t + p.value, 0) + bizValue(s));

/** Adds money; anything below zero becomes debt. */
export function addCash(s: GameState, n: number) {
  s.cash = Math.round(s.cash + n);
  if (s.cash < 0) {
    s.debt += -s.cash;
    s.cash = 0;
  }
}

export function tax(gross: number) {
  const bands: [number, number][] = [[24000, 0.14], [75000, 0.33], [200000, 0.43], [Infinity, 0.49]];
  let due = 0;
  let from = 0;
  for (const [to, rate] of bands) {
    if (gross > from) due += (Math.min(gross, to) - from) * rate;
    from = to;
  }
  return Math.round(due);
}

const LIVING = { frugal: 11000, normal: 17500, luxury: 54000 } as const;
export const ownHome = (s: GameState) => s.properties.find((p) => !p.rented) ?? null;
export const atHome = (s: GameState) => !s.flags.left_home && !ownHome(s) && s.age < 30;

export function salaryOf(s: GameState) {
  return s.job ? s.job.salary : 0;
}

/** What one year currently brings in and costs; also used for the finance panel. */
export function forecast(s: GameState): YearSummary & { rent: number; benefit: number } {
  const biz = s.businesses.reduce((t, b) => t + b.lastProfit, 0);
  const rent = s.properties.filter((p) => p.rented).reduce((t, p) => t + p.value * 0.045, 0);
  const student = !!s.education.current;
  let gross = salaryOf(s) + biz + rent + (s.retired ? s.pension : 0);
  let benefit = 0;
  if (!s.prison && s.age >= 18 && !student && gross < 12500 && s.cash + s.invested < 15000) {
    benefit = 13200 - Math.max(0, gross);
    gross += benefit;
  }
  const taxes = gross > 0 ? tax(gross) : 0;
  let expenses = 0;
  if (s.age >= 18) {
    if (!s.prison) {
      expenses += atHome(s) ? 3200 : LIVING[s.lifestyle];
      if (s.lifestyle === 'luxury') expenses += Math.max(0, gross - taxes) * 0.22;
      if (!atHome(s) && !ownHome(s)) expenses += s.lifestyle === 'luxury' ? 26000 : s.lifestyle === 'frugal' ? 7200 : 10200;
      const kids = childrenOf(s).filter((c) => c.alive && c.age < 19).length;
      expenses += kids * (s.lifestyle === 'luxury' ? 14000 : 4400);
      if (partnerOf(s) && s.flags.cohabit) expenses *= 0.68;
      if (student) expenses *= 0.72;
    }
    for (const p of s.properties) expenses += propertyById(p.type).upkeep + p.mortgage * 0.036 + p.mortgage / 26;
    expenses += s.debt * 0.055;
  }
  return { income: Math.round(gross), taxes, expenses: Math.round(expenses), net: Math.round(gross - taxes - expenses), rent, benefit };
}

/** Runs one financial year. */
export function yearMoney(s: GameState): YearSummary {
  // Businesses first, so their result is part of this year's income.
  for (const b of s.businesses) {
    const def = businessById(b.type);
    const skill = b.manager ? 58 : s.stats[def.key];
    b.quality = clamp(b.quality + (skill - 52) / 9 + range(s, -7, 7) - (s.prison && !b.manager ? 16 : 0));
    const luck = 1 + range(s, -def.risk, def.risk);
    const profit = b.value * def.margin * ((b.quality - 24) / 42) * luck - (b.manager ? b.value * 0.05 : 0);
    b.lastProfit = nice(b.partner ? profit * 0.5 : profit);
    b.value = nice(Math.max(def.cost * 0.15, b.value * (1 + (b.quality - 46) / 260 + range(s, -0.06, 0.07))));
    b.age += 1;
  }
  const f = forecast(s);
  for (const p of s.properties) {
    p.mortgage = Math.max(0, Math.round(p.mortgage - p.mortgage / 26));
    p.value = nice(p.value * (1 + range(s, -0.03, 0.065)));
  }
  s.invested = Math.round(s.invested * (1 + range(s, -0.14, 0.24)));
  if (s.age >= 18) {
    s.debt = Math.round(s.debt);
    // Someone with a hidden fortune lives off it before borrowing.
    const hidden = Math.min(s.crime.dirty, 45000, Math.max(0, -f.net - s.cash));
    s.crime.dirty -= hidden;
    addCash(s, f.net + hidden);
    // Spare money quietly pays down what is owed.
    if (s.debt > 0 && s.cash > 4000) {
      const pay = Math.min(s.debt, Math.round((s.cash - 4000) * 0.5));
      s.cash -= pay;
      s.debt -= pay;
    }
  } else if (s.age >= 7) {
    addCash(s, Math.round((s.age - 5) * 18 * (1 + s.familyWealth)));
  }
  // Rackets earn dirty money only while there is someone to run them.
  if (!s.crime.left && s.crime.rackets.length) {
    const running = s.prison ? (s.crime.gang ? 0.45 : 0) : 1;
    for (const id of s.crime.rackets) {
      const r = racketById(id);
      const g = s.crime.gang;
      const mult = running * (g?.leader ? 1 + g.territory / 110 : 0.6) * range(s, 0.65, 1.25) * (s.flags.c_customs && ['smuggling', 'substances'].includes(id) ? 1.35 : 1) * (s.flags.ebi ? 0.6 : 1);
      s.crime.dirty += nice(r.income * mult);
      s.crime.heat = clamp(s.crime.heat + r.heat * (s.prison ? 0.2 : 1));
    }
  }
  const out = { income: f.income, taxes: f.taxes, expenses: f.expenses, net: f.net };
  s.lastYear = out;
  return out;
}

export function bankrupt(s: GameState) {
  s.debt = 0;
  s.cash = 1500;
  s.invested = 0;
  s.properties = [];
  s.businesses = [];
  s.bankruptcies += 1;
  s.flags.ruined = s.age;
  delete s.flags.recovered;
}

export function startSalary(s: GameState, career: string, level: number) {
  const base = careerById(career).pay[level]!;
  return nice(base * range(s, 0.94, 1.08));
}

export const marketCrash = (s: GameState) => {
  s.invested = Math.round(s.invested * (chance(s, 0.5) ? 0.55 : 0.68));
};
