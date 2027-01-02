import { useEffect, useRef } from 'react';
import { useReduced } from '../state/prefs';
import { compose, type SceneId } from './paint';
import type { Gear } from './kit';

interface Props { id: SceneId; ages: number[]; gear?: Gear; accent: string; seed: number; className?: string }

/** Paints the still part once, then animates only the light layer on top, at 30 frames a second. */
export function SceneCanvas({ id, ages, gear, accent, seed, className }: Props) {
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const reduced = useReduced();
  const key = ages.join();

  useEffect(() => {
    const a = back.current!;
    const b = front.current!;
    const host = a.parentElement!;
    let raf = 0;
    let live: ((g: CanvasRenderingContext2D, t: number) => void) | null = null;
    let visible = true;
    let w = 0;
    let h = 0;
    let dpr = 1;
    const paint = () => {
      const r = host.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || (r.width === w && r.height === h)) return;
      w = r.width;
      h = r.height;
      dpr = Math.min(devicePixelRatio || 1, w > 1400 ? 1.25 : 2);
      for (const c of [a, b]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const g = a.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      live = compose(g, { id, ages: key.split(',').map(Number), gear, accent, seed, w, h });
      frame(reduced ? 2 : performance.now() / 1000);
    };
    const frame = (t: number) => {
      const g = b.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      live?.(g, t);
    };
    let last = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 32) return;
      last = now;
      frame(now / 1000);
    };
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(host);
    if (!reduced) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [id, key, gear, accent, seed, reduced]);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className ?? ''}`} aria-hidden="true">
      <canvas ref={back} className="absolute inset-0 h-full w-full" />
      <canvas ref={front} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
