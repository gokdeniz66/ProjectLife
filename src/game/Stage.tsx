import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { eventById } from '../content/events';
import { visibleChoices } from '../engine/director';
import { canAge, canServe } from '../engine/life';
import type { GameState, HistoryEntry } from '../engine/types';
import { fill, money, pack, tell } from '../i18n/render';
import { SceneCanvas } from '../scenes/SceneCanvas';
import { useGame } from '../state/game';
import { useLang, useReduced } from '../state/prefs';
import { Icon } from '../ui/icons';
import { Deltas } from './Deltas';
import { ACCENT, moodFor, sceneFor } from './look';

const risk = (p: number) => (p >= 0.72 ? 'likely' : p >= 0.48 ? 'even' : p >= 0.26 ? 'risky' : 'slim');

function Odds({ p }: { p: number }) {
  const { t } = useTranslation();
  return (
    <span className="num flex shrink-0 items-center gap-2 text-sm text-ash" title={t('game.oddsHelp')}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="7" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
        <circle cx="9" cy="9" r="7" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray={`${p * 43.98} 44`} transform="rotate(-90 9 9)" />
      </svg>
      <span className="hidden xs:inline">{t(`odds.${risk(p)}`)}</span> {Math.round(p * 100)}%
    </span>
  );
}

/** What was skipped on the way here, in a line or two: by a short life, or by sitting out a sentence in one go. */
function Meanwhile({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const from = game.leapFrom;
  if (from === undefined || game.resolved > 0) return null;
  const news = game.milestones.filter((m) => m.age > from && m.key !== 'loss').slice(-3)
    .flatMap((m) => { const k = pack(lang).milestones[m.key]; return k ? [fill(lang, k, game, m.cast, m.vars, m.age)] : []; });
  return (
    <p className="num mb-4 border-l-2 border-(--accent) pl-3 text-sm leading-relaxed text-ash short:mb-2" data-meanwhile>
      <span className="text-ink/85">{t('game.later', { count: game.age - from })}</span>{news.map((x, i) => <span key={i}> · {x}</span>)}
    </p>
  );
}

/** Straight on to the day the gate opens, whenever prison life is all that is going on. */
export function Serve({ game, className = '' }: { game: GameState; className?: string }) {
  const { t } = useTranslation();
  const serve = useGame((s) => s.serve);
  const outcome = useGame((s) => s.outcome);
  if (!game.prison) return null;
  return (
    <div className={`mt-6 short:mt-3 ${className}`}>
      <button className="btn min-h-12" disabled={!!outcome || !canServe(game)} onClick={serve} data-serve><Icon name="forward" size={18} />{t('prison.skip')}</button>
      <p className="mt-2 max-w-[52ch] text-sm text-ash">{t('prison.skipNote')}</p>
    </div>
  );
}

function EventCard({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const choose = useGame((s) => s.choose);
  const p = game.current!;
  const def = eventById(p.id);
  const text = pack(lang).events[p.id];
  const options = useMemo(() => visibleChoices(game, p), [game, p]);

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest('input,dialog')) return;
      const o = options[Number(e.key) - 1];
      if (o && !o.locked) choose(o.choice.id);
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [options, choose]);

  if (!def || !text) return null;
  return (
    <>
      <Meanwhile game={game} />
      <p className="label flex items-center gap-3">
        <span>{t(`cat.${def.cat}`)}</span>
        <span className="num text-smoke">{t('game.moment', { n: Math.min(game.resolved + 1, game.planned), total: game.planned })}</span>
      </p>
      <h2 className="display mt-2 text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.06] short:text-2xl">{fill(lang, text.t, game, p.cast, p.vars)}</h2>
      <p className="story mt-3 max-w-[62ch] text-[1.1875rem] leading-[1.5] text-ink/90 sm:text-xl short:mt-2 short:text-base">{fill(lang, text.d, game, p.cast, p.vars)}</p>
      <div className="mt-5 border-b rule short:mt-3">
        {options.map((o, i) => (
          <button key={o.choice.id} className="row rise" style={{ animationDelay: `${140 + i * 70}ms` }} disabled={!!o.locked} onClick={() => choose(o.choice.id)} data-choice={o.choice.id}>
            <span className="num hidden w-4 shrink-0 text-sm text-smoke wide:block" aria-hidden="true">{i + 1}</span>
            <span className="flex-1 text-[1.0625rem] leading-snug">{fill(lang, text.c[o.choice.id]?.[0] ?? '', game, p.cast, p.vars)}</span>
            {o.locked ? <span className="flex items-center gap-1.5 text-sm text-ash"><Icon name="lock" size={16} />{t(`need.${o.locked}`)}</span> : o.odds !== null && <Odds p={o.odds} />}
          </button>
        ))}
      </div>
      {canServe(game) && <Serve game={game} />}
    </>
  );
}

function OutcomeCard({ game, h }: { game: GameState; h: HistoryEntry }) {
  const { t } = useTranslation();
  const lang = useLang();
  const next = useGame((s) => s.next);
  const btn = useRef<HTMLButtonElement>(null);
  const told = tell(lang, game, h);
  const shot = useGame((s) => s.shot);
  useEffect(() => { if (!shot) btn.current?.focus({ preventScroll: true }); }, [shot]);
  return (
    <div aria-live="polite">
      <p className="label">{told.title}</p>
      {told.choice && <p className="story mt-2 text-lg italic text-ash">{told.choice}</p>}
      <p className="story mt-3 max-w-[58ch] text-[clamp(1.35rem,2.6vw,1.9rem)] leading-[1.35] short:text-lg">{told.text}</p>
      <div className="mt-5 short:mt-3"><Deltas d={h.d} game={game} /></div>
      <button ref={btn} className="btn mt-6 min-w-40 short:mt-3" onClick={next} data-next>{t('common.continue')}</button>
    </div>
  );
}

function YearDone({ game, onPanel }: { game: GameState; onPanel: () => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const age = useGame((s) => s.age);
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.key === ' ' || e.key === 'Enter') && (e.target === document.body || (e.target as HTMLElement).closest('.stage')) && !(e.target as HTMLElement).closest('button')) { e.preventDefault(); age(); }
    };
    addEventListener('keydown', f);
    return () => removeEventListener('keydown', f);
  }, [age]);
  const short = game.mode === 'short';
  const last = game.history.filter((h) => h.a === game.age).slice(-3).reverse();
  return (
    <div>
      <h2 className="display text-[clamp(1.75rem,4.2vw,3rem)] leading-[1.06] short:text-2xl">{t(short ? 'game.leapDone' : 'game.yearDone', { age: game.age })}</h2>
      <p className="story mt-3 max-w-[56ch] text-lg text-ink/85 short:mt-1 short:text-base">{t(game.energy > 0 ? (short ? 'game.leapEnergy' : 'game.yearDoneEnergy') : 'game.yearDoneTired', { count: game.energy })}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 short:mt-3">
        <button className="btn btn-main breathe min-h-14 px-8 text-lg" onClick={age} disabled={!canAge(game)} data-age>{t(short ? 'game.leap' : 'game.ageUp')}</button>
        {game.energy > 0 && <button className="btn min-h-14 wide:hidden" onClick={onPanel}>{t('game.useTime')}</button>}
      </div>
      <Serve game={game} />
      {last.length > 0 && (
        <ul className="mt-8 max-w-[62ch] text-[0.9375rem] text-ash short:hidden">
          {last.map((h, i) => { const r = tell(lang, game, h); return <li key={i} className="border-t rule py-2.5"><span className="text-ink/85">{r.title}</span> {r.choice}</li>; })}
        </ul>
      )}
    </div>
  );
}

function Turning({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const y = game.lastYear;
  return (
    <motion.div className="absolute inset-0 z-10 grid place-items-center bg-night/92" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
      <div className="text-center" role="status">
        <motion.p className="display num text-[clamp(7rem,30vw,16rem)] leading-none" initial={{ opacity: 0, y: 46, filter: 'blur(12px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.85, ease: [0.22, 0.7, 0.2, 1] }}>{game.age}</motion.p>
        <p className="label mt-2 text-base">{game.birthYear + game.age}</p>
        {game.leapFrom !== undefined && <p className="mt-3 text-sm text-ash">{t('game.later', { count: game.age - game.leapFrom })}</p>}
        {game.age >= 18 && game.leapFrom === undefined && <p className="num mt-3 text-sm text-ash">{t('game.yearNet')} <span className={y.net >= 0 ? 'text-sage' : 'text-[#ea8377]'}>{money(lang, y.net)}</span></p>}
      </div>
    </motion.div>
  );
}

export function Stage({ game, onPanel }: { game: GameState; onPanel: () => void }) {
  const outcome = useGame((s) => s.outcome);
  const turning = useGame((s) => s.turning);
  const reduced = useReduced();
  const scroll = useRef<HTMLDivElement>(null);
  const scene = useMemo(() => sceneFor(game, outcome), [game, outcome]);
  const key = outcome ? `o${game.history.length}` : game.current ? `e${game.current.uid}` : `y${game.age}`;
  useEffect(() => { scroll.current?.scrollTo({ top: 0 }); scroll.current?.querySelector('.stage-text')?.scrollTo({ top: 0 }); }, [key]);
  const accent = ACCENT[moodFor(game)];
  return (
    <div className="relative h-full">
      <div ref={scroll} className="stage">
        <div className="stage-scene">
          <AnimatePresence>
            <motion.div key={`${scene.id}${scene.ages.join()}${scene.gear ?? ''}`} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.9 }}>
              <SceneCanvas id={scene.id} ages={scene.ages} gear={scene.gear} accent={accent} seed={game.birthYear + (scene.id === 'home' ? 1 : 5)} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="stage-text">
          <AnimatePresence mode="wait" initial={false}>
            <motion.section key={key} className="safe-x mx-auto max-w-3xl pb-8 pt-2 short:pb-4 short:pt-3" initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.3 }}>
              {outcome ? <OutcomeCard game={game} h={outcome} /> : game.current ? <EventCard game={game} /> : <YearDone game={game} onPanel={onPanel} />}
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence>{turning && <Turning game={game} />}</AnimatePresence>
    </div>
  );
}
