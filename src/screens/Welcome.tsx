import { audio } from '../audio/engine';
import { LANGS } from '../i18n';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { usePrefs } from '../state/prefs';

/** First visit: the only screen that speaks both languages at once. */
export function Welcome() {
  const setLang = usePrefs((s) => s.setLang);
  return (
    <main className="relative grid min-h-dvh place-items-end wide:place-items-center">
      <div className="fixed inset-0"><SceneCanvas id="city" ages={[24]} accent="#e9a15b" seed={4} /></div>
      <div className="fixed inset-0 bg-gradient-to-t from-night via-night/75 to-night/10" />
      <div className="safe-x safe-b rise relative mx-auto w-full max-w-lg pb-10">
        <p className="display text-7xl font-light tracking-[-0.05em]">LIFE</p>
        <p className="story mt-4 text-xl text-ink/85"><span lang="nl">In welke taal wil je leven?</span><br /><span lang="en">Which language will you live in?</span></p>
        <div className="mt-6 border-b rule">
          {LANGS.map((l) => (
            <button key={l.id} lang={l.id} className="row min-h-16" data-lang={l.id} onClick={() => { audio.unlock(); audio.play('choice'); void setLang(l.id); }}>
              <span className="text-2xl" aria-hidden="true">{l.flag}</span><span className="display text-2xl">{l.label}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
