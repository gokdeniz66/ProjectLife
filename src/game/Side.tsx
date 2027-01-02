import { useTranslation } from 'react-i18next';
import { crimeRank } from '../engine/core';
import { netWorth } from '../engine/money';
import { partnerOf } from '../engine/people';
import { ENERGY, SHORT_ENERGY } from '../engine/life';
import { isLife } from '../content/assets';
import type { GameState, StatKey } from '../engine/types';
import { moneyShort, money, term } from '../i18n/render';
import { useApp } from '../state/app';
import { useLang } from '../state/prefs';
import { Icon } from '../ui/icons';
import { Meter, SoundButtons } from '../ui/kit';

export const STAT_KEYS: StatKey[] = ['health', 'happiness', 'intelligence', 'confidence', 'appearance', 'reputation'];

/** One line that says who this person currently is. */
export function useStanding(s: GameState) {
  const { t } = useTranslation();
  const lang = useLang();
  const rank = crimeRank(s);
  if (s.prison) return isLife(s.prison.sentence) ? t('standing.life') : t('standing.prison', { count: Math.max(1, Math.ceil(s.prison.yearsLeft)) });
  if (s.flags.wanted) return t('standing.wanted');
  if (s.age < 4) return t('standing.baby');
  if (s.age < 12) return t('standing.child');
  if (s.age < 18) return t(s.education.droppedOut ? 'standing.dropout' : 'standing.pupil');
  if (s.job) return term(lang, `jobs.${s.job.career}.${s.job.level}`);
  if (s.education.current) return t('standing.student', { program: term(lang, `programs.${s.education.current.program}`) });
  if (s.businesses.length) return t('standing.owner');
  if (rank >= 3) return t(`rank.${rank}`);
  return t(s.retired ? 'standing.retired' : 'standing.none');
}

export function Energy({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const max = Math.max(game.mode === 'short' ? SHORT_ENERGY : ENERGY, game.energy);
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-ash">{t('game.time')}</span>
      <span className="flex gap-1.5" role="img" aria-label={t('game.timeLeft', { count: game.energy })}>
        {Array.from({ length: max }, (_, i) => <span key={i} className={`size-2 rounded-full transition-colors duration-500 ${i < game.energy ? 'bg-(--accent)' : 'bg-ink/15'}`} />)}
      </span>
    </div>
  );
}

export function Head({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const go = useApp((s) => s.go);
  const standing = useStanding(game);
  return (
    <header className="frame-head safe-x safe-t border-b rule bg-night pb-2 short:pb-1 short:pt-1">
      <div className="flex items-center gap-3">
        <button className="icon-btn -ml-2.5" onClick={() => go('home')} aria-label={t('game.toMenu')}><Icon name="menu" /></button>
        <div className="min-w-0 flex-1">
          <p className="display truncate text-xl leading-tight">{game.name} <span className="num text-(--accent)">{game.age}</span></p>
          <p className="truncate text-sm text-ash">{standing}</p>
        </div>
        <p className="num text-right text-sm"><span className="block text-base">{moneyShort(lang, game.cash)}</span><span className="text-ash">{t('money.cash')}</span></p>
      </div>
      <div className="mt-2 grid grid-cols-6 gap-2 short:hidden">
        {STAT_KEYS.map((k) => (
          <div key={k} title={t(`stats.${k}`)}>
            <p className="num flex justify-between text-xs text-ash"><abbr className="no-underline" title={t(`stats.${k}`)}>{t(`statsShort.${k}`)}</abbr><span className="text-ink">{Math.round(game.stats[k])}</span></p>
            <div className="mt-1 h-0.5 bg-ink/10"><div className="h-full transition-[width] duration-700" style={{ width: `${game.stats[k]}%`, background: game.stats[k] < 25 ? 'var(--color-blood)' : 'var(--accent)' }} /></div>
          </div>
        ))}
      </div>
    </header>
  );
}

export function Side({ game }: { game: GameState }) {
  const { t } = useTranslation();
  const lang = useLang();
  const go = useApp((s) => s.go);
  const standing = useStanding(game);
  const partner = partnerOf(game);
  return (
    <aside className="frame-side flex-col border-r rule" aria-label={t('game.about')}>
      <div className="flex items-center justify-between p-3"><button className="btn btn-quiet px-2.5" onClick={() => go('home')}><Icon name="back" size={18} />{t('game.toMenu')}</button><SoundButtons /></div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 pb-6 pt-4">
        <p className="display text-[clamp(1.9rem,2.5vw,2.7rem)] leading-[1.05]">{game.name}<br />{game.surname}</p>
        <p className="display num mt-5 text-7xl leading-none text-(--accent)">{game.age}</p>
        <p className="mt-3 text-ash">{standing}</p>
        <p className="text-ash">{t('standing.from', { town: game.hometown })}</p>
        {partner && <p className="text-ash">{t('standing.with', { name: partner.first })}</p>}
        <div className="mt-8 space-y-3.5">{STAT_KEYS.map((k) => <Meter key={k} label={t(`stats.${k}`)} value={game.stats[k]} />)}</div>
        <dl className="num mt-8 space-y-1.5 border-t rule pt-4 text-[0.9375rem]">
          <div className="flex justify-between"><dt className="text-ash">{t('money.cash')}</dt><dd>{money(lang, game.cash)}</dd></div>
          {game.debt > 0 && <div className="flex justify-between"><dt className="text-ash">{t('money.debt')}</dt><dd className="text-[#ea8377]">{money(lang, game.debt)}</dd></div>}
          <div className="flex justify-between"><dt className="text-ash">{t('money.netWorth')}</dt><dd>{money(lang, netWorth(game))}</dd></div>
        </dl>
        <div className="mt-auto pt-6"><Energy game={game} /></div>
      </div>
    </aside>
  );
}
