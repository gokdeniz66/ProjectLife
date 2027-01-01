import { Component, lazy, Suspense, useMemo, useState, type ReactNode } from 'react';
import { usePrefs, useReduced } from '../state/prefs';
import { SceneCanvas } from './SceneCanvas';
import type { Tier } from './city/City';

const City = lazy(() => import('./city/City'));

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    const ok = !!gl;
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return ok;
  } catch { return false; }
}

function guessTier(): Tier {
  const cores = navigator.hardwareConcurrency ?? 4;
  const mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 4;
  const touch = matchMedia('(pointer: coarse)').matches;
  if (touch) return cores >= 8 && mem >= 6 ? 'medium' : 'low';
  return cores >= 8 && mem >= 8 ? 'high' : cores >= 4 ? 'medium' : 'low';
}

class Guard extends Component<{ children: ReactNode; onFail: () => void }, { broken: boolean }> {
  override state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  override componentDidCatch() { this.props.onFail(); }
  override render() { return this.state.broken ? null : this.props.children; }
}

/** The night city behind the menu: 3D where possible, the painted version while loading or when 3D fails. */
export function CityBackdrop() {
  const quality = usePrefs((s) => s.quality);
  const still = useReduced();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(() => !hasWebGL());
  const tier = useMemo(() => (quality === 'auto' ? guessTier() : quality), [quality]);
  const fail = () => { setFailed(true); setReady(false); };
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {!ready && <SceneCanvas id="city" ages={[30]} accent="#e9a15b" seed={4} />}
      {!failed && (
        <Guard onFail={fail}>
          <Suspense fallback={null}>
            <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ opacity: ready ? 1 : 0 }}>
              <City key={quality} tier={tier} auto={quality === 'auto'} still={still} onReady={() => setReady(true)} onFail={fail} />
            </div>
          </Suspense>
        </Guard>
      )}
    </div>
  );
}
