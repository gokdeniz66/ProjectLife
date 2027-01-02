import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import { film } from '../scenes/shots';
import { usePrefs, useReduced } from '../state/prefs';
import type { ShotScene } from './shots';

/** A few seconds of film between the choice and how it ended. Click, tap or press a key to skip it. */
export function ShotFilm({ scene, onDone }: { scene: ShotScene; onDone: () => void }) {
  const { t } = useTranslation();
  const canvas = useRef<HTMLCanvasElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const fast = usePrefs((s) => s.cinematics) === 'short';

  useEffect(() => {
    const c = canvas.current!;
    const g = c.getContext('2d')!;
    const speed = fast ? 1.35 : 1;
    let f: ReturnType<typeof film>;
    let w = 0;
    let h = 0;
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, innerWidth > 1400 ? 1.25 : 2);
      w = c.clientWidth; h = c.clientHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      f = film(scene, w, h);
      f.still(g);
    };
    size();
    addEventListener('resize', size);
    audio.setDuck(0.45, 0.6);
    let now = 0;
    let prev = 0;
    let fired = 0;
    let bang = -9;
    const jolts = { shot: 1, kick: 0.45, crash: 0.6, boom: 1.6 } as Record<string, number>;
    let force = 0;
    let raf = 0;
    const loop = (ms: number) => {
      // Time stands still in a hidden tab, so sound and picture stay together.
      now += prev ? Math.min(0.1, (ms - prev) / 1000) * speed : 0;
      prev = ms;
      const { cues, end, poster } = f;
      while (fired < cues.length && now >= cues[fired]!.at) {
        const { sfx } = cues[fired++]!;
        audio.play(sfx);
        if (sfx === 'shot' || sfx === 'shotQuiet') audio.setDuck(0.04, 0.25);
        if (jolts[sfx]) { bang = now; force = jolts[sfx]!; }
      }
      // A short jolt with every shot or kick. Left out when someone prefers calm.
      const k = reduced ? 0 : Math.exp(-(now - bang) * 14) * 7 * force;
      c.style.transform = k > 0.1 ? `translate(${Math.sin(now * 90) * k}px,${Math.cos(now * 70) * k * 0.6}px) scale(1.02)` : 'scale(1.02)';
      f.live(g, reduced ? poster : now);
      const veil = Math.max(1 - now / 0.5, (now - end + 0.7) / 0.6, 0);
      if (veil > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, veil)})`; g.fillRect(0, 0, w, h); }
      if (now >= end) { onDone(); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const key = (e: KeyboardEvent) => { if (['Enter', ' ', 'Escape'].includes(e.key)) { e.preventDefault(); e.stopPropagation(); if (!e.repeat) onDone(); } };
    addEventListener('keydown', key, true);
    root.current?.focus({ preventScroll: true });
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('keydown', key, true); audio.setDuck(1, 2.5); };
  }, [scene, onDone, reduced, fast]);

  return (
    <div ref={root} tabIndex={-1} role="dialog" aria-modal="true" aria-label={t('game.film')} className="fixed inset-0 z-[90] overflow-hidden bg-black outline-none" onClick={onDone} data-shot={scene.kind}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 top-0 h-[7dvh] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[7dvh] bg-black" />
      <span className="absolute inset-x-0 bottom-[2dvh] text-center text-sm text-ash">{t('game.skipFilm')}</span>
    </div>
  );
}
