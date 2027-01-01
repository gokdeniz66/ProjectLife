import type { GameState } from './types';

/** Mulberry32 whose state lives in the save, so a life continues identically after a reload. */
export function rand(s: Pick<GameState, 'rng'>): number {
  s.rng = (s.rng + 0x6d2b79f5) | 0;
  let t = s.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const chance = (s: GameState, p: number) => rand(s) < p;
export const int = (s: GameState, min: number, max: number) => Math.floor(rand(s) * (max - min + 1)) + min;
export const range = (s: GameState, min: number, max: number) => rand(s) * (max - min) + min;
export const pick = <T,>(s: GameState, list: readonly T[]): T => list[Math.floor(rand(s) * list.length)]!;

export function weighted<T>(s: GameState, items: readonly { item: T; w: number }[]): T | null {
  const total = items.reduce((sum, i) => sum + i.w, 0);
  if (total <= 0) return null;
  let r = rand(s) * total;
  for (const i of items) {
    r -= i.w;
    if (r <= 0) return i.item;
  }
  return items[items.length - 1]!.item;
}

export const clamp = (n: number, min = 0, max = 100) => Math.min(max, Math.max(min, n));
/** Round money to a figure a person would say out loud. */
export const nice = (n: number) => {
  const a = Math.abs(n);
  const step = a >= 1e6 ? 50000 : a >= 1e5 ? 5000 : a >= 1e4 ? 500 : a >= 1000 ? 50 : 5;
  return Math.round(n / step) * step;
};
