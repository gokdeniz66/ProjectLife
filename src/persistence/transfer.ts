import type { GameState } from '../engine/types';
import type { CompletedRow, SaveRow } from './db';
import { migrate } from './migrate';

const APP = 'life-your-story';
export interface Backup { app: typeof APP; format: 1; exportedAt: string; saves: SaveRow[]; completed: CompletedRow[] }

export const makeBackup = (saves: SaveRow[], completed: CompletedRow[], now = new Date()): Backup =>
  ({ app: APP, format: 1, exportedAt: now.toISOString(), saves, completed });

export type ImportProblem = 'json' | 'foreign' | 'empty';
export interface ImportPlan { saves: SaveRow[]; completed: CompletedRow[]; skipped: number; noRoom: number }

/** Works out what a backup would change, without touching storage. Existing lives are only replaced by newer copies of themselves. */
export function planImport(text: string, saves: SaveRow[], completed: CompletedRow[], slots: number): ImportPlan | ImportProblem {
  let data: unknown;
  try { data = JSON.parse(text); } catch { return 'json'; }
  const b = data as Partial<Backup> | null;
  if (!b || typeof b !== 'object' || b.app !== APP || !Array.isArray(b.saves) || !Array.isArray(b.completed)) return 'foreign';
  const plan: ImportPlan = { saves: [], completed: [], skipped: 0, noRoom: 0 };
  const used = new Map(saves.map((r) => [r.slot, r.state] as const));
  const doneIds = new Set(completed.map((r) => r.id));

  for (const row of b.completed) {
    const state = migrate((row as CompletedRow | null)?.state);
    if (!state || state.alive) { plan.skipped++; continue; }
    if (doneIds.has(state.id)) continue;
    doneIds.add(state.id);
    plan.completed.push({ id: state.id, finishedAt: Number((row as CompletedRow).finishedAt) || state.updatedAt, state });
  }
  for (const row of b.saves) {
    const state: GameState | null = migrate((row as SaveRow | null)?.state);
    if (!state || !state.alive) { plan.skipped++; continue; }
    if (doneIds.has(state.id)) continue;
    const same = [...used].find(([, s]) => s.id === state.id);
    if (same && same[1].updatedAt >= state.updatedAt) continue;
    const want = Number((row as SaveRow).slot);
    const free = same?.[0] ?? (Number.isInteger(want) && want >= 0 && want < slots && !used.has(want) ? want : Array.from({ length: slots }, (_, i) => i).find((i) => !used.has(i)));
    if (free === undefined) { plan.noRoom++; continue; }
    used.set(free, state);
    plan.saves.push({ slot: free, state });
  }
  return !plan.saves.length && !plan.completed.length && !plan.skipped && !plan.noRoom && !b.saves.length && !b.completed.length ? 'empty' : plan;
}
