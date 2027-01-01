import { lazy, Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { audio } from './audio/engine';
import { Home } from './screens/Home';
import { NewLife } from './screens/NewLife';
import { Welcome } from './screens/Welcome';
import { readHash, useApp } from './state/app';
import { useGame } from './state/game';
import { usePrefs } from './state/prefs';
import { Toasts } from './ui/Toasts';

const Game = lazy(() => import('./game/Game').then((m) => ({ default: m.Game })));
const Lives = lazy(() => import('./screens/Lives').then((m) => ({ default: m.Lives })));
const Statistics = lazy(() => import('./screens/Statistics').then((m) => ({ default: m.Statistics })));
const Achievements = lazy(() => import('./screens/Achievements').then((m) => ({ default: m.Achievements })));
const Settings = lazy(() => import('./screens/Settings').then((m) => ({ default: m.Settings })));
const ReportScreen = lazy(() => import('./screens/ReportScreen').then((m) => ({ default: m.ReportScreen })));

const VIEWS = { home: Home, new: NewLife, game: Game, lives: Lives, stats: Statistics, achievements: Achievements, settings: Settings, report: ReportScreen };

function Notices() {
  const { t } = useTranslation();
  const problem = useApp((s) => s.problem);
  const { needRefresh: [fresh, setFresh], updateServiceWorker } = useRegisterSW();
  if (!problem && !fresh) return null;
  return (
    <div className="safe-b fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-coal px-5 pt-4" role="status">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-3">
        <p className="min-w-60 flex-1 text-[0.9375rem]">{problem ? t(`data.problem.${problem}`) : t('pwa.update')}</p>
        {problem
          ? <button className="btn" onClick={() => useApp.setState({ problem: null })}>{t('common.close')}</button>
          : <><button className="btn btn-quiet" onClick={() => setFresh(false)}>{t('pwa.later')}</button><button className="btn btn-main" onClick={() => void updateServiceWorker(true)}>{t('pwa.now')}</button></>}
      </div>
    </div>
  );
}

export function App() {
  const { ready, screen } = useApp();
  const lang = usePrefs((s) => s.lang);

  useEffect(() => {
    const wake = () => audio.unlock();
    addEventListener('pointerdown', wake);
    addEventListener('keydown', wake);
    const route = () => {
      const { screen: to, reportId } = readHash();
      const app = useApp.getState();
      if (to === 'game' && !useGame.getState().game) {
        // Reloaded in the middle of a life: pick it up where it was.
        const slot = app.lastSlot ?? app.saves[0]?.slot;
        if (slot === undefined || slot === null || !useGame.getState().resume(slot)) { app.go('home'); return; }
      }
      useApp.setState({ screen: to, reportId });
    };
    void useApp.getState().load().then(route);
    addEventListener('popstate', route);
    return () => { removeEventListener('pointerdown', wake); removeEventListener('keydown', wake); removeEventListener('popstate', route); };
  }, []);

  useEffect(() => { if (screen !== 'game' && screen !== 'report') audio.setMood('home'); }, [screen]);

  if (!ready) return null;
  if (!lang) return <Welcome />;
  const View = VIEWS[screen];
  return (
    <>
      <Suspense fallback={<div className="min-h-dvh" />}><div key={screen} className="fade"><View /></div></Suspense>
      <Toasts />
      <Notices />
    </>
  );
}
