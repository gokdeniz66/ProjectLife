import { create } from 'zustand';
import { audio } from '../audio/engine';
import { guessLanguage, switchLanguage } from '../i18n';
import type { Lang } from '../i18n/render';

export type Quality = 'auto' | 'low' | 'medium' | 'high';
export type Motion = 'system' | 'full' | 'reduced';
export type Cinematics = 'full' | 'short' | 'off';

export interface Prefs {
  /** null until the player has chosen for the first time */
  lang: Lang | null;
  musicVol: number;
  sfxVol: number;
  musicMuted: boolean;
  sfxMuted: boolean;
  motion: Motion;
  cinematics: Cinematics;
  quality: Quality;
}

const KEY = 'life.prefs';
const DEFAULTS: Prefs = { lang: null, musicVol: 0.6, sfxVol: 0.7, musicMuted: false, sfxMuted: false, motion: 'system', cinematics: 'full', quality: 'auto' };

const oneOf = <T extends string>(v: unknown, list: readonly T[], d: T): T => (list.includes(v as T) ? (v as T) : d);
const unit = (v: unknown, d: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : d);

function read(): Prefs {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Prefs>;
    return {
      lang: p.lang === 'nl' || p.lang === 'en' ? p.lang : null,
      musicVol: unit(p.musicVol, DEFAULTS.musicVol),
      sfxVol: unit(p.sfxVol, DEFAULTS.sfxVol),
      musicMuted: p.musicMuted === true,
      sfxMuted: p.sfxMuted === true,
      motion: oneOf(p.motion, ['system', 'full', 'reduced'], 'system'),
      cinematics: oneOf(p.cinematics, ['full', 'short', 'off'], 'full'),
      quality: oneOf(p.quality, ['auto', 'low', 'medium', 'high'], 'auto'),
    };
  } catch {
    return { ...DEFAULTS };
  }
}

interface PrefStore extends Prefs { set: (patch: Partial<Prefs>) => void; setLang: (l: Lang) => Promise<void> }

export const usePrefs = create<PrefStore>((set, get) => ({
  ...read(),
  set: (patch) => {
    set(patch);
    const { set: _s, setLang: _l, ...data } = get();
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode: keep for this visit */ }
    applyAudio();
    applyMotion();
  },
  setLang: async (l) => {
    await switchLanguage(l);
    get().set({ lang: l });
  },
}));

export function applyAudio() {
  const p = usePrefs.getState();
  audio.setVolumes(p.musicMuted ? 0 : p.musicVol, p.sfxMuted ? 0 : p.sfxVol);
}

const query = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
export const isReduced = (m: Motion) => m === 'reduced' || (m === 'system' && !!query?.matches);
export function applyMotion() {
  document.documentElement.dataset.motion = isReduced(usePrefs.getState().motion) ? 'reduced' : 'full';
}
query?.addEventListener('change', applyMotion);

export const useReduced = () => usePrefs((s) => isReduced(s.motion));
export const useLang = (): Lang => usePrefs((s) => s.lang) ?? guessLanguage();
