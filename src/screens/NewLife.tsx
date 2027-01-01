import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { freeSlot, useApp } from '../state/app';
import { useGame } from '../state/game';
import type { Mode } from '../engine/types';
import { Icon } from '../ui/icons';

const NAMES: Record<Mode, string> = { full: 'new.modeFull', short: 'new.modeShort' };
const MODES: Mode[] = ['full', 'short'];

export function NewLife() {
  const { t } = useTranslation();
  const { go, saves } = useApp();
  const start = useGame((s) => s.start);
  const [name, setName] = useState('');
  const [mode, setMode] = useState<Mode>('full');
  const [error, setError] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const full = freeSlot(saves) === undefined;
  useEffect(() => { if (matchMedia('(pointer: fine)').matches) input.current?.focus(); }, []);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    // A name needs at least one letter, in any script.
    if (!/\p{L}/u.test(name)) { setError(true); audio.play('error'); input.current?.focus(); return; }
    if (start(name, mode)) { audio.play('choice'); go('game'); }
  };
  return (
    <main className="relative flex min-h-dvh flex-col">
      <div className="fixed inset-0"><SceneCanvas id="nursery" ages={[0]} accent="#e9a15b" seed={12} /></div>
      <div className="fixed inset-0 bg-gradient-to-t from-night via-night/70 via-45% to-transparent" />
      <div className="safe-x safe-t relative"><button className="icon-btn -ml-2.5" aria-label={t('common.back')} onClick={() => go('home')}><Icon name="back" /></button></div>
      <div className="safe-x safe-b relative mx-auto mt-auto w-full max-w-2xl pb-[8dvh] short:pb-3 wide:mb-auto wide:pb-0">
        {full ? (
          <>
            <h1 className="display text-4xl sm:text-6xl">{t('new.full')}</h1>
            <p className="story mt-4 text-xl text-ink/85">{t('new.fullBody')}</p>
            <button className="btn btn-main mt-8" onClick={() => go('lives')}>{t('home.lives')}</button>
          </>
        ) : (
          <form onSubmit={submit} className="rise">
            <label htmlFor="name" className="display block text-4xl leading-tight sm:text-6xl short:text-3xl">{t('new.title')}</label>
            <p className="story mt-3 max-w-[46ch] text-lg text-ink/80 sm:text-xl short:mt-1 short:max-w-none short:text-base">{t('new.body')}</p>
            <input
              ref={input} id="name" value={name} maxLength={40} autoComplete="off" spellCheck={false} enterKeyHint="go" aria-invalid={error} aria-describedby={error ? 'name-error' : undefined}
              onChange={(e) => { setName(e.target.value); setError(false); }}
              placeholder={t('new.placeholder')}
              className="story mt-6 short:mt-2 w-full border-b border-ink/30 bg-transparent py-3 text-3xl outline-none transition-colors placeholder:text-ink/30 focus:border-(--accent) sm:text-4xl"
            />
            {error && <p id="name-error" role="alert" className="mt-3 text-[#ea8377]">{t('new.error')}</p>}
            <fieldset className="mt-7 grid gap-x-6 border-b border-ink/15 sm:grid-cols-2 sm:border-b-0 short:mt-3 short:grid-cols-2">
              <legend className="sr-only">{t('new.mode')}</legend>
              {MODES.map((m) => (
                <label key={m} className="flex cursor-pointer gap-3 border-t border-ink/15 py-3 transition-colors has-checked:border-(--accent) has-focus-visible:outline-2 has-focus-visible:outline-(--accent) short:py-1.5">
                  <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => { audio.play('tap'); setMode(m); }} className="mt-1 size-4 shrink-0 accent-(--accent)" data-mode={m} />
                  <span><span className="block text-lg leading-tight short:text-base">{t(NAMES[m])}</span><span className="mt-1 block text-sm text-ash">{t(`${NAMES[m]}Note`)}</span></span>
                </label>
              ))}
            </fieldset>
            <button className="btn btn-main mt-8 short:mt-4 min-h-14 short:min-h-12 px-8 text-lg" data-begin>{t('new.begin')}</button>
          </form>
        )}
      </div>
    </main>
  );
}
