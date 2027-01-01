import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { GameState } from '../engine/types';

export const SLOTS = 6;
export interface SaveRow { slot: number; state: GameState }
export interface CompletedRow { id: string; finishedAt: number; state: GameState }

interface Schema extends DBSchema {
  saves: { key: number; value: SaveRow };
  completed: { key: string; value: CompletedRow };
  meta: { key: string; value: unknown };
}

export type StorageProblem = 'unavailable' | 'quota' | 'failed';
export class StorageError extends Error {
  constructor(public problem: StorageProblem, cause?: unknown) { super(problem, { cause }); }
}
const wrap = (e: unknown) => (e instanceof StorageError ? e : new StorageError((e as DOMException)?.name === 'QuotaExceededError' ? 'quota' : 'failed', e));

let opening: Promise<IDBPDatabase<Schema>> | null = null;
function db() {
  if (!('indexedDB' in globalThis)) return Promise.reject(new StorageError('unavailable'));
  opening ??= openDB<Schema>('life-your-story', 1, {
    upgrade(d, from) {
      if (from < 1) {
        d.createObjectStore('saves', { keyPath: 'slot' });
        d.createObjectStore('completed', { keyPath: 'id' });
        d.createObjectStore('meta');
      }
    },
    // Another tab wants a newer database: let go so it is not blocked.
    blocking: (_c, _b, ev) => { (ev.target as IDBDatabase).close(); opening = null; },
    terminated: () => { opening = null; },
  }).catch((e) => { opening = null; throw new StorageError('unavailable', e); });
  return opening;
}

async function run<T>(fn: (d: IDBPDatabase<Schema>) => Promise<T>): Promise<T> {
  try { return await fn(await db()); } catch (e) { throw wrap(e); }
}

export const store = {
  saves: () => run((d) => d.getAll('saves')),
  completed: () => run((d) => d.getAll('completed')),
  putSave: (row: SaveRow) => run((d) => d.put('saves', row)),
  deleteSave: (slot: number) => run((d) => d.delete('saves', slot)),
  deleteCompleted: (id: string) => run((d) => d.delete('completed', id)),
  putCompleted: (row: CompletedRow) => run((d) => d.put('completed', row)),
  /** A finished life moves out of its slot in one step, so it can never be lost in between. */
  finish: (slot: number, row: CompletedRow) => run(async (d) => {
    const tx = d.transaction(['saves', 'completed'], 'readwrite');
    await Promise.all([tx.objectStore('completed').put(row), tx.objectStore('saves').delete(slot), tx.done]);
  }),
  getMeta: <T,>(key: string) => run(async (d) => (await d.get('meta', key)) as T | undefined),
  setMeta: (key: string, v: unknown) => run((d) => d.put('meta', v, key)),
};

/** Asks the browser not to evict our data when disk space runs low. */
export async function keepData() {
  try { return (await navigator.storage?.persist?.()) ?? false; } catch { return false; }
}
