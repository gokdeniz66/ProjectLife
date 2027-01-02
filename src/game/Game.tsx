import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { audio } from '../audio/engine';
import type { GameState } from '../engine/types';
import { useApp } from '../state/app';
import { useGame } from '../state/game';
import { Icon, type IconName } from '../ui/icons';
import { Cinematic } from './Cinematic';
import { ShotFilm } from './ShotFilm';
import { ACCENT, moodFor, musicFor } from './look';
import { LogPanel } from './panels/LogPanel';
import { MoneyPanel } from './panels/MoneyPanel';
import { PathPanel } from './panels/PathPanel';
import { PeoplePanel } from './panels/PeoplePanel';
import { SelfPanel } from './panels/SelfPanel';
import { ShadowPanel } from './panels/ShadowPanel';
import { Energy, Head, Side } from './Side';
import { Stage } from './Stage';

type Tab = 'self' | 'people' | 'path' | 'money' | 'shadow' | 'log';
const TABS: { id: Tab; icon: IconName; view: (p: { game: GameState }) => React.ReactNode }[] = [
  { id: 'self', icon: 'self', view: SelfPanel },
  { id: 'people', icon: 'people', view: PeoplePanel },
  { id: 'path', icon: 'path', view: PathPanel },
  { id: 'money', icon: 'money', view: MoneyPanel },
  { id: 'shadow', icon: 'crime', view: ShadowPanel },
  { id: 'log', icon: 'log', view: LogPanel },
];

export function Game() {
  const { t } = useTranslation();
  const { game, outcome, turning, shot, shotDone } = useGame();
  const go = useApp((s) => s.go);
  const [tab, setTab] = useState<Tab>('self');
  /** Phones show either the story or one panel. */
  const [story, setStory] = useState(true);
  const mood = game ? moodFor(game) : 'normal';
  const music = game ? musicFor(game, outcome) : 'normal';
  const filming = !!game && game.cines.length > 0 && !outcome && !turning;

  useEffect(() => { if (!game) go('home'); }, [game, go]);
  useEffect(() => { if (game && !filming) audio.setMood(music); }, [music, filming, game]);
  // Something happened: bring the player back to the story.
  const eventKey = outcome ? 'o' : game?.current?.uid;
  useEffect(() => { if (eventKey) setStory(true); }, [eventKey]);

  if (!game) return null;
  const inPrison = !!game.prison;
  const Panel = TABS.find((x) => x.id === tab)!.view;
  const pick = (id: Tab) => { audio.play('tap'); setTab(id); setStory(false); };
  const name = (id: Tab) => t(id === 'shadow' && inPrison ? 'tab.prison' : `tab.${id}`);
  const busy = !!game.current || !!outcome;

  return (
    <div className="frame" style={{ '--accent': ACCENT[mood] } as React.CSSProperties} data-age-now={game.age}>
      <Head game={game} />
      <Side game={game} />
      <main className="frame-main" id="main">
        <div className={`h-full ${story ? '' : 'hidden wide:block'}`}><Stage game={game} onPanel={() => pick('self')} /></div>
        {!story && (
          <div className="safe-x fade absolute inset-0 overflow-y-auto pb-10 pt-5 wide:hidden">
            <PanelTop game={game} busy={busy} title={name(tab)} />
            <Panel game={game} />
          </div>
        )}
      </main>
      <aside className="frame-panel flex-col border-l rule" aria-label={t('game.panels')}>
        <div role="tablist" className="grid grid-cols-6 border-b rule">
          {TABS.map((x) => (
            <button key={x.id} role="tab" aria-selected={tab === x.id} onClick={() => pick(x.id)} data-tab={x.id}
              className={`flex min-h-16 flex-col items-center justify-center gap-1 border-b-2 text-xs transition-colors ${tab === x.id ? 'border-(--accent) text-ink' : 'border-transparent text-ash hover:text-ink'}`}>
              <Icon name={x.id === 'shadow' && inPrison ? 'prison' : x.icon} size={20} />{name(x.id)}
            </button>
          ))}
        </div>
        <div role="tabpanel" key={tab} className="fade min-h-0 flex-1 overflow-y-auto px-6 py-6">
          <PanelTop game={game} busy={busy} title={name(tab)} />
          <Panel game={game} />
        </div>
      </aside>
      <nav className="frame-tabs flex border-t rule bg-night pb-[env(safe-area-inset-bottom)] short:flex-col short:border-r short:border-t-0 short:pb-0 short:pl-[env(safe-area-inset-left)]" aria-label={t('game.panels')}>
        <TabButton on={story} icon="story" label={t('tab.story')} dot={!story && busy} onClick={() => { audio.play('tap'); setStory(true); }} />
        {TABS.map((x) => <TabButton key={x.id} id={x.id} on={!story && tab === x.id} icon={x.id === 'shadow' && inPrison ? 'prison' : x.icon} label={name(x.id)} onClick={() => pick(x.id)} />)}
      </nav>
      {shot && <ShotFilm scene={shot} onDone={shotDone} />}
      {filming && <Cinematic key={`${game.cines.length}${game.cines[0]!.type}${game.age}`} game={game} />}
    </div>
  );
}

function PanelTop({ game, busy, title }: { game: GameState; busy: boolean; title: string }) {
  const { t } = useTranslation();
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between wide:hidden"><h2 className="display text-3xl">{title}</h2><Energy game={game} /></div>
      {busy && <p className="mt-3 border-l-2 border-(--accent) pl-3 text-sm text-ash wide:mt-0">{t('game.firstChoose')}</p>}
    </div>
  );
}

function TabButton({ on, icon, label, onClick, id, dot }: { on: boolean; icon: IconName; label: string; onClick: () => void; id?: string; dot?: boolean }) {
  return (
    <button aria-current={on ? 'page' : undefined} aria-label={label} onClick={onClick} data-tab={id ?? 'story'}
      className={`relative flex min-h-14 min-w-0 flex-auto flex-col items-center justify-center gap-0.5 px-px transition-colors short:min-h-0 short:w-14 ${on ? 'text-(--accent)' : 'text-ash'}`}>
      <Icon name={icon} size={21} />
      <span className="max-w-full truncate text-[0.6875rem] leading-tight max-[359px]:text-[0.625rem] short:hidden">{label}</span>
      {dot && <span className="absolute right-[28%] top-2 size-1.5 rounded-full bg-(--accent)" />}
    </button>
  );
}
