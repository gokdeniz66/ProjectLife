import gsap from 'gsap';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { partnerOf } from '../engine/people';
import type { GameState } from '../engine/types';
import { fill, pack } from '../i18n/render';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { useGame } from '../state/game';
import { useLang, usePrefs, useReduced } from '../state/prefs';
import { CINE, drawn } from './look';

/** A full-screen film moment. Tap, Enter or Space moves on once the text has appeared. */
export function Cinematic({ game }: { game: GameState }) {
  const c = game.cines[0]!;
  const look = CINE[c.type];
  const { t } = useTranslation();
  const lang = useLang();
  const reduced = useReduced();
  const short = usePrefs((s) => s.cinematics) === 'short' || game.mode === 'short';
  const root = useRef<HTMLDivElement>(null);
  const done = useGame((s) => s.cineDone);
  const [ready, setReady] = useState(false);
  const death = c.type === 'death';
  const [title, line] = pack(lang).cines[c.type];
  const partner = partnerOf(game);
  const mate = (c.cast?.p && game.chars[c.cast.p]) || partner;
  const ages = look.who === 'pair' ? [game.age, mate ? drawn(mate) : game.age].slice(0, mate ? 2 : 1) : [game.age];

  useEffect(() => {
    if (death) {
      // The music leaves first. Only after a silence does the piano come in.
      audio.setDuck(0, 2.4);
      const a = setTimeout(() => audio.setMood('death', 1), 2600);
      const b = setTimeout(() => audio.setDuck(1, 4), reduced ? 2800 : 4200);
      return () => { clearTimeout(a); clearTimeout(b); audio.setDuck(1, 2); };
    }
    audio.setMood(look.mood, 1.6);
    const s = setTimeout(() => look.sfx && audio.play(look.sfx), 350);
    return () => clearTimeout(s);
  }, [c.type, death, look, reduced]);

  useLayoutEffect(() => {
    setReady(false);
    if (reduced) { const id = setTimeout(() => setReady(true), 400); return () => clearTimeout(id); }
    const k = short ? 0.35 : death ? 1.9 : 1;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setReady(true) });
      tl.from('[data-veil]', { opacity: 1, duration: 1.5 * k, ease: 'power2.inOut' }, 0)
        .fromTo('[data-scene]', { scale: 1.14, yPercent: 1.5 }, { scale: 1, yPercent: 0, duration: 7 * Math.max(0.5, k), ease: 'power1.out' }, 0)
        .from('[data-bar]', { scaleY: 0, duration: 1.1 * k, ease: 'power3.inOut' }, 0)
        .from('[data-word]', { opacity: 0, y: 22, filter: 'blur(8px)', duration: 1.1 * k, stagger: 0.12 * k, ease: 'power2.out' }, 0.7 * k)
        .from('[data-line]', { opacity: 0, y: 8, duration: 1 * k, ease: 'power2.out' }, 1.7 * k)
        .call(() => setReady(true), undefined, 2.4 * k);
      if (death) tl.to('[data-dim]', { opacity: 0.62, duration: 9, ease: 'none' }, 1);
    }, root);
    return () => ctx.revert();
  }, [c, death, reduced, short]);

  useEffect(() => {
    if (!ready) return;
    const f = (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); done(); } };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [ready, done]);

  const heading = fill(lang, title, game, c.cast, c.vars);
  return (
    <div ref={root} role="dialog" aria-modal="true" aria-label={heading} className="fixed inset-0 z-40 overflow-hidden bg-black" style={{ '--accent': look.accent } as React.CSSProperties} onClick={() => ready && done()}>
      <div data-scene className="absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[78%] short:h-full">
          <SceneCanvas id={look.scene} ages={ages} accent={look.accent} seed={game.birthYear + game.age} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent via-45% to-black to-80%" />
      </div>
      {c.type === 'arrest' && !reduced && (
        <div className="pointer-events-none absolute inset-0 mix-blend-screen">
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 12% 45%, #2b55ff, transparent 55%)', animation: 'beacon 2.2s linear infinite' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 88% 45%, #ff2a2a, transparent 55%)', animation: 'beacon 2.2s linear 1.1s infinite' }} />
        </div>
      )}
      <div data-dim className="absolute inset-0 bg-black opacity-0" />
      <div data-bar className="absolute inset-x-0 top-0 h-[6dvh] origin-top bg-black" />
      <div data-bar className="absolute inset-x-0 bottom-0 h-[6dvh] origin-bottom bg-black" />
      <div className="safe-x absolute inset-x-0 bottom-[9dvh] mx-auto max-w-4xl text-center short:bottom-[7dvh]">
        <p data-line className="label mb-3">{t('game.ageLong', { count: game.age })}</p>
        <h2 className="display text-[clamp(2.4rem,7.5vw,5.5rem)] leading-[1.02] short:text-4xl">
          {heading.split(' ').map((w, i) => <span data-word key={i} className="inline-block whitespace-pre">{w}{' '}</span>)}
        </h2>
        <p data-line className="story mx-auto mt-4 max-w-2xl text-lg text-ink/85 sm:text-2xl short:mt-2 short:text-base">{fill(lang, line, game, c.cast, c.vars)}</p>
        <button className="btn btn-quiet mt-6 transition-opacity duration-700 short:mt-2" style={{ opacity: ready ? 1 : 0 }} tabIndex={ready ? 0 : -1} onClick={(e) => { e.stopPropagation(); if (ready) done(); }}>{t(death ? 'game.toReport' : 'common.continue')}</button>
      </div>
      <div data-veil className="pointer-events-none absolute inset-0 bg-black opacity-0" />
    </div>
  );
}
