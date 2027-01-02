import { shotFor, type ShotScene } from '../game/shots';
import { create } from 'zustand';
import { audio } from '../audio/engine';
import { act as runAction } from '../engine/actions';
import { checkAchievements } from '../engine/achievements';
import { choose as runChoice, pump } from '../engine/director';
import { ageUp as runYear, canAge, createLife, serveTime } from '../engine/life';
import type { GameState, HistoryEntry, Mode } from '../engine/types';
import { freeSlot, useApp } from './app';
import { usePrefs } from './prefs';

interface GameStore {
  slot: number | null;
  game: GameState | null;
  /** What just happened, waiting for the player to read it. */
  outcome: HistoryEntry | null;
  /** True while the year turns. */
  turning: boolean;
  start: (name: string, mode?: Mode) => boolean;
  resume: (slot: number) => boolean;
  choose: (id: string) => void;
  next: () => void;
  act: (id: string, arg?: string) => void;
  age: () => void;
  /** Fast-forward to the prison gate. */
  serve: () => void;
  /** The shots that fall before this outcome can be read. */
  shot: ShotScene | null;
  shotDone: () => void;
  cineDone: () => void;
  setLifestyle: (l: GameState['lifestyle']) => void;
  close: () => void;
}

const mood = (h: HistoryEntry) => {
  const money = (h.d?.cash ?? 0) + (h.d?.dirty ?? 0);
  if (h.i <= -6 || h.o === 1) return 'bad' as const;
  if (money > 0 && h.i < 8) return 'money' as const;
  return h.i >= 4 ? ('good' as const) : null;
};

export const useGame = create<GameStore>((set, get) => {
  /** Every change runs on a copy, so React sees a new state and a failed step can't leave half a life behind. */
  const change = <T,>(fn: (s: GameState) => T): T | null => {
    const { game, slot } = get();
    if (!game || slot === null) return null;
    const draft = structuredClone(game);
    const had = draft.achievements.length;
    const result = fn(draft);
    checkAchievements(draft);
    // With film moments switched off they are skipped, except that death always gets its silence.
    if (usePrefs.getState().cinematics === 'off') draft.cines = draft.cines.filter((c) => c.type === 'death');
    draft.updatedAt = Date.now();
    set({ game: draft });
    useApp.getState().unlock(draft.achievements, draft.name);
    for (const id of draft.achievements.slice(had)) useApp.getState().toast('toast.achievement', 'achievement', { id });
    if (draft.achievements.length > had) audio.play('achievement');
    if (draft.alive) useApp.getState().save({ slot, state: draft });
    else void useApp.getState().finish(slot, { id: draft.id, finishedAt: draft.updatedAt, state: draft });
    return result;
  };

  const turn = (step: (s: GameState) => boolean) => {
    const { outcome, turning, game } = get();
    if (outcome || turning || !game || game.cines.length) return;
    if (!change(step)) return;
    audio.play('year');
    set({ turning: true });
    setTimeout(() => set({ turning: false }), document.documentElement.dataset.motion === 'reduced' ? 350 : 1500);
  };

  return {
    slot: null, game: null, outcome: null, shot: null, turning: false,
    start: (name, mode) => {
      const slot = freeSlot(useApp.getState().saves);
      if (slot === undefined) return false;
      const seed = crypto.getRandomValues(new Int32Array(1))[0]!;
      const game = createLife(name, seed, Date.now(), mode);
      if (usePrefs.getState().cinematics === 'off') game.cines = [];
      set({ slot, game, outcome: null, shot: null, turning: false });
      useApp.getState().save({ slot, state: game });
      return true;
    },
    resume: (slot) => {
      const row = useApp.getState().saves.find((r) => r.slot === slot);
      if (!row) return false;
      if (get().slot === slot && get().game?.id === row.state.id) return true;
      const game = structuredClone(row.state);
      pump(game);
      set({ slot, game, outcome: null, shot: null, turning: false });
      useApp.getState().save({ slot, state: game });
      return true;
    },
    choose: (id) => {
      if (get().outcome || get().turning) return;
      const r = change((s) => { const o = runChoice(s, id); return o ? s.history[o.entryIndex]! : null; });
      if (!r) return;
      audio.play('choice');
      const shot = usePrefs.getState().cinematics === 'off' ? null : shotFor(get().game!, r);
      const sound = mood(r);
      if (sound && !shot) setTimeout(() => audio.play(sound), 160);
      set({ outcome: r, shot });
    },
    shotDone: () => set({ shot: null }),
    next: () => {
      if (!get().outcome || get().shot) return;
      audio.play('tap');
      set({ outcome: null });
      if (get().game?.alive) change((s) => pump(s));
      // A short life moves on by itself once there is nothing left to choose or do.
      const g = get().game;
      if (g?.mode === 'short' && g.energy === 0 && canAge(g)) get().age();
    },
    act: (id, arg) => {
      if (get().outcome || get().turning) return;
      const r = change((s) => runAction(s, id, arg));
      if (!r) { audio.play('error'); return; }
      audio.play('choice');
      if (r === 'silent') return;
      const sound = mood(r);
      if (sound) setTimeout(() => audio.play(sound), 160);
      set({ outcome: r });
    },
    age: () => turn(runYear),
    serve: () => turn(serveTime),
    cineDone: () => {
      const g = get().game;
      if (!g) return;
      if (!g.alive && g.cines.length <= 1) {
        // The curtain: the life already sits in the archive, so go and read it.
        // The report lists this life's achievements, so waiting messages can go.
        for (const x of useApp.getState().toasts) useApp.getState().dropToast(x.id);
        set({ game: null, slot: null, outcome: null });
        useApp.getState().go('report', g.id);
        return;
      }
      if (g.alive) change((s) => void s.cines.shift());
      else { const d = structuredClone(g); d.cines.shift(); set({ game: d }); }
    },
    setLifestyle: (l) => void change((s) => { s.lifestyle = l; }),
    close: () => set({ game: null, slot: null, outcome: null, shot: null, turning: false }),
  };
});
