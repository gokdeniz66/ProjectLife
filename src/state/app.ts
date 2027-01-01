import { create } from 'zustand';
import { SLOTS, StorageError, keepData, store, type CompletedRow, type SaveRow, type StorageProblem } from '../persistence/db';
import { makeBackup, planImport, type ImportPlan, type ImportProblem } from '../persistence/transfer';
import type { GameState } from '../engine/types';
import { migrate } from '../persistence/migrate';

export type Screen = 'home' | 'new' | 'game' | 'lives' | 'stats' | 'achievements' | 'settings' | 'report';
const SCREENS: Screen[] = ['home', 'new', 'game', 'lives', 'stats', 'achievements', 'settings', 'report'];

export interface Toast { id: number; key: string; vars?: Record<string, unknown>; tone: 'info' | 'bad' | 'achievement' }

interface AppStore {
  ready: boolean;
  screen: Screen;
  /** Completed life shown on the report screen */
  reportId: string | null;
  saves: SaveRow[];
  completed: CompletedRow[];
  lastSlot: number | null;
  /** Achievement id -> name of the life that earned it first. Outlives deleted lives. */
  unlocked: Record<string, string>;
  /** Saves found but unreadable (damaged or from a newer version). They are left alone. */
  unreadable: number;
  problem: StorageProblem | null;
  toasts: Toast[];
  go: (s: Screen, reportId?: string) => void;
  toast: (key: string, tone?: Toast['tone'], vars?: Record<string, unknown>) => void;
  dropToast: (id: number) => void;
  load: () => Promise<void>;
  save: (row: SaveRow) => void;
  unlock: (ids: string[], name: string) => void;
  finish: (slot: number, row: CompletedRow) => Promise<void>;
  removeSave: (slot: number) => Promise<void>;
  removeCompleted: (id: string) => Promise<void>;
  exportText: () => string;
  importText: (text: string) => Promise<ImportPlan | ImportProblem>;
}

const earned = (base: Record<string, string>, lives: GameState[]) => {
  const out = { ...base };
  for (const s of lives) for (const id of s.achievements) out[id] ??= s.name;
  return out;
};

let toastId = 1;
let persistAsked = false;
const pending = new Map<number, SaveRow>();
let writing: Promise<void> | null = null;

const hashFor = (s: Screen, id: string | null) => (s === 'home' ? '#/' : `#/${s}${s === 'report' && id ? `/${id}` : ''}`);

export const useApp = create<AppStore>((set, get) => {
  const fail = (e: unknown) => {
    const problem = e instanceof StorageError ? e.problem : 'failed';
    console.error('storage', e);
    if (get().problem !== problem) set({ problem });
  };
  /** Writes the newest version of each slot, one write at a time. */
  const flush = async () => {
    while (pending.size) {
      const [slot, row] = pending.entries().next().value!;
      pending.delete(slot);
      try {
        await store.putSave(row);
        if (get().problem) set({ problem: null });
      } catch (e) { fail(e); }
    }
    writing = null;
  };

  return {
    ready: false, screen: 'home', reportId: null, saves: [], completed: [], lastSlot: null, unlocked: {}, unreadable: 0, problem: null, toasts: [],
    go: (screen, reportId) => {
      const id = reportId ?? (screen === 'report' ? get().reportId : null);
      set({ screen, reportId: id });
      const h = hashFor(screen, id);
      if (location.hash !== h && !(screen === 'home' && !location.hash)) history.pushState(null, '', h);
      window.scrollTo(0, 0);
    },
    toast: (key, tone = 'info', vars) => set((s) => ({ toasts: [...s.toasts.slice(-3), { id: toastId++, key, tone, ...(vars ? { vars } : {}) }] })),
    dropToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
    load: async () => {
      try {
        const [rawSaves, rawDone, last] = await Promise.all([store.saves(), store.completed(), store.getMeta<number>('lastSlot')]);
        const kept = (await store.getMeta<Record<string, string>>('unlocked')) ?? {};
        const saves = rawSaves.flatMap((r) => { const state = migrate(r.state); return state ? [{ slot: r.slot, state }] : []; });
        const completed = rawDone.flatMap((r) => { const state = migrate(r.state); return state ? [{ ...r, state }] : []; });
        set({ saves, completed, unlocked: earned(kept, [...completed, ...saves].map((r) => r.state)), lastSlot: last ?? null, unreadable: rawSaves.length + rawDone.length - saves.length - completed.length });
      } catch (e) { fail(e); }
      set({ ready: true });
    },
    save: (row) => {
      set((s) => ({ saves: [...s.saves.filter((r) => r.slot !== row.slot), row].sort((a, b) => a.slot - b.slot) }));
      if (get().lastSlot !== row.slot) { set({ lastSlot: row.slot }); store.setMeta('lastSlot', row.slot).catch(() => undefined); }
      pending.set(row.slot, row);
      writing ??= flush();
      if (!persistAsked) { persistAsked = true; void keepData(); }
    },
    unlock: (ids, name) => {
      const now = { ...get().unlocked };
      const fresh = ids.filter((id) => !now[id]);
      if (!fresh.length) return;
      for (const id of fresh) now[id] = name;
      set({ unlocked: now });
      store.setMeta('unlocked', now).catch(fail);
    },
    finish: async (slot, row) => {
      pending.delete(slot);
      set((s) => ({ saves: s.saves.filter((r) => r.slot !== slot), completed: [...s.completed.filter((r) => r.id !== row.id), row] }));
      await writing;
      try { await store.finish(slot, row); } catch (e) { fail(e); }
    },
    removeSave: async (slot) => {
      pending.delete(slot);
      set((s) => ({ saves: s.saves.filter((r) => r.slot !== slot) }));
      await writing;
      try { await store.deleteSave(slot); } catch (e) { fail(e); }
    },
    removeCompleted: async (id) => {
      set((s) => ({ completed: s.completed.filter((r) => r.id !== id) }));
      try { await store.deleteCompleted(id); } catch (e) { fail(e); }
    },
    exportText: () => JSON.stringify(makeBackup(get().saves, get().completed)),
    importText: async (text) => {
      const plan = planImport(text, get().saves, get().completed, SLOTS);
      if (typeof plan === 'string') return plan;
      try {
        for (const r of plan.saves) await store.putSave(r);
        for (const r of plan.completed) await store.putCompleted(r);
      } catch (e) { fail(e); }
      const slots = new Set(plan.saves.map((r) => r.slot));
      set((s) => ({
        saves: [...s.saves.filter((r) => !slots.has(r.slot)), ...plan.saves].sort((a, b) => a.slot - b.slot),
        completed: [...s.completed, ...plan.completed],
      }));
      const unlocked = earned(get().unlocked, [...plan.completed, ...plan.saves].map((r) => r.state));
      set({ unlocked });
      store.setMeta('unlocked', unlocked).catch(fail);
      return plan;
    },
  };
});

export function readHash() {
  const [, name = '', id] = location.hash.split('/');
  const screen = SCREENS.includes(name as Screen) ? (name as Screen) : 'home';
  return { screen, reportId: id ? decodeURIComponent(id) : null };
}

export const freeSlot = (saves: SaveRow[]) => Array.from({ length: SLOTS }, (_, i) => i).find((i) => !saves.some((r) => r.slot === i));
